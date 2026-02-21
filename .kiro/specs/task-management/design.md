# Design Document: Task Management

## Overview

This design describes a React Native task management application built using TypeScript, Expo, and React Navigation. The application provides a simple, intuitive interface for managing daily tasks with core CRUD operations. The architecture follows React best practices with functional components, hooks for state management, and a component-based structure that separates concerns between UI presentation and business logic.

The application will be built on the existing Expo project structure, utilizing the tab-based navigation already in place. We'll implement the task management functionality on the main index screen, replacing the current placeholder content.

## Architecture

### Component Hierarchy

```
App (_layout.tsx)
└── Tabs Layout ((tabs)/_layout.tsx)
    └── Index Screen ((tabs)/index.tsx)
        ├── TaskInput (new component)
        ├── TaskList (new component)
        │   └── TaskItem (new component)
        └── EmptyState (new component)
```

### Data Flow

The application uses a unidirectional data flow pattern:

1. User interactions trigger event handlers in components
2. Event handlers call state update functions
3. State updates trigger React re-renders
4. Components receive updated state via props or hooks
5. UI reflects the new state

### State Management

State will be managed using React's `useState` hook at the screen level (index.tsx). The task list state will be maintained as an array of task objects, with all CRUD operations performed through state setter functions.

## Components and Interfaces

### Data Models

#### Task Interface

```typescript
interface Task {
  id: string;           // Unique identifier (UUID or timestamp-based)
  description: string;  // Task description text
  completed: boolean;   // Completion status
  createdAt: number;    // Timestamp of creation
}
```

### Component Specifications

#### 1. TaskInput Component

**Purpose:** Provides input field and button for adding new tasks

**Props:**
```typescript
interface TaskInputProps {
  onAddTask: (description: string) => void;
}
```

**Behavior:**
- Maintains local state for input text
- Validates input (non-empty, non-whitespace-only)
- Clears input after successful submission
- Provides visual feedback for user interaction

**UI Elements:**
- TextInput for task description
- TouchableOpacity button for submission
- Styled container with proper spacing

#### 2. TaskList Component

**Purpose:** Renders the list of all tasks

**Props:**
```typescript
interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}
```

**Behavior:**
- Renders tasks using FlatList for performance
- Passes task data and callbacks to TaskItem components
- Handles empty state when no tasks exist
- Provides smooth scrolling for long lists

#### 3. TaskItem Component

**Purpose:** Renders individual task with controls

**Props:**
```typescript
interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}
```

**Behavior:**
- Displays task description with appropriate styling
- Shows completion status visually (strikethrough, opacity)
- Provides toggle button for completion status
- Provides delete button
- Applies visual feedback on interaction

**UI Elements:**
- Container with task information
- Checkbox or toggle for completion
- Delete button (icon or text)
- Conditional styling based on completion status

#### 4. EmptyState Component

**Purpose:** Displays message when task list is empty

**Props:**
```typescript
interface EmptyStateProps {
  message?: string;
}
```

**Behavior:**
- Shows friendly message encouraging user to add tasks
- Provides visual interest to empty screen

### Screen Implementation

#### Index Screen ((tabs)/index.tsx)

**State:**
```typescript
const [tasks, setTasks] = useState<Task[]>([]);
```

**Core Functions:**

```typescript
// Add a new task
const addTask = (description: string) => {
  const newTask: Task = {
    id: generateId(),
    description: description.trim(),
    completed: false,
    createdAt: Date.now()
  };
  setTasks(prevTasks => [...prevTasks, newTask]);
};

// Toggle task completion status
const toggleTaskComplete = (id: string) => {
  setTasks(prevTasks =>
    prevTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
  );
};

// Delete a task
const deleteTask = (id: string) => {
  setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
};

// Generate unique ID
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
```

## Data Models

### Task Object Structure

The Task object is the core data structure:

```typescript
{
  id: "1708534821234-abc123def",
  description: "Buy groceries",
  completed: false,
  createdAt: 1708534821234
}
```

**Field Descriptions:**
- `id`: Unique string identifier combining timestamp and random string
- `description`: User-provided task description (trimmed, non-empty)
- `completed`: Boolean flag indicating completion status
- `createdAt`: Unix timestamp of task creation for potential sorting

### State Shape

The application state at the screen level:

```typescript
{
  tasks: Task[]  // Array of task objects
}
```

All state mutations create new arrays/objects rather than mutating existing ones, following React immutability principles.


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Adding valid tasks grows the list

*For any* non-empty task description, when added to the task list, the task list length should increase by one and the new task should be present in the list.

**Validates: Requirements 1.1**

### Property 2: Whitespace-only descriptions are rejected

*For any* string composed entirely of whitespace characters (spaces, tabs, newlines), attempting to add it as a task should be rejected, and the task list should remain unchanged.

**Validates: Requirements 1.2**

### Property 3: Input field clears after task addition

*For any* valid task addition, the input field should be empty after the task is successfully added.

**Validates: Requirements 1.3**

