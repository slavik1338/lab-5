import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

interface SortableItemProps {
  item: string;
}

export function SortableItem({ item }: SortableItemProps) {
  const id = item;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 10 : 'auto',
  };

  return (
    <ListItem ref={setNodeRef} style={style} {...attributes} {...listeners} disablePadding sx={{ mb: 1 }}>
      <ListItemButton
        sx={{
          border: '1px solid gray',
          borderRadius: '5px',
          bgcolor: 'background.paper',
          cursor: 'grab',
          '&:active': {
            cursor: 'grabbing',
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 36 }}>
          <DragIndicatorIcon />
        </ListItemIcon>
        <ListItemText primary={item} />
      </ListItemButton>
    </ListItem>
  );
}
