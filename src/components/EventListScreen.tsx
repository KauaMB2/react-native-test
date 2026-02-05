import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Event } from '../utils/models/event';
import { EventFormData } from '../utils/validators/event-validator';
import { EventListHeader } from './EventListHeader';
import { EventCard } from './EventCard';
import { EventFormModal } from './EventFormModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { LoadingState } from './LoadingState';
import { ErrorState } from './ErrorState';
import { EmptyState } from './EmptyState';
import { useEvents } from '../hooks/useEvents';

export const EventListScreen = () => {
  const {
    events,
    isLoading,
    isError,
    refetch,
    createEvent,
    updateEvent,
    deleteEvent,
    isCreating,
    isUpdating,
    isDeleting,
  } = useEvents();

  const [searchQuery, setSearchQuery] = useState('');
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | undefined>();

  const submitting = isCreating || isUpdating || isDeleting;

  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events;

    const query = searchQuery.toLowerCase();
    return events.filter((event) => event.title.toLowerCase().includes(query));
  }, [events, searchQuery]);

  const handleCreatePress = () => {
    setSelectedEvent(undefined);
    setFormModalVisible(true);
  };

  const handleEditPress = (event: Event) => {
    setSelectedEvent(event);
    setFormModalVisible(true);
  };

  const handleDeletePress = (event: Event) => {
    setSelectedEvent(event);
    setDeleteModalVisible(true);
  };

  const handleFormSubmit = async (data: EventFormData) => {
    try {
      if (selectedEvent) {
        await updateEvent({ ...data, id: selectedEvent.id });
      } else {
        await createEvent(data);
      }
      setFormModalVisible(false);
      setSelectedEvent(undefined);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEvent?.id) return;

    try {
      await deleteEvent(selectedEvent.id);
      setDeleteModalVisible(false);
      setSelectedEvent(undefined);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFormClose = () => {
    if (!submitting) {
      setFormModalVisible(false);
      setSelectedEvent(undefined);
    }
  };

  const handleDeleteCancel = () => {
    if (!submitting) {
      setDeleteModalVisible(false);
      setSelectedEvent(undefined);
    }
  };

  const renderContent = () => {
    if (isLoading && events.length === 0) {
      return <LoadingState />;
    }

    if (isError) {
      return (
        <ErrorState
          message="Não foi possível carregar os eventos"
          onRetry={refetch}
        />
      );
    }

    if (filteredEvents.length === 0) {
      const message = searchQuery
        ? `Nenhum evento encontrado para "${searchQuery}"`
        : 'Nenhum evento cadastrado. Crie seu primeiro evento!';
      return <EmptyState message={message} />;
    }

    return (
      <FlatList
        data={filteredEvents}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onEdit={handleEditPress}
            onDelete={handleDeletePress}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <EventListHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCreatePress={handleCreatePress}
      />

      {renderContent()}

      <EventFormModal
        visible={formModalVisible}
        event={selectedEvent}
        onSubmit={handleFormSubmit}
        onClose={handleFormClose}
        loading={submitting}
      />

      <DeleteConfirmModal
        visible={deleteModalVisible}
        eventTitle={selectedEvent?.title || ''}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={submitting}
      />
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
  },
});
