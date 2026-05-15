import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';
import type { HomeStackScreenProps } from '../navigation/types';

type Nav = HomeStackScreenProps<'HomeSubscreen2'>['navigation'];

export default function ScreenA3() {
  const navigation = useNavigation<Nav>();
  return (
    <MinimalScreen
      name="ScreenA3 (HomeSubscreen2)"
      actions={[{ label: 'Go back', onPress: () => navigation.goBack() }]}
    />
  );
}
