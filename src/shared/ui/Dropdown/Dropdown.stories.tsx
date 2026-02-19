import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';
import { useState } from 'react';
// import '../../../app/styles/globals.css';

const meta = {
  title: 'Shared/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Выпадающий список с поддержкой одиночного и множественного выбора',
      },
    },
  },
  argTypes: {
    mode: {
      control: 'radio',
      options: ['single', 'multiple'],
      description: 'Режим выбора',
    },
    placeholder: {
      control: 'text',
      description: 'Текст-подсказка',
    },
    error: {
      control: 'text',
      description: 'Текст ошибки',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключен ли дропдаун',
    },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

// Пример данных для категорий навыков
const skillCategories = [
  { value: 'business', label: 'Бизнес и карьера' },
  { value: 'creative', label: 'Творчество и искусство' },
  { value: 'languages', label: 'Иностранные языки' },
  { value: 'education', label: 'Образование и развитие' },
  { value: 'home', label: 'Дом и уют' },
  { value: 'health', label: 'Здоровье и лайфстайл' },
];

// Базовый дропдаун(пустой)
export const Default: Story = {
  args: {
    options: skillCategories,
    placeholder: 'Выберите категорию',
    label: 'Категория навыка, которому хотите научиться',
  },
};

// С выбранным значением (одиночный выбор)
export const SingleWithValue: Story = {
  args: {
    options: skillCategories,
    mode: 'single',
    value: ['creative'],
    label: 'С выбранным значением',
    title: 'Выбрано: 1',
  },
};

// Множественный выбор
export const Multiple: Story = {
  args: {
    options: skillCategories,
    mode: 'multiple',
    value: ['business', 'languages'],
    label: 'Множественный выбор',
    title: 'Выбрано: 2',
  },
  parameters: {
    docs: {
      description: {
        story: 'Режим множественного выбора с чекбоксами',
      },
    },
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    options: skillCategories,
    placeholder: 'Выберите категорию',
    label: 'Категория навыка, которому хотите научиться',
    error: 'Поле обязательно для заполнения',
    helperText: 'Выберите хотя бы одну категорию',
  },
};

// Все состояния в одной истории для удобства просмотра
export const AllStates = {
  render: () => (
    <div style={{ 
  display: 'flex', 
  flexDirection: 'column', 
  gap: '24px', 
  width: '320px' }}>
    {/* Базовый дропдаун(пустой) */}
    <Dropdown 
    options={skillCategories} 
    placeholder="Выберите категорию" 
    label="Категория навыка, которому хотите научиться" />

    {/* С выбранным значением (одиночный выбор) */}
    <Dropdown
      options={skillCategories}
      mode="single"
      value={['creative']}
      label="С выбранным значением"
      title="Выбрано: 1"
    />

    {/* Множественный выбор */}
    <Dropdown
      options={skillCategories}
      mode="multiple"
      value={['business', 'languages']}
      label="Множественный выбор"
      title="Выбрано: 2"
    />

    {/* С ошибкой */}
    <Dropdown
      options={skillCategories}
      placeholder="Выберите категорию"
      label="С ошибкой"
      error="Поле обязательно для заполнения"
      helperText="Выберите хотя бы одну категорию"
    />
  </div>
),
};

// Интерактивный пример с состоянием
export const Interactive = {
  render: () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div style={{ width: '320px' }}>
      <Dropdown
        options={skillCategories}
        mode="multiple"
        value={selected}
        onChange={setSelected}
        label="Категория навыка, которому хотите научиться"
        placeholder="Выберите категории"
        helperText={`Выбрано: ${selected.length}`}
      />
    </div>
  );
},
};