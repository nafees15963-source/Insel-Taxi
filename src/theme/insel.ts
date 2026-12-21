import { defineTheme } from '@astryxdesign/core/theme';

/** Verbindet die Astryx-Formularfelder mit den Farben und der Schrift dieser Website. */
export const colorModes = ['light'];
export const inselTheme = defineTheme({
  name: 'insel',
  typography: {
    scale: { base: 17, ratio: 1.2 },
    body: { family: 'Golos Text Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: 'Golos Text Variable', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
  },
  radius: { base: 5, multiplier: 1 },
  components: {
    'text-input': { base: { paddingInline: '14px' } },
    'date-input': { base: { paddingInline: '14px' } },
    'time-input': { base: { paddingInline: '14px' } },
    'text-area': { base: { paddingInline: '14px' } },
    'segmented-control-item': {
      selected: {
        backgroundColor: 'var(--color-land)',
        color: 'var(--color-ink)',
        fontWeight: '700',
      },
    },
    selector: { base: { paddingInline: '14px' } },
  },
  tokens: {
    '--color-accent': 'var(--color-water)',
    '--color-on-accent': 'var(--color-paper)',
    '--color-background-body': 'var(--color-paper)',
    '--color-background-surface': 'var(--color-paper)',
    '--color-background-card': 'var(--color-paper)',
    '--color-background-muted': 'var(--color-paper-2)',
    '--color-text-primary': 'var(--color-ink)',
    '--color-text-secondary': 'var(--color-ink-2)',
    '--color-text-accent': 'var(--color-ink)',
    '--color-border': 'var(--color-rule)',
    '--color-border-emphasized': 'var(--color-ink-2)',
    '--color-border-control': 'var(--color-ink-2)',
    '--color-error': 'var(--color-fehler)',
    '--color-accent-muted': 'transparent',
    '--color-neutral': 'var(--color-paper-2)',
    '--color-icon-primary': 'var(--color-ink)',
    '--color-icon-secondary': 'var(--color-ink-2)',
    '--color-icon-accent': 'var(--color-ink)',
    '--focus-outline-color': 'var(--color-ink)',
    '--size-element-lg': '64px',
  },
});
