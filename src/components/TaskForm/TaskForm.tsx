import { useState } from 'react';
import { TextInput, Textarea, ActionIcon, Group, Stack } from '@mantine/core';
import { IconTextPlus, IconPlus } from '@tabler/icons-react';

type TaskFormProps = { onAddTask: (title: string, desc: string) => void };

export const TaskForm = ({ onAddTask }: TaskFormProps) => {
  const [title, setTitle] = useState<string>('');
  const [desc, setDesc] = useState<string>('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('タスク名を入力してください');
      return;
    }

    const validDesc = desc.trim() ? desc : '';

    onAddTask(trimmedTitle, validDesc);
    setTitle('');
    setDesc('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack mx='auto' gap={4}>
        <Group wrap='nowrap' align='flex-start'>
          <TextInput
            size='md'
            flex={1}
            error={error}
            aria-label='タスクタイトル'
            placeholder='タスクを追加する'
            value={title}
            onChange={(e) => {
              setTitle(e.currentTarget.value);
              setError('');
            }}
          />
          <ActionIcon
            size='input-md'
            color='cyan'
            aria-label='タスクを追加'
            type='submit'
          >
            <IconPlus stroke={1.5} />
          </ActionIcon>
        </Group>
        <Group gap={8} align='flex-start'>
          <IconTextPlus stroke={1.5} style={{ marginTop: 7 }} />
          <Textarea
            size='md'
            flex={1}
            aria-label='タスク説明'
            placeholder='タスクの説明'
            autosize
            variant='unstyled'
            value={desc}
            onChange={(e) => setDesc(e.currentTarget.value)}
          />
        </Group>
      </Stack>
    </form>
  );
};
