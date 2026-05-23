import { Link as RouterLink, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import structures from '../data';

function Building() {
  const { id } = useParams();
  const index = Number(id);
  const safeIndex = Number.isInteger(index) && index >= 0 && index < structures.length ? index : 0;
  const building = structures[safeIndex];

  return (
    <div>
      <Navbar active="1" />
      <Container maxWidth="lg" sx={{ mt: 2 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
          <Link component={RouterLink} underline="hover" color="inherit" to="/">
            Главная
          </Link>
          <Typography color="text.primary">{building.title}</Typography>
        </Breadcrumbs>

        <Typography variant="h4" component="h1" align="center" sx={{ mb: 3 }}>
          {building.title}
        </Typography>

        <Box
          component="img"
          src={building.img}
          alt={building.title}
          sx={{
            display: 'block',
            width: { xs: '100%', sm: '70%', md: '45%' },
            maxHeight: 420,
            objectFit: 'cover',
            mx: 'auto',
            mb: 4,
          }}
        />

        <Grid container spacing={3}>
          {building.description.map((paragraph, indexParagraph) => (
            <Grid key={indexParagraph} size={{ xs: 12, md: 6 }}>
              <Typography variant="body1" sx={{ textAlign: 'justify' }}>
                {paragraph}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </div>
  );
}

export default Building;
