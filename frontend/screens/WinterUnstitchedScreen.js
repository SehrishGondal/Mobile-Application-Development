import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/seasonalStyles";

export default function WinterUnstitchedScreen({ navigation }) {
  const products = [
    {
      id: 1,
      name: "3-Piece Khaddar Embroidered Suit",
      price: "PKR 7,950",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_1.jpg?v=172321",
    },
    {
      id: 2,
      name: "Wool Blend 3-Piece Set",
      price: "PKR 8,490",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_2.jpg?v=172321",
    },
    {
      id: 3,
      name: "Printed Linen 3-Piece Suit",
      price: "PKR 6,750",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_3.jpg?v=172321",
    },
    {
      id: 4,
      name: "Embroidered Wool Shawl Suit",
      price: "PKR 9,250",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_4.jpg?v=172321",
    },
    {
      id: 5,
      name: "Jacquard 3-Piece Ensemble",
      price: "PKR 8,890",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_5.jpg?v=172321",
    },
    {
      id: 6,
      name: "Classic Twill Printed Suit",
      price: "PKR 6,450",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_unstitched_6.jpg?v=172321",
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: 50 }]}>
      {/* Header */}
      <View style={[styles.header, { marginBottom: 10 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Winter — Unstitched</Text>
      </View>

      {/* Product Grid */}
      <ScrollView
        contentContainerStyle={[
          styles.popularContainer,
          { paddingBottom: 40, paddingTop: 10 },
        ]}
        showsVerticalScrollIndicator={false}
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
