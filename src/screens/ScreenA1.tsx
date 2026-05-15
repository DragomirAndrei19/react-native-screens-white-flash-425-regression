import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';
import type { HomeStackScreenProps } from '../navigation/types';

type Nav = HomeStackScreenProps<'Home'>['navigation'];

export default function ScreenA1() {
  const navigation = useNavigation<Nav>();
  return (
    <MinimalScreen
      name="ScreenA1 (Home)"
      actions={[
        {
          label: 'Go to ScreenA2',
          onPress: () => navigation.navigate('HomeSubscreen1'),
        },
        {
          label: 'Go to ScreenA3',
          onPress: () => navigation.navigate('HomeSubscreen2'),
        },
      ]}
    />
  );
}
