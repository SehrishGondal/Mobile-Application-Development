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

export default function SummerUnstitchedScreen({ navigation }) {
  const products = [
    {
      id: 1,
      name: "3-Piece Embroidered Suit",
      price: "PKR 6,950",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_1.jpg?v=172321",
    },
    {
      id: 2,
      name: "Digital Printed Lawn 3-Piece",
      price: "PKR 5,450",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_2.jpg?v=172321",
    },
    {
      id: 3,
      name: "Chiffon Dupatta 3-Piece Set",
      price: "PKR 7,250",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_3.jpg?v=172321",
    },
    {
      id: 4,
      name: "Luxury Embroidered Lawn Suit",
      price: "PKR 8,450",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_4.jpg?v=172321",
    },
    {
      id: 5,
      name: "Printed Lawn 2-Piece",
      price: "PKR 4,990",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_5.jpg?v=172321",
    },
    {
      id: 6,
      name: "Classic Jacquard Lawn 3-Piece",
      price: "PKR 6,490",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/unstitched_summer_6.jpg?v=172321",
    },
  ];

  return (
    <View style={styles.container}>
      {/* ✅ Header */}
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
        <Text style={styles.headerText}>Summer Unstitched Collection</Text>
      </View>

      {/* ✅ Product Grid (with proper spacing) */}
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
