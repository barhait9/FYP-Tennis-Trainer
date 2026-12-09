import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import React from 'react';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0F0F0F',
    borderWidth: 1,
    borderColor: '#173321',
    borderRadius: 20,
    padding: 16,
  },
});