// theme.d.ts
import '@react-navigation/native';
import type { Colors } from '~/constants/colors';

declare module '@react-navigation/native' {
  export interface Theme {
    colors: Colors;
  }
}
