import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/saleStyles";

const saleItems = [
  { id: 1, name: "Red Dress", oldPrice: 4999, newPrice: 2999, image: "https://silayipret.com/cdn/shop/files/WhatsAppImage2024-01-08at19.24.22.jpg?v=1704729377&width=1100" },
  { id: 2, name: "Perfume", oldPrice: 2999, newPrice: 1999, image: "https://zeverat.pk/wp-content/uploads/2024/11/Oud-ameeri-430x502.jpg" },
  { id: 3, name: "Leather Bag", oldPrice: 3999, newPrice: 2299, image: "https://m.media-amazon.com/images/I/61Smoj7xepL._AC_SL1400_.jpg" },
  { id: 4, name: "Sneakers", oldPrice: 7099, newPrice: 5099, image: "https://example.com/sneakers.jpg" },
  { id: 5, name: "Sunglasses", oldPrice: 999, newPrice: 399, image: "https://example.com/sunglasses.jpg" },
];

const SaleScreen = ({ navigation }) => {
  const handleAddToCart = (item) => {
    alert(`${item.name} added to cart!`);
  };

  return (
    <View style={styles.container}>
      {/* Minimal header: only back arrow + title (no extra container styles) */}
      <View style={styles.simpleHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.simpleBackButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.simpleHeaderText}>Sale Items</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 8 }}>
        <View style={styles.itemsContainer}>
          {saleItems.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <Image source={{ uri: item.image }} style={styles.itemImage} />
              <Text style={styles.itemName}>{item.name}</Text>

              <Text style={styles.oldPrice}>PKR {item.oldPrice.toLocaleString()}</Text>

              <View style={styles.saleRow}>
                <Text style={styles.newPrice}>PKR {item.newPrice.toLocaleString()}</Text>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Ionicons name="cart-outline" size={14} color="#fff" style={{ marginRight: 6 }} />
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default SaleScreen;
