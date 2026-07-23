export const calculateAvgAbandoneds = (abandoned: number, received: number) => {
  const percent = (abandoned / received) * 100;
  return `${percent}%`;
};
