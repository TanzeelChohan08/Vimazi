import React, { useEffect, useState } from "react";
import CustomText from "../../../components/Text";
import ScreenLayout from "../../../components/ScreenLayout";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { images } from "../../../assets/images";
import SplashLogo from "../../../assets/svgs/splashLogo.svg";
import sizeHelper from "../../../utils/Helpers";
import { theme } from "../../../utils/Themes";
import CustomInput from "../../../components/Input";
import { fonts } from "../../../utils/Themes/fonts";
import { icons } from "../../../assets/icons";
import CustomCheckBox from "../../../components/CheckBox";
import CustomButton from "../../../components/Button";
import { LoginCardStyles } from "../../../components/LoginCardStyles";

const CodeVerification = ({ navigation }: any) => {
    return (
        <ScreenLayout>
            <View
                style={styles.LogoContainer}
            >
                <SplashLogo
                    width={"30%"}
                    height={sizeHelper.calHp(120)}
                />
            </View>
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center'
                }}
            >
                <View
                    style={LoginCardStyles.mainContainer}
                >
                    <CustomText
                        size={36}
                        fontWeight="700"
                        color={theme.colors.primary}
                        fontFam={fonts.SFProDisplay_Bold}
                        text={"Password reset"}
                        style={{
                            textAlign: 'center',
                            marginTop: sizeHelper.calHp(18)
                        }}
                    />
                    <View>
                        <CustomText
                        text={"Please enter the code what we have send to"}
                        size={24}
                        color={theme.colors.greyText}
                        fontFam={fonts.SFProDisplay_Medium}
                        fontWeight="500"
                        style={{
                            textAlign: 'center'
                        }}
                    />
                    <CustomText
                        text={"muraddc0@gmail.com"}
                        size={24}
                        color={theme.colors.primary}
                        fontFam={fonts.SFProDisplay_Medium}
                        fontWeight="500"
                        style={{
                            textAlign: 'center'
                        }}
                    />
                    </View>
                    <CustomInput
                        label="Enter Code"
                        placeholder="Type here"
                    />
                    <CustomButton
                        text="Continue"
                        marginTop={sizeHelper.calHp(20)}
                        onPress={() => navigation.navigate("NewPassword")}
                    />
                </View>
            </View>
            <TouchableOpacity
                style={styles.LastConainer}
                onPress={() => navigation.goBack()}
            >
                <Image
                    source={icons.back_arrow}
                    style={{
                        width: sizeHelper.calWp(36),
                        height: sizeHelper.calWp(36),
                        marginTop: sizeHelper.calHp(4)

                    }}
                />
                <CustomText
                    text={"Back to Login"}
                    size={28}
                    color={theme.colors.primary}
                    fontFam={fonts.SFProDisplay_SemiBold}
                    fontWeight="600"
                />
            </TouchableOpacity>
        </ScreenLayout>
    );
};

export default CodeVerification;
const styles = StyleSheet.create({
    LogoContainer: {
        alignItems: 'center',
        marginTop: sizeHelper.calHp(75),
    },
    checkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: sizeHelper.calWp(10)
    },
    LastConainer: {
        alignSelf: "center",
        justifyContent: 'flex-end',
        marginBottom: sizeHelper.calHp(18),
        gap: sizeHelper.calWp(20),
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: sizeHelper.calHp(250)
    }
})