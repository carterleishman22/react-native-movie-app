import {View, Text, TouchableOpacity, Image} from 'react-native'
import React, {useEffect, useState} from 'react'
import {icons} from "@/constants/icons";
import {fetchBookmarkStatus, updateBookmark} from "@/services/appwrite";

type Props = {
    currentlyMarked: boolean
    movieId: number
    movieData?: Partial<Movie>;
}

const Bookmark = (props: Props) => {

    const [bookmarked,  setBookmarked] = useState(false);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const status = await fetchBookmarkStatus(props.movieId);
                setBookmarked(status);
            } catch (error) {
                console.log(error);
            }
        };

        fetchStatus();
    }, [props.movieId]);

    const handlePress = async () => {
            const newStatus = !bookmarked;
            setBookmarked(newStatus);
            try {
                await updateBookmark(props.movieId, newStatus, props.movieData as Partial<Movie>);
            } catch (error) {
                console.log(error);
                throw error;
            }
        };
    return (
        <TouchableOpacity onPress={handlePress}>
            <Image source={bookmarked ? (icons.bookmarked) : (icons.save)} className="size-4" />
        </TouchableOpacity>
    )
}
export default Bookmark