### Property 4: Task IDs are unique

*For any* sequence of task additions, all task IDs in the resulting task list should be unique (no duplicates).

**Validates: Requirements 1.4**

### Property 5: New tasks initialize as incomplete

*For any* newly created task, its completed status should be false.

**Validates: Requirements 1.5**

### Property 6: Toggling completion is a round-trip operation

*For any* task, toggling its completion status twice (incomplete → complete → incomplete, or complete → incomplete → complete) should return it to its original state.

**Validates: Requirements 2.1, 2.3**

### Property 7: Completed tasks have distinct styling

*For any* task marked as completed, its rendered representation should include visual distinctions (such as strikethrough text or reduced opacity) that differ from incomplete tasks.

**Validates: Requirements 2.2**

### Property 8: Completion status changes reflect immediately

*For any* task, after toggling its completion status, the rendered output should reflect the new completion state.

**Validates: Requirements 2.4**

### Property 9: Deleting a task removes it from the list

*For any* task in the task list, after deletion, the task should not be present in the list and the list length should decrease by one.

**Validates: Requirements 3.1, 3.2**

### Property 10: All tasks are rendered in the list

*For any* task list state, all tasks in the state should appear in the rendered output.

**Validates: Requirements 4.1**

### Property 11: Task information is displayed completely

*For any* task, its rendered representation should contain both its description text and a visual indication of its completion status.

**Validates: Requirements 4.2, 4.3**

### Property 12: Tasks are stored in component state

*For any* task operation (add, toggle, delete), the tasks should be stored in and retrieved from React component state (not external storage or global variables).

**Validates: Requirements 6.1**

## Error Handling

### Input Validation

**Empty/Whitespace Descriptions:**
- Trim input before validation
- Reject strings that are empty after trimming
- Provide no error message (silent rejection maintains clean UX)
- Maintain current state without modification

**Invalid Operations:**
- Toggle/delete operations on non-existent task IDs should be handled gracefully
- Use defensive programming with optional chaining and null checks

### Edge Cases

**Empty Task List:**
- Display EmptyState component with friendly message
- Ensure add functionality works from empty state
- Handle deletion of last task gracefully

**Long Task Descriptions:**
- Use numberOfLines prop to truncate if needed
- Ensure text doesn't break layout
- Consider ellipsis for very long descriptions

**Rapid Interactions:**
- React's batching handles rapid state updates
- No special debouncing needed for basic operations
- FlatList handles rapid scrolling efficiently

## Testing Strategy

### Unit Testing

We'll use Jest (already configured with Expo) for unit testing. Tests will focus on:

**Component Tests:**
- TaskInput: validates input, calls onAddTask with correct data, clears after submission
- TaskItem: renders task data correctly, calls callbacks with correct IDs
- TaskList: renders correct number of items, passes props correctly
- EmptyState: displays when appropriate

**Function Tests:**
- `addTask`: creates task with correct structure, generates unique IDs
- `toggleTaskComplete`: updates correct task, maintains immutability
- `deleteTask`: removes correct task, maintains immutability
- `generateId`: produces unique identifiers

**Edge Cases:**
- Empty list operations
- Last task deletion
- Whitespace-only input
- Duplicate ID prevention

### Property-Based Testing

We'll use `fast-check` for property-based testing in TypeScript. Each property test will run a minimum of 100 iterations to ensure comprehensive coverage.

**Property Test Configuration:**
- Library: fast-check (install via `npm install --save-dev fast-check`)
- Minimum iterations: 100 per test
- Each test tagged with: **Feature: task-management, Property {number}: {property_text}**

**Test Organization:**
- Co-locate tests with source files using `.test.ts` or `.test.tsx` suffix
- Group related properties in describe blocks
- Use descriptive test names that reference the property number

**Generators:**
- Valid task descriptions: non-empty strings with various characters
- Whitespace strings: combinations of spaces, tabs, newlines
- Task objects: random IDs, descriptions, completion states
- Task lists: arrays of random tasks with varying lengths

**Example Test Structure:**
```typescript
describe('Task Management Properties', () => {
  it('Property 1: Adding valid tasks grows the list', () => {
    // Feature: task-management, Property 1: Adding valid tasks grows the list
    fc.assert(
      fc.property(fc.array(fc.string()), fc.string({ minLength: 1 }), (tasks, newDesc) => {
        // Test implementation
      }),
      { numRuns: 100 }
    );
  });
});
```

### Integration Testing

**Component Integration:**
- Test full user flows: add → complete → delete
- Verify state updates propagate through component tree
- Test interaction between TaskInput and TaskList

**UI Interaction:**
- Use React Native Testing Library for interaction tests
- Simulate user taps, text input, scrolling
- Verify visual feedback and state changes

### Testing Approach Balance

- Property-based tests handle comprehensive input coverage and universal properties
- Unit tests focus on specific examples, edge cases, and component behavior
- Integration tests verify components work together correctly
- Both testing approaches are necessary and complementary for full coverage
