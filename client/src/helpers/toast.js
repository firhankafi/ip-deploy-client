import Toastify from 'toastify-js'

import 'toastify-js/src/toastify.css'

export function showSuccess(message) {

    Toastify({
        text: message,
        duration: 3000,
        gravity: 'top',
        position: 'right',
        style: {
            background: 'green'
        }
    }).showToast()

}

export function showError(message) {

    Toastify({
        text: message,
        duration: 3000,
        gravity: 'top',
        position: 'right',
        style: {
            background: 'red'
        }
    }).showToast()

}