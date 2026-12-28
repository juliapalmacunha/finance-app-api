export const badRequest = (body) => ({
    statusCode: 400,
    body,
})

export const created = (body) => ({
    statusCode: 201,
    body,
})

export const serverError = (body) => ({
    statusCode: 500,
    body: body || { message: 'Internal server error' },
})

export const ok = (body) => ({
    statusCode: 200,
    body,
})

export const notFound = (body) => ({
    statusCode: 404,
    body,
})

export const unauthorized = () => ({
    statusCode: 401,
    body: { message: 'Unauthorized' },
})

export const forbidden = (body) => ({
    statusCode: 403,
    body: body || { message: 'Forbidden' },
})
