import { Button } from '@/shared/ui';
import { useNavigate } from 'react-router-dom';
import style from './AboutPage.module.css';

export const AboutPage = () => {
  const navigate = useNavigate();
  const handleGoHome = () => {
    navigate('/');
  };
  return (
    <main className={style.content}>
        <h1 className={style.title}>Проект «SkillSwap» — платформа обмена навыками</h1>
        <p className={style.text}>SkillSwap — одностраничное (SPA) приложение, в котором пользователи публикуют навыки двух типов:</p>
        <ul>
            <li>«Учу» — навыки, которыми пользователь готов делиться;</li>
            <li>«Учусь» — навыки, которым пользователь хочет научиться.</li>
        </ul>

        <p className={style.text}>О команде разработчиков добавим позже...</p>
      
      <div className={style.buttons}>
        <Button variant="primary" onClick={handleGoHome}>
          На главную
        </Button>
      </div>
    </main>
  );
};
