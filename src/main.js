import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()
app.use(router)
app.use(pinia)
app.mount('#app')

// import { initializeApp } from 'firebase/app'

// const firebaseConfig = {
//   apiKey: 'AIzaSyD7....YOUR_API_KEY_HERE....',
//   authDomain: 'your-project-id.firebaseapp.com',
//   projectId: 'your-project-id',
//   storageBucket: 'your-project-id.appspot.com',
//   messagingSenderId: '1234567890',
//   appId: '1:1234567890:web:abcdef123456',
// }

// initializeApp(firebaseConfig)
// export default app

// Import the functions you need from the SDKs you need

import { initializeApp } from 'firebase/app'

import { getAnalytics } from 'firebase/analytics'

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: 'AIzaSyDppnX1smp_K1l323qxfSnqziWytozv9ds',

  authDomain: 'flowbite-login-2520a.firebaseapp.com',

  projectId: 'flowbite-login-2520a',

  storageBucket: 'flowbite-login-2520a.firebasestorage.app',

  messagingSenderId: '963633167711',

  appId: '1:963633167711:web:a79b32054db32c3427caea',

  measurementId: 'G-0HV12KSDZB',
}

// Initialize Firebase
initializeApp(firebaseConfig)
