import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';

export default function SettingsSubscreen2() {
  const navigation = useNavigation();
  return (
    <MinimalScreen
      name="SettingsSubscreen2"
      actions={[{ label: 'Go back', onPress: () => navigation.goBack() }]}
    />
  );
}
