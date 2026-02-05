import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EventStatus } from '../utils/models/event';
import { EVENT_STATUS } from '../utils/constants/event-status';

interface StatusBadgeProps {
  status: EventStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusConfig = EVENT_STATUS[status];

  return (
    <View style={[styles.badge, { backgroundColor: statusConfig.bgColor }]}>
      <Text style={[styles.text, { color: statusConfig.color }]}>
        {statusConfig.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
