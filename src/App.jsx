import { useEffect, useState } from "react";
import { getNotifications } from "./services/notificationService";
import FilterBar from "./components/FilterBar";


function App() {
  const [notifications, setNotifications] = useState([]);
const [filter, setFilter] = useState("All");
  useEffect(() => {
    getNotifications().then((data) => {
      setNotifications(data.notifications);
    });
  }, []);


  const priority = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const sorted = [...notifications].sort((a, b) => {
    if (priority[b.Type] !== priority[a.Type]) {
      return priority[b.Type] - priority[a.Type];
    }
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });

  const topNotifications = sorted.slice(0, 10);


   const filteredNotifications =
  filter === "All"
    ? topNotifications
    : topNotifications.filter(
        (item) => item.Type === filter
      );
return (
  <div style={{ padding: "20px" }}>
    <h1>Top Priority Notifications</h1>
<FilterBar
  filter={filter}
  setFilter={setFilter}
/>
    {filteredNotifications.map((item) => (
      <div
        key={item.ID}
        style={{
          border: "2px solid green",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "10px",
        }}
      >
        <h3>{item.Type}</h3>
        <p>{item.Message}</p>
        <small>{item.Timestamp}</small>
      </div>
    ))}

    <h1>All Notifications</h1>

    {notifications.map((item) => (
      <div
        key={item.ID}
        style={{
          border: "1px solid gray",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "10px",
        }}
      >
        <h3>{item.Type}</h3>
        <p>{item.Message}</p>
        <small>{item.Timestamp}</small>
      </div>
    ))}
  </div>
);
}

export default App;