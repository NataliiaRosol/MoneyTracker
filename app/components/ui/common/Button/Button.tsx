import { COLORS } from "@/app/constants/colors";
import { FC } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import AppText from "../Text/Text";

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

const Button: FC<Props> = ({ title, onPress, disabled }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={styles.button}
    >
      <AppText textColor={COLORS.white} fontWeight="600">
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 30,
    backgroundColor: COLORS.accent,
  },
});
