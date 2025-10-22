import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/perfumesStyles";

const PerfumesWomenScreen = ({ navigation }) => {
  const perfumes = [
    {
      id: 1,
      name: "Chanel No. 5",
      price: "PKR 28,000",
      image: "https://cdn.pixabay.com/photo/2016/03/27/18/03/perfume-1285229_1280.jpg",
    },
    {
      id: 2,
      name: "Gucci Bloom",
      price: "PKR 24,000",
      image: "https://cdn.pixabay.com/photo/2018/02/17/20/42/perfume-3151762_1280.jpg",
    },
    {
      id: 3,
      name: "Dior J'adore",
      price: "PKR 26,500",
      image: "https://cdn.pixabay.com/photo/2017/09/12/14/28/perfume-2749216_1280.jpg",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Women Perfumes</Text>
      </View>

      {/* Perfume List */}
      <ScrollView contentContainerStyle={{ paddingVertical: 15 }}>
        <Text style={styles.sectionTitle}>Top Fragrances</Text>
        <View style={styles.gridContainer}>
          {perfumes.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.addToCartBtn}>
                <Ionicons name="cart-outline" size={18} color="#fff" />
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default PerfumesWomenScreen;
