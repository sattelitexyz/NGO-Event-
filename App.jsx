import React, { useEffect, useState } from "react";
import EventCard from "./component/EventCard";

function App() {
  const [events, setEvents] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [filter, setFilter] = useState("all");

  // API FETCH
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const mappedEvents = data.slice(0, 20).map((post) => {
          const randomDays = Math.floor(Math.random() * 20) - 10;

          const date = new Date();
          date.setDate(date.getDate() + randomDays);

          return {
            id: post.id,
            title: post.title,
            location: "Community Hall",
            date: date
          };
        });

        setEvents(mappedEvents);
      });
  }, []);

  // REGISTER FUNCTION
  const registerEvent = (id) => {
    if (!registeredEvents.includes(id)) {
      setRegisteredEvents([...registeredEvents, id]);
    }
  };

  // FILTER + SEARCH
  const filteredEvents = events
    .filter((event) =>
      event.title.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((event) => {
      if (filter === "upcoming") return event.date > new Date();
      if (filter === "past") return event.date < new Date();
      return true;
    });

  return (
    <div className="container">
      <h1>NGO Event Explorer 🤝</h1>

      <h3>Total Registered Events: {registeredEvents.length}</h3>

      <div className="controls">
        <input
          type="text"
          placeholder="Search events..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Events</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </select>
      </div>

      <div className="events">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            registerEvent={registerEvent}
            isRegistered={registeredEvents.includes(event.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;