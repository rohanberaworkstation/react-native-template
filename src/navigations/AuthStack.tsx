import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import SignInScreen from '~/screens/auth/signIn';
import SignUpScreen from '~/screens/auth/signUp';
import { authStore } from '~/stores/auth';
import { AuthStackParamList, RootStackNavigationProp } from './type';

export default function AuthStack() {
  const Stack = createNativeStackNavigator<AuthStackParamList>();
  const { isSignedIn } = authStore();
  const navigation = useNavigation<RootStackNavigationProp>();

  useEffect(() => {
    if (isSignedIn) {
      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'MainStack',
            params: {
              screen: 'TabStack',
              params: { screen: 'HomeScreen' },
            },
          },
        ],
      });
    }
  }, [isSignedIn, navigation]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SignInScreen" component={SignInScreen} />
      <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
    </Stack.Navigator>
  );
}
