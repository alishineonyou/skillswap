import { useState } from 'react';
import { useAvatar } from '@/shared/hooks/useAvatar';
import { Button } from '@/shared/ui';
import refreshIcon from '@/assets/refresh.svg';
import styles from './AvatarUpload.module.css';

export interface AvatarUploadProps {
  /** Email пользователя для генерации DiceBear */
  email: string;
  /** Пол пользователя для генерации */
  gender?: 'male' | 'female' | 'other';
  /** Callback при изменении аватара (передаём seed) */
  onChange: (seed: string | null) => void;
  /** Текущий seed (опционально) */
  value?: string | null;
}

export const AvatarUpload = ({
  email,
  gender = 'other',
  onChange,
  value,
}: AvatarUploadProps) => {
  const [refreshKey, setRefreshKey] = useState(0);

  // Генерируем DiceBear аватар на основе email, пола и ключа обновления
  const avatarUrl = useAvatar({
    email: value || `${email}-${refreshKey}`, // Используем value если есть
    gender,
    size: 200,
  });

  // Генерация нового аватара
  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    // Сохраняем seed для возможности регенерации
    onChange(`avatar-${email}-${Date.now()}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.avatarWrapper}>
        <div className={styles.avatarPreview}>
          <img
            src={avatarUrl}
            alt="Avatar preview"
            className={styles.avatar}
          />
        </div>

        <div className={styles.actions}>
          <Button
            variant="secondary"
            size="small"
            onClick={handleRefresh}
            className={styles.actionButton}
            startIcon={<img src={refreshIcon} alt="" className={styles.icon} />}
          >
            Сгенерировать другой
          </Button>
        </div>
      </div>

      <p className={styles.hint}>
        Аватар генерируется автоматически. Нажимайте «Сгенерировать другой» чтобы изменить.
      </p>
    </div>
  );
};