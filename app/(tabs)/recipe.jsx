// RecipeStepScreen.js
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const RecipeStepScreen = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState(3); // Example step number; can be dynamic

  const steps = [
    {
      text: "Step 1: Heat oil in a pot.",
      image: "https://www.seriouseats.com/thmb/DDMflV5hLJZIXzZjWxqRV9f2eiA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__serious_eats__seriouseats.com__images__2015__03__20150320-cooking-olive-oil-vicky-wasik-4-cf7403e2baeb42689ccd27e9458e43f3.jpg",
    },
    {
      text: "Step 2: Add garlic and onion, sauté until soft.",
      image: "https://www.budgetbytes.com/wp-content/uploads/2010/06/Saute-Garlic-for-Tuscan-White-Bean-Pasta.jpg",
    },
    {
      text: "Step 3: Once the chicken broth is absorbed, add Kosher salt and black pepper and stir it with rice and mushrooms. Slowly add grated Parmigiano cheese and stir until well combined. Add a small block of butter to enhance the texture of risotto.",
      image: "https://www.culinaryhill.com/wp-content/uploads/2020/09/How-to-make-Chicken-Broth-Culinary-Hill-LR-02.jpg",
    },
    {
      text: "Step 4: Continue stirring until creamy.",
      image: "https://www.inspiredtaste.net/wp-content/uploads/2011/12/Mushroom-Risotto-Recipe-1200.jpg",
    },
    {
      text: "Step 5: Serve hot with additional Parmigiano cheese if desired.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiFUKTjQWe5Xu0d7SbqP-mM3_7dmpjiJPTwA&s",
    },
  ];


  const goToStep = (step) => setCurrentStep(step);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Link href="/details" style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </Link>
        <Text style={styles.title}>Recipe Preparation</Text>
      </View>

      {/* Recipe Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: steps[currentStep - 1].image }}
          style={styles.image}
        />
        <TouchableOpacity style={styles.playButton}>
          <Ionicons name="play-circle" size={50} color="white" />
        </TouchableOpacity>
      </View>

      {/* Ingredients and Equipment */}
      <View style={styles.infoSection}>
        <Text style={styles.infoText}>🧀 Parmigiano cheese, Unsalted butter, Black pepper, Kosher salt</Text>
        <Text style={styles.infoText}>🍳 Medium pot, Wooden spoon, Cheese grater</Text>
      </View>

      {/* Step Instructions */}
      <View style={styles.stepSection}>
        <Text style={styles.stepTitle}>Step {currentStep}</Text>
        <Text style={styles.stepText}>{steps[currentStep - 1].text}</Text>
      </View>

      {/* Step Navigation */}
      <View style={styles.pagination}>
        {steps.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => goToStep(index + 1)}
            style={[
              styles.pageButton,
              currentStep === index + 1 && styles.activePage,
            ]}
          >
            <Text style={styles.pageButtonText}>{index + 1}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Proceed Link */}
      <Link href="/home" style={styles.proceedButton}>
        <Text style={styles.proceedButtonText}>Proceed to Home</Text>
      </Link>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  playButton: {
    position: 'absolute',
    top: '40%',
    left: '45%',
  },
  infoSection: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  stepSection: {
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  stepText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  pageButton: {
    width: 35,
    height: 35,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activePage: {
    backgroundColor: '#6AA84F',
  },
  pageButtonText: {
    fontSize: 16,
    color: '#333',
  },
  proceedButton: {
    backgroundColor: '#6AA84F',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
  },
  proceedButtonText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
    alignItems: 'center',
  },
});

export default RecipeStepScreen;
