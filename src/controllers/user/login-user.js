import { ZodError } from 'zod'
import { loginUserSchema } from '../../schemas/index.js'
import {
    badRequest,
    forbidden,
    ok,
    removePassword,
    serverError,
    unauthorized,
} from '../helpers/index.js'
import {
    EmailNotVerifiedError,
    InvalidPasswordError,
    UserNotFoundError,
} from '../../errors/user.js'

export class LoginUserController {
    constructor(loginUserUseCase) {
        this.loginUserUseCase = loginUserUseCase
    }

    async execute(httpRequest) {
        try {
            //capturar parametros
            const params = httpRequest.body

            //validando os campos que foram passados com zod
            await loginUserSchema.parseAsync(params)

            //caso os campos estejam validados, chamar o use case para enviar os parametros
            const { user, tokens } = await this.loginUserUseCase.execute(
                params.email,
                params.password,
            )

            return ok({ user: removePassword(user), tokens })
        } catch (error) {
            console.error(error)
            if (error instanceof ZodError) {
                return badRequest({
                    message: error.issues[0].message,
                })
            }
            if (
                error instanceof InvalidPasswordError ||
                error instanceof UserNotFoundError
            ) {
                return unauthorized()
            }
            if (error instanceof EmailNotVerifiedError) {
                return forbidden({
                    message: 'Email not verified',
                    code: 'EMAIL_NOT_VERIFIED',
                })
            }
            return serverError()
        }
    }
}
