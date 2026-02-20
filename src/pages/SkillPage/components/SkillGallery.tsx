import { useState } from 'react';
import { getSkillImageUrls } from '../../../shared/assets/skill-images';
import styles from './SkillGallery.module.css';

interface SkillGalleryProps {
  images: string[]; // массив ключей изображений
}

const MAX_VISIBLE_THUMBNAILS = 3;

const SkillGallery: React.FC<SkillGalleryProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Резолвим URL из ключей
  const imageUrls = getSkillImageUrls(images);

  if (!images || images.length === 0) {
    return (
      <div className={styles.gallery}>
        <div className={styles.mainImageContainer}>
          <img src="/images/placeholder.jpg" alt="Нет изображения" />
        </div>
      </div>
    );
  }

  const getVisibleThumbnails = () => {
    if (imageUrls.length <= MAX_VISIBLE_THUMBNAILS) {
      return imageUrls;
    }

    // Берем первые (MAX_VISIBLE_THUMBNAILS - 1) изображений
    const firstFew = imageUrls.slice(0, MAX_VISIBLE_THUMBNAILS - 1);

    return [...firstFew, imageUrls[imageUrls.length - 1]];
  };

  const visibleThumbnails = getVisibleThumbnails();

  // Количество скрытых изображений (без учета последнего)
  const remainingCount = imageUrls.length - (MAX_VISIBLE_THUMBNAILS - 1) - 1;

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  const getOriginalIndex = (thumbnailIndex: number): number => {
    if (imageUrls.length <= MAX_VISIBLE_THUMBNAILS) {
      return thumbnailIndex;
    }

    // Если это последняя миниатюра (счет с 0)
    if (thumbnailIndex === MAX_VISIBLE_THUMBNAILS - 1) {
      return imageUrls.length - 1; // ← ВОЗВРАЩАЕМ ПОСЛЕДНИЙ ИНДЕКС
    }

    return thumbnailIndex;
  };

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageContainer}>
        <img
          src={imageUrls[currentIndex]}
          alt={`Изображение навыка ${currentIndex + 1}`}
          className={styles.mainImage}
        />
      </div>

      <div className={styles.thumbnails}>
        {visibleThumbnails.map((imageUrl, index) => {
          const originalIndex = getOriginalIndex(index);
          const isLastWithRemaining =
            imageUrls.length > MAX_VISIBLE_THUMBNAILS && index === MAX_VISIBLE_THUMBNAILS - 1;

          return (
            <button
              key={`${originalIndex}-${index}`}
              className={`${styles.thumbnail} ${originalIndex === currentIndex ? styles.selected : ''}`}
              onClick={() => handleThumbnailClick(originalIndex)}
            >
              <div className={styles.thumbnailWrapper}>
                <img
                  src={imageUrl}
                  alt={`Миниатюра ${originalIndex + 1}`}
                  className={styles.thumbnailImage}
                />
                {isLastWithRemaining && (
                  <div className={styles.remainingOverlay}>
                    <span className={styles.remainingCount}>+{remainingCount}</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SkillGallery;
