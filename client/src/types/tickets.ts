export type DailyTickets = {
  number: string;
  status: string;
  createdBy: string | null;
  creationDate: string;
  completedDate: string | null;
  operatorGroup: string;
  operator: string | null;
  category: string | null;
  subcategory: string | null;
  requester: string;
  origin: string;
  callType: string;
  sla_target: string | null;
};
