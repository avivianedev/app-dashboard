import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

export default function Variants() {
  const { isDark } = useTheme();
  return (
    <Stack spacing={1} sx={{ marginTop: 5, minHeight: 150 }}>
      <Skeleton
        variant="text"
        sx={{
          fontSize: "1rem",
          backgroundColor: isDark ? "rgba(255,255,255,0.11)" : "",
        }}
      />

      <Skeleton
        variant="circular"
        width={40}
        height={40}
        sx={{ backgroundColor: isDark ? "rgba(255,255,255,0.11)" : "" }}
      />
      <Skeleton
        variant="rectangular"
        width={210}
        height={60}
        sx={{ backgroundColor: isDark ? "rgba(255,255,255,0.11)" : "" }}
      />
      <Skeleton
        variant="rounded"
        width={210}
        height={60}
        sx={{ backgroundColor: isDark ? "rgba(255,255,255,0.11)" : "" }}
      />
    </Stack>
  );
}
