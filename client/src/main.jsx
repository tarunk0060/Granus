import React from 'react';import {createRoot} from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';import App from './App.jsx';import {CartProvider} from './components/Cart.jsx';import './styles.css';

// Browsers restore the previous scroll offset on reload. Opt out so a refresh
// always starts at the top; route changes handle their own scrolling in App.jsx.
if('scrollRestoration' in window.history)window.history.scrollRestoration='manual';
window.scrollTo(0,0);

createRoot(document.getElementById('root')).render(<BrowserRouter><CartProvider><App/></CartProvider></BrowserRouter>);
