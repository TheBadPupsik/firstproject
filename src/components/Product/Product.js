import styles from './Product.module.css';

const Product = () => (
  <div className={styles.containerStyle} >
    <div className={styles.cardStyle}>
      <img src="./pistolet.jpg" alt="pisolet" className={styles.imageStyle} />
      <h3>Shadow Systems кал. 9*19</h3>
      <p>Цена: 500$</p>
      <button className={styles.buttonStyle}>Купить</button>
    </div>

    <div className={styles.cardStyle}>
      <img src="./drobovik.jpg" alt="drobovik" className={styles.imageStyle} />
      <h3>Sabatti Forest 12/76 - 308Win</h3>
      <p>Цена: 100$</p>
      <button className={styles.buttonStyle}>Купить</button>
    </div>
  </div>
);

export default Product;
