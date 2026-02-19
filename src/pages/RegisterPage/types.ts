export interface StepOneData {
  email: string;
  password: string;
}

export interface StepTwoData {
  avatar?: File;
  name: string;
  dateOfBirth?: string;
  gender?: string;
  cityId?: number;
  skillInterests: Array<{ categoryId: number; subcategoryIds: number[] }>;
}

export interface StepThreeData {
  teachSkill: {
    name: string;
    categoryId: number;
    subcategoryId: number;
    description: string;
    images: File[];
  };
}
export interface RegistrationStepsData extends StepOneData, StepTwoData, StepThreeData {}

export interface StepProps {
  data: RegistrationStepsData;
  onUpdate: (data: RegistrationStepsData) => void;
  onNext?: () => void;
  onBack?: () => void;
}
