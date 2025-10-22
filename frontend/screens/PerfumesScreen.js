import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/perfumesStyles";

const PerfumesScreen = ({ navigation }) => {
  const categories = [
    {
      id: 1,
      name: "Men",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMxAiaGVEHR1SPIFXmMvnYoeQ-LQHwWX70yg&s",
      screen: "PerfumesMenScreen",
    },
    {
      id: 2,
      name: "Women",
      image:
        "https://giftoo.com.pk/wp-content/uploads/2019/12/19-1.jpg",
      screen: "PerfumesWomenScreen",
    },
  ];

  const popularPerfumes = [
    {
      id: 1,
      name: "Dior Sauvage Eau",
      price: "PKR 32,000",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeE2UShwedou5urwTrKxjcVKNpNsoS9NPdRA&s",
    },
    {
      id: 2,
      name: "Chanel Coco",
      price: "PKR 28,500",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNotA1gbDK4Ov5NDUCXSGufNszUJ9piOEmlw&s",
    },
    {
      id: 3,
      name: "Armani Code Profumo",
      price: "PKR 26,000",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTplpy9xL4eq7sFoVOwVs4uYKVL_dGnEGE3mw&s",
    },
    {
      id: 4,
      name: "Gucci Bloom Parfum",
      price: "PKR 30,000",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxAPlTyZU8LnWm48gtYXUwZxAKYnkOGOezow&s",
    },
  ];
   const handleCategoryPress = (name) => {
    if (name === "Men") {
      navigation.navigate("PerfumesMenScreen");
    } else if (name === "Women") {
      navigation.navigate("PerfumesWomenScreen");
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Perfume Collection</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 🔹 Category Section (Men / Women) */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categoryContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.categoryCard}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Image source={{ uri: item.image }} style={styles.categoryImage} />
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 🔹 Popular Perfumes Section */}
        <Text style={styles.sectionTitle}>Popular Perfumes</Text>
        <View style={styles.popularContainer}>
          {popularPerfumes.map((item) => (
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

export default PerfumesScreen;
