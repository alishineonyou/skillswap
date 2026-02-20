export const skillImageMap: Record<string, string> = {
  'skill-1.jpg': 'https://dummyimage.com/400x400/1a73e8/ffffff&text=Skill+1',
  'skill-2.jpg': 'https://dummyimage.com/400x400/34a853/ffffff&text=Skill+2',
  'skill-3.jpg': 'https://dummyimage.com/400x400/fbbc04/ffffff&text=Skill+3',
  'skill-4.jpg': 'https://dummyimage.com/400x400/ea4335/ffffff&text=Skill+4',

  // Дефолтное изображение
  default: 'https://dummyimage.com/400x400/9e9e9e/ffffff&text=No+Image',
};

// Функция для получения URL по ключу
export const getSkillImageUrl = (imageKey: string): string => {
  return skillImageMap[imageKey] || skillImageMap.default;
};

// Хелпер для массива ключей
export const getSkillImageUrls = (imageKeys: string[]): string[] => {
  return imageKeys.map((key) => getSkillImageUrl(key));
};
