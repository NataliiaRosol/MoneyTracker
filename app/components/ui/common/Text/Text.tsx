import { COLORS } from "@/app/constants/colors";
import { FC, ReactNode } from "react";
import { StyleSheet, Text } from "react-native";

type TextVariant =
  | "h1"
  | "h2"
  | "cardTitle"
  | "body"
  | "secondary"
  | "caption"
  | "amount";

type FontWeight = "400" | "500" | "600" | "700" | "800" | "900";

type Props = {
  children: ReactNode;
  variant?: TextVariant;
  textColor?: string;
  fontWeight?: FontWeight;
  textAlign?: "left" | "center" | "right";
};

const AppText: FC<Props> = ({
  children,
  variant = "body",
  textColor,
  fontWeight,
  textAlign,
}) => {
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        fontWeight ? { fontWeight } : null,
        textColor ? { color: textColor } : null,
        textAlign ? { textAlign } : null,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;

const styles = StyleSheet.create({
  base: {
    color: COLORS.textPrimary,
  },

  h1: {
    fontSize: 28,
    fontWeight: "700",
  },
  h2: {
    fontSize: 20,
    fontWeight: "600",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  body: {
    fontSize: 16,
  },
  secondary: {
    fontSize: 14,
  },
  caption: {
    fontSize: 12,
  },
  amount: {
    fontSize: 22,
    fontWeight: "700",
  },
});
