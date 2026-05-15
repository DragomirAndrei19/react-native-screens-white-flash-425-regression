import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import type { NativeBottomTabNavigationOptions } from '@react-navigation/bottom-tabs/unstable';

import IDs from './IDs';
import { theme, FONTSIZES, CustomFontFamily } from './theme';
import type {
  HomeStackParamList,
  ListStackParamList,
  RootStackParamList,
  SettingsStackParamList,
  TabParamList,
} from './types';

export const RootStack = createNativeStackNavigator<RootStackParamList>();
export const HomeStack = createNativeStackNavigator<HomeStackParamList>();
export const SettingsStack =
  createNativeStackNavigator<SettingsStackParamList>();
export const ListStack = createNativeStackNavigator<ListStackParamList>();
export const Tab = createNativeBottomTabNavigator<TabParamList>();

export const getRootStackScreenOptions = () => ({
  headerTitleAlign: 'center' as const,
  headerStyle: {
    backgroundColor: theme.colors.primary,
  },
  headerTintColor: theme.colors.white,
  headerTitleStyle: {
    fontSize: FONTSIZES.large,
    fontWeight: '700' as const,
    fontFamily: CustomFontFamily,
  },
  contentStyle: {
    backgroundColor: theme.colors.background,
  },
});

export const getDefaultNestedStackScreenOptions = () => ({
  headerBackVisible: false,
  animation: 'none' as const,
  headerStyle: {
    backgroundColor: theme.colors.primary,
  },
  headerTitleAlign: 'center' as const,
  headerTintColor: theme.colors.textPrimary,
  headerTitleStyle: {
    fontSize: FONTSIZES.large,
    fontWeight: '700' as const,
    fontFamily: CustomFontFamily,
    color: theme.colors.white,
  },
  contentStyle: {
    backgroundColor: theme.colors.background,
  },
});

type TabRoute = RouteProp<TabParamList, keyof TabParamList>;

export const transparentStyleForBottomNavigator = {
  backgroundColor: theme.colors.background,
  borderTopWidth: 0,
  elevation: 0,
  shadowColor: 'transparent',
  shadowOpacity: 0,
};

export const getTabScreenOptions =
  () =>
  ({ route }: { route: TabRoute }): NativeBottomTabNavigationOptions => {
    const focusedRouteName = getFocusedRouteNameFromRoute(route);

    const shouldDimHomeTab =
      route.name === IDs.HomeTab &&
      focusedRouteName !== IDs.Home &&
      focusedRouteName !== undefined;

    return {
      popToTopOnBlur: true,
      tabBarStyle: transparentStyleForBottomNavigator,
      tabBarBlurEffect: 'none',
      headerTitleAlign: 'center' as const,
      headerTitleStyle: {
        color: theme.colors.white,
        fontFamily: CustomFontFamily,
        fontSize: FONTSIZES.large,
        fontWeight: '700' as const,
      },
      headerStyle: {
        backgroundColor: theme.colors.primary,
      },
      headerTintColor: theme.colors.textPrimary,
      tabBarActiveTintColor: shouldDimHomeTab
        ? theme.colors.invertedBackground
        : theme.colors.primaryHover,
      tabBarInactiveTintColor: theme.colors.invertedBackground,
      tabBarActiveIndicatorColor: theme.colors.primaryLight,
      tabBarActiveIndicatorEnabled: true,
      tabBarRippleColor: theme.colors.primaryLight,
      tabBarLabelVisibilityMode: 'labeled' as const,
      tabBarLabelStyle: {
        fontSize: FONTSIZES.small,
        fontFamily: CustomFontFamily,
        fontWeight: '600' as const,
      },
    };
  };
