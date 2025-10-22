import { StyleSheet, Dimensions, Platform } from "react-native";

const { width } = Dimensions.get("window");

// 🔹 Function to dynamically calculate card width
const getCardWidth = () => {
  if (width >= 1200) return width / 4 - 30; // large screens (web desktop)
  if (width >= 900) return width / 3 - 25;  // tablet or large web
  if (width >= 600) return width / 2.5 - 20; // small laptop/tablet
  return width / 2 - 20; // mobile default
};

const styles = StyleSheet.create({
  // 🔹 Main container
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: width > 800 ? 30 : 10, // wider padding on web
  },

  // 🔹 Simple header (only back arrow + title)
  simpleHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 40,
    marginTop: Platform.OS === "web" ? 20 : 10, // spacing for web
  },
  simpleBackButton: {
    padding: 4,
    marginRight: 8,
    cursor: Platform.OS === "web" ? "pointer" : "auto",
  },
  simpleHeaderText: {
    fontSize: width > 800 ? 26 : 22,
    fontWeight: "bold",
    color: "#a80808ff",
  },

  // 🔹 Items container (grid layout)
  itemsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 0,
  },

  // 🔹 Each product card
  itemCard: {
    width: getCardWidth(),
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    marginBottom: 20,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  // 🔹 Product image
  itemImage: {
    width: "100%",
    height: width > 800 ? 160 : 130,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: "cover",
  },

  // 🔹 Product name
  itemName: {
    fontSize: width > 800 ? 18 : 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
    textAlign: "center",
  },

  // 🔹 Old price (crossed out)
  oldPrice: {
    fontSize: 13,
    color: "#777",
    textDecorationLine: "line-through",
    marginBottom: 2,
  },

  // 🔹 Sale price (red color)
  newPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#ff0000",
  },

  // 🔹 Row layout for price + add to cart
  saleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 6,
    paddingHorizontal: 4,
  },

  // 🔹 Add to Cart button
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#a80808ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
});

export default styles;
