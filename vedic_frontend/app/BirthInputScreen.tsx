import React, { useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LocationSelector from '../components/LocationSelector';
import DatePicker from '../components/DatePicker';
import TimePicker from '../components/TimePicker';
// eslint-disable-next-line import/no-unresolved
import { LocationData } from '@/data/locations';
import { getReading } from '@/hooks/api';
import {FormControl, useToast} from "native-base";

import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Center,
  Heading,
  Icon,
  useColorMode,
} from 'native-base';
import {ScrollView} from "react-native";
import {router} from "expo-router";


interface BirthData {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
  second: string;
  location: string;
  latitude: number;
  longitude: number;
}


const BirthInputScreen: React.FC = () => {
  const toast = useToast();
  const [formData, setFormData] = useState<BirthData>({
    year: '',
    month: '',
    day: '',
    hour: '',
    minute: '',
    second: '0',
    location: '',
    latitude: 0,
    longitude: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (year: string, month: string, day: string) => {
    setFormData({ ...formData, year, month, day });
  };

  const handleTimeChange = (hour: string, minute: string, second: string) => {
    setFormData({ ...formData, hour, minute, second });
  };

  const handleLocationChange = (location: LocationData) => {
    setFormData({
      ...formData,
      location: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
    });
  };

  const handleSubmit = async () => {
    // Validation
    if (
        !formData.year ||
        !formData.month ||
        !formData.day ||
        !formData.hour ||
        !formData.minute ||
        !formData.location
    ) {
      toast.show({
        description: '모든 항목을 입력해주세요',
        //status: 'warning',
      });
      return;
    }

    setIsLoading(true);

    try {
      // 문자열을 숫자로 변환
      const requestData = {
        year: parseInt(formData.year, 10),
        month: parseInt(formData.month, 10),
        day: parseInt(formData.day, 10),
        hour: parseInt(formData.hour, 10),
        minute: parseInt(formData.minute, 10),
        second: parseInt(formData.second, 10),
        latitude: formData.latitude,
        longitude: formData.longitude,
      };

      console.log('Request Data:', requestData);

      const response = await getReading(requestData);

      console.log('API Response:', response);

      toast.show({
        description: '차트 계산이 완료되었습니다!',
        //status: 'success',
      });

      // 결과 화면으로 이동
      router.push({
        pathname: '/ResultScreen',
        params: { data: JSON.stringify(response) }
      });

    } catch (error) {
      console.error('API Error:', error);
      toast.show({
        description: error instanceof Error ? error.message : '오류가 발생했습니다',
        //status: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <Box flex={1} bg="coolGray.900" safeArea>
        <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
          <VStack space={6} px={6} py={8}>
            {/* Header */}
            <VStack space={2}>
              <Heading size="xl" color="white">
                출생 정보
              </Heading>
              <Text color="gray.400" fontSize="md">
                정확한 차트 계산을 위해 출생 정보를 입력하세요
              </Text>
            </VStack>

            {/* Date Section */}
            <FormControl>
              <FormControl.Label>
                <Text color="white" fontSize="md" fontWeight="semibold">
                  출생 날짜
                </Text>
              </FormControl.Label>
              <DatePicker
                  year={formData.year}
                  month={formData.month}
                  day={formData.day}
                  onDateChange={handleDateChange}
              />
            </FormControl>

            {/* Time Section */}
            <FormControl>
              <FormControl.Label>
                <Text color="white" fontSize="md" fontWeight="semibold">
                  출생 시간
                </Text>
              </FormControl.Label>
              <TimePicker
                  hour={formData.hour}
                  minute={formData.minute}
                  second={formData.second}
                  onTimeChange={handleTimeChange}
              />
              <FormControl.HelperText>
                <Text color="gray.500" fontSize="xs">
                  정확한 시간을 모르면 대략적인 시간을 선택하세요
                </Text>
              </FormControl.HelperText>
            </FormControl>

            {/* Location Section */}
            <FormControl>
              <FormControl.Label>
                <Text color="white" fontSize="md" fontWeight="semibold">
                  출생 장소
                </Text>
              </FormControl.Label>
              <LocationSelector
                  selectedLocation={formData.location}
                  onLocationChange={handleLocationChange}
              />
              {formData.location && (
                  <FormControl.HelperText>
                    <Text color="gray.500" fontSize="xs">
                      {formData.location}: 위도 {formData.latitude.toFixed(4)}, 경도 {formData.longitude.toFixed(4)}
                    </Text>
                  </FormControl.HelperText>
              )}
            </FormControl>

            {/* Submit Button */}
            <Button
                size="lg"
                mt={4}
                bg="primary.600"
                _pressed={{ bg: 'primary.700' }}
                _text={{ fontSize: 'lg', fontWeight: 'bold' }}
                onPress={handleSubmit}
                isLoading={isLoading}
                isLoadingText="계산 중..."
                isDisabled={isLoading}
                leftIcon={
                  !isLoading ? (
                      <Icon
                          as={MaterialCommunityIcons}
                          name="chart-donut"
                          size="sm"
                      />
                  ) : undefined
                }
            >
              차트 계산하기
            </Button>

            {/* Info Box */}
            <Box
                bg="secondary.900"
                p={4}
                rounded="lg"
                borderWidth={1}
                borderColor="secondary.700"
            >
              <HStack space={3} alignItems="flex-start">
                <Icon
                    as={MaterialCommunityIcons}
                    name="information"
                    size="sm"
                    color="secondary.500"
                    mt={0.5}
                />
                <Text color="secondary.200" fontSize="sm" flex={1}>
                  정확한 출생 시간은 정밀한 차트 계산에 필수적입니다.
                  몇 분의 차이도 상승궁과 하우스 배치에 영향을 줄 수 있습니다.
                </Text>
              </HStack>
            </Box>
          </VStack>
        </ScrollView>
      </Box>
  );
};

export default BirthInputScreen;
