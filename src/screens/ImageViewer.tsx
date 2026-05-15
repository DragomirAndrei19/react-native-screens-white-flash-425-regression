import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';

export default function ImageViewer() {
  const navigation = useNavigation();
  return (
    <MinimalScreen
      name="ImageViewer"
      actions={[{ label: 'Go back', onPress: () => navigation.goBack() }]}
    />
  );
}
