import { useEffect } from 'react'

import {
    Navigate
} from 'react-router-dom'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import api from '../api/api'

import Loading from '../components/Loading'
import HistoryCard from '../components/HistoryCard'

import {
    setHistories,
    setHistoryLoading
} from '../store/slices/historySlice'

import {
    showError
} from '../helpers/toast'

export default function HistoryPage() {

    const token = localStorage.getItem(
        'access_token'
    )

    if (!token) {

        return <Navigate to="/login" />

    }

    const dispatch = useDispatch()

    const {
        histories,
        loading
    } = useSelector(
        (state) => state.history
    )

    async function fetchHistories() {

        try {

            dispatch(setHistoryLoading(true))

            const { data } = await api.get(
                '/recommendation/history'
            )

            dispatch(setHistories(data))

        } catch (error) {

            showError(error.response.data.message)

        } finally {

            dispatch(setHistoryLoading(false))

        }

    }

    useEffect(() => {

        fetchHistories()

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

            <div
                className="
                    max-w-6xl
                    mx-auto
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
                    Recommendation History
                </h1>

                <div
                    className="
                        flex
                        flex-col
                        gap-6
                    "
                >

                    {
                        histories.map((history) => (

                            <HistoryCard
                                key={history.id}
                                history={history}
                            />

                        ))
                    }

                </div>

            </div>

        </div>

    )

}