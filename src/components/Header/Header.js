import styles from './Header.module.css';

const Header = () => (
  <header className={styles.headerStyle}>
    <img className={styles.ImgSize} src="./logo.png" alt="Logo"></img>
    <h1 className={styles.titleStyle} id={styles.font}>Gun Shop</h1>
    <nav className={styles.navStyle}>
      <div className={styles.menuContainerStyle}>
        <h3 className={styles.menuTitleStyle} id={styles.font}>Menu</h3>
        <nav className={styles.linksStyle}>
          <a href="" className={styles.linkStyle}>Main</a>
          <a href="" className={styles.linkStyle}>Help</a>
          <a href="" className={styles.linkStyle}>QAF</a>
        </nav>
      </div>
    </nav>
  </header>
);

export default Header;
