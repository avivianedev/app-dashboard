import { formatteddiffInHours } from "../../utils/formattedDate";
import style from "./Table.module.scss";

interface AgingTicket {
  number: string;
  subcategory: string | null;
  diffInHours: number;
}

type TableProps = {
  tickets: AgingTicket[];
};

export const Table = ({ tickets }: TableProps) => {
  return (
    <table className={`${style.tableContainer} `}>
      <thead className={`${style.thead}`}>
        <tr className={style.tRow}>
          <th scope="col">Ticket</th>
          <th scope="col">Descrição</th>
          <th scope="col">Tempo Total</th>
        </tr>
      </thead>
      <tbody className={style.tBody}>
        {tickets.map((ticket, index) => (
          <tr className={style.tRow} key={index}>
            <td className={style.tData}>{ticket.number}</td>
            <td className={style.tData}>{ticket.subcategory}</td>
            <td className={style.tData}>
              {formatteddiffInHours(ticket.diffInHours)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
