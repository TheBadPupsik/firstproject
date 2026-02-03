import styles from './Category.module.css';

const Category = () => (
  <div id={styles.font} className={styles.LeftSide}>
    <h2>Категории</h2>
    <ul>
      <li><a href="#" id={styles.font} className={styles.decoration} >Пистолеты</a></li>
      <li><a href="#" id={styles.font} className={styles.decoration} >Винтовки</a></li>
      <li><a href="#" id={styles.font} className={styles.decoration} >Амуниция</a></li>
    </ul>
  </div>
);

export default Category;
