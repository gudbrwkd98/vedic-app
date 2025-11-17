import React, { useState } from 'react';
import { Box, VStack, HStack, Text, Pressable, Icon } from 'native-base';
import { Modal, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LOCATIONS, LocationData } from '../data/locations';

interface LocationSelectorProps {
  selectedLocation: string;
  onLocationChange: (location: LocationData) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({
  selectedLocation,
  onLocationChange,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = LOCATIONS.filter((location) =>
    location.name.includes(searchQuery)
  );

  const handleSelect = (location: LocationData) => {
    onLocationChange(location);
    setShowModal(false);
    setSearchQuery('');
  };

  // @ts-ignore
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
            <Text color={selectedLocation ? 'white' : 'gray.500'} fontSize="md">
              {selectedLocation || '도시를 선택하세요'}
            </Text>
            <Icon
              as={MaterialCommunityIcons}
              name="chevron-down"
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
        onRequestClose={() => setShowModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowModal(false)}
        >
          <TouchableOpacity activeOpacity={1} onPress={(e) => e.stopPropagation()}>
            <Box bg="coolGray.800" borderRadius={16} mx={6} maxWidth="400px">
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
                  출생 장소 선택
                </Text>
                <Pressable
                  onPress={() => {
                    setShowModal(false);
                    setSearchQuery('');
                  }}
                >
                  <Icon
                    as={MaterialCommunityIcons}
                    name="close"
                    size="md"
                    color="gray.400"
                  />
                </Pressable>
              </HStack>

              {/* Search Box */}
              <Box px={4} pt={4}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="도시 검색..."
                  placeholderTextColor="#6B7280"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </Box>

              {/* City List */}
              <ScrollView style={{ maxHeight: 400 }}>
                <VStack space={2} px={4} py={4}>
                  {filteredLocations.map((location) => (
                    <Pressable
                      key={location.name}
                      onPress={() => handleSelect(location)}
                    >
                      <Box
                        bg={
                          selectedLocation === location.name
                            ? 'primary.600'
                            : 'transparent'
                        }
                        px={4}
                        py={3}
                        borderRadius={8}
                      >
                        <Text color="white" fontSize="md">
                          {location.name}
                        </Text>
                      </Box>
                    </Pressable>
                  ))}
                </VStack>
              </ScrollView>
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
  searchInput: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 4,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default LocationSelector;
