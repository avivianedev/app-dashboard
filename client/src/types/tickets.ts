export type DailyTickets = {
  numero: string;
  status: string;
  criador_ficha: string | null;
  data_criacao: string;
  data_encerramento: string | null;
  fila_responsavel: string;
  categoria: string | null;
  subcategoria: string | null;
  solicitante: string;
  origem: string;
};
