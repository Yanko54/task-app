import type { TaskTab } from '../../types/tabs';
import { Tabs, Text } from '@mantine/core';

type TaskTabsPrps = {
  incompleteCount: number;
  completedCount: number;
  activeTab: TaskTab;
  setActiveTab: (value: TaskTab) => void;
};

export const TaskTabs = ({
  incompleteCount,
  completedCount,
  activeTab,
  setActiveTab,
}: TaskTabsPrps) => {
  return (
    <Tabs
      defaultValue='incomplete'
      color='cyan'
      value={activeTab}
      onChange={(value) => {
        if (
          value === 'incomplete' ||
          value === 'completed' ||
          value === 'all'
        ) {
          setActiveTab(value);
        }
      }}
    >
      <Tabs.List>
        <Tabs.Tab color='cyan' value='incomplete' fz='md' px={24}>
          未完了
          <Text span fw={700} ml='sm' fz={22} lh={1}>
            {incompleteCount}
          </Text>
        </Tabs.Tab>
        <Tabs.Tab value='completed' fz='md' px={24}>
          完了
          <Text span fw={700} ml='sm' fz={22} lh={1}>
            {completedCount}
          </Text>
        </Tabs.Tab>
        <Tabs.Tab value='all' fz='md' px={24}>
          すべて
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
};
