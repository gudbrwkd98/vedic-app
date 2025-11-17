// app/index.tsx
import React from 'react';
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
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const IndexPage: React.FC = () => {
  const { colorMode } = useColorMode();
  const router = useRouter();

  return (
      <Box flex={1} bg="coolGray.900" safeArea>
        {/* Header */}
        <VStack space={8} px={6} pt={10}>
          {/* Title Section */}
          <Center>
            <VStack space={3} alignItems="center">
              <Icon
                  as={MaterialCommunityIcons}
                  name="zodiac-leo"
                  size="20"
                  color="secondary.500"
              />
              <Heading size="2xl" color="white" fontWeight="bold">
                베딕 점성술
              </Heading>
              <Text color="gray.400" fontSize="md" textAlign="center">
                당신의 우주적 청사진을 발견하세요
              </Text>
            </VStack>
          </Center>

          {/* Feature Cards */}
          <VStack space={4} mt={8}>
            <FeatureCard
                icon="chart-donut"
                title="출생 차트"
                description="행성 위치가 포함된 완전한 D1 라시 차트"
                gradient={['primary.700', 'primary.500']}
            />
            <FeatureCard
                icon="star-four-points"
                title="나밤샤 (D9)"
                description="상세한 분할 차트 분석"
                gradient={['purple.700', 'purple.500']}
            />
            <FeatureCard
                icon="clock-outline"
                title="다샤 주기"
                description="빔쇼타리 다샤 타임라인"
                gradient={['secondary.700', 'secondary.500']}
            />
          </VStack>

          {/* CTA Button */}
          <Button
              size="lg"
              mt={6}
              bg="primary.600"
              _pressed={{ bg: 'primary.700' }}
              _text={{ fontSize: 'lg', fontWeight: 'bold' }}
              onPress={() => router.push('/BirthInputScreen')}
              leftIcon={
                <Icon as={MaterialCommunityIcons} name="plus-circle" size="sm" />
              }
          >
            새 차트 만들기
          </Button>

          {/* Footer */}
          <Center mt={6}>
            <Text color="gray.500" fontSize="sm">
              Swiss Ephemeris & AI 기반
            </Text>
          </Center>
        </VStack>
      </Box>
  );
};

// Feature Card Component
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  gradient: string[];
}

const FeatureCard: React.FC<FeatureCardProps> = ({
                                                   icon,
                                                   title,
                                                   description,
                                                   gradient,
                                                 }) => {
  return (
      <Box
          bg="coolGray.800"
          rounded="xl"
          p={5}
          borderWidth={1}
          borderColor="coolGray.700"
      >
        <HStack space={4} alignItems="center">
          <Center
              bg={{
                linearGradient: {
                  colors: gradient,
                  start: [0, 0],
                  end: [1, 1],
                },
              }}
              rounded="lg"
              size={12}
          >
            <Icon as={MaterialCommunityIcons} name={icon} size="md" color="white" />
          </Center>
          <VStack flex={1}>
            <Text color="white" fontSize="lg" fontWeight="semibold">
              {title}
            </Text>
            <Text color="gray.400" fontSize="sm">
              {description}
            </Text>
          </VStack>
        </HStack>
      </Box>
  );
};

export default IndexPage;
