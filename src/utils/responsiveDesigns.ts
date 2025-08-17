import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const guildelineWidth = 360;
const guildelineHeight = 620;

export function horizontalScale(size: number) {
  return (screenWidth / guildelineWidth) * size;
}

export function verticalScale(size: number) {
  return (screenHeight / guildelineHeight) * size;
}

export function moderateScale(size: number, factor = 0.5) {
  return size + (horizontalScale(size) - size) * factor;
}
