import { ScreenWrapper } from '@/components/ui/layout/ScreenWrapper/ScreenWrapper';
import { View, Text, StyleSheet } from 'react-native';
import HeaderHome from './components/HeaderHome/HeaderHome';

export const options = {
  headerShown: false,
};

export default function Home() {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <HeaderHome currentBalance={1500} currancy="₴" />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 50,
  },
});
