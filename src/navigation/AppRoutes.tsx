import * as React from 'react';
import { View, StyleSheet } from 'react-native';

import {
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';

import TabNavigator from './TabNavigator';
import IDs from './IDs';
import { renderAuthenticatedSecondaryScreens } from './AuthenticatedSecondaryScreens';
import { RootStack, getRootStackScreenOptions } from './_Navigators';
import AuthScreen from '../screens/AuthScreen';
import { theme } from './theme';

export default function AppRoutes() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(true);

  const navigationTheme = {
    ...DefaultTheme,
    dark: false,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.primary,
      text: theme.colors.white,
      border: theme.colors.border,
    },
  };

  return (
    <View style={styles.container}>
      <NavigationContainer theme={navigationTheme}>
        <RootStack.Navigator screenOptions={getRootStackScreenOptions()}>
          {!isAuthenticated ? (
            <RootStack.Screen
              name={IDs.Login}
              options={{ headerShown: false }}>
              {() => <AuthScreen onLogin={() => setIsAuthenticated(true)} />}
            </RootStack.Screen>
          ) : (
            <RootStack.Group>
              <RootStack.Screen
                name={IDs.AuthenticatedTabs}
                component={TabNavigator}
                options={{ headerShown: false }}
              />
              {renderAuthenticatedSecondaryScreens()}
            </RootStack.Group>
          )}
        </RootStack.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
