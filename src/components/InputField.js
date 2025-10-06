import React from 'react';
import { View, Text, TextInput } from 'react-native';

export default function InputField({ label, value, onChangeText, placeholder, keyboardType, styles }) {
    return (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                placeholder={placeholder}
            />
        </View>
    );
}
