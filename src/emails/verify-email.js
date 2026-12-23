export const makeVerifyEmail = ({ firstName, link }) => ({
    subject: 'Confirme seu e-mail no Porto Finance',
    html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #1a1a1a;">
            <h2>Olá, ${firstName}! 👋</h2>
            <p>Falta só um passo para começar a usar o Porto Finance.</p>
            <p>
                <a href="${link}" style="display: inline-block; padding: 12px 20px; background: #2DD4AA; color: #0b1b2b; text-decoration: none; border-radius: 8px; font-weight: bold;">
                    Confirmar meu e-mail
                </a>
            </p>
            <p style="color: #666; font-size: 13px;">O link vale por 24 horas. Se você não criou esta conta, pode ignorar este e-mail.</p>
        </div>
    `,
})
