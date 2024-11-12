import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Burger'); // Default to 'Burger'
  const [searchQuery, setSearchQuery] = useState('');

  const items = [
    { id: 1, name: 'Classic Burger', category: 'Burger', imageUrl: 'https://www.unileverfoodsolutions.com.sg/dam/global-ufs/mcos/SEA/calcmenu/recipes/SG-recipes/vegetables-&-vegetable-dishes/%E7%BB%8F%E5%85%B8%E8%8A%9D%E5%A3%AB%E6%B1%89%E5%A0%A1/main-header.jpg' },
    { id: 2, name: 'Cheese Burger', category: 'Burger', imageUrl: 'https://www.foodrepublic.com/img/gallery/all-american-cheeseburger-recipe/intro-import.jpg' },
    { id: 3, name: 'Veggie Burger', category: 'Burger', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTFz0Znuelzy2lrBkqnRH4ngD0LBxiv7_sHw&s' },
    { id: 4, name: 'BBQ Burger', category: 'Burger', imageUrl: 'https://realfoodbydad.com/wp-content/uploads/2019/07/Southern-BBQ-Burger-Real-Food-by-Dad-683x1024.jpg' },
    { id: 5, name: 'Vegan Salad', category: 'Vegan', imageUrl: 'https://theclevermeal.com/wp-content/uploads/2023/03/vegan-salad-recipes-1.jpg' },
    { id: 6, name: 'Tofu Stir-fry', category: 'Vegan', imageUrl: 'https://rainbowplantlife.com/wp-content/uploads/2023/01/tofu-stir-fry-cover-photo-1-of-1.jpg' },
    { id: 7, name: 'Quinoa Bowl', category: 'Vegan', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz7PZFpp8oPtyQ7-Kx20ThN2AtNhjgfvQp5Q&s' },
    { id: 8, name: 'Avocado Toast', category: 'Vegan', imageUrl: 'https://www.eatingbirdfood.com/wp-content/uploads/2023/12/avocado-toast-hero-cropped.jpg' },
    { id: 9, name: 'Chocolate Cake', category: 'Desserts', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlfrWZydnu6Qn0ayNbqIJXCJroStbpUsQN6g&s' },
    { id: 10, name: 'Ice Cream', category: 'Desserts', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmoMj74C2e5v3q-zRoGhqf-W2gCiKsktQlKA&s' },
    { id: 11, name: 'Brownies', category: 'Desserts', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM5k3XAezWXVX8mhfmrp200vuccgH3rVpihw&s' },
    { id: 12, name: 'Apple Pie', category: 'Desserts', imageUrl: 'https://www.recipetineats.com/tachyon/2022/11/Apple-Pie_8.jpg' },
    { id: 13, name: 'Grilled Salmon', category: 'Seafood', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo-6cWCbU5o1y8A3B7tIsbGTWLHGWSKElegw&s' },
    { id: 14, name: 'Shrimp Pasta', category: 'Seafood', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzXAgqNNMNkAC08BX4H8Qv1L9q4ALoSeoKJA&s' },
    { id: 15, name: 'Lobster Roll', category: 'Seafood', imageUrl: 'https://www.allrecipes.com/thmb/DgBXXAvMRVT4084of-AP-hbNil4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/98979-lobster-rolls-ddmfs-beauty-4x3-BG-3540-9f9cc53d218344f6ab3cbee7bbc958c7.jpg' },
    { id: 16, name: 'Fish Tacos', category: 'Seafood', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHg1mdvFz8NzKX3Ne5FzJ1luLZ8K8uAO3UyA&s' },
  ];

  const categories = [
    { id: 'Burger', name: 'Burger', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSeiAPhree4G5Zv1rj7AGG-lGYjpf8O3CxuyDtlJ4wIQKQJog7mW-AhvhJwYcrx_nAjS8&usqp=CAU' },
    { id: 'Vegan', name: 'Vegan', imageUrl: 'https://images.immediate.co.uk/production/volatile/sites/2/2023/06/Courgette-and-chimichurri-salad-b77053f.jpg?quality=90&resize=556,505' },
    { id: 'Desserts', name: 'Desserts', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Desserts.jpg/1200px-Desserts.jpg' },
    { id: 'Seafood', name: 'Seafood', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS8vVlP9KIbird-QCSSxF51rh48BKYSzMKEQ&s' },
  ];

  const filteredItems = items
    .filter(item => item.category === selectedCategory)
    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        {/* Greeting and Heading */}
        <Text style={styles.greeting}>Hello, Hazen!</Text>
        <Text style={styles.heading}>What are we cooking today?</Text>

        {/* Search Bar */}
        <TextInput
          style={styles.searchBar}
          placeholder="Search for items..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {/* Recipe of the Day Section */}
        <Link href="/details" style={styles.recipeOfTheDay}>
          <Text style={styles.sectionTitle}>Recipe of the Day</Text>
          <Image
            source={{ uri: 'https://www.inspiredtaste.net/wp-content/uploads/2011/12/Mushroom-Risotto-Recipe-1-1200.jpg' }} style={styles.recipeImage} />
          <Text style={styles.recipeText}>Creamy Mushroom Risotto</Text>
        </Link>

        {/* Categories Section */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categories}>
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryButton}
              onPress={() => setSelectedCategory(category.name)}
            >
              <Image source={{ uri: category.imageUrl }} style={styles.categoryImage} />
              <Text style={styles.categoryText}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Display Filtered Items */}
        <Text style={styles.sectionTitle}>Items in {selectedCategory}</Text>
        <View style={styles.itemsList}>
          {filteredItems.map(item => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
              <Text style={styles.itemName}>{item.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Link href="/home"> <Ionicons name="home" size={24} color="black" /></Link>
        <Link href="/search"> <Ionicons name="search" size={24} color="black" /></Link>
        <Link href="/shoplist"> <Ionicons name="cart" size={24} color="black" /></Link>
        <Link href="/profile"> <Ionicons name="person" size={24} color="black" /></Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    justifyContent: 'space-between',
  },
  scrollContainer: {
    flex: 1,
    paddingBottom: 70, // To avoid overlap with the bottom navigation
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginLeft: 20,
  },
  heading: {
    fontSize: 24,
    marginTop: 10,
    marginLeft: 20,
    marginBottom: 20,
  },
  searchBar: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 20,
    paddingLeft: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 10,
  },
  recipeOfTheDay: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  recipeImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
  recipeText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#333',
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 20,
  },
  categoryButton: {
    alignItems: 'center',
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 30,
  },
  categoryText: {
    fontSize: 16,
    marginTop: 5,
  },
  itemsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  itemCard: {
    width: '48%',
    marginBottom: 20,
    alignItems: 'center',
  },
  itemImage: {
    width: '100%',
    height: 150,
    borderRadius: 20,
  },
  itemName: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
});

export default HomeScreen;
