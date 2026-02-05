import React from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { Button } from './ui/Button';

interface DeleteConfirmModalProps {
  visible: boolean;
  eventTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  visible,
  eventTitle,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Confirmar Exclusão</Text>
          <Text style={styles.message}>
            Tem certeza que deseja excluir o evento "{eventTitle}"?
          </Text>
          <Text style={styles.warning}>Esta ação não pode ser desfeita.</Text>
          <View style={styles.actions}>
            <Button
              title="Cancelar"
              onPress={onCancel}
              variant="secondary"
              disabled={loading}
              style={styles.button}
            />
            <Button
              title="Excluir"
              onPress={onConfirm}
              variant="danger"
              loading={loading}
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
    lineHeight: 24,
  },
  warning: {
    fontSize: 14,
    color: '#EF4444',
    marginBottom: 24,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
});
