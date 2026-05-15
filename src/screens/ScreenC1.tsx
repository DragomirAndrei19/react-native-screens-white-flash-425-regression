import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';
import type { SettingsStackScreenProps } from '../navigation/types';

type Nav = SettingsStackScreenProps<'SettingsMain'>['navigation'];

export default function ScreenC1() {
  const navigation = useNavigation<Nav>();
  return (
    <MinimalScreen
      name="ScreenC1 (SettingsMain)"
      actions={[
        {
          label: 'Open SettingsSubscreen1',
          onPress: () => navigation.navigate('SettingsSubscreen1'),
        },
        {
          label: 'Open SettingsSubscreen2',
          onPress: () => navigation.navigate('SettingsSubscreen2'),
        },
      ]}
    />
  );
}
