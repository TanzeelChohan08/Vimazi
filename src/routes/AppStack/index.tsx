import React, { useEffect, useRef, useState } from "react";
import { Image, StatusBar, TouchableOpacity, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../../screens/Auth/Splash";
import LogIn from "../../screens/Auth/LogIn";
import ForgetPassword from "../../screens/Auth/ForgetPassword";
import CodeVerification from "../../screens/Auth/CodeVerification/indext";
import NewPassword from "../../screens/Auth/NewPassword/NewPassword";
import CreateAccount from "../../screens/Auth/CreateAccount";
import LicenseVerification from "../../screens/Auth/LicenseVerification/LicenseVerification";

const Stack = createNativeStackNavigator<any>();
const AppStack = () => {
  return (
    <>
      <StatusBar  backgroundColor="#F1F0F2" barStyle="dark-content" />

      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="LogIn" component={LogIn} />
        <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
        <Stack.Screen name="CodeVerification" component={CodeVerification} />
        <Stack.Screen name="NewPassword" component={NewPassword} />
        <Stack.Screen name="CreateAccount" component={CreateAccount} />
        <Stack.Screen name="LicenseVerification" component={LicenseVerification} />



      </Stack.Navigator>
    </>
  );
};
export default AppStack;
