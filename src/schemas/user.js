import { z } from 'zod'

export const createUserSchema = z.object({
    first_name: z
        .string({
            required_error: 'First name is required',
        })
        .trim()
        .min(1, {
            message: 'First name is required',
        }),
    last_name: z
        .string({
            required_error: 'Last name is required',
        })
        .trim()
        .min(1, {
            message: 'Last name is required',
        }),
    email: z
        .string({
            required_error: 'Email is required',
        })
        .email({
            message: 'Please provide a valid email address',
        })
        .min(1, {
            message: 'Email is required',
        }),
    password: z
        .string({
            required_error: 'Password is required',
        })
        .trim()
        .min(6, {
            message: 'Password must be at least 6 characters long',
        }),
})

export const updateUserSchema = createUserSchema.partial().strict({
    message: 'Some provided fields are not allowed',
})

export const loginUserSchema = z.object({
    email: z
        .string({
            required_error: 'Email is required',
        })
        .email({
            message: 'Please provide a valid email address',
        })
        .min(1, {
            message: 'Email is required',
        }),
    password: z
        .string({
            required_error: 'Password is required',
        })
        .trim()
        .min(6, {
            message: 'Password must be at least 6 characters long',
        }),
})

export const refreshTokenSchema = z.object({
    refreshToken: z
        .string({
            required_error: 'Refresh token is required',
        })
        .trim()
        .min(1, {
            message: 'Refresh token is required',
        }),
})

export const getBalanceSchema = z.object({
    user_id: z.uuid(),
    from: z.coerce.date(),
    to: z.coerce.date(),
})

export const verifyEmailSchema = z.object({
    token: z
        .string({
            error: 'Token is required',
        })
        .trim()
        .min(1, {
            error: 'Token is required',
        }),
})
