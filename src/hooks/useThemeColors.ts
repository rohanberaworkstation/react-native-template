import { useTheme } from '@react-navigation/native';
import { Colors } from '~/constants/colors';

export default function useThemeColors() {
  return useTheme().colors as unknown as Colors;
}
