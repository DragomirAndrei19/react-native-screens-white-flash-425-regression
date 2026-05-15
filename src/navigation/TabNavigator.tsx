import * as React from 'react';

import IDs from './IDs';
import { Tab, getTabScreenOptions } from './_Navigators';

import HomeStackNavigator from './HomeStackNavigator';
import SettingsStackNavigator from './SettingsStackNavigator';
import ListStackNavigator from './ListStackNavigator';

export default function TabNavigator() {
  return (
    <Tab.Navigator
      backBehavior="history"
      initialRouteName={IDs.ListTab}
      screenOptions={getTabScreenOptions()}>
      <Tab.Screen
        name={IDs.HomeTab}
        component={HomeStackNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name={IDs.ListTab}
        component={ListStackNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'List',
        }}
      />
      <Tab.Screen
        name={IDs.SettingsTab}
        component={SettingsStackNavigator}
        options={{
          headerShown: false,
          tabBarLabel: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}
