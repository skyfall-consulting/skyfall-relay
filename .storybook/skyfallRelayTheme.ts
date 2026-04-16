import { create } from 'storybook/theming/create';

export default create({
  base: 'light',

  // Brand
  brandTitle: 'Skyfall Relay',
  brandUrl: 'https://skyfall.consulting',
  brandImage: '/relay_logo.png',
  brandTarget: '_self',

  // Colors — Relay blue + signal cyan
  colorPrimary: '#2563EB',
  colorSecondary: '#06B6D4',

  // UI chrome — cool mist canvas, crisp cloud borders, graphite text
  appBg: '#F8FAFC',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E2E8F0',
  appBorderRadius: 6,

  // Text
  textColor: '#0F172A',
  textInverseColor: '#F8FAFC',
  textMutedColor: '#64748B',

  // Toolbar
  barTextColor: '#64748B',
  barHoverColor: '#2563EB',
  barSelectedColor: '#0F172A',
  barBg: '#FFFFFF',

  // Inputs
  inputBg: '#FFFFFF',
  inputBorder: '#CBD5E1',
  inputTextColor: '#0F172A',
  inputBorderRadius: 4,

  // Booleans
  booleanBg: '#E2E8F0',
  booleanSelectedBg: '#2563EB',

  // Button
  buttonBg: '#F1F5F9',
  buttonBorder: '#CBD5E1',

  // Grid
  gridCellSize: 12,
});
