import React, { useEffect, useState } from "react";
import CustomText from "../../../components/Text";
import ScreenLayout from "../../../components/ScreenLayout";
import { Image, StyleSheet, View } from "react-native";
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

const LogIn = ({ navigation }: any) => {
    const [showPassowrd, setShowPassowrd] = useState(false);
    const [checked, setChecked] = useState(false)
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
                style={LoginCardStyles.mainContainer}
            >
                <CustomText
                    size={36}
                    fontWeight="700"
                    color={theme.colors.primary}
                    fontFam={fonts.SFProDisplay_Bold}
                    text={"Welcome to Vimazi Login now !"}
                    style={{
                        textAlign: 'center',
                        width: '58%',
                        alignSelf: 'center',
                        marginTop: sizeHelper.calHp(18)
                    }}
                />
                <CustomInput
                    label="Email"
                    placeholder="Type here"
                />
                <CustomInput
                    label="Password"
                    secureTextEntry={showPassowrd}
                    onRightSource={() => setShowPassowrd(!showPassowrd)}
                    rightSource={!showPassowrd ? icons.eye_off : icons.eye}
                    placeholder="Type here"
                />
                <View
                    style={styles.checkContainer}
                >
                    <CustomCheckBox
                        value={checked}
                        onChange={(val) => setChecked(val)}
                        size={sizeHelper.calWp(38)}
                    />
                    <CustomText
                        text={"Remember Password"}
                        size={24}
                        color={theme.colors.greyText}
                        fontFam={fonts.SFProDisplay_Medium}
                        fontWeight="500"

                    />
                </View>
                <CustomButton
                    text="Login"
                    marginTop={sizeHelper.calHp(20)}
                    onPress={() => navigation.navigate("ForgetPassword")}
                />
                <CustomText
                    text={"Forget Password"}
                    size={25}
                    color={theme.colors.primary}
                    style={{
                        textAlign: 'center',
                        marginTop: sizeHelper.calHp(20)
                    }}
                    fontFam={fonts.SFProDisplay_SemiBold}
                    fontWeight="600"
                />
            </View>
            <View
                style={styles.LastConainer}
            >
                <CustomText
                    text={"Don’t have an account?"}
                    color={theme.colors.greyText}
                    fontFam={fonts.SFProDisplay_SemiBold}
                    fontWeight="600"
                    style={{
                        textAlign: 'center'
                    }}
                />
                <CustomText
                    text={"Create an account"}
                    size={28}
                    color={theme.colors.primary}
                    fontFam={fonts.SFProDisplay_SemiBold}
                    fontWeight="600"
                    textDecorationLine="underline"
                />
            </View>
        </ScreenLayout>
    );
};

export default LogIn;
const styles = StyleSheet.create({
    LogoContainer: {
        alignItems: 'center',
        marginTop: sizeHelper.calHp(85),
    },
    checkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: sizeHelper.calWp(10)
    },
    LastConainer: {
        flex: 1,
        alignSelf: "center",
        justifyContent: 'flex-end',
        marginBottom: sizeHelper.calHp(20),
        gap: sizeHelper.calWp(10)
    }
})