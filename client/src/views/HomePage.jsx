import { useEffect, useState } from 'react'

import Loading from '../components/Loading'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import api from '../api/api'

import AnimeCard from '../components/AnimeCard'

import {
    setAnimes,
    setLoading
} from '../store/slices/animeSlice'

export default function HomePage() {

    const dispatch = useDispatch()

    const [search, setSearch] = useState('')
    const [page, setPage] = useState(1)

    const {
        animes,
        loading
    } = useSelector(
        (state) => state.anime
    )

    async function fetchAnime() {

        try {

            dispatch(setLoading(true))

            const endpoint = search
                ? `/anime/search?q=${search}&page=${page}`
                : `/anime?page=${page}`

            const { data } = await api.get(
                endpoint
            )

            dispatch(setAnimes(data))

        } catch (error) {

            console.log(error)

        } finally {

            dispatch(setLoading(false))

        }

    }

    function handleSearch(event) {

        event.preventDefault()

        setPage(1)

        fetchAnime()

    }

    useEffect(() => {

        fetchAnime()

    }, [page])

    if (loading) {

        return (
            <Loading />
        )

    }

    return (

        <div className="p-5 md:p-10 bg-gray-900 min-h-screen">

            <div
                className="
                    bg-gradient-to-r
                    from-purple-700
                    to-indigo-700
                    rounded-3xl
                    p-10
                    text-white
                    mb-10
                "
            >

                <h1
                    className="
                        text-4xl
                        md:text-5xl
                        font-black
                        mb-5
                    "
                >
                    Discover Your New Anime Here
                </h1>

                <p
                    className="
                        text-lg
                        max-w-2xl
                        text-gray-200
                    "
                >
                    Get personalized anime
                    recommendations powered by AI.
                </p>

            </div>

            <form
                onSubmit={handleSearch}

                className="
                    flex
                    gap-3
                    mb-10
                "
            >

                <input
                    type="text"

                    placeholder="Search anime..."

                    value={search}

                    onChange={(event) => {
                        setSearch(event.target.value)
                    }}

                    className="
                        w-full
                        p-4
                        rounded-2xl
                        bg-gray-800
                        text-white
                        border
                        border-gray-700
                        outline-none
                    "
                />

                <button
                    className="
                        bg-purple-600
                        hover:bg-purple-700
                        duration-300
                        text-white
                        px-8
                        rounded-2xl
                        font-bold
                    "
                >
                    Search
                </button>

            </form>

            <h1
                className="
                    text-4xl
                    font-black
                    mb-10
                    text-white
                "
            >
                Top Anime
            </h1>

            <div
                className="
                    grid
                    grid-cols-2
                    md:grid-cols-4
                    gap-5
                "
            >

                {
                    animes.map((anime) => (

                        <AnimeCard
                            key={anime.mal_id}
                            anime={anime}
                        />

                    ))
                }

            </div>

            {
                animes.length === 0 && (

                    <div
                        className="
                            text-center
                            text-white
                            text-2xl
                            mt-20
                        "
                    >

                        Anime not found 🔍

                    </div>

                )
            }

            <div
                className="
                    flex
                    justify-center
                    items-center
                    gap-5
                    mt-14
                "
            >

                <button
                    disabled={page === 1}

                    onClick={() => {
                        setPage(page - 1)
                    }}

                    className="
                        bg-gray-700
                        hover:bg-gray-600
                        duration-300
                        text-white
                        px-6
                        py-3
                        rounded-2xl
                        disabled:opacity-50
                    "
                >
                    Previous
                </button>

                <div
                    className="
                        text-white
                        font-bold
                        text-lg
                    "
                >
                    Page {page}
                </div>

                <button
                    onClick={() => {
                        setPage(page + 1)
                    }}

                    className="
                        bg-purple-600
                        hover:bg-purple-700
                        duration-300
                        text-white
                        px-6
                        py-3
                        rounded-2xl
                        font-bold
                    "
                >
                    Next
                </button>

            </div>

        </div>

    )

}