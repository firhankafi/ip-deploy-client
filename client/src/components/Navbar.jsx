import {
    Link,
    useNavigate
} from 'react-router-dom'

import {
    useDispatch,
    useSelector
} from 'react-redux'

import {
    setLogout
} from '../store/slices/authSlice'

import logo from '../assets/logo.png'

export default function Navbar() {

    const navigate = useNavigate()

    const dispatch = useDispatch()

    const { isLogin } = useSelector(
        (state) => state.auth
    )

    function handleLogout() {

        localStorage.removeItem('access_token')

        dispatch(setLogout())

        navigate('/login')

    }

    return (

        <nav
            className="
                bg-black
                text-white
                px-10
                py-5
                flex
                justify-between
                items-center
                sticky
                top-0
                z-50
            "
        >

            <Link
                to="/"
                className="
                    flex
                    items-center
                    gap-3
                "
            >

                <img
                    src={logo}
                    alt="logo"
                    className="w-15"
                />

                <h1
                    className="
                        text-3xl
                        font-black
                        text-purple-500
                    "
                >
                    recoNime
                </h1>

            </Link>

            <div className="flex gap-5 items-center">

                <Link to="/">
                    Home
                </Link>

                {
                    isLogin && (
                        <>
                            <Link to="/recommendation">
                                AI Recommendation
                            </Link>

                            <Link to="/watchlist">
                                Watchlist
                            </Link>

                            <Link to="/history">
                                History
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="
                                    bg-red-500
                                    px-4
                                    py-2
                                    rounded-lg
                                "
                            >
                                Logout
                            </button>
                        </>
                    )
                }

                {
                    !isLogin && (
                        <>
                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>
                        </>
                    )
                }

            </div>

        </nav>

    )

}