import { UnauthorizedError } from '../../errors/user.js'
import { VerifyEmailUseCase } from './verify-email.js'

describe('VerifyEmailUseCase', () => {
    class TokenVerifierAdapterStub {
        execute() {
            return { userId: 'user_id' }
        }
    }

    class UpdateUserRepositoryStub {
        async execute() {
            return {}
        }
    }

    const makeSut = () => {
        const tokenVerifierAdapter = new TokenVerifierAdapterStub()
        const updateUserRepository = new UpdateUserRepositoryStub()
        const sut = new VerifyEmailUseCase(
            tokenVerifierAdapter,
            updateUserRepository,
        )

        return { sut, tokenVerifierAdapter, updateUserRepository }
    }

    it('should set email_verified to true when token is valid', async () => {
        const { sut, updateUserRepository } = makeSut()
        const executeSpy = import.meta.jest.spyOn(
            updateUserRepository,
            'execute',
        )

        await sut.execute('valid-token')

        expect(executeSpy).toHaveBeenCalledWith('user_id', {
            email_verified: true,
        })
    })

    it('should call TokenVerifierAdapter with the email verification secret', async () => {
        const { sut, tokenVerifierAdapter } = makeSut()
        const executeSpy = import.meta.jest.spyOn(
            tokenVerifierAdapter,
            'execute',
        )

        await sut.execute('valid-token')

        expect(executeSpy).toHaveBeenCalledWith(
            'valid-token',
            process.env.JWT_EMAIL_VERIFICATION_SECRET,
        )
    })

    it('should throw UnauthorizedError if token is invalid', async () => {
        const { sut, tokenVerifierAdapter } = makeSut()
        import.meta.jest
            .spyOn(tokenVerifierAdapter, 'execute')
            .mockImplementationOnce(() => {
                throw new Error()
            })

        const promise = sut.execute('invalid-token')

        await expect(promise).rejects.toThrow(UnauthorizedError)
    })

    it('should throw UnauthorizedError if token has no userId', async () => {
        const { sut, tokenVerifierAdapter } = makeSut()
        import.meta.jest
            .spyOn(tokenVerifierAdapter, 'execute')
            .mockReturnValueOnce({})

        const promise = sut.execute('token-without-user')

        await expect(promise).rejects.toThrow(UnauthorizedError)
    })

    it('should throw if UpdateUserRepository throws', async () => {
        const { sut, updateUserRepository } = makeSut()
        import.meta.jest
            .spyOn(updateUserRepository, 'execute')
            .mockRejectedValueOnce(new Error())

        const promise = sut.execute('valid-token')

        await expect(promise).rejects.toThrow()
    })
})
