import loadingGif from '../assets/loading.svg'

export default function Loading() {

    return (

        <div
            className="
                flex
                justify-center
                items-center
                h-screen
            "
        >

            <img
                src={loadingGif}
                alt="loading"
                className="w-32"
            />

        </div>

    )

}