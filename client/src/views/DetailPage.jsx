import { useEffect } from 'react'
import Loading from '../components/Loading'

import {
    useParams
} from 'react-router-dom'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import api from '../api/api'

import {
    setAnimeDetail,
    setDetailLoading
} from '../store/slices/detailSlice'

import {
    showSuccess,
    showError
} from '../helpers/toast'

export default function DetailPage() {

    const { id } = useParams()

    const dispatch = useDispatch()

    const { anime, loading } = useSelector(
        (state) => state.detail
    )

    async function fetchDetail() {

        try {

            dispatch(setDetailLoading(true))

            const { data } = await api.get(`/anime/${id}`)

            dispatch(setAnimeDetail(data))

        } catch (error) {

            console.log(error)

        } finally {

            dispatch(setDetailLoading(false))

        }

    }

    async function addWatchlist() {

        try {

            await api.post('/watchlists', {

                animeId: anime.mal_id,
                title: anime.title,
                imageUrl: anime.images.jpg.large_image_url,
                score: anime.score

            })

            showSuccess('Added to watchlist')

        } catch (error) {

            showError(error.response.data.message)

        }

    }

    useEffect(() => {

        fetchDetail()

    }, [])

    if (loading || !anime) {

        return (
            <Loading />
        )

    }

    return (

        <div
            className="
                p-10
                max-w-6xl
                mx-auto
            "
        >

            <div
                className="
                    grid
                    md:grid-cols-2
                    gap-10
                "
            >

                <img
                    src={anime.images.jpg.large_image_url}
                    alt={anime.title}
                    className="
                        rounded-xl
                        w-full
                    "
                />

                <div>

                    <h1
                        className="
                            text-4xl
                            font-bold
                            mb-5
                        "
                    >
                        {anime.title}
                    </h1>

                    <p
                        className="
                            text-yellow-500
                            text-xl
                            mb-5
                        "
                    >
                        ⭐ {anime.score}
                    </p>

                    <div className="flex gap-2 flex-wrap mb-5">

                        {
                            anime.genres.map((genre) => (

                                <span
                                    key={genre.mal_id}
                                    className="
                                        bg-blue-500
                                        text-white
                                        px-3
                                        py-1
                                        rounded-full
                                    "
                                >
                                    {genre.name}
                                </span>

                            ))
                        }

                    </div>

                    <p
                        className="
                            text-gray-700
                            leading-7
                        "
                    >
                        {anime.synopsis}
                    </p>

                    <button
                        onClick={addWatchlist}
                        className="
                            mt-5
                            bg-red-500
                            text-white
                            px-5
                            py-2
                            rounded-lg
                        "
                    >
                        Add Watchlist
                    </button>

                </div>

            </div>

        </div>

    )

}