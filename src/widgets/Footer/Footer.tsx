const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: '#f8f9fa',
        borderTop: '1px solid #eaeaea',
        padding: '40px 20px 20px',
        marginTop: 'auto',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '30px' }}>
          SkillSwap
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '40px',
            marginBottom: '40px',
          }}
        >
          <div>
            <h4
              style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '16px' }}
            >
              Навигация
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                О проекте
              </a>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                Все навыки
              </a>
            </div>
          </div>

          <div>
            <h4
              style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '16px' }}
            >
              Информация
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                Контакты
              </a>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                Блог
              </a>
            </div>
          </div>

          <div>
            <h4
              style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '16px' }}
            >
              Правовая информация
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                Политика конфиденциальности
              </a>
              <a href="/" style={{ color: '#666', textDecoration: 'none' }}>
                Пользовательское соглашение
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            textAlign: 'center',
            color: '#999',
            fontSize: '14px',
            paddingTop: '20px',
            borderTop: '1px solid #eaeaea',
          }}
        >
          © SkillSwap — 2025
        </div>
      </div>
    </footer>
  );
};

export default Footer;
