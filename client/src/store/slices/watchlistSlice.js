import {
    createSlice
} from '@reduxjs/toolkit'

const watchlistSlice = createSlice({

    name: 'watchlist',

    initialState: {
        watchlists: [],
        loading: false
    },

    reducers: {

        setWatchlists(state, action) {
            state.watchlists = action.payload
        },

        setWatchlistLoading(state, action) {
            state.loading = action.payload
        }

    }

})

export const {
    setWatchlists,
    setWatchlistLoading
} = watchlistSlice.actions

export default watchlistSlice.reducer