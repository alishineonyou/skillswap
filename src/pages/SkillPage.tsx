import { useParams } from 'react-router-dom';

const SkillPage = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Навык #{id}</h1>
      <p>Страница навыка (будет позже)</p>
      <a href="/">← На главную</a>
    </div>
  );
};

export default SkillPage;
