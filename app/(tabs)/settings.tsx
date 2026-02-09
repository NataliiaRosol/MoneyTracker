import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../components/ui/layout/ScreenWrapper/ScreenWrapper';

export default function Settings() {
  return (
    <ScreenWrapper withHeader>
      <View style={styles.container}>
        <Text style={{ fontSize: 20 }}>Settings</Text>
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
