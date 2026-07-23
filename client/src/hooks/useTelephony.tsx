import { useEffect, useState } from "react";
import type { Telephony } from "../types/telephony";
import { fetchDataTelephony } from "../services/telephonyService";

export const useTelephony = () => {
  const [dataTelephony, setDataTelephony] = useState<Telephony>();

  const loadTelephony = async () => {
    const response = await fetchDataTelephony();

    if (response) {
      setDataTelephony(response);
    }
  };

  useEffect(() => {
    const load = async () => {
      await loadTelephony();
    };
    load();
    const interval = setInterval(load, 2 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return dataTelephony;
};
