import { useParams } from 'react-router-dom';
import SkillGallery from './components/SkillGallery';
import skillsData from '../../../public/db/skills.json'; // исправить! Города загружаются через API-слой и Redux thunk

const SkillPage = () => {
  const { id } = useParams<{ id: string }>();
  const skillId = Number(id);

  // Находим навык по id
  const skill = skillsData.find((s) => s.id === skillId);

  if (!skill) {
    return (
      <div>
        <h1>Навык не найден</h1>
        <a href="/">← На главную</a>
      </div>
    );
  }

  return (
    <div className="skill-page">
      {/* Левая колонка с информацией о пользователе (будет добавлена позже) */}
      {/* <UserSidebar userId={skill.userId} /> */}

      {/* Центральная часть с галереей и описанием */}
      <div className="skill-content">
        <SkillGallery images={skill.images} />

        {/* Правая колонка с информацией о навыке (будет добавлена позже) */}
        {/* <SkillInfo skill={skill} /> */}
      </div>

      {/* Блок похожих навыков (будет добавлен позже) */}
      {/* <SimilarSkills categoryId={skill.subcategoryId} /> */}

      <a href="/">← На главную</a>
    </div>
  );
};
export default SkillPage;
