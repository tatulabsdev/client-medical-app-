export type AppColors = {
  purple: Record<number, string>;
  coral: Record<number, string>;
  bg: string;
  card: string;
  cardAlt: string;
  navy: string;
  text: string;
  muted: string;
  border: string;
  white: string;
  danger: string;
  success: string;
  warning: string;
  info: string;
  glassBg: string;
  glassBorder: string;
  shine: string;
  overlay: string;
  tabBarBg: string;
  shadow: string;
};

export const lightColors: AppColors = {
  purple: {
    50: '#F4F0FF',
    100: '#E9E1FF',
    200: '#D8C8FF',
    300: '#C0A6FF',
    400: '#A57EFF',
    500: '#7C3AED',
    600: '#6B28DA',
    700: '#5720B5',
    800: '#451890',
    900: '#2E1065',
  },
  coral: {
    50: '#FFF2ED',
    100: '#FFE4DA',
    200: '#FFCDBB',
    300: '#FFB39A',
    500: '#FB7C5C',
    600: '#EA5E3B',
  },
  bg: '#F7F5FD',
  card: '#FFFFFF',
  cardAlt: '#F1ECFF',
  navy: '#170B38',
  text: '#170B38',
  muted: '#565270',
  border: '#E1D8F5',
  white: '#FFFFFF',
  danger: '#EF4444',
  success: '#16A34A',
  warning: '#D97706',
  info: '#0284C7',
  glassBg: 'rgba(255,255,255,0.78)',
  glassBorder: 'rgba(124,58,237,0.22)',
  shine: 'rgba(255,255,255,0.48)',
  overlay: 'rgba(23,11,56,0.45)',
  tabBarBg: 'rgba(255,255,255,0.92)',
  shadow: '#7C3AED',
};

export const darkColors: AppColors = {
  purple: {
    50: '#1E1638',
    100: '#2B1F52',
    200: '#3C2C70',
    300: '#5B43A8',
    400: '#7E5EE8',
    500: '#8B5CF6',
    600: '#A78BFA',
    700: '#C4B5FD',
    800: '#DDD6FE',
    900: '#F3EEFF',
  },
  coral: {
    50: '#2E1713',
    100: '#3E1E17',
    200: '#5C2B20',
    300: '#8C3F2F',
    500: '#FF8768',
    600: '#FF9F86',
  },
  bg: '#0B0817',
  card: '#161127',
  cardAlt: '#1E1736',
  navy: '#F5F1FF',
  text: '#F5F1FF',
  muted: '#B0A8CF',
  border: 'rgba(167,139,250,0.25)',
  white: '#FFFFFF',
  danger: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  info: '#38BDF8',
  glassBg: 'rgba(30,23,54,0.78)',
  glassBorder: 'rgba(196,181,253,0.32)',
  shine: 'rgba(255,255,255,0.16)',
  overlay: 'rgba(0,0,0,0.66)',
  tabBarBg: 'rgba(22,17,39,0.94)',
  shadow: '#000000',
};

export const subjectAccents = [
  '#7C3AED', '#FB7C5C', '#06B6D4', '#10B981', '#F59E0B',
  '#EC4899', '#6366F1', '#14B8A6', '#F472B6', '#3B82F6',
];
