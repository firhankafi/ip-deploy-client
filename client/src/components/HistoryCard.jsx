import api from '../api/api'

import {
    showSuccess,
    showError
} from '../helpers/toast'

export default function HistoryCard({
    history
}) {

    const recommendations = JSON.parse(
        history.result
    )

    async function handleAddWatchlist(anime) {

        try {

            await api.post('/watchlists', {

                animeId: anime.animeId || 0,
                title: anime.title,
                imageUrl: anime.imageUrl,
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
                shadow-lg
                p-6
                text-white
            "
        >

            <h1
                className="
                    text-2xl
                    font-black
                    mb-3
                    text-purple-400
                "
            >
                Prompt
            </h1>

            <p
                className="
                    mb-8
                    text-gray-300
                    leading-7
                "
            >
                {history.prompt}
            </p>

            <h1
                className="
                    text-2xl
                    font-black
                    mb-5
                    text-purple-400
                "
            >
                AI Recommendations
            </h1>

            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-5
                "
            >

                {
                    recommendations.map((anime) => (

                        <div
                            key={anime.title}

                            className="
                                bg-gray-700
                                rounded-3xl
                                overflow-hidden
                                shadow
                            "
                        >

                            <img
                                src={anime.imageUrl}
                                alt={anime.title}

                                className="
                                    w-full
                                    h-80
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

                                <p
                                    className="
                                        text-sm
                                        text-gray-300
                                        leading-7
                                        mb-5
                                    "
                                >
                                    🤖 {anime.reason}
                                </p>

                                <button
                                    onClick={() =>
                                        handleAddWatchlist(anime)
                                    }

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

                    ))
                }

            </div>

        </div>

    )

}