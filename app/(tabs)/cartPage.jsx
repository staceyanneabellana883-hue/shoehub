import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  FlatList,
  Alert,
  Platform,
} from "react-native";
import { Link } from "expo-router";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "Nike InfinityRN 4",
      type: "Nike",
      price: 7029,
      imageUrl:
        "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/52fadde1-6b3e-4b2d-8a67-ae917f8bbe70/W+NIKE+REACTX+INFINITY+RUN+4.png",
    },
    {
      id: "2",
      name: "Samba OG Shoes",
      type: "Adidas",
      price: 7029,
      imageUrl:
        "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/3bbecbdf584e40398446a8bf0117cf62_9366/Samba_OG_Shoes_White_B75806_01_00_standard.jpg",
    },
    {
      id: "3",
      name: "Reebok Court Advance",
      type: "Other",
      price: 7029,
      imageUrl:
        "https://reebok.ph/cdn/shop/files/courtadvnceblack-_1.png?v=1693886309&width=823",
    },
  ]);

  // Debug helper (so you can check logs)
  const debugLog = useCallback((...args) => {
    // Expo/React Native: will print to Metro logs; web will print to browser console
    console.log(...args);
  }, []);

  // Delete handler with web + native confirm fallback
  const handleDeleteItem = useCallback((id) => {
    debugLog("Delete pressed for id:", id);

    const doDelete = () => {
      setCartItems((prev) => {
        const next = prev.filter((it) => String(it.id) !== String(id));
        debugLog("Cart after delete:", next);
        return next;
      });
    };

    if (Platform.OS === "web") {
      // browser confirm dialog
      const ok = window.confirm("Remove this item from your cart?");
      if (ok) doDelete();
      else debugLog("Delete cancelled (web)");
    } else {
      // native confirmation
      Alert.alert("Remove Item", "Are you sure you want to delete this item?", [
        { text: "Cancel", style: "cancel", onPress: () => debugLog("Delete cancelled") },
        { text: "Delete", style: "destructive", onPress: doDelete },
      ]);
    }
  }, [debugLog]);

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.type}>{item.type}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>

      {/* Pressable delete button with hitSlop to make it easier to tap */}
      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && { opacity: 0.8 },
        ]}
        onPress={() => handleDeleteItem(item.id)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={cartItems}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          extraData={cartItems}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}

      <Link href="/home" style={styles.backButton}>
        <Text style={styles.backButtonText}>Back to Home</Text>
      </Link>
    </View>
  );
};

export default CartPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7F3", padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center", color: "#333" },
  cartItem: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#fff",
    borderRadius: 10, marginBottom: 15, padding: 10,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  image: { width: 70, height: 70, borderRadius: 10 },
  details: { flex: 1, marginLeft: 15 },
  name: { fontSize: 18, fontWeight: "bold" },
  type: { color: "#888", marginVertical: 4 },
  price: { fontWeight: "bold", color: "#E94E77" },
  deleteButton: { backgroundColor: "#FF6B6B", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  deleteText: { color: "#fff", fontWeight: "bold" },
  backButton: { backgroundColor: "#4A90E2", marginTop: 20, padding: 14, borderRadius: 8, alignItems: "center" },
  backButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  emptyText: { textAlign: "center", fontSize: 18, color: "#999", marginTop: 40 },
});
