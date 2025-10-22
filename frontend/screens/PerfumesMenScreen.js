import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/perfumesStyles";

const PerfumesMenScreen = ({ navigation }) => {
  const perfumes = [
    {
      id: 1,
      name: "Dior Sauvage",
      price: "PKR 22,000",
      image: "https://cdn.pixabay.com/photo/2020/01/02/11/31/perfume-4734321_1280.jpg",
    },
    {
      id: 2,
      name: "Bleu de Chanel",
      price: "PKR 26,000",
      image: "https://cdn.pixabay.com/photo/2017/09/28/13/18/chanel-2792454_1280.jpg",
    },
    {
      id: 3,
      name: "Hugo Boss Bottled",
      price: "PKR 18,500",
      image: "https://cdn.pixabay.com/photo/2016/03/27/18/03/perfume-1285229_1280.jpg",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Men Perfumes</Text>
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

export default PerfumesMenScreen;
