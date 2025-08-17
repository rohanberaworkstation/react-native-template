import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '~/constants/colors';
import RootStack from '~/navigations/RootStack';
import { authStore } from '~/stores/auth';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';
  const subscribeToAuthChanges = authStore(
    state => state.subscribeToAuthChanges,
  );

  const MyDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      ...colors.dark,
    },
  };

  const MyLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      ...colors.light,
    },
  };

  useEffect(() => {
    const subscribe = subscribeToAuthChanges();
    return subscribe;
  }, [subscribeToAuthChanges]);

  return (
    <NavigationContainer theme={isDarkMode ? MyDarkTheme : MyLightTheme}>
      <RootStack />
    </NavigationContainer>
  );
}

export default App;
