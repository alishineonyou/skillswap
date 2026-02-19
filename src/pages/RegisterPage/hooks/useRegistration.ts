// src/pages/RegisterPage/hooks/useRegistration.ts

import { useState, useCallback } from 'react';

// Типы для данных регистрации
export interface RegistrationData {
  // Шаг 1: Основная информация
  email?: string;
  password?: string;
  confirmPassword?: string;
  
  // Шаг 2: Персональные данные
  firstName?: string;
  lastName?: string;
  phone?: string;
  birthDate?: string;
  
  // Шаг 3: Адрес
  country?: string;
  city?: string;
  address?: string;
  postalCode?: string;
  
  // Шаг 4: Дополнительная информация
  agreeToTerms?: boolean;
  newsletter?: boolean;
  
  // Разрешаем любые дополнительные поля
  [key: string]: any;
}

interface UseRegistrationReturn {
  // Текущее состояние
  currentStep: number;
  data: RegistrationData;
  
  // Навигация
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  
  // Управление данными
  updateData: (newData: Partial<RegistrationData>) => void;
  resetData: () => void;
  
  // Валидация (опционально)
  isStepValid: () => boolean;
}

const TOTAL_STEPS = 4; // Общее количество шагов

export const useRegistration = (initialData?: RegistrationData): UseRegistrationReturn => {
  // Состояние текущего шага (начинаем с 1)
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Состояние данных регистрации
  const [data, setData] = useState<RegistrationData>(initialData || {});
  
  // Переход к следующему шагу
  const nextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
  }, []);
  
  // Переход к предыдущему шагу
  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);
  
  // Переход к конкретному шагу
  const goToStep = useCallback((step: number) => {
    const targetStep = Math.max(1, Math.min(step, TOTAL_STEPS));
    setCurrentStep(targetStep);
  }, []);
  
  // Обновление данных (мержит новые данные с существующими)
  const updateData = useCallback((newData: Partial<RegistrationData>) => {
    setData(prevData => ({
      ...prevData,
      ...newData
    }));
  }, []);
  
  // Сброс всех данных
  const resetData = useCallback(() => {
    setData({});
    setCurrentStep(1);
  }, []);
  
  // Простая валидация (можно расширить под конкретные нужды)
  const isStepValid = useCallback((): boolean => {
    switch (currentStep) {
      case 1:
        return !!(data.email && data.password && data.confirmPassword);
      case 2:
        return !!(data.firstName && data.lastName && data.phone);
      case 3:
        return !!(data.country && data.city && data.address);
      case 4:
        return !!data.agreeToTerms;
      default:
        return true;
    }
  }, [currentStep, data]);
  
  return {
    currentStep,
    data,
    nextStep,
    prevStep,
    goToStep,
    updateData,
    resetData,
    isStepValid
  };
};

export default useRegistration;