import React from 'react';
import {
    View,
    Text,
    Image,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { icons } from '@/constants/icons';
import { router } from 'expo-router';
import {images} from "@/constants/images";
import useFetch from "@/services/useFetch";
import {getBookmarkedMovies} from "@/services/appwrite";

const Profile = () => {

    const {data} = useFetch(getBookmarkedMovies)
    const numberSaved = data?.numberSaved ?? 0;

    // Example user data (replace with real auth/user context)
    const user = {
        name: 'John Doe',
        email: 'johndoe@example.com',
        avatar: 'https://i.pravatar.cc/300', // fallback if not available
        stats: {
            saved: numberSaved,
            watched: 57,
            reviews: 5,
        },
    };

    const handleEditProfile = () => {
        router.push('/'); // example route
    };

    const handleLogout = () => {
        Alert.alert('Confirm Logout', 'Are you sure you want to log out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                style: 'destructive',
                onPress: () => {
                    // implement logout logic here
                },
            },
        ]);
    };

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
                        <Text className="text-white text-lg font-bold">{user.stats.saved}</Text>
                        <Text className="text-light-200 text-sm">Saved</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-white text-lg font-bold">{user.stats.watched}</Text>
                        <Text className="text-light-200 text-sm">Watched</Text>
                    </View>
                    <View className="items-center">
                        <Text className="text-white text-lg font-bold">{user.stats.reviews}</Text>
                        <Text className="text-light-200 text-sm">Reviews</Text>
                    </View>
                </View>

                <View className="mt-10 px-5">
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="bg-red-600 py-3 rounded-md flex-row items-center justify-center"
                    >
                        <Image source={icons.logout} className="w-5 h-5 mr-2" />
                        <Text className="text-white font-semibold">Logout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Profile;
