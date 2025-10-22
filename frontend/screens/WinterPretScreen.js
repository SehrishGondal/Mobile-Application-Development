import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/seasonalStyles";

export default function WinterPretScreen({ navigation }) {
  const products = [
    {
      id: 1,
      name: "Khaddar 2-Piece",
      price: "PKR 6,450",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_1.jpg?v=172321",
    },
    {
      id: 2,
      name: "Woolen Kurta Set",
      price: "PKR 5,950",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_2.jpg?v=172321",
    },
    {
      id: 3,
      name: "Shawl Collar 3-Piece Suit",
      price: "PKR 7,890",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_3.jpg?v=172321",
    },
    {
      id: 4,
      name: "Velvet Embroidered 2-Piece",
      price: "PKR 8,250",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_4.jpg?v=172321",
    },
    {
      id: 5,
      name: "Twill Cotton Embroidered Kurti",
      price: "PKR 5,250",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_5.jpg?v=172321",
    },
    {
      id: 6,
      name: "Classic Linen Long Shirt",
      price: "PKR 6,750",
      image:
        "https://cdn.shopify.com/s/files/1/0680/4150/7113/files/winter_pret_6.jpg?v=172321",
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
        <Text style={styles.headerText}>Winter — Pret</Text>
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
