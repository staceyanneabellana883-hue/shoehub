import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const SearchResultsScreen = () => {
  // Sample data for food items
  const foodItems = [
    {
      id: 1,
      name: 'Simple Mac & Cheese',
      rating: 2.4,
      image: 'https://example.com/mac_cheese.jpg',
    },
    {
      id: 2,
      name: 'Crunchy Avocado Toast',
      rating: 4.5,
      image: 'https://example.com/avocado_toast.jpg',
    },
    {
      id: 3,
      name: 'Curry Tofu with Rice',
      rating: 3.8,
      image: 'https://example.com/curry_tofu.jpg',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Search results for</Text>
        <Text style={styles.searchQuery}>"Vegetarian"</Text>
        <TouchableOpacity style={styles.closeButton}>
          <FontAwesome name="close" size={20} color="black" />
        </TouchableOpacity>
      </View>

      {/* Search Results List */}
      <ScrollView contentContainerStyle={styles.resultsContainer}>
        {foodItems.map((item) => (
          <View key={item.id} style={styles.card}>
            {/* Food Image */}
            <Image source={{ uri: item.image }} style={styles.foodImage} />

            {/* Rating and Favorite Icon */}
            <View style={styles.ratingContainer}>
              <FontAwesome name="star" size={14} color="#E79BA5" />
              <Text style={styles.ratingText}>{item.rating}</Text>
              <TouchableOpacity style={styles.favoriteIcon}>
                <FontAwesome name="heart" size={18} color="#E79BA5" />
              </TouchableOpacity>
            </View>

            {/* Food Name */}
            <Text style={styles.foodName}>{item.name}</Text>

            {/* Details Button */}
            <TouchableOpacity style={styles.detailsButton}>
              <Text style={styles.detailsButtonText}>Details</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  searchQuery: {
    fontSize: 16,
    color: 'gray',
    marginLeft: 5,
  },
  closeButton: {
    marginLeft: 'auto',
  },
  resultsContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  foodImage: {
    width: '100%',
    height: 120,
    borderRadius: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 3,
  },
  ratingText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 12,
  },
  favoriteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 5,
  },
  detailsButton: {
    backgroundColor: '#E5F4E3',
    borderRadius: 8,
    marginTop: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  detailsButtonText: {
    color: 'black',
    fontSize: 14,
  },
};

export default SearchResultsScreen;
