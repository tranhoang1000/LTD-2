export const lightColors = {
  background: '#F7F6FC',
  surface: '#FFFFFF',
  surfaceAlt: '#F5F5F5',
  ink: '#120D26',
  muted: '#747688',
  primary: '#5669FF',
  primarySoft: '#EEF0FF',
  accent: '#FFB84D',
  line: '#EBE8F3',
  danger: '#F0635A',
  dangerSoft: '#FFF0EF',
  success: '#29D697',
  inviteBg: '#D1E6FF',
};

export const darkColors = {
  background: '#111322',
  surface: '#1C1F33',
  surfaceAlt: '#262A42',
  ink: '#F5F6FA',
  muted: '#A3A8C3',
  primary: '#6C7BFF',
  primarySoft: '#252B4D',
  accent: '#FFB84D',
  line: '#2B304A',
  danger: '#FF766E',
  dangerSoft: '#3A2026',
  success: '#29D697',
  inviteBg: '#1F2B4D',
};

export const colors = lightColors;

export const getThemeColors = (isDarkMode) => (isDarkMode ? darkColors : lightColors);

export const radii = { small: 12, medium: 16, large: 22 };
