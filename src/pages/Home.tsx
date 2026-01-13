import { Box, Center, Input, useToast } from "@chakra-ui/react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { Card } from "../components/Card";
import DButton from "../components/DButton";
import { login } from "../services/login";
import { changeLocalStorage } from "../services/storage";

const Home = () => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const { setIsLoggedIn, setUserData } = useContext(AppContext)
    const navigate = useNavigate()
    const toast = useToast()

    const validateUser = async (email: string, password: string) => {
        const userData = await login(email, password)

        if (!userData) {
            return toast({
                title: 'Erro',
                description: 'E-mail ou senha inválidos',
                status: 'error',
                duration: 3000,
                isClosable: true,
            })
        }

        setUserData(userData)
        setIsLoggedIn(true)
        changeLocalStorage({ isLoggedIn: true, user: userData })
        navigate('/conta/1')
    }

    const handleLogin = () => {
        if (!email || !password) {
            return toast({
                title: 'Erro',
                description: 'Por favor, preencha todos os campos',
                status: 'warning',
                duration: 3000,
                isClosable: true,
            })
        }
        validateUser(email, password)
    }
  
    return (
        <Box padding="25px">
            <Card>
                <Center>
                    <h1>Faça o login</h1>
                </Center>
                <Input 
                    placeholder="E-mail" 
                    value={email} 
                    onChange={(event) => setEmail(event.target.value)} 
                    type="email"
                    marginBottom={3}
                />
                <Input 
                    placeholder="Senha" 
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    marginBottom={6}
                />
                <Center>
                    <DButton
                        onClick={handleLogin}
                    />
                </Center>
            </Card>
        </Box>
    );
}

export default Home;
