import {View, Text, SafeAreaView, Image, FlatList, ActivityIndicator} from 'react-native'
import React, {useCallback} from 'react'
import {icons} from "@/constants/icons";
import {images} from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import {getBookmarkedMovies} from "@/services/appwrite";
import SavedCard from "@/components/SavedCard";
import {useFocusEffect} from "expo-router";

const Saved = () => {

    const {data, loading: loading, error: error, refetch} = useFetch(getBookmarkedMovies)

    const movies = data?.movie ?? [];

    useFocusEffect(
        useCallback(() => {
            refetch(); // This ensures data is up-to-date every time the screen is focused
        }, [])
    );

    return (
        <SafeAreaView className="bg-primary flex-1">
            <Image source={images.bg} className="absolute w-full z-0 flex-1" resizeMode="cover"/>

            <FlatList data={movies}
                      renderItem={({item, index}) => (
                          <SavedCard movie={item} index={index}/>
                      )}
                      keyExtractor={(item) => item.movie_id.toString()}
                      numColumns={3}
                      columnWrapperStyle={{
                          justifyContent: 'flex-start',
                          gap: 20,
                          paddingRight: 5,
                          marginBottom: 10
                      }}
                      className="mt-2 mb-32"
                      scrollEnabled={false}
                      ListHeaderComponent={
                          <>
                              <View className="w-full flex-row justify-center mt-20 items-center">
                                  <Image source={icons.logo} resizeMode="contain"/>
                              </View>

                              {loading && (
                                  <ActivityIndicator size="large" color="#0000ff" className="my-3"/>
                              )}

                              {error && (
                                  <Text className="text-red-500 px-5 my-3">
                                      Error: {error.message}
                                  </Text>
                              )}

                              {!loading && !error &&
                                  movies?.length! > 0 && (
                                      <Text className="text-xl text-white font-bold mt-5 mb-3">
                                          Saved movies: {" "}
                                      </Text>
                                  )
                              }
                          </>
                      }
                      ListEmptyComponent={!loading && !error ? (
                          <View className="mt-10 px-5">
                              <Text
                                  className={"text-center text-gray-500"}>{movies?.length === 0 && "No saved movies"}</Text>
                          </View>
                      ) : null
                      }
            />
        </SafeAreaView>
    )
}
export default Saved
