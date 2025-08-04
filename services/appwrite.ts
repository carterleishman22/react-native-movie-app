import {Client, Databases, Query, ID} from 'react-native-appwrite'

const db_id = process.env.EXPO_PUBLIC_APPWRITE_DB_ID!;
const collection_id = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)

const db = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
    //call api and check if record has been stored
    //if document there then increase count else it is new search so create new doc in db and make its count 1

    try {
        const result = await db.listDocuments(db_id, collection_id, [Query.equal('searchTerm', query)])

        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];

            await db.updateDocument(db_id, collection_id, existingMovie.$id, {count: existingMovie.count + 1});

        } else {

            await db.createDocument(db_id, collection_id, ID.unique(), {
                searchTerm: query,
                movie_id: movie.id,
                count: 1,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                movieTitle: movie.title,
            })
        }
        console.log(result)
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const updateBookmark = async (movieId: number, isBookmarked: boolean, movieData: Partial<Movie>) => {
    try {
        const result = await db.listDocuments(db_id, collection_id, [Query.equal('movie_id', movieId)])
        if (result.documents.length > 0) {
            const existingMovie = result.documents[0];
            await db.updateDocument(db_id, collection_id, existingMovie.$id,{bookmarked: isBookmarked})
        } else {
            if (!movieData) {
                throw new Error('Missing movieData for new movie');
            }
            await db.createDocument(db_id, collection_id, ID.unique(), {
                searchTerm: 'N/A',
                movie_id: movieId,
                bookmarked: isBookmarked,
                count: 0,
                movieTitle: movieData.title ?? 'Unknown',
                poster_url: movieData.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movieData.poster_path}`
                    : '',
            });
        }

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const fetchBookmarkStatus = async ( movieId: number): Promise<boolean> => {
    try {
        const result = await db.listDocuments(db_id, collection_id, [Query.equal('movie_id', movieId)]);

        if (result.documents.length > 0) {
            return result.documents[0].bookmarked;
        }
        return false;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getBookmarkedMovies = async (): Promise<{movie:BookmarkedMovie[], numberSaved: number }> => {
    try {
        const result = await db.listDocuments(db_id,collection_id,[Query.equal('bookmarked', true)])
        const numberSaved = result.documents.length
        return {movie: result.documents as unknown as BookmarkedMovie[], numberSaved}
    } catch (error) {
        console.log("FAILED", error);
        throw error;
    }
}

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    try {
        const result = await db.listDocuments(db_id, collection_id, [Query.limit(5),Query.orderDesc('count')])
        return result.documents as unknown as TrendingMovie[];
    } catch (error) {
        console.log(error);
        return undefined;
    }
}