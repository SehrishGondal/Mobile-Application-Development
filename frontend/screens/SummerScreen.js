// frontend/screens/SummerScreen.js
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/seasonalStyles";

const SummerScreen = ({ navigation }) => {
  const categories = [
    { id: 1, name: "Pret", image: require("../../assets/summerpret.jpg") },
    { id: 2, name: "Unstitched", image: require("../../assets/summerunstitch.jpg") },
  ];

  const popularItems = [
    {
      id: 1,
      name: "Fancy Printed Lawn Shirt",
      price: "PKR 2,990",
      image: "https://i.pinimg.com/736x/fa/db/32/fadb322851763c63a97bac581d8e0151.jpg",
    },
    {
      id: 2,
      name: "2-Piece Embroidered Lawn",
      price: "PKR 4,590",
      image: "https://www.eshaalcollection.com/cdn/shop/files/sobia-nazir-basic-embroidered-lawn-suit-unstitched-2-piece-sn24b-4b-summer-collection_1_1138x.webp?v=1719871587",
    },
    {
      id: 3,
      name: "Digital Printed Kurta",
      price: "PKR 3,490",
      image: "https://saniamaskatiya.com/cdn/shop/products/P6-1_6cda4728-4301-4b48-86a0-f6792fb9d9ad.jpg?v=1751623267",
    },
    {
      id: 4,
      name: "Cotton Lawn 3PC",
      price: "PKR 5,990",
      image: "https://senorita.pk/cdn/shop/files/0056__MG_3121final.jpg?v=1747380817",
    },
  ];

  // ✅ Navigate based on item name
  const handleCategoryPress = (name) => {
    if (name === "Pret") {
      navigation.navigate("SummerPretScreen");
    } else if (name === "Unstitched") {
      navigation.navigate("SummerUnstitchedScreen");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Summer Collection</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Subcategories */}
        <View style={styles.gridContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => handleCategoryPress(item.name)}
            >
              <Image source={item.image} style={styles.cardImage} />
              <Text style={styles.cardText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Section */}
        <Text style={styles.sectionTitle}>Popular</Text>
        <View style={styles.popularContainer}>
          {popularItems.map((item) => (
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

export default SummerScreen;
