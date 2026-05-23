import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { tGroup } from '../groupdata';
import SettingChart, { tSeries } from './SettingChart';

type GroupChartProps = {
  data: tGroup;
};

function GroupChart({ data }: GroupChartProps) {
  const [series, setSeries] = React.useState<tSeries>({
    'Максимальная высота': true,
    'Средняя высота': false,
    'Минимальная высота': false,
  });
  const [isBar, setIsBar] = React.useState(true);

  const seriesY = Object.entries(series)
    .filter((item) => item[1] === true)
    .map((item) => ({ dataKey: item[0], label: item[0] }));

  const visibleSeriesCount = seriesY.length;

  const chartSetting = {
    yAxis: [{ label: 'Высота (м)' }],
    height: 400,
    margin: { left: 80, right: 30, top: 30, bottom: 70 },
  };

  return (
    <Container maxWidth="lg">
      <SettingChart series={series} setSeries={setSeries} isBar={isBar} setIsBar={setIsBar} />

      {visibleSeriesCount === 0 ? (
        <Typography align="center" sx={{ my: 6 }}>
          Выберите хотя бы один показатель для отображения диаграммы.
        </Typography>
      ) : isBar ? (
        <BarChart
          dataset={data}
          xAxis={[{ scaleType: 'band', dataKey: 'Группа' }]}
          series={seriesY}
          barLabel={visibleSeriesCount === 1 ? 'value' : undefined}
          slotProps={{
            legend: {
              position: { vertical: 'bottom', horizontal: 'center' },
            },
          }}
          {...chartSetting}
        />
      ) : (
        <LineChart
          dataset={data}
          xAxis={[{ scaleType: 'point', dataKey: 'Группа' }]}
          series={seriesY}
          slotProps={{
            legend: {
              position: { vertical: 'bottom', horizontal: 'center' },
            },
          }}
          {...chartSetting}
        />
      )}
    </Container>
  );
}

export default GroupChart;
