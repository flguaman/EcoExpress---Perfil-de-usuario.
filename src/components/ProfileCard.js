import React from 'react';
import { View, Text, Image } from 'react-native';

export default function ProfileCard({ photo, name, email, styles }) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: photo }} style={styles.avatar} />
            <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.email}>{email}</Text>
            </View>
        </View>
    );
}
