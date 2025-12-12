import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';

const TaskItem = ({ title, completed, onToggle }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, completed && styles.completed]}>{title}</Text>
      <Switch value={completed} onValueChange={onToggle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#f4f4f4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
});

export default TaskItem;

