const TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export const Log = async (
  level,
  packageName,
  message
) => {
  try {
    await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          stack: "frontend",
          level,
          package: packageName,
          message,
        }),
      }
    );
  } catch (error) {
    console.error(error);
  }
};