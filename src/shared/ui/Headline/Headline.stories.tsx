import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { fn } from 'storybook/test';

import { Headline } from '@/shared/ui/Headline';
import type { HeadlineProps } from '@/shared/ui/Headline';
import { Button } from '@/shared/ui/Button';

// Чтобы в Storybook работали var(--font-size-*) и прочие токены
import '@/app/styles/globals.css';

const meta = {
  title: 'Shared/Headline',
  component: Headline,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: [1, 2, 3, 4, 5, 6],
    },
    ariaLabel: { control: 'text' },
    className: { control: 'text' },
    action: { control: false },
  },
  args: {
    level: 2,
    children: 'Заголовок',
  },
} satisfies Meta<HeadlineProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  name: 'Playground',
};

export const AllLevels: Story = {
  name: 'All levels',
  render: () =>
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } }, [
      React.createElement(Headline, { key: 1, level: 1, children: 'Level 1 — Заголовок' }),
      React.createElement(Headline, { key: 2, level: 2, children: 'Level 2 — Заголовок' }),
      React.createElement(Headline, { key: 3, level: 3, children: 'Level 3 — Заголовок' }),
      React.createElement(Headline, { key: 4, level: 4, children: 'Level 4 — Заголовок' }),
      React.createElement(Headline, { key: 5, level: 5, children: 'Level 5 — Заголовок' }),
      React.createElement(Headline, { key: 6, level: 6, children: 'Level 6 — Заголовок' }),
    ]),
};

export const SectionHeaderExample: Story = {
  name: 'Section header example',
  parameters: { layout: 'fullscreen' },
  render: () =>
    React.createElement(
      'div',
      { style: { padding: 24, maxWidth: 1200, margin: '0 auto' } },
      React.createElement(Headline, {
        level: 1,
        children: 'Популярное',
        action: React.createElement(Button, {
          variant: 'tertiary',
          onClick: fn(),
          children: 'Смотреть все →',
        }),
      })
    ),
};

export const CardTitleExample: Story = {
  name: 'Card title example',
  args: {
    level: 1,
    children: 'Игра на барабанах',
  },
};

export const WithAriaLabel: Story = {
  name: 'With aria-label',
  args: {
    level: 2,
    ariaLabel: 'Заголовок секции фильтров',
    children: 'Фильтры',
  },
};
