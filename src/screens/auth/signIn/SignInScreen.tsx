import { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '~/constants/colors';
import useThemeColors from '~/hooks/useThemeColors';
import fontStyle from '~/utils/fontStyle';
import { horizontalScale } from '~/utils/responsiveDesigns';

export default function SignInScreen() {
  const colors = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.text}>Hello Native</Text>
    </SafeAreaView>
  );
}

function getStyles(colors: Colors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: horizontalScale(10),
    },
    text: {
      color: colors.text,
      ...fontStyle({ fontSize: 'sm', fontWeight: 'normal' }),
    },
  });
}
