import React, {useState} from 'react';
import {
    View,
    Text,
    Image,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Alert, TextInput, Button,
} from 'react-native';
import { icons } from '@/constants/icons';
import { router } from 'expo-router';
import {images} from "@/constants/images";
import useFetch from "@/services/useFetch";
import {getBookmarkedMovies} from "@/services/appwrite";
import {createUser, getCurrentUser, loginUser, logoutUser, registerAndLogin} from "@/services/auth";
import {useAuth} from "@/context/AuthContext";

const Profile = () => {

    const {data} = useFetch(getBookmarkedMovies)
    const numberSaved = data?.numberSaved ?? 0;

    // Example user data (replace with real auth/user context)
    // const user = {
    //     name: 'John Doe',
    //     email: 'johndoe@example.com',
    //     avatar: 'https://i.pravatar.cc/300', // fallback if not available
    //     stats: {
    //         saved: numberSaved,
    //         watched: 57,
    //         reviews: 5,
    //     },
    // };

    const {user, setUser, checking} = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleEditProfile = () => {
        router.push('/'); // example route
    };

    const handleRegister = async () => {
        try {
            await registerAndLogin(email, password);
            const currentUser = await getCurrentUser();
            setUser(currentUser);
        } catch (err) {
            console.error(err);
            setError('Signup failed');
        }
    };

    const handleLogin = async () => {
        try {
            await loginUser(email, password);
            const current = await getCurrentUser();
            setUser(current)
        } catch (error) {
            setError("Invalid credentials");
        }
    }

    const handleLogout = async () => {
        Alert.alert('Confirm Logout', 'Are you sure you want to log out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const user = await getCurrentUser();

                        if (!user) {
                            console.log("No user session found.");
                            return;
                        }

                        await logoutUser();
                        setUser(null);
                    } catch (error) {
                        console.log("Logout failed:", error);
                    }
                },
            },
        ]);
    };

    if (checking) {
        return <Text className="text-white">Checking login...</Text>;
    }

    if (!user) {
        return (
            <SafeAreaView className="flex-1 justify-center px-5 bg-primary">
                <Text className="text-white text-xl font-bold mb-4">Login</Text>
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#999"
                    onChangeText={setEmail}
                    value={email}
                    className="bg-dark-100 text-white px-4 py-2 rounded mb-2"
                />
                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#999"
                    onChangeText={setPassword}
                    value={password}
                    secureTextEntry
                    className="bg-dark-100 text-white px-4 py-2 rounded mb-2"
                />
                {error ? <Text className="text-red-400 mb-2">{error}</Text> : null}
                <Button title="Login" onPress={handleLogin}/>
                <View className="my-2" />
                <Button title="Sign Up" onPress={handleRegister} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-primary">
            <Image source={images.bg} className="absolute w-full z-0 flex-1" resizeMode="cover"/>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <View className="items-center mt-10">
                    <Image
                        source={icons.person}
                        className="w-24 h-24 rounded-full border-2 border-accent"
                    />
                    <Text className="text-white text-xl font-bold mt-4">{user.name}</Text>
                    <Text className="text-light-200 text-sm">{user.email}</Text>

                    <TouchableOpacity
                        onPress={handleEditProfile}
                        className="mt-4 bg-accent px-4 py-2 rounded-md"
                    >
                        <Text className="text-white font-semibold">Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-row justify-around mt-10">
                    <View className="items-center">
                        <Text className="text-white text-lg font-bold">{numberSaved}</Text>
                        <Text className="text-light-200 text-sm">Saved</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-white text-lg font-bold">{23}</Text>
                        <Text className="text-light-200 text-sm">Watched</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-white text-lg font-bold">{22}</Text>
                        <Text className="text-light-200 text-sm">Reviews</Text>
                    </View>
                </View>

                <View className="mt-10 px-5">
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="bg-red-600 py-3 rounded-md flex-row items-center justify-center"
                    >
                        {/*<Image source={icons.logout} className="w-5 h-5 mr-2" />*/}
                        <Text className="text-white font-semibold">Logout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Profile;
