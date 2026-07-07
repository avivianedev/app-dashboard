export const isoToDateBR = (data: string) => {
  return new Date(data).toLocaleDateString("pt-BR");
};

export const isoToDateTimeBR = (data: string) => {
  return new Date(data).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });
};
