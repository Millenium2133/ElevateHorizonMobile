import { useWindowDimensions } from 'react-native';

const LARGE_SCREEN_WIDTH = 768;

export default function useResponsiveLayout() {
  const { width } = useWindowDimensions();
  return {
    isLargeScreen: width >= LARGE_SCREEN_WIDTH,
  };
}
