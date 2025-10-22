// frontend/navigation/AppNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

// Screens
import HomeScreen from "../screens/HomeScreen";
import SummerScreen from "../screens/SummerScreen";
import SummerPretScreen from "../screens/SummerPretScreen";
import SummerUnstitchedScreen from "../screens/SummerUnstitchedScreen";
import WinterScreen from "../screens/WinterScreen";
import WinterPretScreen from "../screens/WinterPretScreen";
import WinterUnstitchedScreen from "../screens/WinterUnstitchedScreen";
import SaleScreen from "../screens/SaleScreen";
import PerfumesScreen from "../screens/PerfumesScreen";
import PerfumesMenScreen from "../screens/PerfumesMenScreen";
import PerfumesWomenScreen from "../screens/PerfumesWomenScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,          // hide default headers
          gestureEnabled: true,        // allow swipe back (iOS) / gestures
          animation: "slide_from_right" // consistent screen animation
        }}
      >
        {/* Core screens */}
        <Stack.Screen name="Home" component={HomeScreen} />

        {/* Summer flow */}
        <Stack.Screen name="Summer" component={SummerScreen} />
        <Stack.Screen name="SummerPretScreen" component={SummerPretScreen} />
        <Stack.Screen name="SummerUnstitchedScreen" component={SummerUnstitchedScreen} />

        {/* Winter flow */}
        <Stack.Screen name="Winter" component={WinterScreen} />
        <Stack.Screen name="WinterPretScreen" component={WinterPretScreen} />
        <Stack.Screen name="WinterUnstitchedScreen" component={WinterUnstitchedScreen} />

        {/* Sale */}
        <Stack.Screen name="SaleScreen" component={SaleScreen} />

        {/* Perfume flow */}
        <Stack.Screen name="PerfumesScreen" component={PerfumesScreen} />
        <Stack.Screen name="PerfumesMenScreen" component={PerfumesMenScreen} />
        <Stack.Screen name="PerfumesWomenScreen" component={PerfumesWomenScreen} />

        {/* Misc */}
        <Stack.Screen name="CartScreen" component={CartScreen} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
