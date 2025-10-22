// frontend/styles/seasonalStyles.js
import { StyleSheet, Dimensions, Platform } from "react-native";
const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignSelf: "center",
    width: width > 1200 ? "80%" : width > 768 ? "90%" : "100%", // ✅ centered on web, full width on mobile
  },

  // ✅ Header (Responsive for Web & Mobile)
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", // logo + text centered
    paddingTop: Platform.OS === "web" ? 25 : 60,
    paddingBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  backButton: {
    position: "absolute",
    left: 15,
    top: Platform.OS === "web" ? 20 : 60,
  },

  headerText: {
    fontSize: width > 768 ? 26 : 22,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },

  // ✅ Grid for Pret / Unstitched
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: width > 800 ? "flex-start" : "space-between",
    columnGap: 10,
    rowGap: 10,
    marginHorizontal: 15,
    marginTop: 25,
  },
  card: {
    width:
      width > 1000
        ? (width - 200) / 4
        : width > 768
        ? (width - 150) / 3
        : (width - 50) / 2,
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    marginTop:10,
  },
  cardImage: {
    width: "70%",
    height: width > 768 ? 180 : 140,
    borderRadius: 10,
    resizeMode: "cover",
  },
  cardText: {
    fontSize: width > 768 ? 18 : 16,
    fontWeight: "500",
    marginTop: 8,
    color: "#333",
  },

  // ✅ Section Title
  sectionTitle: {
    fontSize: width > 768 ? 22 : 20,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
    color: "#333",
    textAlign: "center",
  },

  // ✅ Popular Section
  popularContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: width > 700 ? "flex-start" : "space-between",
    columnGap: 10,
    rowGap: 10,
    marginHorizontal: 15,
    marginBottom: 40,
  },
  productCard: {
    width:
      width > 1200
        ? (width - 200) / 4
        : width > 768
        ? (width - 150) / 3
        : (width - 50) / 2,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  productImage: {
    width: "70%",
    height: width > 768 ? 180 : 140,
    resizeMode: "cover",
    borderRadius: 10,
  },
  productName: {
    fontSize: width > 768 ? 18 : 16,
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
    color: "#333",
  },
  productPrice: {
    fontSize: width > 768 ? 16 : 14,
    color: "#777",
    marginVertical: 4,
  },
  addToCartBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#333",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 5,
  },
  addToCartText: {
    color: "#fff",
    fontSize: width > 768 ? 15 : 14,
    marginLeft: 5,
  },
});

export default styles;
