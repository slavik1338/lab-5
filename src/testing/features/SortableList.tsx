import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import List from '@mui/material/List';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { setDraggedItems } from './quizSlice';
import { SortableItem } from '../components/SortableItem';

interface ComponentProps {
  index: number;
  answers: string[];
}

function SortableList({ index, answers }: ComponentProps) {
  const dispatch = useDispatch<AppDispatch>();
  const arr = useSelector((state: RootState) => state.lists.lists[index]);
  const draggedItems = arr || answers;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const activeId = String(active.id);
    const overId = String(over.id);
    const oldIndex = draggedItems.indexOf(activeId);
    const newIndex = draggedItems.indexOf(overId);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    const newList = arrayMove(draggedItems, oldIndex, newIndex);
    dispatch(setDraggedItems({ index, items: newList }));
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={draggedItems} strategy={verticalListSortingStrategy}>
        <List>
          {draggedItems.map((item) => (
            <SortableItem key={item} item={item} />
          ))}
        </List>
      </SortableContext>
    </DndContext>
  );
}

export default SortableList;
