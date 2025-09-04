import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 WishLoop App</Text>
      <Text style={styles.subtext}>Social Wishlist Platform</Text>
      <Text style={styles.debug}>Environment: {process.env.NODE_ENV}</Text>
      <Text style={styles.debug}>Backend URL: {process.env.EXPO_PUBLIC_BACKEND_URL}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  text: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 18,
    color: '#666666',
    marginBottom: 20,
    textAlign: 'center',
  },
  debug: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 8,
    textAlign: 'center',
  },
});