import { StatusBar } from 'expo-status-bar';
import {Text, View, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import React from 'react';

export default function App() {
    return (
      <View style={styles.screen}>
        <Image
          source={{ uri: 'https://i.pinimg.com/564x/a4/48/01/a448014b1cce9e3695bdd8eacd9f0f5a.jpg' }}
          style={styles.profileImage}
        />
        <Text style={styles.title}>CookUp!</Text>
        <Text style={styles.subtitle}>3000+ easy and delicious recipes from the best chefs around the world</Text>
        <TouchableOpacity style={styles.button}>
          <Link href="home">Gets started</Link>
        </TouchableOpacity>
      </View> 
    );
  }
  
  const styles = {
    screen: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 20,
      paddingVertical: 40,
    },
    profileImage: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 20,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#333',
    },
    subtitle: {
      fontSize: 16,
      color: '#666',
      textAlign: 'center',
      marginVertical: 10,
    },
    button: {
      backgroundColor: 'pink',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 10,
      marginTop: 20,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
    },
  };
