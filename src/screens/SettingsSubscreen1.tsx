import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';

export default function SettingsSubscreen1() {
  const navigation = useNavigation();
  return (
    <MinimalScreen
      name="SettingsSubscreen1"
      actions={[{ label: 'Go back', onPress: () => navigation.goBack() }]}
    />
  );
}
