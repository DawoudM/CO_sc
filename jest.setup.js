// Add custom jest matchers from jest-dom
import '@testing-library/react-native/extend-expect';

// Mock expo modules that might cause issues in tests
jest.mock('expo-font');
jest.mock('expo-asset');
