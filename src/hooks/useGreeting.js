import { useState, useEffect } from "react";

function useGreeting() {
  const [greeting, setGreeting] = useState("");
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const now = new Date();
      const hour = now.getHours();

      // Determine greeting based on time
      let timeOfDay;
      if (hour >= 5 && hour < 12) {
        timeOfDay = "Morning";
      } else if (hour >= 12 && hour < 17) {
        timeOfDay = "Afternoon";
      } else if (hour >= 17 && hour < 21) {
        timeOfDay = "Evening";
      } else {
        timeOfDay = "Night";
      }

      setGreeting(`Good ${timeOfDay}, World!`);

      // Format date as "Monday, Nov 10"
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

      const dayName = days[now.getDay()];
      const monthName = months[now.getMonth()];
      const date = now.getDate();

      setFormattedDate(`${dayName}, ${monthName} ${date}`);
    };

    updateGreeting();
    // Update every minute
    const interval = setInterval(updateGreeting, 60000);

    return () => clearInterval(interval);
  }, []);

  return { greeting, formattedDate };
}

export default useGreeting;

