import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import {NativeBaseProvider, theme} from "native-base";
import {BackHandler} from "react-native";

// 타입 무시 패치
// @ts-ignore
if (!BackHandler.removeEventListener) {
    // @ts-ignore
    BackHandler.removeEventListener = () => {};
}

export default function RootLayout() {

  return (
      <NativeBaseProvider theme={theme}>
          <Stack>
              <Stack.Screen name="index" options={{ headerShown: false , title : '홈' }} />
              <Stack.Screen name="BirthInputScreen" options={{ headerShown: false, title: '사용자 정보 입력' }} />
              <Stack.Screen name="ResultScreen" options={{ headerShown: false, title: '결과' }} />
          </Stack>
          <StatusBar style="auto" />
      </NativeBaseProvider>
  );
}
