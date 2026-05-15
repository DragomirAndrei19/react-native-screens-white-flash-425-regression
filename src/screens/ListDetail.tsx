import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';

export default function ListDetail() {
  const navigation = useNavigation();
  return (
    <MinimalScreen
      name="ListDetail"
      actions={[
        {
          label: 'Open ImageViewer',
          onPress: () => navigation.navigate('ImageViewer', { title: 'Img' }),
        },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
