import { login } from "./login"

describe('login', () => {
    const mockEmail = 'nath@dio.bank'
    const mockPassword = '123456'
    
    it('Deve retornar true com credenciais válidas', async() => {
        const response = await login(mockEmail, mockPassword)
        expect(response).toBeTruthy()
    })

    it('Deve retornar false com email inválido', async() => {
        const response = await login('email@invalido.com', mockPassword)
        expect(response).toBeFalsy()
    })

    it('Deve retornar false com senha inválida', async() => {
        const response = await login(mockEmail, 'senhaerrada')
        expect(response).toBeFalsy()
    })

    it('Deve retornar false quando o email está vazio', async() => {
        const response = await login('', mockPassword)
        expect(response).toBeFalsy()
    })

    it('Deve retornar false quando a senha está vazia', async() => {
        const response = await login(mockEmail, '')
        expect(response).toBeFalsy()
    })
})