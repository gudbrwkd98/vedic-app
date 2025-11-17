import React, { useState } from 'react';
import { Box, VStack, HStack, Text, Pressable, Icon } from 'native-base';
import { Modal, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface TimePickerProps {
  hour: string;
  minute: string;
  second: string;
  onTimeChange: (hour: string, minute: string, second: string) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({
  hour,
  minute,
  second,
  onTimeChange,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedHour, setSelectedHour] = useState(hour);
  const [selectedMinute, setSelectedMinute] = useState(minute);
  const [selectedSecond, setSelectedSecond] = useState(second);

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
  const seconds = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  const handleConfirm = () => {
    onTimeChange(selectedHour, selectedMinute, selectedSecond);
    setShowModal(false);
  };

  const handleCancel = () => {
    setSelectedHour(hour);
    setSelectedMinute(minute);
    setSelectedSecond(second);
    setShowModal(false);
  };

  const displayTime = hour && minute && second
    ? `${hour}:${minute}:${second}`
    : '시간을 선택하세요';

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
            <Text color={hour && minute && second ? 'white' : 'gray.500'} fontSize="md">
              {displayTime}
            </Text>
            <Icon
              as={MaterialCommunityIcons}
              name="clock-outline"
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
                  출생 시간 선택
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

              {/* Time Picker */}
              <HStack space={2} px={3} py={4} justifyContent="space-between">
                {/* Hour */}
                <VStack flex={1} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">시</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {hours.map((h) => (
                        <Pressable
                          key={h}
                          onPress={() => setSelectedHour(h)}
                        >
                          <Box
                            bg={selectedHour === h ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedHour === h ? "bold" : "normal"} numberOfLines={1}>
                              {h}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </VStack>
                  </ScrollView>
                </VStack>

                {/* Minute */}
                <VStack flex={1} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">분</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {minutes.map((m) => (
                        <Pressable
                          key={m}
                          onPress={() => setSelectedMinute(m)}
                        >
                          <Box
                            bg={selectedMinute === m ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedMinute === m ? "bold" : "normal"} numberOfLines={1}>
                              {m}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </VStack>
                  </ScrollView>
                </VStack>

                {/* Second */}
                <VStack flex={1} alignItems="center">
                  <Text color="gray.400" fontSize="md" mb={3} fontWeight="semibold">초</Text>
                  <ScrollView style={styles.pickerColumn} showsVerticalScrollIndicator={false}>
                    <VStack space={1}>
                      {seconds.map((s) => (
                        <Pressable
                          key={s}
                          onPress={() => setSelectedSecond(s)}
                        >
                          <Box
                            bg={selectedSecond === s ? 'primary.600' : 'transparent'}
                            px={3}
                            py={3}
                            borderRadius={8}
                            alignItems="center"
                            minHeight={12}
                            width="100%"
                          >
                            <Text color="white" fontSize="lg" fontWeight={selectedSecond === s ? "bold" : "normal"} numberOfLines={1}>
                              {s}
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

export default TimePicker;
