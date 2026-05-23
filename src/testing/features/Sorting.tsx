import Box from '@mui/material/Box';
import { tTasks } from '../quizData';
import SortableList from './SortableList';

interface ComponentProps {
  index: number;
  tasks: tTasks;
}

function Sorting({ index, tasks }: ComponentProps) {
  const items = tasks.map((item) => item.question);

  return (
    <Box sx={{ maxWidth: 620, mx: 'auto' }}>
      <SortableList index={index} answers={items} />
    </Box>
  );
}

export default Sorting;
