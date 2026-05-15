import * as React from 'react';
import { useNavigation } from '@react-navigation/native';
import MinimalScreen from './MinimalScreen';
import type { ListStackScreenProps } from '../navigation/types';

type Nav = ListStackScreenProps<'ListMain'>['navigation'];

export default function ScreenB1() {
  const navigation = useNavigation<Nav>();
  return (
    <MinimalScreen
      name="ScreenB1 (ListMain)"
      actions={[
        {
          label: 'Open ListDetail',
          onPress: () => navigation.navigate('ListDetail', { title: 'Detail' }),
        },
        {
          label: 'Open ImageViewer',
          onPress: () =>
            navigation.navigate('ImageViewer', { title: 'Image' }),
        },
      ]}
    />
  );
}
