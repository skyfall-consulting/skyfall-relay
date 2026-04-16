import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Portal } from './Portal';

const meta: Meta<typeof Portal> = {
  title: 'Core/Utils/Portal',
  component: Portal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Portal>;

export const Default: Story = {
  render: () => {
    const [show, setShow] = useState(false);
    return (
      <div style={{ fontFamily: 'var(--relay-font-family-sans)', fontSize: 14 }}>
        <button
          onClick={() => setShow((v) => !v)}
          style={{
            padding: '8px 16px',
            borderRadius: 8,
            border: '1px solid var(--relay-color-border-default)',
            background: 'var(--relay-color-surface-default)',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          {show ? 'Hide' : 'Show'} Portal Content
        </button>
        {show && (
          <Portal>
            <div
              style={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                padding: '12px 20px',
                background: 'var(--relay-color-neutral-900)',
                color: 'white',
                borderRadius: 8,
                boxShadow: 'var(--relay-shadow-lg)',
                fontFamily: 'var(--relay-font-family-sans)',
                fontSize: 14,
                zIndex: 9999,
              }}
            >
              This is rendered via Portal at document.body
            </div>
          </Portal>
        )}
      </div>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ fontFamily: 'var(--relay-font-family-sans)', fontSize: 14, padding: 16, border: '2px dashed var(--relay-color-border-default)', borderRadius: 8 }}>
      <p>Portal is disabled — content renders inline:</p>
      <Portal disabled>
        <div style={{ marginTop: 8, padding: 12, background: 'var(--relay-color-surface-subtle)', borderRadius: 6 }}>
          This content renders inline (no portal)
        </div>
      </Portal>
    </div>
  ),
};
