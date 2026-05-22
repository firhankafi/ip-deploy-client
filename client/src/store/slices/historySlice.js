import {
    createSlice
} from '@reduxjs/toolkit'

const historySlice = createSlice({

    name: 'history',

    initialState: {
        histories: [],
        loading: false
    },

    reducers: {

        setHistories(state, action) {
            state.histories = action.payload
        },

        setHistoryLoading(state, action) {
            state.loading = action.payload
        }

    }

})

export const {
    setHistories,
    setHistoryLoading
} = historySlice.actions

export default historySlice.reducer