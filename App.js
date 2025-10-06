import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  Button,
  Alert,
  SafeAreaView,
  ScrollView,
  TouchableOpacity
} from 'react-native';


import ProfileCard from './src/components/ProfileCard';
import InputField from './src/components/InputField';

export default function App() {
  const [phone, setPhone] = useState('+34 600 000 000');
  const [address, setAddress] = useState('Calle Principal 123, Madrid');
  const [isEditing, setIsEditing] = useState(false);

  const user = {
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    name: 'María García',
    email: 'maria.garcia@ecoexpress.com',
    joinDate: 'Miembro desde Enero 2024'
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const saveChanges = () => {
    if (!validatePhone(phone)) {
      Alert.alert('Error', 'Por favor ingresa un número de teléfono válido');
      return;
    }

    setIsEditing(false);
    Alert.alert('¡Éxito!', 'Tu información ha sido actualizada correctamente');
  };

  const cancelEdit = () => {
    setPhone('+34 600 000 000');
    setAddress('Calle Principal 123, Madrid');
    setIsEditing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Mi Perfil</Text>

        <ProfileCard
          photo={user.photo}
          name={user.name}
          email={user.email}
          styles={styles}
        />

        <View style={styles.memberSince}>
          <Text style={styles.memberSinceText}>{user.joinDate}</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Información de Contacto</Text>

          <InputField
            label="Teléfono"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="Ingresa tu número de teléfono"
            styles={styles}
          />

          <InputField
            label="Dirección"
            value={address}
            onChangeText={setAddress}
            placeholder="Ingresa tu dirección de entrega"
            styles={styles}
          />

          <View style={styles.buttonGroup}>
            {isEditing ? (
              <>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={cancelEdit}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.saveButton]}
                  onPress={saveChanges}
                >
                  <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity
                style={[styles.button, styles.editButton]}
                onPress={() => setIsEditing(true)}
              >
                <Text style={styles.editButtonText}>Editar Información</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.stats}>
          <Text style={styles.sectionTitle}>Mi Actividad</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Pedidos</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Ecológicos</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4</Text>
              <Text style={styles.statLabel}>Favoritos</Text>
            </View>
          </View>
        </View>

        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>💡 Consejos EcoExpress</Text>
          <Text style={styles.tipsText}>
            • Mantén tu número actualizado para que el repartidor pueda contactarte
          </Text>
          <Text style={styles.tipsText}>
            • Verifica tu dirección para entregas más rápidas
          </Text>
          <Text style={styles.tipsText}>
            • Los pedidos ecológicos contribuyen a un planeta más verde
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fff7',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#264653',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#2a9d8f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    borderWidth: 3,
    borderColor: '#2a9d8f',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1b4332',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 4,
  },
  memberSince: {
    backgroundColor: '#e9f5f2',
    padding: 8,
    borderRadius: 8,
    marginBottom: 20,
  },
  memberSinceText: {
    fontSize: 12,
    color: '#2a9d8f',
    textAlign: 'center',
    fontWeight: '500',
  },
  form: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#264653',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#264653',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    fontSize: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  editButton: {
    backgroundColor: '#2a9d8f',
  },
  saveButton: {
    backgroundColor: '#2a9d8f',
  },
  cancelButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButtonText: {
    color: '#6c757d',
    fontSize: 16,
    fontWeight: '600',
  },
  stats: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2a9d8f',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'center',
  },
  tips: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#e9fff7',
    borderLeftWidth: 4,
    borderLeftColor: '#2a9d8f',
  },
  tipsTitle: {
    fontWeight: '600',
    color: '#2a9d8f',
    marginBottom: 8,
    fontSize: 16,
  },
  tipsText: {
    color: '#2f4858',
    marginBottom: 4,
    fontSize: 14,
    lineHeight: 20,
  },
});