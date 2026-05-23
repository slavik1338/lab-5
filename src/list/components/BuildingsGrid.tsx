import Container from '@mui/material/Container';
import buildings from '../table';
import { DataGrid, GridRowsProp, GridColDef } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';

function BuildingsGrid() {
  const rows: GridRowsProp = buildings;
  const columns: GridColDef[] = [
    { field: 'Название', headerName: 'Название', flex: 1, minWidth: 190 },
    { field: 'Тип', flex: 0.7, minWidth: 150 },
    { field: 'Страна', flex: 0.5, minWidth: 120 },
    { field: 'Город', flex: 0.5, minWidth: 140 },
    { field: 'Год', type: 'number', minWidth: 100 },
    { field: 'Высота', type: 'number', minWidth: 100 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: '700px', mt: '20px' }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
        showToolbar
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
        }}
        pageSizeOptions={[5, 10, 25, 100]}
        disableRowSelectionOnClick
      />
    </Container>
  );
}

export default BuildingsGrid;
