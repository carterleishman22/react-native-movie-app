import {View, Text, SafeAreaView, Image} from 'react-native'
import React from 'react'
import {icons} from "@/constants/icons";

const Profile = () => {
    return (
        <SafeAreaView className="bg-primary flex-1 px-10">
        <View className="flex justify-center items-center flex-1 flex-col gap-5">
            <Image className="size-10" tintColor="#fff" source={icons.person}/>
            <Text className="text-gray-500 text-base">Profile</Text>
        </View>
        </SafeAreaView>
    )
}
export default Profile
