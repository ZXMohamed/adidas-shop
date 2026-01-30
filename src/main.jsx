import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

import { Provider } from 'react-redux';
import store from './state/store';

import './locales/i18n.js';

import './styles/style.css';

import 'swiper/css';
import 'swiper/css/navigation';
import "swiper/css/autoplay";

import { applyTheme } from './theme/theme.js';

applyTheme();

createRoot(document.getElementById('root')).render(
  <Provider store={ store }>
    <App />
  </Provider>
)
