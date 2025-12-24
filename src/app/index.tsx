import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import CustomButton from '../components/CustomButton';
import { colors, commonStyles } from '../theme/designSystem';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Stack.Screen options={{ title: 'Home' }} />
      <Link href="/checkout/" asChild>
        <CustomButton title="Checkout" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.container,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
