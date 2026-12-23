import { Resend } from 'resend'

export class EmailSenderAdapter {
    async execute({ to, subject, html }) {
        const resend = new Resend(process.env.RESEND_API_KEY)

        const { error } = await resend.emails.send({
            from: process.env.EMAIL_FROM,
            to,
            subject,
            html,
        })

        if (error) {
            throw new Error(`Failed to send email: ${error.message}`)
        }
    }
}
