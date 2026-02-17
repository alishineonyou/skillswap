import { useAppSelector } from '@/app/store/hooks';
import { selectSkillWithDetails } from '@/features/skills/selectors';
import { Button, Headline } from '@/shared/ui';
import { LikeButton } from '@/widgets/SkillCard/components/LikeButton';
import { useMemo } from 'react';
import style from './SkillInfo.module.css';

export const SkillInfo = ({ skillId }: { skillId: number }) => {
  const skillSelector = useMemo(() => selectSkillWithDetails(skillId), [skillId]);
  const skill = useAppSelector(skillSelector);

  const handleRequestSwap = () => {
    //Предложение обмена
  };
  if (!skill) {
    return null;
  }
  const category = [skill.category?.name, skill.subcategory?.name].filter(Boolean).join(' / ');

  return (
    <div className={style.content}>
      <div className={style.icon}>
        <LikeButton skillId={skill.id} count={skill.likes.length} size="sm" />
      </div>
      <div className={style.info}>
        <Headline level={1}>{skill.name}</Headline>
        <p className={style.category}>{category}</p>
        <p className={style.description}>{skill.description}</p>
        <Button variant="primary" size="large" onClick={handleRequestSwap}>
          Предложить обмен
        </Button>
      </div>
    </div>
  );
};
