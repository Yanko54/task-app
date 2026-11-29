import type { TaskTab } from '../../types/tabs';
import { Tabs } from '@mantine/core';
import styles from './TaskTabs.module.css';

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
      classNames={{ tabLabel: styles.tabLabel }}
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
        <Tabs.Tab className={styles.tab} value='incomplete'>
          未完了
          <span className={styles.count}>{incompleteCount}</span>
        </Tabs.Tab>
        <Tabs.Tab className={styles.tab} value='completed'>
          完了
          <span className={styles.count}>{completedCount}</span>
        </Tabs.Tab>
        <Tabs.Tab className={styles.tab} value='all'>
          すべて
        </Tabs.Tab>
      </Tabs.List>
    </Tabs>
  );
};
