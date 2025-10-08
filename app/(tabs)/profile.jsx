import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link } from "expo-router";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("johndoe@example.com");
  const [address, setAddress] = useState("123 Main Street, Cityville");
  const [imageUri, setImageUri] = useState(null);

  // Load saved profile from AsyncStorage when screen opens
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedName = await AsyncStorage.getItem("name");
        const storedEmail = await AsyncStorage.getItem("email");
        const storedAddress = await AsyncStorage.getItem("address");
        const storedImage = await AsyncStorage.getItem("imageUri");

        if (storedName) setName(storedName);
        if (storedEmail) setEmail(storedEmail);
        if (storedAddress) setAddress(storedAddress);
        if (storedImage) setImageUri(storedImage);
      } catch (error) {
        console.log("Error loading profile:", error);
      }
    };
    loadProfile();
  }, []);

  // Pick an image from gallery
  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("Permission to access gallery is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
    }
  };

  // Save updated profile
  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem("name", name);
      await AsyncStorage.setItem("email", email);
      await AsyncStorage.setItem("address", address);
      if (imageUri) await AsyncStorage.setItem("imageUri", imageUri);

      setIsEditing(false);
      alert("Profile updated and saved!");
    } catch (error) {
      console.log("Error saving profile:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Link href="/home" style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#444" />
        </Link>
        <Text style={styles.headerText}>Profile</Text>
      </View>

      {/* Profile Picture */}
      <View style={styles.profilePicContainer}>
        <TouchableOpacity onPress={isEditing ? pickImage : null}>
          <Image
            source={{
              uri: imageUri || "https://via.placeholder.com/150",
            }}
            style={styles.profilePic}
          />
          {isEditing && (
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={20} color="#fff" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* User Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.label}>Name:</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={(text) => setName(text)}
          />
        ) : (
          <Text style={styles.value}>{name}</Text>
        )}

        <Text style={styles.label}>Email:</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(text) => setEmail(text)}
          />
        ) : (
          <Text style={styles.value}>{email}</Text>
        )}

        <Text style={styles.label}>Address:</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={(text) => setAddress(text)}
            multiline
          />
        ) : (
          <Text style={styles.value}>{address}</Text>
        )}
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        {isEditing ? (
          <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Link href="/home">
          <Ionicons name="home" size={24} color="black" />
        </Link>
        <Link href="/Profile">
          <Ionicons name="people" size={24} color="black" />
        </Link>
        <Link href="/cartPage">
          <Ionicons name="cart" size={24} color="black" />
        </Link>
        <Link href="/settings">
          <Ionicons name="settings" size={24} color="black" />
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7F3", padding: 20 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  headerText: { fontSize: 24, fontWeight: "bold", color: "#444", marginLeft: 15 },
  profilePicContainer: { alignItems: "center", marginBottom: 20 },
  profilePic: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: "#E94E77",
  },
  cameraIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#E94E77",
    borderRadius: 20,
    padding: 6,
  },
  detailsContainer: { marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 5 },
  value: { fontSize: 16, color: "#666", marginBottom: 15 },
  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  buttonContainer: { alignItems: "center" },
  editButton: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#E1F5FE",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15,
    shadowColor: "#B0BEC5",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
});

export default ProfilePage;
