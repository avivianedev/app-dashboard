import style from "./Table.module.scss";

const data = [
  { ticket: "C2606-1234", description: "Desbloqueio de login", time: "299:41" },
  { ticket: "C2606-1234", description: "Windows", time: "299:41" },
  { ticket: "C2606-1234", description: "SISTEMAS", time: "299:41" },
  { ticket: "C2606-1234", description: "VPN", time: "299:41" },
  { ticket: "C2606-1234", description: "TOPDESK", time: "299:41" },
];

export const Table = () => {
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
        {data.map((d, index) => (
          <tr className={style.tRow} key={index}>
            <td className={style.tData}>{d.ticket}</td>
            <td className={style.tData}>{d.description}</td>
            <td className={style.tData}>{d.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
