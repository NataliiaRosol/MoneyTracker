import { StyleSheet, View } from "react-native";
import { COLORS } from "../constants/colors";
import { Tabs } from "expo-router";

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  return (
    <Tabs
      screenOptions={{
        // tabBarStyle: { backgroundColor: COLORS.primary }, // фон таб-бару футера
        headerStyle: {
          borderBottomWidth: 0,
          shadowColor: "transparent", //прибрати ios
          elevation: 0, // прибрати android
          height: 120,
          justifyContent: "flex-end",
          paddingBottom: 16,
        }, // фон шапки
        headerTitleStyle: { color: COLORS.textPrimary, fontSize: 20 }, // колір заголовку
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          headerShown: false, // прибираємо header
        }}
      />
      <Tabs.Screen name="transactions" options={{ title: "Transactions" }} />
      <Tabs.Screen name="categories" options={{ title: "Categories" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  );
};

export default Layout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 16,
  },
});
