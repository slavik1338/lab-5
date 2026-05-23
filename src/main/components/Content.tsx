import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import structures from '../../data';
import BuildCard from './BuildCard';

const cardIndexes = [3, 6, 9, 7];
const cardData = cardIndexes.map((index) => structures[index]);

function Content() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Grid container spacing={{ xs: 3, md: 6 }}>
        {cardData.map((item, index) => (
          <Grid key={item.title} size={{ xs: 12, md: 6 }}>
            <BuildCard building={item} buildingIndex={cardIndexes[index]} reverse={index % 2 === 1} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Content;
