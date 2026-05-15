import * as React from 'react';
import MinimalScreen from './MinimalScreen';

type Props = {
  onLogin: () => void;
};

export default function AuthScreen({ onLogin }: Props) {
  return (
    <MinimalScreen
      name="AuthScreen (Login)"
      actions={[{ label: 'Login', onPress: onLogin }]}
    />
  );
}
