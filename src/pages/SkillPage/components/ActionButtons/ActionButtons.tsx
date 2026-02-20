import React from 'react';

import type { EntityId } from '@/entities/base';
import { Button } from '@/shared/ui/Button';
import { LikeButton } from '@/widgets/SkillCard/components/LikeButton';

import styles from './ActionButtons.module.css';

type ActionButtonsProps = {
  skillId: EntityId;
};

export const ActionButtons: React.FC<ActionButtonsProps> = ({ skillId }) => {
  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      // eslint-disable-next-line no-console
      console.log('Ссылка скопирована:', url);
    } catch {
      window.prompt('Скопируй ссылку:', url);
    }
  };

  const handleMore = () => {
    // eslint-disable-next-line no-console
    console.log('More actions');
  };

  return (
    <div className={styles.root}>
      <LikeButton skillId={skillId} size="md" />

      <Button
        variant="text"
        type="button"
        className={styles.iconButton}
        aria-label="Поделиться"
        onClick={handleShare}
      >
        <svg
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.25 5.75C14.913 5.75 15.5489 5.48661 16.0178 5.01777C16.4866 4.54893 16.75 3.91304 16.75 3.25C16.75 2.58696 16.4866 1.95107 16.0178 1.48223C15.5489 1.01339 14.913 0.75 14.25 0.75C13.587 0.75 12.9511 1.01339 12.4822 1.48223C12.0134 1.95107 11.75 2.58696 11.75 3.25C11.75 3.91304 12.0134 4.54893 12.4822 5.01777C12.9511 5.48661 13.587 5.75 14.25 5.75ZM3.25 12.25C3.91304 12.25 4.54893 11.9866 5.01777 11.5178C5.48661 11.0489 5.75 10.413 5.75 9.75C5.75 9.08696 5.48661 8.45107 5.01777 7.98223C4.54893 7.51339 3.91304 7.25 3.25 7.25C2.58696 7.25 1.95107 7.51339 1.48223 7.98223C1.01339 8.45107 0.75 9.08696 0.75 9.75C0.75 10.413 1.01339 11.0489 1.48223 11.5178C1.95107 11.9866 2.58696 12.25 3.25 12.25Z"
            stroke="#253017"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M11.75 4.53711L5.41999 8.37211M5.41949 11.0316L12.0895 14.9731"
            stroke="#253017"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M14.25 13.75C14.913 13.75 15.5489 14.0134 16.0178 14.4822C16.4866 14.9511 16.75 15.587 16.75 16.25C16.75 16.913 16.4866 17.5489 16.0178 18.0178C15.5489 18.4866 14.913 18.75 14.25 18.75C13.587 18.75 12.9511 18.4866 12.4822 18.0178C12.0134 17.5489 11.75 16.913 11.75 16.25C11.75 15.587 12.0134 14.9511 12.4822 14.4822C12.9511 14.0134 13.587 13.75 14.25 13.75Z"
            stroke="#253017"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </svg>
      </Button>

      <Button
        variant="text"
        type="button"
        className={styles.iconButton}
        aria-label="Ещё"
        onClick={handleMore}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.7907 22H9.2093C4.15814 22 2 19.8419 2 14.7907V9.2093C2 4.15814 4.15814 2 9.2093 2H14.7907C19.8419 2 22 4.15814 22 9.2093V14.7907C22 19.8419 19.8419 22 14.7907 22ZM9.2093 3.39535C4.92093 3.39535 3.39535 4.92093 3.39535 9.2093V14.7907C3.39535 19.0791 4.92093 20.6047 9.2093 20.6047H14.7907C19.0791 20.6047 20.6047 19.0791 20.6047 14.7907V9.2093C20.6047 4.92093 19.0791 3.39535 14.7907 3.39535H9.2093Z"
            fill="#253017"
          />
          <path
            d="M12 12.9308C11.4791 12.9308 11.0698 12.5122 11.0698 12.0005C11.0698 11.4889 11.4884 11.0703 12 11.0703C12.5116 11.0703 12.9302 11.4889 12.9302 12.0005C12.9302 12.5122 12.5209 12.9308 12 12.9308Z"
            fill="#253017"
          />
          <path
            d="M15.7209 12.9308C15.2 12.9308 14.7907 12.5122 14.7907 12.0005C14.7907 11.4889 15.2093 11.0703 15.7209 11.0703C16.2326 11.0703 16.6512 11.4889 16.6512 12.0005C16.6512 12.5122 16.2419 12.9308 15.7209 12.9308Z"
            fill="#253017"
          />
          <path
            d="M8.27906 12.9308C7.75813 12.9308 7.34883 12.5122 7.34883 12.0005C7.34883 11.4889 7.76744 11.0703 8.27906 11.0703C8.79069 11.0703 9.2093 11.4889 9.2093 12.0005C9.2093 12.5122 8.79999 12.9308 8.27906 12.9308Z"
            fill="#253017"
          />
        </svg>
      </Button>
    </div>
  );
};
