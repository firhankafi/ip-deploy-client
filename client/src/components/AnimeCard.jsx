import api from '../api/api'

import {
    showSuccess,
    showError
} from '../helpers/toast'

export default function AnimeCard({
    anime
}) {

    async function handleAddWatchlist() {

        try {

            await api.post('/watchlists', {

                animeId: anime.mal_id,
                title: anime.title,
                imageUrl:
                    anime.images.jpg.large_image_url,
                score: anime.score

            })

            showSuccess(
                'Added to watchlist'
            )

        } catch (error) {

            showError(
                error.response.data.message
            )

        }

    }

    return (

        <div
            className="
                bg-gray-800
                rounded-3xl
                overflow-hidden
                shadow-lg
                text-white
                hover:scale-105
                duration-300
            "
        >

            <img
                src={
                    anime.images.jpg.large_image_url
                }

                alt={anime.title}

                className="
                    w-full
                    h-96
                    object-cover
                    object-top
                "
            />

            <div className="p-5">

                <div
                    className="
                        flex
                        justify-between
                        items-start
                        gap-3
                        mb-4
                    "
                >

                    <h1
                        className="
                            text-xl
                            font-black
                            line-clamp-2
                        "
                    >
                        {anime.title}
                    </h1>

                    <div
                        className="
                            bg-yellow-400
                            text-black
                            px-3
                            py-1
                            rounded-full
                            text-sm
                            font-bold
                            whitespace-nowrap
                        "
                    >
                        ⭐ {anime.score}
                    </div>

                </div>

                <button
                    onClick={handleAddWatchlist}

                    className="
                        bg-purple-600
                        hover:bg-purple-700
                        duration-300
                        text-white
                        px-4
                        py-3
                        rounded-2xl
                        w-full
                        font-bold
                    "
                >
                    + Add To Watchlist
                </button>

            </div>

        </div>

    )

}