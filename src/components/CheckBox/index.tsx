import React, { useState } from "react";
import { TouchableOpacity, View, StyleSheet, Image } from "react-native";
import { checkBoxProps } from "../../utils/Types";
import { icons } from "../../assets/icons";
import sizeHelper from "../../utils/Helpers";
import { theme } from "../../utils/Themes";



const CustomCheckBox = ({
    value = false,
    onChange,
    size = 24,
    activeColor = theme.colors.checkboxbg,
    borderColor = "#999",
}: checkBoxProps) => {
    const [checked, setChecked] = useState(value);

    const toggle = () => {
        const newValue = !checked;
        setChecked(newValue);
        onChange && onChange(newValue);
    };

    return (
        <TouchableOpacity onPress={toggle} activeOpacity={0.8}>
            <View
                style={[
                    styles.box,
                    {
                        width: size,
                        height: size,
                        borderColor: borderColor,
                        borderWidth: checked? 0:1,
                        backgroundColor: checked ? activeColor : "transparent",
                    },
                ]}
            >
                {checked && <Image source={icons.check} style={{ width: sizeHelper.calWp(32), height: sizeHelper.calWp(32) }} />}
            </View>
        </TouchableOpacity>
    );
};

export default CustomCheckBox;

const styles = StyleSheet.create({
    box: {
        borderRadius: sizeHelper.calWp(12),
        justifyContent: "center",
        alignItems: "center",
        
    },
});
