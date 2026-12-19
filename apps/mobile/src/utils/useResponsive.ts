import { useWindowDimensions } from 'react-native';

export function useResponsive() {
  const { width } = useWindowDimensions();
  return {
    width,
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isDesktop: width >= 1024,
    quickCols: width < 640 ? 3 : width < 1024 ? 4 : 6,
    subjectCols: width < 720 ? 1 : width < 1100 ? 2 : 3,
    postCols: width < 900 ? 1 : 2,
    hallCols: width < 640 ? 2 : width < 1024 ? 3 : 4,
    planCols: width < 900 ? 1 : 3,
  };
}
