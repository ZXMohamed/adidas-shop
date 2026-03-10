import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import UserProvider from './contexts/userProvider.jsx';

import App from './App.jsx'

import { Provider } from 'react-redux';
import store from './state/store';

import { applyTheme } from './theme/theme.js';

import './locales/i18n.js';

import './styles/style.css';

import 'swiper/css';
import 'swiper/css/navigation';
import "swiper/css/autoplay";

applyTheme();


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={ store }>
      <UserProvider>
        <App />
      </UserProvider>
    </Provider>
  </StrictMode>
)
