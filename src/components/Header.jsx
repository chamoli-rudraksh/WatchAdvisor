import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header} style={{ justifyContent: 'center' }}>
      <Link to="/" className={styles.logo}>
        WATCH ADVISOR
      </Link>
    </header>
  );
};

export default Header;
