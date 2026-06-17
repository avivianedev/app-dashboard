import Stack from "@mui/material/Stack";
import { Gauge } from "@mui/x-charts/Gauge";

const settings = {
  fcr: 98,
  transbordo: 74,
};

export default function GaugeChart() {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 1, md: 3 }}>
      <Gauge width={100} height={100} value={settings.fcr} />
      <Gauge
        width={100}
        height={100}
        value={settings.transbordo}
        valueMin={0}
        valueMax={100}
      />
    </Stack>
  );
}
