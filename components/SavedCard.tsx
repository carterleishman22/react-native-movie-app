import {View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const SavedCard = ({movie: {movie_id, poster_url, title}, index} : SavedCardProps) => {
    return (
        <Link href={`/movies/${movie_id}`} asChild>
            <TouchableOpacity className="w-32 relative pl-5">
                <Image
                    source={{
                        uri: poster_url
                            ? `https://image.tmdb.org/t/p/w500/${poster_url}`
                            : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
                    }}
                    className="w-32 h-48 rounded-lg"
                    resizeMode="cover"
                />
                <Text className={"text-light-200 text-sm font-bold mt-2"} numberOfLines={2}>{title}</Text>
            </TouchableOpacity>
        </Link>
    )
}
export default SavedCard
