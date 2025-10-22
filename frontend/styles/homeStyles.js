// frontend/styles/homeStyles.js
import { StyleSheet, Dimensions, Platform } from "react-native";

const { width } = Dimensions.get("window");

const getResponsiveWidth = (val) => {
  if (width >= 1200) return val * 1.4;
  if (width >= 768) return val * 1.2;
  return val;
};

const getResponsiveFont = (size) => {
  if (width >= 1200) return size * 1.3;
  if (width >= 768) return size * 1.15;
  return size;
};

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: width > 800 ? 30 : 10, // wider padding on web
  },


  headerTitle: {
    fontSize: getResponsiveFont(22),
    fontWeight: "bold",
    textAlign: "left",
    marginTop: Platform.OS === "web" ? getResponsiveWidth(30) : 60,
    marginLeft: getResponsiveWidth(20),
    color: "#333",
  },

  logoContainer: {
    alignItems: "center",
    marginVertical: getResponsiveWidth(5),
  },
  logo: {
    width: getResponsiveWidth(170),
    height: getResponsiveWidth(70),
    resizeMode: "contain",
  },

  
  // ✅ Fully Auto-Fit Responsive Banner (1st right aligned, next auto adjusted)
banner: {
  width: "100%",
  aspectRatio: 16 / 9,
  borderRadius: 12,
  resizeMode: Platform.OS === "web" ? "contain" : "cover",
  backgroundColor: "#fff",
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 5,
  elevation: 4,
  overflow: "hidden",
},


  sectionTitle: {
    fontSize: getResponsiveFont(20),
    fontWeight: "bold",
    marginHorizontal: getResponsiveWidth(20),
    marginVertical: getResponsiveWidth(10),
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
    marginHorizontal: getResponsiveWidth(15),
  },
  categoryCard: {
    width: width > 900 ? "22%" : width > 600 ? "30%" : "45%",
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: "#f8f8f8",
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryImage: {
    width: "80%",
    height: "70%",
    resizeMode: "cover",
    borderRadius: 10,
  },
  categoryText: {
    marginTop: getResponsiveWidth(5),
    fontSize: getResponsiveFont(16),
    fontWeight: "500",
    textAlign: "center",
  },

  clothesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
    marginHorizontal: getResponsiveWidth(15),
    marginBottom: getResponsiveWidth(80),
  },
  clothesCard: {
    width: width > 900 ? "22%" : width > 600 ? "30%" : "45%",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    alignItems: "center",
    elevation: 3,
  },
  clothesImage: {
    width: "100%",
    height: getResponsiveWidth(130),
    resizeMode: "cover",
    borderRadius: 10,
  },
  clothesName: {
    fontSize: getResponsiveFont(16),
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
  clothesPrice: {
    fontSize: getResponsiveFont(14),
    color: "#777",
    marginVertical: 4,
  },
  addButton: {
    backgroundColor: "#333",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: "#fff",
    fontSize: getResponsiveFont(14),
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    borderTopWidth: 0.5,
    borderTopColor: "#ddd",
    backgroundColor: "#fff",
  },
});

export default styles;
