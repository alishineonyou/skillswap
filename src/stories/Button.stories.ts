import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { Button } from './Button';
import type { ButtonProps } from './Button';

const meta = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    startIcon: { control: 'text' },
    as: {
      control: 'select',
      options: ['button', 'a'],
    },
    href: { control: 'text' },
  },
  args: {
    onClick: fn(),
    children: 'Button',
    variant: 'primary',
    size: 'medium',
    fullWidth: false,
    disabled: false,
    isLoading: false,
    as: 'button',
  },
} satisfies Meta<ButtonProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
  },
};

export const AsLink: Story = {
  args: {
    as: 'a',
    href: 'https://example.com',
    children: 'Open link',
  },
};
