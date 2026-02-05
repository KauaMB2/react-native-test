import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Event, EventStatus } from '../utils/models/event';
import {
  eventFormSchema,
  EventFormData,
} from '../utils/validators/event-validator';
import {
  EVENT_STATUS_CREATE_OPTIONS,
  EVENT_STATUS_OPTIONS,
} from '../utils/constants/event-status';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Button } from './ui/Button';

interface EventFormProps {
  initialData?: Event;
  onSubmit: (data: EventFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

const formatDateForInput = (date: string): string => {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }
  return date.split('T')[0];
};

export const EventForm: React.FC<EventFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormData>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          date: formatDateForInput(initialData.date),
          location: initialData.location,
          status: initialData.status,
        }
      : {
          title: '',
          date: '',
          location: '',
          status: 'PLANNED' as EventStatus,
        },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        {!initialData && (
          <>
            <Controller
              control={control}
              name="title"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Título *"
                  placeholder="Digite o título do evento"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.title?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="date"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Data *"
                  placeholder="AAAA-MM-DD"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.date?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="location"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Local *"
                  placeholder="Digite o local do evento"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.location?.message}
                />
              )}
            />
          </>
        )}

        <Controller
          control={control}
          name="status"
          render={({ field: { onChange, value } }) => (
            <Select
              label="Status *"
              value={value}
              options={
                initialData ? EVENT_STATUS_OPTIONS : EVENT_STATUS_CREATE_OPTIONS
              }
              onValueChange={onChange}
              error={errors.status?.message}
            />
          )}
        />

        <View style={styles.actions}>
          <Button
            title="Cancelar"
            onPress={onCancel}
            variant="secondary"
            disabled={loading}
            style={styles.button}
          />
          <Button
            title={initialData ? 'Atualizar' : 'Criar'}
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            loading={loading}
            style={styles.button}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
  },
});
