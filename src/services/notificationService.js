import { Log } from "../utils/logger";

const TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export const getNotifications = async () => {
  await Log("info", "api", "Fetching notifications");

  const response = await fetch(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await response.json();

  await Log("info", "api", "Notifications fetched successfully");

  return data;
};