import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';
import type { HomeStackScreenProps } from '../navigation/types';

type Nav = HomeStackScreenProps<'HomeSubscreen1'>['navigation'];

export default function ScreenA2() {
  const navigation = useNavigation<Nav>();
  return (
    <MinimalScreen
      name="ScreenA2 (HomeSubscreen1)"
      actions={[
        {
          label: 'Go to ScreenA3',
          onPress: () => navigation.navigate('HomeSubscreen2'),
        },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
