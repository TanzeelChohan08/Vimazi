import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, Image, StatusBar } from "react-native";
import sizeHelper from "../../../utils/Helpers";
import { images } from "../../../assets/images";
import { CommonActions } from "@react-navigation/native";
import SplashLogo from "../../../assets/svgs/splashLogo.svg";

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.dispatch(
          CommonActions.reset({
              index: 0,
              routes: [{ name: "LogIn" }],
          })
      );
    }, 1000);
  }, []);

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
        <View
          style={{
            width: "100%",
            height: sizeHelper.calHp(150),
            alignSelf: "center",
            top: "45%",
          }}
        >
          <SplashLogo height={sizeHelper.calWp(170)} width={"100%"} />
      </View>
    </>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({});
