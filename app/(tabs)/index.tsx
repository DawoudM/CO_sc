import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTaskManager } from '@/hooks/useTaskManager';
import { TaskInput } from '@/components/TaskInput';
import { TaskList } from '@/components/TaskList';

export default function HomeScreen() {
  const { tasks, addTask, toggleTaskComplete, deleteTask } = useTaskManager();
  
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white">
        {/* Top bar with menu and settings */}
        <View className="flex-row items-center justify-between px-5 pt-12 pb-3">
          <TouchableOpacity className="w-10 h-10 items-center justify-center active:opacity-60">
            <View className="gap-1">
              <View className="w-5 h-0.5 bg-gray-700" />
              <View className="w-5 h-0.5 bg-gray-700" />
              <View className="w-5 h-0.5 bg-gray-700" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity className="w-10 h-10 items-center justify-center active:opacity-60">
            <View className="flex-row gap-1">
              <View className="w-1 h-1 rounded-full bg-gray-700" />
              <View className="w-1 h-1 rounded-full bg-gray-700" />
              <View className="w-1 h-1 rounded-full bg-gray-700" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Title section */}
        <View className="px-6 pb-5">
          <View className="flex-row items-center mb-2">
            <View className="w-2 h-2 rounded-full bg-primary-600 mr-3" />
            <Text className="text-3xl font-bold text-gray-900">Today</Text>
          </View>
          
          <View className="flex-row items-center">
            <Text className="text-sm text-gray-500">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'short', 
                day: 'numeric' 
              })}
            </Text>
            <View className="w-1 h-1 rounded-full bg-gray-400 mx-2" />
            <Text className="text-sm font-medium text-gray-700">
              {activeCount} {activeCount === 1 ? 'task' : 'tasks'}
            </Text>
            {completedCount > 0 && (
              <>
                <View className="w-1 h-1 rounded-full bg-gray-400 mx-2" />
                <Text className="text-sm text-gray-500">
                  {completedCount} completed
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Task Input */}
      <View className="bg-white mt-4 mx-4 rounded-xl shadow-sm">
        <TaskInput onAddTask={addTask} />
      </View>

      {/* Task List */}
      <View className="flex-1 mt-4">
        <TaskList
          tasks={tasks}
          onToggleComplete={toggleTaskComplete}
          onDeleteTask={deleteTask}
        />
      </View>
    </View>
  );
}
