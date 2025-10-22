// frontend/screens/HomeScreen.js
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/homeStyles";

// ✅ Import images
import SummerImg from "../../assets/Summer.jpg";
import WinterImg from "../../assets/winter.jpg";
import PerfumeImg from "../../assets/perfume.jpeg";
import SaleImg from "../../assets/accessories.jpg";
import Banner1 from "../../assets/sale.jpg";
import Banner2 from "../../assets/banner.jpg";
import Banner3 from "../../assets/banner1.jpg";

const { width } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {
  const banners = [
    { id: 1, image: Banner1, navigateTo: "SaleScreen" },
    { id: 2, image: Banner2, navigateTo: "Winter" },
    { id: 3, image: Banner3, navigateTo: "WinterPretScreen" },
  ];

  const categories = [
    { id: 1, name: "Summer", image: SummerImg },
    { id: 2, name: "Winter", image: WinterImg },
    { id: 3, name: "Perfumes", image: PerfumeImg },
    { id: 4, name: "Accessories", image: SaleImg },
  ];

  const clothes = [
    {
      id: 1,
      name: "Floral Dress",
      price: "PKR 1240",
      image:
        "https://www.makfashion.com/cdn/shop/files/SAP_9407OK2_Original.webp?v=1752537648&width=1445",
    },
    {
      id: 2,
      name: "Men Shirt",
      price: "PKR 1425",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    },
    {
      id: 3,
      name: "Ladies Kurti",
      price: "PKR 2330",
      image:
        "https://i.pinimg.com/736x/9c/2e/ee/9c2eee896705cd9df1fb2efc11e80ffc.jpg",
    },
    {
      id: 4,
      name: "Casual T-Shirt",
      price: "PKR 1020",
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
    },
  ];

  const handleCategoryPress = (name) => {
    switch (name) {
      case "Summer":
        navigation.navigate("Summer");
        break;
      case "Winter":
        navigation.navigate("Winter");
        break;
      case "Perfumes":
        navigation.navigate("PerfumesScreen");
        break;
      case "Accessories":
        alert("Accessories coming soon!");
        break;
      default:
        break;
    }
  };

  const handleBannerPress = (screen) => {
    if (screen) navigation.navigate(screen);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Logo */}
        <View style={[styles.logoContainer, { marginTop: 10 }]}>
          <Image source={require("../../assets/logo.jpg")} style={styles.logo} />
        </View>

        {/* 🔹 Banner Slider */}
<View style={{ alignItems: "center", marginVertical: 10 }}>
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    pagingEnabled
    decelerationRate="fast"
    snapToAlignment="center"
    contentContainerStyle={{
      alignItems: "center",
      paddingHorizontal: 10, // small side padding
    }}
    style={{
      width: "100%",
      maxWidth: 1300,
    }}
  >
    {banners.map((banner, index) => (
      <TouchableOpacity
        key={banner.id}
        activeOpacity={0.9}
        onPress={() => handleBannerPress(banner.navigateTo)}
        style={{
          width: width * 0.9,
          alignItems: "center",
          marginRight: index === banners.length - 1 ? 0 : 15, // gap between banners
        }}
      >
        <Image
          source={banner.image}
          style={[
            styles.banner,
            {
              width: "100%",
              height:
                width >= 1200
                  ? 320
                  : width >= 768
                  ? 230
                  : Platform.OS === "web"
                  ? 200
                  : 180,
            },
          ]}
        />
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>

        {/* Popular Categories */}
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        <View style={styles.categoryContainer}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(item.name)}
            >
              <Image source={item.image} style={styles.categoryImage} />
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* New Arrivals */}
        <Text style={styles.sectionTitle}>New Arrivals</Text>
        <View style={styles.clothesContainer}>
          {clothes.map((item) => (
            <View key={item.id} style={styles.clothesCard}>
              <Image source={{ uri: item.image }} style={styles.clothesImage} />
              <Text style={styles.clothesName}>{item.name}</Text>
              <Text style={styles.clothesPrice}>{item.price}</Text>
              <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Ionicons name="menu-outline" size={26} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Ionicons name="home" size={26} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("CartScreen")}>
          <Ionicons name="cart-outline" size={26} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("ProfileScreen")}>
          <Ionicons name="person-outline" size={26} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;
