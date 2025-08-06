import {Account, Client, ID} from 'react-native-appwrite';

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)


export const  account = new Account(client);

export const createUser = async (email: string, password: string, name?: string) => {
    try {
        const user = await account.create(ID.unique(), email, password, name);
        return user;
    } catch (error) {
        console.error('User creation failed:', error);
        throw error;
    }
};

export const registerAndLogin = async (email: string, password: string, name?: string) => {
    await createUser(email, password, name);
    return await account.createEmailPasswordSession(email, password);
};

export const  getCurrentUser = async () => {
    try {
        return await account.get()
    } catch(error) {
        return null
    }
}

export const loginUser = async (email: string, password: string) => {
    await account.createEmailPasswordSession(email, password)
};

export const logoutUser = async () => {
    try {
        const session = await account.getSession('current');
        if (session) {
            return await account.deleteSession('current');
        }
    } catch (error) {
        console.warn("No active session found:", error);
    }
};

