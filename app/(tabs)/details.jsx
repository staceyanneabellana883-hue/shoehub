import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const Recipe = () => {
  const [servings, setServings] = useState(4);

  const increaseServings = () => setServings(servings + 1);
  const decreaseServings = () => servings > 1 && setServings(servings - 1);

  return (
    <ScrollView contentContainerStyle={styles.recipeContainer}>
      <Header title="Creamy Funghi Risotto" />

      <RecipeInfo />

      <RecipeImage imageUrl="https://www.inspiredtaste.net/wp-content/uploads/2011/12/Mushroom-Risotto-Recipe-1-1200.jpg" />

      <Section title="Ingredients">
        <View style={styles.servings}>
          <Text style={styles.servingsText}>{servings} servings</Text>
          <View style={styles.servingsButtons}>
            <TouchableOpacity onPress={decreaseServings} style={styles.servingButton}>
              <Text style={styles.servingButtonText}>-</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={increaseServings} style={styles.servingButton}>
              <Text style={styles.servingButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <IngredientList />
      </Section>

      <Section title="Preparation">
        <Text style={styles.preparationTime}>10 min</Text>
        <PreparationSteps />
      </Section>
    </ScrollView>
  );
};

const Header = ({ title }) => (
  <View style={styles.header}>
    <TouchableOpacity style={styles.backButton}>
      <Link href="/home" style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </Link>
    </TouchableOpacity>
    <Text style={styles.recipeTitle}>{title}</Text>
    <TouchableOpacity style={styles.favoriteButton}>
      <Ionicons name="heart" size={30} color="red" />
    </TouchableOpacity>
  </View>
);

const RecipeInfo = () => (
  <View style={styles.recipeInfo}>
    <InfoItem label="30 min" />
    <InfoItem label="Easy" />
    <InfoItem label="4 servings" />
  </View>
);

const InfoItem = ({ label }) => (
  <View style={styles.infoItem}>
    <Text style={styles.infoText}>{label}</Text>
  </View>
);

const RecipeImage = ({ imageUrl }) => (
  <View style={styles.recipeImage}>
    <Link href="/recipe">
      <Image source={{ uri: imageUrl }} style={styles.image} />
    </Link>
    <TouchableOpacity style={styles.playButton}>
      <Ionicons name="play-circle" size={60} color="white" />
    </TouchableOpacity>
  </View>
);

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const IngredientList = () => (
  <View style={styles.ingredientList}>
    {[
      'Arborio rice - 250g',
      'Chicken stock - 1 L',
      'Minced garlic - 20g',
      'Yellow onion - 20g',
      'White mushrooms - 150g',
      'Parmigiano cheese - 10g',
      'Olive oil - 100 ml',
    ].map((ingredient, index) => (
      <Text key={index} style={styles.ingredientText}>{ingredient}</Text>
    ))}
  </View>
);

const PreparationSteps = () => (
  <View style={styles.preparationSteps}>
    {[
      '1. In a small pot, heat up oil.',
      '2. Add chopped onion and garlic.',
      '3. Pour in the chicken broth.',
      '4. Stir until absorbed.',
    ].map((step, index) => (
      <Text key={index} style={styles.stepText}>{step}</Text>
    ))}
  </View>
);

const styles = StyleSheet.create({
  recipeContainer: {
    padding: 10,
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
  recipeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    color: '#333',
  },
  favoriteButton: {
    marginLeft: 10,
  },
  recipeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
  },
  recipeImage: {
    position: 'relative',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  playButton: {
    position: 'absolute',
    top: '40%',
    left: '40%',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  servings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  servingsText: {
    fontSize: 16,
    color: '#333',
  },
  servingsButtons: {
    flexDirection: 'row',
  },
  servingButton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginHorizontal: 5,
  },
  servingButtonText: {
    fontSize: 20,
    color: '#333',
  },
  ingredientList: {
    paddingLeft: 10,
  },
  ingredientText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  preparationTime: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  preparationSteps: {
    paddingLeft: 10,
  },
  stepText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
});

export default Recipe;
