import React from 'react';
import TaskCard from './TaskCard';
import ParallelGroup from './ParallelGroup';
import { motion, AnimatePresence } from 'framer-motion';

export default function TaskList({ tasks }) {
  // Sort tasks by timestamp to maintain sequence
  const sortedTasks = [...tasks].sort((a, b) => a.timestamp - b.timestamp);

  // Group parallel tasks together
  const renderItems = [];
  const processedGroups = new Set();

  sortedTasks.forEach((task) => {
    if (task.parallelGroup && !processedGroups.has(task.parallelGroup)) {
      const groupTasks = sortedTasks.filter(t => t.parallelGroup === task.parallelGroup);
      renderItems.push({
        type: 'group',
        id: task.parallelGroup,
        tasks: groupTasks,
        timestamp: Math.min(...groupTasks.map(t => t.timestamp))
      });
      processedGroups.add(task.parallelGroup);
    } else if (!task.parallelGroup) {
      renderItems.push({
        type: 'single',
        id: task.id,
        task: task,
        timestamp: task.timestamp
      });
    }
  });

  // Re-sort render items by their first task's timestamp
  renderItems.sort((a, b) => a.timestamp - b.timestamp);

  return (
    <div className="space-y-10 relative pb-20">
      {/* Visual Timeline Path */}
      <div className="absolute left-6 top-8 bottom-0 w-[1px] bg-gradient-to-b from-white/[0.08] via-white/[0.04] to-transparent pointer-events-none" />

      <AnimatePresence mode="popLayout">
        {renderItems.map((item, idx) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="relative z-10"
          >
            {item.type === 'group' ? (
              <ParallelGroup 
                groupId={item.id} 
                tasks={item.tasks} 
              />
            ) : (
              <TaskCard task={item.task} />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
