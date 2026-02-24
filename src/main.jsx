import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UserProvider from './contexts/userProvider.jsx';

import App from './App.jsx'

import { Provider } from 'react-redux';
import store from './state/store';

import './locales/i18n.js';


import 'swiper/css';
import 'swiper/css/navigation';


import "./styles/style.css"

createRoot(document.getElementById('root')).render(
  <Provider store={ store }>
    <UserProvider>
      <App />
    </UserProvider>
  </Provider>
)
