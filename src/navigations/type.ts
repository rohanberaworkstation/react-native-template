import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Tab stack
export type TabStackParamList = {
  HomeScreen: undefined;
  ProfileScreen: undefined;
};

// Main stack
export type MainStackParamList = {
  TabStack: NavigatorScreenParams<TabStackParamList>;
};

// Auth stack
export type AuthStackParamList = {
  SignUpScreen: undefined;
  SignInScreen: undefined;
};

// Root stack
export type RootStackParamList = {
  MainStack: NavigatorScreenParams<MainStackParamList>;
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
};

// Typed Root navigation
export type RootStackNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

// Typed Main navigation
export type MainStackNavigationProp =
  NativeStackNavigationProp<MainStackParamList>;

// Typed Tab navigation
export type TabStackNavigationProp = BottomTabNavigationProp<TabStackParamList>;
