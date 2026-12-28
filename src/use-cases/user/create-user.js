import { EmailAlreadyInUseError } from '../../errors/user.js'
import { makeVerifyEmail } from '../../emails/verify-email.js'

//RESPONSAVEL POR RECEBER OS PARAMETROS DO CONTROLLER, FAZER AS REGRAS DE NEGOCIO E CHAMAR O REPOSITORY

export class CreateUserUseCase {
    constructor(
        getUserByEmailRepository,
        createUserRepository,
        passwordHasherAdapter,
        idGeneratorAdapter,
        tokensGeneratorAdapter,
        emailVerificationTokenGeneratorAdapter,
        emailSenderAdapter,
    ) {
        this.postgresGetUserByEmailRepository = getUserByEmailRepository
        this.postgresCreateUserRepository = createUserRepository
        this.passwordHasherAdapter = passwordHasherAdapter
        this.idGeneratorAdapter = idGeneratorAdapter
        this.tokensGeneratorAdapter = tokensGeneratorAdapter
        this.emailVerificationTokenGeneratorAdapter =
            emailVerificationTokenGeneratorAdapter
        this.emailSenderAdapter = emailSenderAdapter
    }

    async execute(createUserParams) {
        //verificar se o email ja esta em uso
        const userWithProvidedEmail =
            await this.postgresGetUserByEmailRepository.execute(
                createUserParams.email,
            )

        if (userWithProvidedEmail) {
            throw new EmailAlreadyInUseError(createUserParams.email)
        }

        //gerar id do user
        const userId = await this.idGeneratorAdapter.execute()

        //criptografar a senha do user
        const hashedPassword = await this.passwordHasherAdapter.execute(
            createUserParams.password,
        )

        //vai inserir o user no banco de dados
        const user = {
            ...createUserParams,
            id: userId,
            password: hashedPassword,
        }

        //chamar o repository
        const createdUser =
            await this.postgresCreateUserRepository.execute(user)

        //enviar o e-mail de verificacao
        await this.sendVerificationEmail(createdUser)

        //se a verificacao estiver ligada, o usuario so recebe os tokens depois de confirmar o e-mail
        const requireEmailVerification =
            process.env.REQUIRE_EMAIL_VERIFICATION === 'true'

        if (requireEmailVerification) {
            return {
                ...createdUser,
                tokens: null,
            }
        }

        return {
            ...createdUser,
            tokens: await this.tokensGeneratorAdapter.execute(userId),
        }
    }

    async sendVerificationEmail(user) {
        //se o e-mail falhar, a conta continua criada: o usuario pode pedir outro e-mail depois
        try {
            const token =
                await this.emailVerificationTokenGeneratorAdapter.execute(
                    user.id,
                )
            const link = `${process.env.FRONTEND_URL}/verify-email?token=${token}`
            const { subject, html } = makeVerifyEmail({
                firstName: user.first_name,
                link,
            })

            await this.emailSenderAdapter.execute({
                to: user.email,
                subject,
                html,
            })
        } catch (error) {
            console.error('Failed to send verification email', error)
        }
    }
}
