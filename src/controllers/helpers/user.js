import { notFound } from '../helpers/http.js'

export const userNotFoundResponse = () => {
    return notFound({
        message: 'User not found.',
    })
}

export const removePassword = (user) => {
    if (!user) return user

    const userWithoutPassword = { ...user }
    delete userWithoutPassword.password

    return userWithoutPassword
}
