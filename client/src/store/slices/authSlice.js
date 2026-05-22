import {
    createSlice
} from '@reduxjs/toolkit'

const authSlice = createSlice({

    name: 'auth',

    initialState: {
        isLogin: !!localStorage.getItem('access_token')
    },

    reducers: {

        setLogin(state) {
            state.isLogin = true
        },

        setLogout(state) {
            state.isLogin = false
        }

    }

})

export const {
    setLogin,
    setLogout
} = authSlice.actions

export default authSlice.reducer