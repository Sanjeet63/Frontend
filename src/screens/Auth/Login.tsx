import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Login: React.FC<any> = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen (placeholder)</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Onboarding1')}
      >
        <Text style={styles.buttonText}>Back to Onboarding</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4C6FFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
