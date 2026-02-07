import { Logo } from '@/shared/ui/Logo';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

export const Header = () => {
  return (
    <header
      style={{
        backgroundColor: '#fff',
        borderBottom: '1px solid #eaeaea',
        padding: '16px 20px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          margin: '0 auto',
          gap: '20px',
        }}
      >
        {/* Логотип */}
        <Logo />

        {/* Навигация */}
        <nav style={{ display: 'flex', gap: '20px', flex: 1 }}>
          <a href="/about" style={{ color: '#666', textDecoration: 'none' }}>
            О проекте
          </a>
          <a href="/skills" style={{ color: '#666', textDecoration: 'none' }}>
            Все навыки
          </a>
        </nav>

        {/* Поиск */}
        <div style={{ flex: 1, maxWidth: '300px' }}>
          <Input />
        </div>

        {/* Кнопки авторизации */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button></Button>
          <Button></Button>
        </div>
      </div>
    </header>
  );
};
