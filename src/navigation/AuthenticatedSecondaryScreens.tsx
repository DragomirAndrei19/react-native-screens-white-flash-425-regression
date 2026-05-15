import * as React from 'react';

import IDs from './IDs';
import { RootStack } from './_Navigators';

import ListDetail from '../screens/ListDetail';
import ImageViewer from '../screens/ImageViewer';
import SettingsSubscreen1 from '../screens/SettingsSubscreen1';
import SettingsSubscreen2 from '../screens/SettingsSubscreen2';

export function renderAuthenticatedSecondaryScreens() {
  return (
    <>
      <RootStack.Screen
        name={IDs.SettingsSubscreen1}
        component={SettingsSubscreen1}
        options={{
          title: 'SettingsSubscreen1',
          headerBackVisible: true,
          headerBackButtonDisplayMode: 'minimal',
          headerBackTitle: 'Settings',
        }}
      />
      <RootStack.Screen
        name={IDs.SettingsSubscreen2}
        component={SettingsSubscreen2}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name={IDs.ListDetail}
        component={ListDetail}
        options={({ route }) => ({
          title: route.params?.title || 'ListDetail',
          headerBackVisible: true,
          headerBackButtonDisplayMode: 'minimal',
          headerBackTitle: 'List',
        })}
      />
      <RootStack.Screen
        name={IDs.ImageViewer}
        component={ImageViewer}
        options={({ route }) => ({
          headerShown: false,
          title: route.params?.title || 'ImageViewer',
        })}
      />
    </>
  );
}
