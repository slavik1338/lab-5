import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Link as RouterLink } from 'react-router-dom';

interface ComponentProps {
  building: {
    img: string;
    title: string;
    description: string[];
  };
  buildingIndex: number;
  reverse?: boolean;
}

function BuildCard({ building, buildingIndex, reverse = false }: ComponentProps) {
  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: {
          xs: 'column',
          sm: reverse ? 'row-reverse' : 'row',
        },
        height: '100%',
      }}
    >
      <CardMedia
        component="img"
        alt={building.title}
        image={building.img}
        sx={{
          width: { xs: '100%', sm: 190 },
          height: { xs: 220, sm: 'auto' },
          objectFit: 'cover',
        }}
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h5">
            {building.title}
          </Typography>
          {building.description.map((item, ind) => (
            <Typography key={ind} variant="body2" sx={{ mb: 1 }}>
              {item}
            </Typography>
          ))}
        </CardContent>
        <CardActions sx={{ justifyContent: reverse ? 'flex-start' : 'flex-end' }}>
          <Button size="small" component={RouterLink} to={`/building/${buildingIndex}`}>
            Подробнее
          </Button>
        </CardActions>
      </Box>
    </Card>
  );
}

export default BuildCard;
