import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Task } from '@/types/task';

export interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskItem({ task, onToggleComplete, onDeleteTask }: TaskItemProps) {
  const [showActions, setShowActions] = useState(false);

  const handleTaskPress = () => {
    setShowActions(!showActions);
  };

  return (
    <View className="bg-white mx-4 mb-1 rounded-lg">
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={handleTaskPress}
        style={[styles.container, showActions && styles.pressed]}
      >
        <View className="flex-row items-start p-3.5 gap-3">
          {/* Checkbox */}
          <TouchableOpacity
            onPress={() => onToggleComplete(task.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.completed }}
            className="mt-0.5 active:opacity-70"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View className={`w-5 h-5 rounded border-2 items-center justify-center ${
              task.completed 
                ? 'bg-gray-400 border-gray-400' 
                : 'border-gray-400'
            }`}>
              {task.completed && (
                <Text className="text-white text-xs font-bold">✓</Text>
              )}
            </View>
          </TouchableOpacity>

          {/* Task Content */}
          <View className="flex-1 gap-1">
            <Text
              style={styles.taskText}
              className={`text-[15px] leading-[22px] ${
                task.completed 
                  ? 'text-gray-400 line-through' 
                  : 'text-gray-900'
              }`}
              numberOfLines={5}
            >
              {task.description}
            </Text>
          </View>

          {/* Delete button - shown when task is pressed */}
          {showActions && (
            <TouchableOpacity
              onPress={() => {
                setShowActions(false);
                onDeleteTask(task.id);
              }}
              className="w-8 h-8 items-center justify-center rounded active:bg-gray-200"
              hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
            >
              <View className="w-4 h-4 items-center justify-center">
                <View className="absolute w-3.5 h-0.5 bg-gray-500" style={{ transform: [{ rotate: '45deg' }] }} />
                <View className="absolute w-3.5 h-0.5 bg-gray-500" style={{ transform: [{ rotate: '-45deg' }] }} />
              </View>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
  pressed: {
    backgroundColor: '#f9fafb',
  },
  taskText: {
    fontWeight: '400',
    letterSpacing: -0.2,
  },
});
