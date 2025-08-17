import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { authStore } from '~/stores/auth';
import TabStack from './TabStack';
import { MainStackParamList, RootStackNavigationProp } from './type';

export default function MainStack() {
  const Stack = createNativeStackNavigator<MainStackParamList>();
  const { isSignedIn } = authStore();
  const navigation = useNavigation<RootStackNavigationProp>();

  useEffect(() => {
    if (!isSignedIn) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'AuthStack', params: { screen: 'LoginScreen' } }],
      });
    }
  }, [isSignedIn, navigation]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TabStack" component={TabStack} />
    </Stack.Navigator>
  );
}
