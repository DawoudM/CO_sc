import { cssInterop } from 'nativewind';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

// Enable className prop for React Native core components
cssInterop(View, {
  className: 'style',
});

cssInterop(Text, {
  className: 'style',
});

cssInterop(TextInput, {
  className: 'style',
});

cssInterop(TouchableOpacity, {
  className: 'style',
});
