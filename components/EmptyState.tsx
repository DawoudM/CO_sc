import { View, Text } from 'react-native';

export interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = "No tasks yet. Add one to get started!" }: EmptyStateProps) {
  return (
    <View className="flex-1 justify-center items-center px-8 pb-20">
      <View className="w-20 h-20 rounded-full bg-gray-100 items-center justify-center mb-4">
        <Text className="text-4xl">✓</Text>
      </View>
      <Text className="text-lg font-semibold text-gray-900 mb-2 text-center">
        All clear!
      </Text>
      <Text className="text-base text-gray-500 text-center">
        {message}
      </Text>
    </View>
  );
}
