import React, { useState } from 'react';
import { TextInput, TouchableOpacity, View, Text, Keyboard, StyleSheet } from 'react-native';

export interface TaskInputProps {
  onAddTask: (description: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [inputText, setInputText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = () => {
    const trimmedText = inputText.trim();
    
    if (trimmedText.length > 0) {
      onAddTask(trimmedText);
      setInputText('');
      setIsExpanded(false);
      Keyboard.dismiss();
    }
  };

  const handleCancel = () => {
    setInputText('');
    setIsExpanded(false);
    Keyboard.dismiss();
  };

  if (!isExpanded) {
    // Collapsed state - just the "Add task" button
    return (
      <TouchableOpacity
        onPress={() => setIsExpanded(true)}
        className="flex-row items-center px-4 py-3.5 active:bg-gray-50"
      >
        <Text style={styles.addTaskText} className="text-[15px] text-gray-500">
          + Add task
        </Text>
      </TouchableOpacity>
    );
  }

  // Expanded state - full input form
  return (
    <View className="p-4 border-t border-gray-200">
      <View className="mb-3">
        <TextInput
          style={styles.input}
          className="text-[15px] text-gray-900 min-h-[60px]"
          placeholder="Task name"
          placeholderTextColor="#9ca3af"
          value={inputText}
          onChangeText={setInputText}
          autoFocus
          multiline
          returnKeyType="done"
          blurOnSubmit={false}
          accessibilityLabel="Task description input"
        />
      </View>

      {/* Action buttons */}
      <View className="flex-row items-center justify-end gap-2 pt-2">
        <TouchableOpacity
          className="px-3.5 py-2 rounded active:bg-gray-100"
          onPress={handleCancel}
        >
          <Text style={styles.buttonText} className="text-[13px] text-gray-600">
            Cancel
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className={`px-3.5 py-2 rounded ${
            inputText.trim().length > 0
              ? 'bg-primary-600 active:bg-primary-700'
              : 'bg-gray-200'
          }`}
          onPress={handleSubmit}
          disabled={inputText.trim().length === 0}
        >
          <Text style={styles.buttonText} className={`text-[13px] ${
            inputText.trim().length > 0 ? 'text-white' : 'text-gray-400'
          }`}>
            Add task
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    outlineStyle: 'none',
    fontWeight: '400',
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  addTaskText: {
    fontWeight: '400',
    letterSpacing: -0.1,
  },
  buttonText: {
    fontWeight: '500',
    letterSpacing: -0.1,
  },
});
