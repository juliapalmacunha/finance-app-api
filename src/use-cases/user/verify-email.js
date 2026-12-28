import { UnauthorizedError } from '../../errors/index.js'

export class VerifyEmailUseCase {
    constructor(tokenVerifierAdapter, updateUserRepository) {
        this.tokenVerifierAdapter = tokenVerifierAdapter
        this.updateUserRepository = updateUserRepository
    }

    async execute(token) {
        let decodedToken

        try {
            decodedToken = await this.tokenVerifierAdapter.execute(
                token,
                process.env.JWT_EMAIL_VERIFICATION_SECRET,
            )
        } catch {
            throw new UnauthorizedError()
        }

        if (!decodedToken?.userId) {
            throw new UnauthorizedError()
        }

        await this.updateUserRepository.execute(decodedToken.userId, {
            email_verified: true,
        })
    }
}
