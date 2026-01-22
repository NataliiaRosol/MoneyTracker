import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../constants/colors';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          borderBottomWidth: 0,
          shadowColor: 'transparent', //прибрати ios
          elevation: 0, // прибрати android
          height: 120,
          justifyContent: 'flex-end',
          paddingBottom: 16,
        }, // фон шапки
        headerTitleStyle: { color: COLORS.textPrimary, fontSize: 20 }, // колір заголовку
        tabBarStyle: {
          backgroundColor: COLORS.lightBackground,
          borderTopWidth: 0, // прибрати верхню лінію
          elevation: 0, // Android shadow
          height: 100,
        }, // фон таб-бару футера
        tabBarItemStyle: {
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4, //відстань від іконки
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textSecondary,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false, // прибираємо header
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={focused ? 30 : 24}
              color={color}
            />
          ),
          tabBarLabel: ({ focused, color }) => (
            <Text
              style={{
                fontSize: 12,
                marginTop: 4,
                fontWeight: focused ? '600' : '400',
                color,
              }}
            >
              Home
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Transactions',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'swap-horizontal' : 'swap-horizontal-outline'}
              size={focused ? 30 : 24}
              color={color}
            />
          ),
          tabBarLabel: ({ focused, color }) => (
            <Text
              style={{
                fontSize: 12,
                marginTop: 4,
                fontWeight: focused ? '600' : '400',
                color,
              }}
            >
              Transactions
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categories',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'list-circle' : 'list-circle-outline'}
              size={focused ? 30 : 24}
              color={color}
            />
          ),
          tabBarLabel: ({ focused, color }) => (
            <Text
              style={{
                fontSize: 12,
                marginTop: 4,
                fontWeight: focused ? '600' : '400',
                color,
              }}
            >
              Categories
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'settings' : 'settings-outline'}
              size={focused ? 30 : 24}
              color={color}
            />
          ),
          tabBarLabel: ({ focused, color }) => (
            <Text
              style={{
                fontSize: 12,
                marginTop: 4,
                fontWeight: focused ? '600' : '400',
                color,
              }}
            >
              Settings
            </Text>
          ),
        }}
      />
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
