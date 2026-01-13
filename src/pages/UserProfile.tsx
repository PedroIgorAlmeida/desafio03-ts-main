import { Box, Text, VStack, Button, useToast } from "@chakra-ui/react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../components/AppContext";
import { changeLocalStorage } from "../services/storage";

const UserProfile = () => {
    const { user, setIsLoggedIn } = useContext(AppContext);
    const navigate = useNavigate();
    const toast = useToast();

    const handleLogout = () => {
        changeLocalStorage({ isLoggedIn: false, user: null });
        setIsLoggedIn(false);
        navigate('/');
        
        toast({
            title: 'Logout realizado com sucesso',
            status: 'success',
            duration: 3000,
            isClosable: true,
        });
    };

    if (!user) {
        return null; // Or a loading spinner
    }

    return (
        <Box padding="25px">
            <VStack spacing={4} align="stretch" maxW="md" mx="auto" mt={10} p={5} boxShadow="lg" borderRadius="md">
                <Text fontSize="2xl" fontWeight="bold" mb={4}>Informações do Usuário</Text>
                
                <Box>
                    <Text fontSize="lg"><strong>Nome:</strong> {user.name}</Text>
                    <Text fontSize="lg"><strong>Email:</strong> {user.email}</Text>
                    <Text fontSize="lg"><strong>Saldo:</strong> R$ {user.balance.toFixed(2)}</Text>
                </Box>

                <Button 
                    colorScheme="red" 
                    onClick={handleLogout}
                    mt={6}
                >
                    Sair
                </Button>
            </VStack>
        </Box>
    );
};

export default UserProfile;
