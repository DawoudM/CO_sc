import { useState } from 'react';
import { Task } from '../types/task';
import { generateId } from '../utils/taskUtils';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (description: string): void => {
    const trimmedDescription = description.trim();
    
    if (trimmedDescription.length === 0) {
      return;
    }

    const newTask: Task = {
      id: generateId(),
      description: trimmedDescription,
      completed: false,
      createdAt: Date.now()
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const toggleTaskComplete = (id: string): void => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id 
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: string): void => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return {
    tasks,
    addTask,
    toggleTaskComplete,
    deleteTask
  };
};
