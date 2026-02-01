import React, { useEffect, useState } from "react";
import CustomText from "../../../components/Text";
import ScreenLayout from "../../../components/ScreenLayout";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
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


const CreateAccount = ({ navigation }: any) => {
    const [showPassowrd, setShowPassowrd] = useState(false);
    const [checked, setChecked] = useState(false)
    return (
        <ScreenLayout>
            <ScrollView>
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
                        text={"Welcome to Vimazi Create an account !"}
                        style={{
                            textAlign: 'center',
                            width: '58%',
                            alignSelf: 'center',
                            marginTop: sizeHelper.calHp(18)
                        }}
                    />
                    <CustomInput
                        label="Name of Your Clinic"
                        placeholder="Type here"
                    />
                    <CustomInput
                        label="Location"
                        placeholder="Enter Location"
                        rightSource={icons.location}
                    />
                    <View
                        style={styles.InputContainer}
                    >
                        <CustomInput
                            label="First Name"
                            placeholder="Type here"
                            width={"45%"}
                        />
                        <CustomInput
                            label="Last Name"
                            placeholder="Type here"
                            width={"45%"}
                        />
                    </View>
                    <CustomInput
                        label="Email"
                        placeholder="Type here"
                    />
                    <CustomInput
                        label="New Password"
                        secureTextEntry={showPassowrd}
                        onRightSource={() => setShowPassowrd(!showPassowrd)}
                        rightSource={!showPassowrd ? icons.eye_off : icons.eye}
                        placeholder="Type here"
                    />
                    <CustomInput
                        label="Retype New Password"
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
                        <Text
                            style={styles.customText}
                        >
                            By clicking create account you will be agree with our
                            <CustomText
                                text={"Terms & Conditions "}
                                color={theme.colors.primary}
                                size={20}
                            />
                            and
                            <CustomText
                                text={" Privacy Policy"}
                                color={theme.colors.primary}
                                size={20}
                            />
                        </Text>
                    </View>
                    <CustomButton
                        text="Continue"
                        marginTop={sizeHelper.calHp(20)}
                        onPress={() => navigation.navigate("LicenseVerification")}
                    />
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
            </ScrollView>
        </ScreenLayout>
    );
};

export default CreateAccount;
const styles = StyleSheet.create({
    LogoContainer: {
        alignItems: 'center',
        marginTop: sizeHelper.calHp(85),
    },
    checkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: sizeHelper.calWp(20),
        marginTop: sizeHelper.calHp(20),
        marginBottom: sizeHelper.calHp(20)
    },
    customText: {
        color: theme.colors.greyText,
        fontSize: sizeHelper.calHp(20),
        fontWeight: "500",
        fontFamily: fonts.SFProDisplay_Regular,
    },
    InputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: sizeHelper.calWp(25)
    },
    LastConainer: {
        flex: 1,
        alignSelf: "center",
        justifyContent: 'flex-end',
        marginBottom: sizeHelper.calHp(18),
        gap: sizeHelper.calWp(20),
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: sizeHelper.calHp(20)
    },
})