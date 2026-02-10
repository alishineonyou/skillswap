import styles from './NotFoundPage.module.css';
import illustration from './assets/error 404.svg';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <main className={styles.page}>
      <img
        src={illustration}
        alt="Страница не найдена"
        className={styles.image}
      />
      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.text}>
        К сожалению, эта страница недоступна.
        Вернитесь на главную или попробуйте позже
      </p>
      <div className={styles.actions}>
        <button className={styles.secondary}>
          Сообщить об ошибке
        </button>
        <Link to="/" className={styles.primary}>
          На главную
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage; 