import React, { useState } from 'react';
import { Box, VStack, HStack, Text, Pressable, Icon } from 'native-base';
import { Modal, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface DatePickerProps {
  year: string;
  month: string;
  day: string;
  onDateChange: (year: string, month: string, day: string) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({
  year,
  month,
  day,
  onDateChange,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState(year);
  const [selectedMonth, setSelectedMonth] = useState(month);
  const [selectedDay, setSelectedDay] = useState(day);

  // 1900년부터 현재년도+1까지
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 1899 + 1 },
    (_, i) => (currentYear - i).toString()
  );

  const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));

  // 선택된 년/월에 따라 일수 계산
  const getDaysInMonth = (y: string, m: string) => {
    if (!y || !m) return 31;
    const yearNum = parseInt(y);
    const monthNum = parseInt(m);
    return new Date(yearNum, monthNum, 0).getDate();
  };

  const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString().padStart(2, '0'));

  const handleConfirm = () => {
    // 선택한 날짜가 유효한지 확인
    const maxDay = getDaysInMonth(selectedYear, selectedMonth);
    const validDay = Math.min(parseInt(selectedDay) || 1, maxDay).toString().padStart(2, '0');

    onDateChange(selectedYear, selectedMonth, validDay);
    setShowModal(false);
  };

  const handleCancel = () => {
    setSelectedYear(year);
    setSelectedMonth(month);
    setSelectedDay(day);
    setShowModal(false);
  };

  const displayDate = year && month && day
    ? `${year}년 ${month}월 ${day}일`
    : '날짜를 선택하세요';

  return (
    <>
      <Pressable onPress={() => setShowModal(true)}>
        <Box
          bg="coolGray.800"
          borderWidth={1}
          borderColor="coolGray.700"
          borderRadius={4}
          px={3}
          py={3}
        >
          <HStack alignItems="center" justifyContent="space-between">
            <Text color={year && month && day ? 'white' : 'gray.500'} fontSize="md">
              {displayDate}
            </Text>
            <Icon
              as={MaterialCommunityIcons}
              name="calendar"
              size="sm"
              color="gray.500"
            />
          </HStack>
        </Box>
      </Pressable>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={handleCancel}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleCancel}
        >
          <TouchableOpacity activeOpacity={1} onPress={(e) => e.stopPropagation()} style={{ width: '100%', paddingHorizontal: 12 }}>
            <Box bg="coolGray.800" borderRadius={16} width="100%">
              {/* Header */}
              <HStack
                justifyContent="space-between"
                alignItems="center"
                px={4}
                py={4}
                borderBottomWidth={1}
                borderColor="coolGray.700"
              >
                <Text color="white" fontSize="lg" fontWeight="bold">
                  출생 날짜 선택
                </Text>
                <Pressable onPress={handleCancel}>
                  <Icon
                    as={MaterialCommunityIcons}
                    name="close"
                    size="md"
                    color="gray.400"
                  />
                </Pressable>
              </HStack>

              {/* Date Picker */}
              <HStack space={2} px={3} py={4} justifyContent="space-between">
                {/* Year */}
                <VStack flex={2} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">년</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {years.map((y) => (
                        <Pressable
                          key={y}
                          onPress={() => setSelectedYear(y)}
                        >
                          <Box
                            bg={selectedYear === y ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedYear === y ? "bold" : "normal"} numberOfLines={1}>
                              {y}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </VStack>
                  </ScrollView>
                </VStack>

                {/* Month */}
                <VStack flex={1} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">월</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {months.map((m) => (
                        <Pressable
                          key={m}
                          onPress={() => setSelectedMonth(m)}
                        >
                          <Box
                            bg={selectedMonth === m ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedMonth === m ? "bold" : "normal"} numberOfLines={1}>
                              {m}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </VStack>
                  </ScrollView>
                </VStack>

                {/* Day */}
                <VStack flex={1} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">일</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {days.map((d) => (
                        <Pressable
                          key={d}
                          onPress={() => setSelectedDay(d)}
                        >
                          <Box
                            bg={selectedDay === d ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedDay === d ? "bold" : "normal"} numberOfLines={1}>
                              {d}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </VStack>
                  </ScrollView>
                </VStack>
              </HStack>

              {/* Buttons */}
              <HStack space={3} px={4} py={4} justifyContent="flex-end">
                <Pressable onPress={handleCancel}>
                  <Box px={6} py={3} borderRadius={8} bg="coolGray.700">
                    <Text color="white" fontSize="md" fontWeight="semibold">취소</Text>
                  </Box>
                </Pressable>
                <Pressable onPress={handleConfirm}>
                  <Box bg="primary.600" px={6} py={3} borderRadius={8}>
                    <Text color="white" fontSize="md" fontWeight="semibold">확인</Text>
                  </Box>
                </Pressable>
              </HStack>
            </Box>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerColumn: {
    maxHeight: 200,
    width: '100%',
  },
});

export default DatePicker;
