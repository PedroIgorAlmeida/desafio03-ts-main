export interface IUserData {
    email: string;
    name: string;
    balance: number;
    id: string;
}

interface IDioBank {
    isLoggedIn: boolean;
    user: IUserData | null;
}

const initialDioBank: IDioBank = {
    isLoggedIn: false,
    user: null
}

export const getAllLocalStorage = (): IDioBank => {
    const data = localStorage.getItem('diobank');
    return data ? JSON.parse(data) : initialDioBank;
}

export const createLocalStorage = (): void => {
    localStorage.setItem('diobank', JSON.stringify(initialDioBank));
}

export const changeLocalStorage = (newData: Partial<IDioBank>): void => {
    const currentData = getAllLocalStorage();
    const updatedData = { ...currentData, ...newData };
    localStorage.setItem('diobank', JSON.stringify(updatedData));
}

export const getUserData = (): IUserData | null => {
    const { user } = getAllLocalStorage();
    return user || null;
}

export const isUserLoggedIn = (): boolean => {
    const { isLoggedIn } = getAllLocalStorage();
    return isLoggedIn;
}
