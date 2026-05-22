import React from 'react'
import ReactDOM from 'react-dom/client'

import {
  BrowserRouter
} from 'react-router-dom'

import {
  Provider
} from 'react-redux'

import {
  GoogleOAuthProvider
} from '@react-oauth/google'

import App from './App'

import { store } from './store'

import './index.css'
import 'toastify-js/src/toastify.css'

ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>

    <GoogleOAuthProvider
      clientId="139959994019-kgnl9t159dam0c6skd5ttmns5v1r4uph.apps.googleusercontent.com"
    >

      <Provider store={store}>

        <BrowserRouter>

          <App />

        </BrowserRouter>

      </Provider>

    </GoogleOAuthProvider>

  </React.StrictMode>

)