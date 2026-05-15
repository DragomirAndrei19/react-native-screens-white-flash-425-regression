import * as React from 'react';

import IDs from './IDs';
import {
  SettingsStack,
  getDefaultNestedStackScreenOptions,
} from './_Navigators';

import ScreenC1 from '../screens/ScreenC1';

export default function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator
      screenOptions={getDefaultNestedStackScreenOptions()}>
      <SettingsStack.Screen
        name={IDs.SettingsMain}
        component={ScreenC1}
        options={{ title: 'ScreenC1' }}
      />
    </SettingsStack.Navigator>
  );
}
