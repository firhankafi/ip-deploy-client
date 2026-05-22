import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import api from '../api/api'

import { showSuccess, showError } from '../helpers/toast'

export default function RegisterPage() {

    const navigate = useNavigate()

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    })

    function handleChange(event) {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        })

    }

    async function handleRegister(event) {

        try {

            event.preventDefault()

            await api.post('/register', form)

            showSuccess('Register success')

            navigate('/login')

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
                onSubmit={handleRegister}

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

                    <h1
                        className="
                            text-4xl
                            font-black
                            text-purple-500
                            mb-3
                        "
                    >
                        Create Account
                    </h1>

                    <p className="text-gray-400">

                        Join recoNime today 

                    </p>

                </div>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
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
                    Register
                </button>

                <p
                    className="
                        text-center
                        text-gray-400
                    "
                >

                    Already have an account?

                    <span
                        onClick={() => navigate('/login')}

                        className="
                            text-purple-400
                            cursor-pointer
                            ml-2
                        "
                    >
                        Login
                    </span>

                </p>

            </form>

        </div>

    )

}