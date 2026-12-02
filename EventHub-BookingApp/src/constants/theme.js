export const COLORS = {
  primary: '#5669FF',
  primaryDark: '#4A43EC',
  primaryDeep: '#3D56F0',
  primarySoft: '#EEF0FF',
  accentCyan: '#00F8FF',
  accentCyanBg: '#E6FEFF',
  accentCyanText: '#00B8D4',

  title: '#120D26',
  text: '#3C3E56',
  textSecondary: '#747688',
  textMuted: '#9D9898',
  placeholder: '#747688',

  white: '#FFFFFF',
  background: '#FFFFFF',
  surface: '#F7F7FA',
  border: '#E4DFDF',
  divider: '#EFEFEF',

  red: '#EB5757',
  sports: '#F0635A',
  music: '#F59762',
  food: '#29D697',
  art: '#46CDFB',
  others: '#8C62F5',

  shadow: '#505588',
};

export const SHADOWS = {
  card: {
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  button: {
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 6,
  },
  soft: {
    shadowColor: '#2E2E4F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
};

export const CATEGORIES = [
  { id: 'Sports', label: 'Sports', color: COLORS.sports, icon: 'basketball-outline', iconFamily: 'Ionicons' },
  { id: 'Music', label: 'Music', color: COLORS.music, icon: 'musical-notes', iconFamily: 'Ionicons' },
  { id: 'Food', label: 'Food', color: COLORS.food, icon: 'restaurant', iconFamily: 'Ionicons' },
  { id: 'Art', label: 'Art', color: COLORS.art, icon: 'color-palette', iconFamily: 'Ionicons' },
  { id: 'Others', label: 'Others', color: COLORS.others, icon: 'sparkles', iconFamily: 'Ionicons' },
];
