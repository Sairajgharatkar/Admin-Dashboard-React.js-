import { useState } from "react";
import "./Chat.css";

export default function Chat({ chats, goTo, sendMessage }) {
  const rooms = Object.keys(chats);
  const [activeRoom, setActiveRoom] = useState("Operations");
  const [message, setMessage] = useState("");

  const submitMessage = (event) => {
    event.preventDefault();
    if (!message.trim()) {
      return;
    }
    sendMessage(activeRoom, message.trim());
    setMessage("");
  };

  return (
    <section className="chat-page">
      <div className="page-heading">
        <div>
          <p>Team room</p>
          <h2>{activeRoom} Chat</h2>
        </div>
        <button className="page-action" onClick={() => goTo("todo")} type="button">Create Task</button>
      </div>
      <div className="chat-layout">
        <aside className="chat-list">
          {rooms.map((room) => (
            <button className={room === activeRoom ? "active" : ""} key={room} onClick={() => setActiveRoom(room)} type="button">
              <span>{room}</span>
              <small>{chats[room].length} chats</small>
            </button>
          ))}
        </aside>
        <div className="chat-window">
          <div className="messages-list">
            {chats[activeRoom].map((item) => (
              <article className={item.sender === "Admin" ? "message admin-message" : "message"} key={item.id}>
                <b>{item.sender}</b>
                <p>{item.text}</p>
                <span>{item.time}</span>
              </article>
            ))}
          </div>
          <form className="chat-compose" onSubmit={submitMessage}>
            <input onChange={(event) => setMessage(event.target.value)} placeholder={`Write in ${activeRoom}`} value={message} />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </section>
  );
}
