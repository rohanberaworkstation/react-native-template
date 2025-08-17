import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '~/screens/main/tabs/home';
import { TabStackParamList } from './type';

export default function TabStack() {
  const Tab = createBottomTabNavigator<TabStackParamList>();
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
    </Tab.Navigator>
  );
}
