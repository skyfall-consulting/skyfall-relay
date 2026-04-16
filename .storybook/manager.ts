import { addons } from 'storybook/manager-api';
import skyfallRelayTheme from './skyfallRelayTheme';

addons.setConfig({
  theme: skyfallRelayTheme,
  sidebar: {
    showRoots: true,
  },
  toolbar: {
    title: { hidden: false },
    zoom: { hidden: false },
    eject: { hidden: false },
    copy: { hidden: false },
    fullscreen: { hidden: false },
  },
});
