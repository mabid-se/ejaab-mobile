import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { useColorScheme } from '@/hooks/use-color-scheme';
import TRPCReactProvider from '@/trpc/react';

const RootLayout = () => {
  const colorScheme = useColorScheme();

  return (
    <TRPCReactProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }} />
      </ThemeProvider>
    </TRPCReactProvider>
  );
};

export default RootLayout;
