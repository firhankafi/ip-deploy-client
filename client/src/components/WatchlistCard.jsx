import { useState, useEffect } from "react"
import api from "../api/api"
import { showSuccess, showError } from "../helpers/toast"

export default function WatchlistCard({
    anime,
    handleDelete,
    onUpdate
}) {

    const [status, setStatus] = useState(anime.status || "watching")
    const [loading, setLoading] = useState(false)

    async function updateStatus(newStatus) {
        try {
            setLoading(true)

            await api.patch(`/watchlists/${anime.id}/status`, {
                status: newStatus
            })

            setStatus(newStatus)

            showSuccess("Status updated")

            if (onUpdate) onUpdate()

        } catch (error) {
            showError(error.response?.data?.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-white rounded-xl shadow overflow-hidden">

            <img
                src={anime.imageUrl}
                alt={anime.title}
                className="w-full h-72 object-cover"
            />

            <div className="p-4 text-black">

                <h1 className="text-xl font-bold mb-2">
                    {anime.title}
                </h1>

                <p className="text-yellow-500 mb-2">
                    ⭐ {anime.score}
                </p>

                {/* DELETE */}
                <button
                    onClick={() => handleDelete(anime.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg w-full"
                >
                    Remove
                </button>

            </div>
        </div>
    )
}