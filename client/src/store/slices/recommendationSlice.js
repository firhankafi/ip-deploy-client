import {
    createSlice
} from '@reduxjs/toolkit'

const recommendationSlice = createSlice({

    name: 'recommendation',

    initialState: {
        recommendations: [],
        loading: false
    },

    reducers: {

        setRecommendations(state, action) {
            state.recommendations = action.payload
        },

        setRecommendationLoading(state, action) {
            state.loading = action.payload
        }

    }

})

export const {
    setRecommendations,
    setRecommendationLoading
} = recommendationSlice.actions

export default recommendationSlice.reducer