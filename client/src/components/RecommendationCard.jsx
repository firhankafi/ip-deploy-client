export default function RecommendationCard({
    anime
}) {

    return (

        <div
            className="
                bg-gray-800
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:scale-105
                duration-300
                text-white
            "
        >

            <img
                src={anime.imageUrl}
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
                            text-2xl
                            font-black
                            text-purple-400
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
                        {anime.score || 'N/A'}
                    </div>

                </div>

                <div
                    className="
                        bg-gray-700
                        p-4
                        rounded-2xl
                    "
                >

                    <p
                        className="
                            text-gray-200
                            leading-7
                        "
                    >
                        🤖 {anime.reason}
                    </p>

                </div>

            </div>

        </div>

    )

}