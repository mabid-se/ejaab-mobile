import { useTheme } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HealthStatus from '@/components/health-status';
import { Spacing } from '@/constants/theme';
import { useHealth } from '@/hooks/use-health';
import messages from '@/messages/en.json';

const HomeScreen = () => {
  const { colors } = useTheme();
  const { status, error, isFetching, retry } = useHealth();

  return (
    <SafeAreaView style={styles.screen}>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
        {messages.home.apiStatus}
      </Text>
      <HealthStatus
        status={status}
        errorMessage={error?.message}
        isFetching={isFetching}
        onRetry={retry}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
  },
  title: { fontSize: 24, fontWeight: '600' },
});

export default HomeScreen;
