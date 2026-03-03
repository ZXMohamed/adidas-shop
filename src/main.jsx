import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

import { Provider } from 'react-redux';
import store from './state/store';

import './locales/i18n.js';

// import 'bootstrap/dist/css/bootstrap.min.css';
applyTheme();

import "./styles/style.css";

import 'swiper/css';
import 'swiper/css/navigation';
import { applyTheme } from './theme/theme.js';
import UserProvider from './contexts/userProvider.jsx';

// import "./styles/screens.css"
// import "./styles/index.css"
// import "./styles/store.css"
// import "./styles/view.css"
// import "./styles/signup.css"
// import "./styles/saves.css"
// import "./styles/range.css"

createRoot(document.getElementById('root')).render(
  <Provider store={ store }>
    <UserProvider>
      <App />
    </UserProvider>
  </Provider>,
)
