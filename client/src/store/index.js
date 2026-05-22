import {
    configureStore
} from '@reduxjs/toolkit'

import authReducer from './slices/authSlice'
import animeReducer from './slices/animeSlice'
import detailReducer from './slices/detailSlice'
import watchlistReducer from './slices/watchlistSlice'
import recommendationReducer from './slices/recommendationSlice'
import historyReducer from './slices/historySlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        anime: animeReducer,
        detail: detailReducer,
        recommendation: recommendationReducer,
        watchlist: watchlistReducer,
        history: historyReducer
    }
})