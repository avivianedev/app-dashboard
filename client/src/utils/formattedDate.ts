export const isoToDateBR = (data: string) => {
  return new Date(data).toLocaleDateString("pt-BR");
};

export const isoToDateTimeBR = (data: string) => {
  return new Date(data).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });
};

export const formatteddiffInHours = (diffInHours: number) => {
  let hour = Math.floor(diffInHours);
  let minutes = Math.round((diffInHours - hour) * 60);

  if (minutes === 60) {
    minutes = 0;
    hour += 1;
  }

  const formattedHour = hour.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${formattedHour}: ${formattedMinutes}`;
};

export const convertTimeDifference = (timestamp: number) => {
  const currentDate = new Date().getTime();
  const diff_minutes = (currentDate - timestamp * 1000) / 1000 / 60;

  return diff_minutes;
};
