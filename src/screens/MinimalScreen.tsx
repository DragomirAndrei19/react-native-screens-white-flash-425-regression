import * as React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

type Action = { label: string; onPress: () => void };

type Props = {
  name: string;
  actions?: Action[];
};

export default function MinimalScreen({ name, actions }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      {actions?.map(action => (
        <Pressable
          key={action.label}
          style={styles.button}
          onPress={action.onPress}>
          <Text style={styles.buttonText}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
    color: '#000',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#1a73e8',
    borderRadius: 6,
    marginVertical: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
