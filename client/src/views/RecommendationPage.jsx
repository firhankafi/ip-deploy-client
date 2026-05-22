import { useState } from 'react'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import api from '../api/api'

import RecommendationCard from '../components/RecommendationCard'

import {
    setRecommendations,
    setRecommendationLoading
} from '../store/slices/recommendationSlice'

import {
    showError
} from '../helpers/toast'

export default function RecommendationPage() {

    const dispatch = useDispatch()

    const {
        recommendations,
        loading
    } = useSelector(
        (state) => state.recommendation
    )

    const [prompt, setPrompt] = useState('')

    async function generateRecommendation(event) {

        try {

            event.preventDefault()

            dispatch(setRecommendationLoading(true))

            const { data } = await api.post(
                '/recommendation',
                {
                    prompt
                }
            )

            dispatch(setRecommendations(data))

        } catch (error) {

            showError(error.response.data.message)

        } finally {

            dispatch(setRecommendationLoading(false))

        }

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

            <div
                className="
                    max-w-5xl
                    mx-auto
                "
            >

                <h1
                    className="
                        text-4xl
                        font-black
                        mb-3
                        text-purple-500
                    "
                >
                    AI Recommendation
                </h1>

                <p
                    className="
                        text-gray-400
                        mb-10
                    "
                >
                    Ask AI for your next anime 🍿
                </p>

                <form
                    onSubmit={generateRecommendation}

                    className="
                        flex
                        flex-col
                        gap-5
                        mb-10
                    "
                >

                    <textarea
                        value={prompt}

                        onChange={(event) => {
                            setPrompt(event.target.value)
                        }}

                        placeholder="
Example:
I want dark fantasy anime
with amazing plot twist
                        "

                        className="
                            bg-gray-800
                            p-5
                            rounded-2xl
                            h-40
                            outline-none
                        "
                    />

                    <button
                        type="submit"

                        className="
                            bg-purple-600
                            hover:bg-purple-700
                            duration-300
                            py-4
                            rounded-2xl
                            font-bold
                        "
                    >
                        Generate Recommendation
                    </button>

                </form>

                {
                    loading && (

                        <div
                            className="
                                text-center
                                text-purple-400
                                text-2xl
                                mb-10
                            "
                        >

                            AI is thinking... 🤖

                        </div>

                    )
                }

                {
                    recommendations.length > 0 && (

                        <div
                            className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                gap-5
                            "
                        >

                            {
                                recommendations.map(
                                    (anime, index) => (

                                        <RecommendationCard
                                            key={index}
                                            anime={anime}
                                        />

                                    )
                                )
                            }

                        </div>

                    )
                }

            </div>

        </div>

    )

}