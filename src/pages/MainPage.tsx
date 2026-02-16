import { SkillInfo } from '@/pages/SkillPage/components/SkillInfo/SkillInfo';

const MainPage = () => {
  return (
    <div>
      <h1>Главная страница SkillSwap</h1>
      <p>Здесь будет каталог навыков</p>
      <SkillInfo skillId={1} />
      <div style={{ marginTop: '20px' }}>
        <p>Ссылки для тестирования роутинга:</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <a href="/about">О проекте</a>
          <a href="/login">Вход</a>
          <a href="/register">Регистрация</a>
          <a href="/profile">Профиль</a>
          <a href="/skill/1">Навык #1</a>
          <a href="/favorites">Избранное</a>
          <a href="/not-found">404 страница</a>
          <a href="/server-error">500 страница</a>
        </div>
      </div>
    </div>
  );
};

export default MainPage;