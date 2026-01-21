import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "./constants/colors";
import Button from "./components/ui/common/Button/Button";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const handleLogin = () => {
    router.push("/home");
  };

  return (
    <View style={styles.container}>
      <Button title="Log in" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 70,
  },
});
