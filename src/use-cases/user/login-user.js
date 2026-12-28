import {
    EmailNotVerifiedError,
    InvalidPasswordError,
    UserNotFoundError,
} from '../../errors/index.js'

export class LoginUserUseCase {
    constructor(
        getUserByEmailRepository,
        passwordComparatorAdapter,
        tokensGeneratorAdapter,
    ) {
        this.getUserByEmailRepository = getUserByEmailRepository
        this.passwordComparatorAdapter = passwordComparatorAdapter
        this.tokensGeneratorAdapter = tokensGeneratorAdapter
    }

    async execute(email, password) {
        //verificar se o email existe no banco de dados
        const user = await this.getUserByEmailRepository.execute(email)
        if (!user) {
            throw new UserNotFoundError(email)
        }

        //verificar se a senha é valida
        const passwordIsValid = await this.passwordComparatorAdapter.execute(
            password,
            user.password,
        )
        if (!passwordIsValid) {
            throw new InvalidPasswordError()
        }

        //verificar se o email foi confirmado
        const requireEmailVerification =
            process.env.REQUIRE_EMAIL_VERIFICATION === 'true'

        if (requireEmailVerification && !user.email_verified) {
            throw new EmailNotVerifiedError()
        }

        //gerar os tokens
        const tokens = await this.tokensGeneratorAdapter.execute(user.id)

        //retornar o usuario com os tokens
        return {
            user,
            tokens,
        }
    }
}
