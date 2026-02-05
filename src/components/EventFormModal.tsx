import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '../utils/models/event';
import { EventFormData } from '../utils/validators/event-validator';
import { EventForm } from './EventForm';

interface EventFormModalProps {
  visible: boolean;
  event?: Event;
  onSubmit: (data: EventFormData) => void;
  onClose: () => void;
  loading?: boolean;
}

export const EventFormModal: React.FC<EventFormModalProps> = ({
  visible,
  event,
  onSubmit,
  onClose,
  loading = false,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {event ? 'Editar Evento' : 'Criar Evento'}
          </Text>
          <TouchableOpacity onPress={onClose} disabled={loading}>
            <Ionicons name="close" size={28} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <EventForm
          initialData={event}
          onSubmit={onSubmit}
          onCancel={onClose}
          loading={loading}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
});
