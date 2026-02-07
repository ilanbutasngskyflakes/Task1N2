import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from 'react-native';


export default function TaskOne() {

  const [inputValue, setInputValue] = useState('');



  const handleButtonPress = () => {
    console.log('Input value:', inputValue);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <Text style={styles.title}>Task One</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter text here"
            value={inputValue}
            onChangeText={setInputValue}
          />

          <Pressable
            style={({ pressed }) => [
              styles.pressable,
              pressed && styles.pressablePressed,
            ]}
            onPress={() => {}}
          >
            <Text style={styles.pressableText}>pressable</Text>
          </Pressable>

          <Pressable
            style={styles.button}
            onPress={handleButtonPress}
          >
            <Text style={styles.buttonText}>button</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  container: {
    marginTop: '50%',
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  pressable: {
    backgroundColor: '#fff',
    borderColor: '#db5079',
    borderWidth: 2,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressablePressed: {
    backgroundColor: '#d94f7c',
    opacity: 0.8,
  },
  pressableText: {
    color: '#db5079',
    fontSize: 16,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#db5079',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});