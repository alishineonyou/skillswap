import { useState } from 'react';
import { useAvatar } from '@/shared/hooks/useAvatar';
import { Button } from '@/shared/ui';
import { AvatarGenerateIcon } from '@/shared/ui/icons/AvatarGenerateIcon';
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
  /** Режим отображения компонента */
  variant?: 'default' | 'iconOnly';
  /** Размер превью аватара (в px) */
  avatarSize?: number;
}

export const AvatarUpload = ({
  email,
  gender = 'other',
  onChange,
  value,
  variant = 'default',
  avatarSize,
}: AvatarUploadProps) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const previewSize = avatarSize ?? (variant === 'iconOnly' ? 244 : 120);
  const fallbackSeed = `avatar-${email}-${refreshKey}`;
  const normalizedSeed = typeof value === 'string' && value.trim().length > 0 ? value : null;

  // Генерируем DiceBear аватар: приоритет у сохраненного seed, иначе fallback
  const avatarUrl = useAvatar({
    email,
    avatarSeed: normalizedSeed ?? fallbackSeed,
    gender,
    size: previewSize,
  });

  // Генерация нового аватара
  const handleRefresh = () => {
    setRefreshKey((prev) => {
      const next = prev + 1;
      onChange(`avatar-${email}-${Date.now()}-${next}`);
      return next;
    });
  };

  if (variant === 'iconOnly') {
    return (
      <div className={[styles.container, styles.containerIconOnly].join(' ')}>
        <div
          className={styles.iconOnlyAvatarPreview}
          style={{ width: previewSize, height: previewSize }}
        >
          <img src={avatarUrl} alt="Avatar preview" className={styles.avatar} />

          <button
            type="button"
            className={styles.iconOnlyActionButton}
            aria-label="Сменить аватар"
            onClick={handleRefresh}
          >
            <AvatarGenerateIcon className={styles.iconOnlyActionIcon} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.avatarWrapper}>
        <div className={styles.avatarPreview} style={{ width: previewSize, height: previewSize }}>
          <img src={avatarUrl} alt="Avatar preview" className={styles.avatar} />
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
