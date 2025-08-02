import {View, Text, ScrollView, Image, ActivityIndicator, SafeAreaView} from 'react-native'
import React from 'react'
import {useLocalSearchParams} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovieDetails} from "@/services/api";

const movieDetails = () => {
    const {id} = useLocalSearchParams();

    const {data: movie, loading} = useFetch(() => fetchMovieDetails(id as string))

    if (loading) {
        return (
            <SafeAreaView className="bg-primary flex-1">
            <ActivityIndicator/>
            </SafeAreaView>
        )
    }
    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{paddingBottom: 80}}>
                <View>
                    <Image className="w-full h-[550px]" resizeMode="stretch" source={{uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`}} />
                </View>
            </ScrollView>
        </View>
    )
}
    export default movieDetails
