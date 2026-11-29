import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { TrafficLightsProvider } from './context/TrafficLightsProvider.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <TrafficLightsProvider>
                <App />
            </TrafficLightsProvider>
        </BrowserRouter>
    </StrictMode>
);

