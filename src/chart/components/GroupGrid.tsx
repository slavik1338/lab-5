import Container from '@mui/material/Container';
import { DataGrid, GridRowsProp, GridColDef } from '@mui/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import { tGroup } from '../groupdata';

type GroupProps = {
  data: tGroup;
};

function GroupGrid({ data }: GroupProps) {
  const rows: GridRowsProp = data;
  const columns: GridColDef[] = [
    { field: 'Группа', headerName: 'Группа', flex: 1, minWidth: 160 },
    { field: 'Минимальная высота', headerName: 'Минимальная высота', type: 'number', flex: 1, minWidth: 170 },
    { field: 'Максимальная высота', headerName: 'Максимальная высота', type: 'number', flex: 1, minWidth: 180 },
    { field: 'Средняя высота', headerName: 'Средняя высота', type: 'number', flex: 1, minWidth: 160 },
  ];

  return (
    <Container maxWidth="lg" sx={{ height: '520px', mt: '20px' }}>
      <DataGrid
        localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        rows={rows}
        columns={columns}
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

export default GroupGrid;
