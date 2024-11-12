  import React from 'react';
  import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
  import { FontAwesome } from '@expo/vector-icons';
  import { useNavigation } from '@react-navigation/native';
  import { Ionicons } from '@expo/vector-icons';
  import { Link } from 'expo-router';

  const SearchScreen = () => {
    const navigation = useNavigation();

    return (
      <View style={styles.container}>
        {/* Search Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Search</Text>
        </View>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <FontAwesome name="search" size={20} color="gray" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Ex.: Veggie Burger"
            placeholderTextColor="gray"
          />
        </View>
        
        {/* Filter Section */}
        <ScrollView contentContainerStyle={styles.filterContainer}>
          <Text style={styles.filterTitle}>Filter by</Text>
          
          {/* Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <View style={styles.categoriesContainer}>
              {['Vegetarian', 'Vegan', 'One-pot meals', 'Snacks', 'Desserts', 'Meat'].map((category, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.categoryButton}
                  onPress={() => {
                    if (category === 'Vegan') {
                      navigation.navigate('SearchResults', { category: 'Vegan' });
                    }
                  }}
                >
                  <Text style={styles.categoryText}>{category}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Other Filters */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Diet</Text>
            <View style={styles.optionContainer}>
              {['Low-carb', 'Keto', 'Mediterranean', 'Vegetarian'].map((diet, index) => (
                <TouchableOpacity key={index} style={styles.optionButton}>
                  <Text style={styles.optionText}>{diet}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Difficulty</Text>
            <View style={styles.optionContainer}>
              {['Easy', 'Intermediate', 'Hard'].map((difficulty, index) => (
                <TouchableOpacity key={index} style={styles.optionButton}>
                  <Text style={styles.optionText}>{difficulty}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Time</Text>
            <View style={styles.optionContainer}>
              {['Under 15 mins', '15-30 mins', '30-60 mins', 'Over 1 hour'].map((time, index) => (
                <TouchableOpacity key={index} style={styles.optionButton}>
                  <Text style={styles.optionText}>{time}</Text>
                </TouchableOpacity>
              ))}
            </View>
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
  };

  const styles = {
    container: {
      flex: 1,
      backgroundColor: '#f4f4f4',
      paddingTop: 20,
    },
    header: {
      paddingHorizontal: 20,
    },
    headerText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: 'black',
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      margin: 20,
      paddingHorizontal: 10,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#ccc',
    },
    searchIcon: {
      marginRight: 10,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 8,
    },
    filterContainer: {
      paddingHorizontal: 20,
      paddingBottom: 100, // extra padding to avoid overlap with bottom navigation
    },
    filterTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'black',
      marginBottom: 10,
    },
    section: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: 'black',
      marginBottom: 10,
    },
    categoriesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    categoryButton: {
      width: '30%',
      paddingVertical: 15,
      alignItems: 'center',
      backgroundColor: '#f0e5e5',
      borderRadius: 10,
      marginBottom: 10,
    },
    categoryText: {
      color: 'black',
      fontSize: 14,
    },
    optionContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    optionButton: {
      width: '48%',
      paddingVertical: 10,
      alignItems: 'center',
      backgroundColor: '#e6e6e6',
      borderRadius: 10,
      marginBottom: 10,
    },
    optionText: {
      color: 'black',
      fontSize: 14,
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
  };

  export default SearchScreen;
