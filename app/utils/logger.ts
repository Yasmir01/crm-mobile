import AsyncStorage from "@react-native-async-storage/async-storage";
import { v4 as uuidv4 } from "uuid";

type LogEntry = {
  id: string;
  action: string;
  user?: string;
  role?: string;
  time: string;
};

export async function addLog(entry: Omit<LogEntry, "id" | "time">) {
  const logsRaw = await AsyncStorage.getItem("crmActivityLog");
  const logs: LogEntry[] = logsRaw ? JSON.parse(logsRaw) : [];

  const newLog: LogEntry = {
    id: uuidv4(),
    time: new Date().toLocaleString(),
    ...entry,
  };

  logs.unshift(newLog);
  await AsyncStorage.setItem("crmActivityLog", JSON.stringify(logs));
  return newLog;
}


