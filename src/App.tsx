import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { TaskTabs } from './components/TaskTabs/TaskTabs';
import { TaskForm } from './components/TaskForm/TaskForm';
import { TaskList } from './components/TaskList/TaskList';
import type { Task } from './types/task';
import type { TaskTab } from './types/tabs';
import { Container, Stack } from '@mantine/core';

function App() {
  // state
  const [activeTab, setActiveTab] = useState<TaskTab>('incomplete');
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // タスク追加
  const handleAddTask = (title: string, desc: string) => {
    const newTask: Task = {
      id: uuidv4(),
      title: title,
      desc: desc,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // タスク削除
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // タスク完了/未完了トグル
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // タスク絞り込み
  const getActiveTabTasks = (): Task[] => {
    if (activeTab === 'incomplete')
      return tasks.filter((task) => !task.completed);
    if (activeTab === 'completed')
      return tasks.filter((task) => task.completed);
    return tasks;
  };

  // localStorageに保存
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const activeTabTasks = getActiveTabTasks();
  const incompleteCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <Container size='md' p={{ base: 'md', sm: 'xl' }}>
      <Stack maw={600} w='100%' mx='auto' gap='xs'>
        <TaskForm onAddTask={handleAddTask} />
        <TaskTabs
          incompleteCount={incompleteCount}
          completedCount={completedCount}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <TaskList
          tasks={activeTabTasks}
          toggleTask={toggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </Stack>
    </Container>
  );
}

export default App;
