import { api } from "../api"
import { IUserData } from "./storage"

export const login = async (email: string, password: string): Promise<IUserData | null> => {
    if (!email || !password) {
        return null
    }

    const data: any = await api

    if (email !== data.email || password !== data.password) {
        return null
    }

    // Return user data without the password
    const { password: _, ...userData } = data;
    return userData as IUserData;
}
