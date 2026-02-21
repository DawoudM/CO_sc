import React from 'react';
import { FlatList, View } from 'react-native';
import { Task } from '@/types/task';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

export interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskList({ tasks, onToggleComplete, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return <EmptyState />;
  }

  // Separate active and completed tasks
  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <FlatList
      data={[...activeTasks, ...completedTasks]}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem
          task={item}
          onToggleComplete={onToggleComplete}
          onDeleteTask={onDeleteTask}
        />
      )}
      contentContainerStyle={{ paddingTop: 4, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
    />
  );
}
