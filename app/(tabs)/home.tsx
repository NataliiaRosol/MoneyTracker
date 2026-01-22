import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../components/ui/layout/ScreenWrapper/ScreenWrapper';

export default function Home() {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={{ fontSize: 20 }}>Welcome Home!</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
