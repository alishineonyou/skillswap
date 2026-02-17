import { useState } from 'react';
import styles from './SkillGallery.module.css';

interface SkillGalleryProps {
  images: string[]; // массив имён файлов изображений
}

const MAX_VISIBLE_THUMBNAILS = 3; // максимальное количество отображаемых миниатюр

const SkillGallery: React.FC<SkillGalleryProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Если изображений нет, показываем заглушку
  if (!images || images.length === 0) {
    return (
      <div className={styles.gallery}>
        <div className={styles.mainImage}>
          <img src="/images/placeholder.jpg" alt="Нет изображения" />
        </div>
      </div>
    );
  }

  const currentImage = images[currentIndex];
  
  // Определяем, какие миниатюры показывать
  const getVisibleThumbnails = () => {
    if (images.length <= MAX_VISIBLE_THUMBNAILS) {
      return images;
    }
    
    // Показываем первые MAX_VISIBLE_THUMBNAILS - 1 миниатюр и последнюю
    const visibleCount = MAX_VISIBLE_THUMBNAILS - 1;
    const lastIndex = images.length - 1;
    
    return images.slice(0, visibleCount).concat(images[lastIndex]);
  };

  const visibleThumbnails = getVisibleThumbnails();
  const remainingCount = images.length - MAX_VISIBLE_THUMBNAILS;

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  //  оригинальный индекс для клика по миниатюре
  const getOriginalIndex = (thumbnailIndex: number) => {
    if (images.length <= MAX_VISIBLE_THUMBNAILS) {
      return thumbnailIndex;
    }
    
    // Если это последняя миниатюра (счет с 0)
    if (thumbnailIndex === MAX_VISIBLE_THUMBNAILS - 1) {
      return images.length - 1;
    }
    
    return thumbnailIndex;
  };

  return (
    <div className={styles.gallery}>
      {/* Основное изображение */}
      <div className={styles.mainImageContainer}>
        <img
          src={`/images/skills/${currentImage}`}
          alt={`Изображение навыка ${currentIndex + 1}`}
          className={styles.mainImage}
        />
      </div>

      {/* Вертикальный ряд миниатюр */}
      <div className={styles.thumbnails}>
        {visibleThumbnails.map((image, index) => {
          const originalIndex = getOriginalIndex(index);
          const isLastWithRemaining = 
            images.length > MAX_VISIBLE_THUMBNAILS && 
            index === MAX_VISIBLE_THUMBNAILS - 1;

          return (
            <button
              key={index}
              className={`${styles.thumbnail} ${originalIndex === currentIndex ? styles.selected : ''}`}
              onClick={() => handleThumbnailClick(originalIndex)}
              aria-label={`Выбрать изображение ${originalIndex + 1}`}
            >
              <div className={styles.thumbnailWrapper}>
                <img 
                  src={`/images/skills/${image}`} 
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