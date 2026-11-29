import type { Task } from '../../types/task';
import { Checkbox, ActionIcon, Group, Stack } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import styles from './TaskItem.module.css';

type TaskItemProps = {
  task: Task;
  toggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
};

export const TaskItem = ({ task, toggleTask, onDeleteTask }: TaskItemProps) => {
  return (
    <li>
      <Group align='flex-start' wrap='nowrap' p={8} className={styles.item}>
        <Checkbox
          aria-label={task.title}
          checked={task.completed}
          color='cyan'
          onChange={() => toggleTask(task.id)}
        />
        <Stack gap={4} className={styles.taskContent}>
          <span className={task.completed ? styles.completed : undefined}>
            {task.title}
          </span>
          <span className={styles.taskDesc}>{task.desc}</span>
        </Stack>
        <ActionIcon
          className={styles.deleteButton}
          variant='subtle'
          color='gray'
          aria-label='タスクを削除'
          type='button'
          onClick={() => onDeleteTask(task.id)}
        >
          <IconTrash size={22} stroke={1.2} />
        </ActionIcon>
      </Group>
    </li>
  );
};
