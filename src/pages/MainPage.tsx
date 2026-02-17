import { FiltersBar } from '@widgets/FiltersBar';
import styles from './MainPage.module.css';
import { MainContent } from '@widgets/MainContent';

const MainPage = () => {
  return (
    <main className={styles.page}>
      <aside className={styles.filters}>
        <FiltersBar />
      </aside>
      <MainContent />
    </main>
  );
};

export default MainPage;
