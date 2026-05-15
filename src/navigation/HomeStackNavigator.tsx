import * as React from 'react';

import IDs from './IDs';
import { HomeStack, getDefaultNestedStackScreenOptions } from './_Navigators';

import ScreenA1 from '../screens/ScreenA1';
import ScreenA2 from '../screens/ScreenA2';
import ScreenA3 from '../screens/ScreenA3';

export default function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={getDefaultNestedStackScreenOptions()}>
      <HomeStack.Screen
        name={IDs.Home}
        component={ScreenA1}
        options={{ title: 'ScreenA1' }}
      />
      <HomeStack.Screen
        name={IDs.HomeSubscreen1}
        component={ScreenA2}
        options={{ title: 'ScreenA2' }}
      />
      <HomeStack.Screen
        name={IDs.HomeSubscreen2}
        component={ScreenA3}
        options={{ title: 'ScreenA3' }}
      />
    </HomeStack.Navigator>
  );
}
