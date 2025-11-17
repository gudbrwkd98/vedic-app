import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useLocalSearchParams} from "expo-router";


function ResultScreen(){
    const params = useLocalSearchParams();

    // JSON 형태로 받은 경우 파싱 필요
    const data = params.data ? JSON.parse(params.data as string) : null;

  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#1A202C' }}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <View
              style={{
                backgroundColor: '#2D3748',
                padding: 16,
                borderRadius: 12,
                marginBottom: 24,
              }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#63B3ED', marginBottom: 12 }}>
              해석
            </Text>
            <Text style={{ color: 'white', lineHeight: 24 }}>
              {data.interpretation || '해석 정보 없음'}
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
}

export default ResultScreen;
