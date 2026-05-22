import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import music from '../assets/anime-music.mp3'

import { useEffect, useRef, useState } from "react"

export default function BaseLayout() {

    const audioRef = useRef(null)

    const [isPlaying, setIsPlaying] = useState(true)

    useEffect(() => {

        audioRef.current.play()

    }, [])

    function toggleMusic() {

        if (isPlaying) {

            audioRef.current.pause()

        } else {

            audioRef.current.play()

        }

        setIsPlaying(!isPlaying)

    }

    return (

        <div className="min-h-screen bg-gray-900">

            <audio
                ref={audioRef}
                loop
            >

                <source
                    src={music}
                    type="audio/mp3"
                />

            </audio>

            <button
                onClick={toggleMusic}
                className="
                    fixed
                    bottom-5
                    right-5
                    z-50
                    w-14
                    h-14
                    rounded-full
                    bg-purple-600
                    hover:bg-purple-500
                    text-white
                    text-xl
                    shadow-lg
                    shadow-purple-500/50
                    transition
                "
            >

                {
                    isPlaying ? '🎵' : '🔇'
                }

            </button>

            <Navbar />

            <Outlet />

        </div>

    )

}