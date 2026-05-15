import * as React from 'react';

import IDs from './IDs';
import { ListStack, getDefaultNestedStackScreenOptions } from './_Navigators';

import ScreenB1 from '../screens/ScreenB1';

export default function ListStackNavigator() {
  return (
    <ListStack.Navigator screenOptions={getDefaultNestedStackScreenOptions()}>
      <ListStack.Screen
        name={IDs.ListMain}
        component={ScreenB1}
        options={{ title: 'ScreenB1' }}
      />
    </ListStack.Navigator>
  );
}
