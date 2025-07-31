import {useEffect, useState} from "react";


const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch= true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await fetchFunction();

            setData(result);
        }
        catch (error) {
            setError(error instanceof Error ? error: new Error('An error occurred.'));
        } finally {
            setLoading(false);
        }
    }

    const reset = () => {
        setData(null);
        setLoading(false);
        setError(null);
    }

    //useEffect is called when you want to do something as soon as your component loads
    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []);

    return {data, loading, error, refetch: fetchData, reset};
}

export default useFetch;