import {
    createSlice
} from '@reduxjs/toolkit'

const animeSlice = createSlice({

    name: 'anime',

    initialState: {
        animes: [],
        loading: false
    },

    reducers: {

        setAnimes(state, action) {
            state.animes = action.payload
        },

        setLoading(state, action) {
            state.loading = action.payload
        }

    }

})

export const {
    setAnimes,
    setLoading
} = animeSlice.actions

export default animeSlice.reducer