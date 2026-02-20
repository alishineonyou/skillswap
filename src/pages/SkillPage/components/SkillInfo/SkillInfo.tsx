import { useMemo } from 'react';

import type { EntityId } from '@/entities/base';
import { useAppSelector } from '@/app/store/hooks';
import { selectSkillWithDetails } from '@/features/skills/selectors';
import { Button, Headline } from '@/shared/ui';
import { ActionButtons } from '../ActionButtons/ActionButtons';

import style from './SkillInfo.module.css';

type SkillInfoProps = {
  skillId: EntityId;
  onExchangeClick: () => void;
};

export const SkillInfo = ({ skillId, onExchangeClick }: SkillInfoProps) => {
  const skillSelector = useMemo(() => selectSkillWithDetails(skillId), [skillId]);
  const skill = useAppSelector(skillSelector);

  if (!skill) return null;

  const category = [skill.category?.name, skill.subcategory?.name].filter(Boolean).join(' / ');

  return (
    <div className={style.content}>
      <div className={style.header}>
        <ActionButtons skillId={skillId} />
      </div>

      <div className={style.body}>
        <div className={style.info}>
          <Headline level={1}>{skill.name}</Headline>
          <p className={style.category}>{category}</p>
          <p className={style.description}>{skill.description}</p>

          <Button variant="primary" size="large" onClick={onExchangeClick}>
            Предложить обмен
          </Button>
        </div>

        {/* галерею подключит другой человек */}
      </div>
    </div>
  );
};