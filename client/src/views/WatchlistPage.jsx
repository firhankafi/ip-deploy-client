import { useEffect } from 'react'
import Loading from '../components/Loading'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import api from '../api/api'

import WatchlistCard from '../components/WatchlistCard'

import {
    setWatchlists,
    setWatchlistLoading
} from '../store/slices/watchlistSlice'

import {
    showSuccess,
    showError
} from '../helpers/toast'

export default function WatchlistPage() {

    const dispatch = useDispatch()

    const {
        watchlists,
        loading
    } = useSelector(
        (state) => state.watchlist
    )

    async function fetchWatchlists() {

        try {

            dispatch(setWatchlistLoading(true))

            const { data } = await api.get('/watchlists')

            dispatch(setWatchlists(data))

        } catch (error) {

            showError(error.response.data.message)

        } finally {

            dispatch(setWatchlistLoading(false))

        }

    }

    async function handleDelete(id) {

        try {

            await api.delete(`/watchlists/${id}`)

            showSuccess('Watchlist removed')

            fetchWatchlists()

        } catch (error) {

            showError(error.response.data.message)

        }

    }

    useEffect(() => {

        fetchWatchlists()

    }, [])

    if (loading) {

        return (
            <Loading />
        )

    }

    return (

        <div
            className="
                min-h-screen
                bg-gray-900
                text-white
                p-5
                md:p-10
            "
        >

            <h1
                className="
                    text-4xl
                    font-black
                    mb-10
                    text-purple-500
                "
            >
                My Watchlist
            </h1>

            {
                watchlists.length === 0
                ? (

                    <div
                        className="
                            text-center
                            text-gray-400
                            mt-20
                            text-2xl
                        "
                    >

                        No Anime Yet 🍿

                    </div>

                )
                : (

                    <div
                        className="
                            grid
                            grid-cols-2
                            md:grid-cols-4
                            gap-5
                        "
                    >

                        {
                            watchlists.map((anime) => (

                                <WatchlistCard
                                    key={anime.id}
                                    anime={anime}
                                    handleDelete={handleDelete}
                                />

                            ))
                        }

                    </div>

                )
            }

        </div>

    )

}