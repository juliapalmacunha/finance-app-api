import { ZodError } from 'zod'
import { UnauthorizedError, UserNotFoundError } from '../../errors/index.js'
import { verifyEmailSchema } from '../../schemas/user.js'
import {
    ok,
    badRequest,
    unauthorized,
    notFound,
    serverError,
} from '../helpers/index.js'

export class VerifyEmailController {
    constructor(verifyEmailUseCase) {
        this.verifyEmailUseCase = verifyEmailUseCase
    }

    async execute(httpRequest) {
        try {
            const params = httpRequest.body

            await verifyEmailSchema.parseAsync(params)

            await this.verifyEmailUseCase.execute(params.token)

            return ok({ message: 'Email verified successfully' })
        } catch (error) {
            if (error instanceof ZodError) {
                return badRequest({ message: error.issues[0].message })
            }

            if (error instanceof UnauthorizedError) {
                return unauthorized()
            }

            if (error instanceof UserNotFoundError) {
                return notFound({ message: 'User not found' })
            }

            console.error(error)
            return serverError()
        }
    }
}
