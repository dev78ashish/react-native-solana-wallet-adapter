import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solana</Text>
      <Text style={styles.subtitle}>Mobile Wallet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
    paddingBottom: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#000',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
});
