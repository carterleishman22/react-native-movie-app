import {View, Text, SafeAreaView, Image, FlatList, ActivityIndicator} from 'react-native'
import {useEffect, useState} from 'react'
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import SearchBar from "@/components/searchBar";
import {updateSearchCount} from "@/services/appwrite";

const Search = () => {

    const [searchQuery, setSearchQuery] = useState("");

    const {
        data: movies,
        loading: moviesLoading,
        refetch: loadMovies,
        reset,
        error: moviesError
    } = useFetch(() => fetchMovies({query: searchQuery}), false);

    {/* we can debounce our search bar by wrapping it in a timeout function i.e. currently calls api for every letter we type so we want to wait until we are done typing */
    }
    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                await loadMovies();
            } else {
                reset()
            }
        }, 500)
        {/*this number 500 sets how long it waits before next keystroke and before it gives a result*/}
        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    useEffect(() => {
        if(movies?.length > 0 && movies?.[0]) {
        updateSearchCount(searchQuery, movies[0])
        }
    }, [movies])

    return (
        <SafeAreaView className="bg-primary flex-1">
            <Image source={images.bg} className="absolute w-full z-0 flex-1" resizeMode="cover"/>

            <FlatList data={movies}
                      renderItem={({item}) => (
                          <MovieCard {...item}/>
                      )}
                      keyExtractor={(item) => item.id.toString()}
                      numColumns={3}
                      className="px-5"
                      columnWrapperStyle={{justifyContent: "center", gap: 16, marginVertical: 16}}
                      contentContainerStyle={{paddingBottom: 100}}
                      ListHeaderComponent={
                          <>
                              <View className="w-full flex-row justify-center mt-20 items-center">
                                  <Image source={icons.logo} resizeMode="contain"/>
                              </View>
                              <View className="my-5">
                                  <SearchBar
                                      placeholder="Search movies ..."
                                      value={searchQuery}
                                      onChangeText={(text: string) => setSearchQuery(text)}
                                  />
                              </View>

                              {/*//If the expression before && is truthy, the code after && is rendered.*/}

                              {moviesLoading && (
                                  <ActivityIndicator size="large" color="#0000ff" className="my-3"/>
                              )}

                              {moviesError && (
                                  <Text className="text-red-500 px-5 my-3">
                                      Error: {moviesError.message}
                                  </Text>
                              )}

                              {!moviesLoading && !moviesError &&
                                  searchQuery.trim() && movies?.length! > 0 && (
                                      <Text className="text-xl text-white font-bold">
                                          Search results for {" "}
                                          <Text className="text-accent">{searchQuery}</Text>
                                      </Text>
                                  )
                              }
                          </>
                      }
                      ListEmptyComponent={!moviesLoading && !moviesError ? (
                          <View className="mt-10 px-5">
                              <Text
                                  className={"text-center text-gray-500"}>{searchQuery.trim() ? "No movies found" : "Search for a movie"}</Text>
                          </View>
                      ) : null
                      }
            />
        </SafeAreaView>
    )
}
export default Search
