import { TextStyle } from 'react-native';
import { moderateScale } from './responsiveDesigns';

const fontSizes = {
  xs: moderateScale(12),
  sm: moderateScale(14),
  base: moderateScale(16),
  lg: moderateScale(18),
  xl: moderateScale(20),
  '2xl': moderateScale(24),
  '3xl': moderateScale(30),
  '4xl': moderateScale(36),
  '5xl': moderateScale(48),
  '6xl': moderateScale(60),
  '7xl': moderateScale(72),
  '8xl': moderateScale(96),
  '9xl': moderateScale(128),
};

const lineHeights = {
  xs: moderateScale(16),
  sm: moderateScale(18),
  base: moderateScale(24),
  lg: moderateScale(28),
  xl: moderateScale(28),
  '2xl': moderateScale(32),
  '3xl': moderateScale(36),
  '4xl': moderateScale(40),
  '5xl': moderateScale(48),
  '6xl': moderateScale(60),
  '7xl': moderateScale(72),
  '8xl': moderateScale(96),
  '9xl': moderateScale(128),
};

const fontWeights = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
};

export type FontSizeKey = keyof typeof fontSizes;
export type LineHeightKey = keyof typeof lineHeights;
export type FontWeightKey = keyof typeof fontWeights;

export type FontStyleProps = {
  fontSize: FontSizeKey;
  lineHeight?: LineHeightKey;
  fontWeight?: FontWeightKey;
};

/**
 * Utility to generate a TextStyle object for font styling.
 *
 * @param fontSize - Key of `fontSizes`.
 * @param lineHeight - Key of `lineHeights`. Defaults to same key as `fontSize` if not provided.
 * @param fontWeight - Key of `fontWeights`. Defaults to "normal".
 *
 * @returns A React Native TextStyle object.
 *
 * @example
 * ```ts
 * const titleStyle = fontStyle({
 *   fontSize: "lg",
 *   lineHeight: "lg",
 *   fontWeight: "bold",
 * });
 * ```
 */
export default function fontStyle({
  fontSize,
  lineHeight,
  fontWeight = 'normal',
}: FontStyleProps): TextStyle {
  const size = fontSizes[fontSize];
  const height = lineHeight ? lineHeights[lineHeight] : lineHeights[fontSize];
  const weight = fontWeights[fontWeight] as TextStyle['fontWeight'];

  return { fontSize: size, lineHeight: height, fontWeight: weight };
}
