import { UnauthorizedError, UserNotFoundError } from '../../errors/user.js'
import { VerifyEmailController } from './verify-email.js'

describe('VerifyEmailController', () => {
    class VerifyEmailUseCaseStub {
        async execute() {}
    }

    const makeSut = () => {
        const verifyEmailUseCase = new VerifyEmailUseCaseStub()
        const sut = new VerifyEmailController(verifyEmailUseCase)

        return { sut, verifyEmailUseCase }
    }

    const httpRequest = {
        body: { token: 'valid-token' },
    }

    it('should return 200 when email is verified', async () => {
        const { sut } = makeSut()

        const result = await sut.execute(httpRequest)

        expect(result.statusCode).toBe(200)
    })

    it('should call VerifyEmailUseCase with correct token', async () => {
        const { sut, verifyEmailUseCase } = makeSut()
        const executeSpy = import.meta.jest.spyOn(verifyEmailUseCase, 'execute')

        await sut.execute(httpRequest)

        expect(executeSpy).toHaveBeenCalledWith('valid-token')
    })

    it('should return 400 if token is not provided', async () => {
        const { sut } = makeSut()

        const result = await sut.execute({ body: {} })

        expect(result.statusCode).toBe(400)
    })

    it('should return 401 if VerifyEmailUseCase throws UnauthorizedError', async () => {
        const { sut, verifyEmailUseCase } = makeSut()
        import.meta.jest
            .spyOn(verifyEmailUseCase, 'execute')
            .mockRejectedValueOnce(new UnauthorizedError())

        const result = await sut.execute(httpRequest)

        expect(result.statusCode).toBe(401)
    })

    it('should return 404 if VerifyEmailUseCase throws UserNotFoundError', async () => {
        const { sut, verifyEmailUseCase } = makeSut()
        import.meta.jest
            .spyOn(verifyEmailUseCase, 'execute')
            .mockRejectedValueOnce(new UserNotFoundError('user_id'))

        const result = await sut.execute(httpRequest)

        expect(result.statusCode).toBe(404)
    })

    it('should return 500 if VerifyEmailUseCase throws any other error', async () => {
        const { sut, verifyEmailUseCase } = makeSut()
        import.meta.jest
            .spyOn(verifyEmailUseCase, 'execute')
            .mockRejectedValueOnce(new Error())

        const result = await sut.execute(httpRequest)

        expect(result.statusCode).toBe(500)
    })
})
