import { StyleSheet } from "react-native";
import { theme } from "../../utils/Themes";
import sizeHelper from "../../utils/Helpers";

export const LoginCardStyles = StyleSheet.create({
        mainContainer: {
        backgroundColor: theme.colors.secondry,
        padding: sizeHelper.calWp(36),
        borderRadius: sizeHelper.calWp(36),
        width: '98%',
        alignSelf: 'center',
        gap: sizeHelper.calHp(20),
        marginTop:sizeHelper.calHp(36)
    },
})