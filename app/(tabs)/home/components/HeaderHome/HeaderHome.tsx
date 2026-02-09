import AppText from '@/components/ui/common/Text/AppText';
import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

type Props = {
  currentBalance: number;
  currancy: string;
};

export default function HeaderHome({ currentBalance, currancy }: Props) {
  const [isBanalceDisplayed, setIsBanalceDisplayed] = useState(false);
  const toggleSwitch = () => setIsBanalceDisplayed((prev) => !prev);

  const balance = currentBalance + currancy;

  return (
    <View style={styles.header}>
      <View>
        <AppText variant="h2" fontWeight="800">
          Поточний баланс
        </AppText>
        <AppText variant="amount">
          {isBanalceDisplayed ? balance : '❤️❤️❤️'}
        </AppText>
      </View>
      <View>
        <Switch
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isBanalceDisplayed ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isBanalceDisplayed}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 50,
    flexDirection: 'row', // ← дві колонки
    justifyContent: 'space-between', // текст зліва, toggle справа
    alignItems: 'flex-end', // 
  },
});
