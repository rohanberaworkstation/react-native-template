import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../utils/responsiveDesigns';

export const widths = {
  auto: 'auto',
  px: horizontalScale(1),
  full: '100%',
  '3xs': horizontalScale(256),
  '2xs': horizontalScale(288),
  xs: horizontalScale(320),
  sm: horizontalScale(384),
  md: horizontalScale(448),
  lg: horizontalScale(512),
  xl: horizontalScale(576),
  '2xl': horizontalScale(672),
  '3xl': horizontalScale(768),
  '4xl': horizontalScale(896),
  '5xl': horizontalScale(1024),
  '6xl': horizontalScale(1152),
  '7xl': horizontalScale(1280),
} as const;

export const heights = {
  auto: 'auto',
  px: verticalScale(1),
  full: '100%',
  '3xs': verticalScale(256),
  '2xs': verticalScale(288),
  xs: verticalScale(320),
  sm: verticalScale(384),
  md: verticalScale(448),
  lg: verticalScale(512),
  xl: verticalScale(576),
  '2xl': verticalScale(672),
  '3xl': verticalScale(768),
  '4xl': verticalScale(896),
  '5xl': verticalScale(1024),
  '6xl': verticalScale(1152),
  '7xl': verticalScale(1280),
};

export const borderRadius = {
  none: 0,
  xs: moderateScale(2),
  sm: moderateScale(4),
  md: moderateScale(6),
  lg: moderateScale(8),
  xl: moderateScale(12),
  '2xl': moderateScale(16),
  '3xl': moderateScale(24),
  '4xl': moderateScale(32),
  half: '50%',
  full: '100%',
} as const;
