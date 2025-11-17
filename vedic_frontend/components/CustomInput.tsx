import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

interface CustomInputProps extends TextInputProps {
  width?: number ;
}

const CustomInput: React.FC<CustomInputProps> = ({ width, style, ...props }) => {
  return (
    <TextInput
      style={[
        styles.input,
        width ? { width } : { flex: 1 },
        style,
      ]}
      placeholderTextColor="#6B7280"
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 4,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default CustomInput;
