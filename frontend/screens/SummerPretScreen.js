import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/seasonalStyles";

export default function SummerPretScreen({ navigation }) {
  const products = [
    {
      id: 1,
      name: "Floral Embroidered Lawn Shirt",
      price: "PKR 3,450",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_1.jpg?v=172321",
    },
    {
      id: 2,
      name: "Printed Cotton 2-Piece",
      price: "PKR 4,290",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_2.jpg?v=172321",
    },
    {
      id: 3,
      name: "Chikan Kari Lawn Kurta",
      price: "PKR 3,990",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_3.jpg?v=172321",
    },
    {
      id: 4,
      name: "Pastel Digital Printed Shirt",
      price: "PKR 2,950",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_4.jpg?v=172321",
    },
    {
      id: 5,
      name: "Luxury Lawn Embroidered Kurta",
      price: "PKR 5,250",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_5.jpg?v=172321",
    },
    {
      id: 6,
      name: "Soft Blue Printed Lawn",
      price: "PKR 3,790",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/Summer_pret_6.jpg?v=172321",
    },
  ];

  return (
    <View style={styles.container}>
      {/* ✅ Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backButton,
            { top: Platform.OS === "web" ? 15 : 50, left: 15 },
          ]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Summer Pret Collection</Text>
      </View>

      {/* ✅ Added marginTop to create space below header */}
      <ScrollView
        contentContainerStyle={[
          styles.popularContainer,
          { marginTop: 20, paddingBottom: 80 },
        ]}
      >
        {products.map((p) => (
          <View key={p.id} style={styles.productCard}>
            <Image source={{ uri: p.image }} style={styles.productImage} />
            <Text style={styles.productName}>{p.name}</Text>
            <Text style={styles.productPrice}>{p.price}</Text>

            <TouchableOpacity style={styles.addToCartBtn}>
              <Ionicons name="cart-outline" size={16} color="#fff" />
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
