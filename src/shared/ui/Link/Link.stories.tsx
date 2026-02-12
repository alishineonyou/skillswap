import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import { Link } from './Link';

// чтобы работали токены
import '@/app/styles/globals.css';

const meta: Meta<typeof Link> = {
  title: 'Shared/Link',
  component: Link,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'text'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    underline: { control: 'select', options: ['always', 'hover', 'never'] },
    target: { control: 'select', options: ['_self', '_blank'] },
    ariaLabel: { control: 'text' },
    className: { control: 'text' },
    activeClassName: { control: 'text' },
    to: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'Перейти в профиль',
    to: '/profile',
    variant: 'primary',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

/* обязательные stories */

export const PrimaryInternalLink: Story = {
  name: 'Primary internal link',
};

export const SecondaryInternalLink: Story = {
  name: 'Secondary internal link',
  args: {
    variant: 'secondary',
    children: 'Настройки',
    to: '/settings',
  },
};

export const TextInternalLink: Story = {
  name: 'Text internal link',
  args: {
    variant: 'text',
    children: 'Политика конфиденциальности',
    to: '/privacy',
  },
};

export const DifferentSizes: Story = {
  name: 'Different sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Link to="/a" size="sm">
        Size sm
      </Link>
      <Link to="/b" size="md">
        Size md
      </Link>
      <Link to="/c" size="lg">
        Size lg
      </Link>
    </div>
  ),
};

export const UnderlineVariants: Story = {
  name: 'Underline variants',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Link to="/u1" underline="always">
        Underline always
      </Link>
      <Link to="/u2" underline="hover">
        Underline hover
      </Link>
      <Link to="/u3" underline="never">
        Underline never
      </Link>
    </div>
  ),
};

export const ActiveInternalLink: Story = {
  render: () => (
    <Link to="." activeClassName="is-active">
      Активная страница
    </Link>
  ),
};


export const LinkInTextContext: Story = {
  name: 'Link in text context',
  render: () => (
    <p style={{ maxWidth: 420, color: 'var(--text-color)' }}>
      Это обычный текст, а вот{' '}
      <Link to="/docs" variant="text">
        ссылка внутри текста
      </Link>{' '}
      ведёт на документацию.
    </p>
  ),
};
