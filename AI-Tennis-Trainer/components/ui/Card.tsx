// components/ui/Card.tsx
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import React from 'react';
import { colours } from '../../constants/colours';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colours.cardBackground,
    borderWidth: 1,
    borderColor: colours.forestGreen,
    borderRadius: 20,
    padding: 16,
  },
});