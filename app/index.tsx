import { StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/colors';
import Button from '../components/ui/common/Button/Button';
import { useRouter } from 'expo-router';
import AppText from '../components/ui/common/Text/AppText';

export default function Index() {
  const router = useRouter();
  const handleLogin = () => {
    router.push('/home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <AppText variant="h1" fontWeight="600" textAlign="center">
          Welcome!
        </AppText>
      </View>

      <View style={styles.loginButton}>
        <Button title="Log in" onPress={handleLogin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 70,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButton: {
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
