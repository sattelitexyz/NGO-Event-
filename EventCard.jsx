import React from "react";

function EventCard({ event, registerEvent, isRegistered }) {
  if (!event) return null; // safety check

  return (
    <div className="card">
      <h3>{event.title}</h3>

      <p>
        <b>Date:</b>{" "}
        {event.date ? new Date(event.date).toDateString() : "Loading..."}
      </p>

      <p>
        <b>Location:</b> {event.location}
      </p>

      {isRegistered ? (
        <button className="registered">
          Registered ✅
        </button>
      ) : (
        <button
          className="register"
          onClick={() => registerEvent(event.id)}
        >
          Register
        </button>
      )}
    </div>
  );
}

export default EventCard;