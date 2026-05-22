import { useState } from 'react'

import { useDispatch } from 'react-redux'

import { useNavigate } from 'react-router-dom'

import api from '../api/api'

import { setLogin } from '../store/slices/authSlice'

import { showSuccess, showError } from '../helpers/toast'
import { GoogleLogin } from '@react-oauth/google'
import logo from '../assets/logo.png'

export default function LoginPage() {

    const dispatch = useDispatch()

    const navigate = useNavigate()

    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    function handleChange(event) {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        })

    }

    async function handleLogin(event) {

        try {

            event.preventDefault()

            const { data } = await api.post('/login', form)

            localStorage.setItem(
                'access_token',
                data.access_token
            )

            dispatch(setLogin())

            showSuccess('Login success')

            navigate('/')

        } catch (error) {

            showError(error.response.data.message)

        }

    }

    async function handleGoogleLogin(credentialResponse) {

        try {

            const google_token = credentialResponse.credential

            const { data } = await api.post('/google-login', {
                google_token
            })

            localStorage.setItem(
                'access_token',
                data.access_token
            )

            dispatch(setLogin())

            showSuccess('Google login success')

            navigate('/')

        } catch (error) {

            showError(error.response.data.message)

        }

    }

    return (

        <div
            className="
                min-h-screen
                bg-gray-900
                flex
                justify-center
                items-center
                px-5
            "
        >

            <form
                onSubmit={handleLogin}

                className="
                    bg-gray-800
                    p-10
                    rounded-3xl
                    w-full
                    max-w-md
                    shadow-2xl
                    flex
                    flex-col
                    gap-5
                "
            >

                <div className="text-center">
                    <img
                        src={logo}
                        alt="logo"

                        className="
                            w-28
                            mx-auto
                            mb-5
                        "
                    />

                    <h1
                        className="
                            text-4xl
                            font-black
                            text-purple-500
                            mb-3
                        "
                    >
                        recoNime
                    </h1>

                    <p className="text-gray-400">

                        Welcome back anime lover 🍿

                    </p>

                </div>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}

                    className="
                        bg-gray-700
                        text-white
                        p-3
                        rounded-xl
                        outline-none
                    "
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}

                    className="
                        bg-gray-700
                        text-white
                        p-3
                        rounded-xl
                        outline-none
                    "
                />

                <button
                    type="submit"
                    className="
                        bg-purple-600
                        hover:bg-purple-700
                        duration-300
                        text-white
                        p-3
                        rounded-xl
                        font-bold
                    "
                >
                    Login
                </button>

                <div className="flex justify-center">

                    <GoogleLogin
                        onSuccess={handleGoogleLogin}

                        onError={() => {

                            showError(
                                'Google Login Failed'
                            )

                        }}
                    />

                </div>

                <p
                    className="
                        text-center
                        text-gray-400
                    "
                >

                    Don't have an account?

                    <span
                        onClick={() => navigate('/register')}

                        className="
                            text-purple-400
                            cursor-pointer
                            ml-2
                        "
                    >
                        Register
                    </span>

                </p>

            </form>

        </div>

    )

}