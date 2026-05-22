import {
    createSlice
} from '@reduxjs/toolkit'

const detailSlice = createSlice({

    name: 'detail',

    initialState: {
        anime: null,
        loading: false
    },

    reducers: {

        setAnimeDetail(state, action) {
            state.anime = action.payload
        },

        setDetailLoading(state, action) {
            state.loading = action.payload
        }

    }

})

export const {
    setAnimeDetail,
    setDetailLoading
} = detailSlice.actions

export default detailSlice.reducer