import React, { memo } from 'react';
//import styles from './Header.module.css';
import MonkeyPic from './images/Macaca_nigra_self-portrait_large.jpg';

const Home: React.FC = () => {
  return (
    <div>

    <header role="banner">
      <h1>Selfie</h1>
    </header>

    <img src={MonkeyPic} alt="picture of a monkey" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />

    </div>
  );
}

export default Home;
