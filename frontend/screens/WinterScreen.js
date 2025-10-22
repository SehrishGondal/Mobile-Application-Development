import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/seasonalStyles";

const WinterScreen = ({ navigation }) => {
  const categories = [
    { id: 1, name: "Pret", image: require("../../assets/winterpret.jpg") },
    { id: 2, name: "Unstitched", image: require("../../assets/winterunstitch.jpg") },
  ];

  const popularItems = [
    {
      id: 1,
      name: "Embroidered Velvet Pret",
      price: "PKR 6,990",
      image:
        "https://polawn.com/cdn/shop/products/AJAMC-D08-22-1.jpg?v=1670883139&width=416",
    },
    {
      id: 2,
      name: "Khaddar 3-Piece Unstitched",
      price: "PKR 5,490",
      image:
        "https://houseofmaryam.com/cdn/shop/files/WUW24X30445-2.jpg?v=1739197776",
    },
    {
      id: 3,
      name: "Woolen Embroidered Shirt",
      price: "PKR 4,950",
      image:
        "https://daisyoutfit.com/cdn/shop/files/DSC04649_11zon_ff189091-51d9-4b27-aaf8-9265b2759c8d.jpg?v=1733157685&width=1946",
    },
    {
      id: 4,
      name: "Linen Printed 2-Piece",
      price: "PKR 3,850",
      image:
        "https://declarepakistan.com/cdn/shop/files/U0853_4_209e6167-eb50-48b7-8f2e-38f6bb0927fb.jpg?v=1696838818",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Winter Collection</Text>
      </View>

      <ScrollView>
        {/* Category Cards */}
        <View style={styles.gridContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate(`Winter${item.name}Screen`)}
            >
              <Image source={item.image} style={styles.cardImage} />
              <Text style={styles.cardText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Section */}
        <Text style={styles.sectionTitle}>Popular This Season</Text>

        <View style={styles.popularContainer}>
          {popularItems.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.addToCartBtn}>
                <Ionicons name="cart-outline" size={16} color="#fff" />
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default WinterScreen;
