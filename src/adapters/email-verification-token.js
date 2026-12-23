import jwt from 'jsonwebtoken'

export class EmailVerificationTokenGeneratorAdapter {
    async execute(userId) {
        return jwt.sign({ userId }, process.env.JWT_EMAIL_VERIFICATION_SECRET, {
            expiresIn: '24h',
        })
    }
}
