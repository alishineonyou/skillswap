const DB_BASE_PATH = '/db';

export const getDbJsonUrl = (fileName: string): string => `${DB_BASE_PATH}/${fileName}.json`;
