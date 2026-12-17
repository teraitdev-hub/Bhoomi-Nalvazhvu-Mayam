import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import App from './App';
import { assetUrl } from './config/siteConfig';

const rootStyle = document.documentElement.style;
rootStyle.setProperty('--hero-about-art', `url('${assetUrl('/assets/banners/hero-about-art.jpg')}')`);
rootStyle.setProperty('--hero-crisis-art', `url('${assetUrl('/assets/banners/hero-crisis-art.jpg')}')`);
rootStyle.setProperty('--hero-evm-art', `url('${assetUrl('/assets/banners/hero-evm-art.jpg')}')`);
rootStyle.setProperty('--hero-activities-art', `url('${assetUrl('/assets/banners/hero-activities-art.jpg')}')`);
rootStyle.setProperty('--hero-contact-art', `url('${assetUrl('/assets/banners/hero-contact-art.svg')}')`);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
