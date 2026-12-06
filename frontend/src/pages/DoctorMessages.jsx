import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  MessageSquare,
  Search,
  Send,
  UserRound,
  Stethoscope,
} from "lucide-react";
import "./DoctorMessages.css";

function DoctorMessages() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("support");
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState([
    {
      id: "support",
      name: "Hospital Support",
      role: "Support",
      messages: [
        {
          id: 1,
          text: "Welcome to the doctor workspace.",
          sender: "other",
          time: new Date().toISOString(),
        },
      ],
    },
  ]);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === selected
  );

  const filteredConversations = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(search.toLowerCase())
  );

  const sendMessage = (event) => {
    event.preventDefault();

    if (!message.trim() || !activeConversation) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: "me",
      time: new Date().toISOString(),
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selected
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
            }
          : conversation
      )
    );

    setMessage("");
  };

  return (
    <main className="doctor-messages-page">
      <header className="doctor-messages-header">
        <Link to="/doctor-dashboard" className="doctor-messages-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <h1>Messages</h1>
        <p>Doctor workspace communication area.</p>
      </header>

      <section className="doctor-messages-layout">
        <aside className="doctor-conversation-panel">
          <div className="doctor-conversation-title">
            <MessageSquare size={20} />
            <h2>Conversations</h2>
          </div>

          <label className="doctor-message-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations"
            />
          </label>

          <div className="doctor-conversation-list">
            {filteredConversations.map((conversation) => (
              <button
                type="button"
                key={conversation.id}
                className={`doctor-conversation-item ${
                  selected === conversation.id ? "selected" : ""
                }`}
                onClick={() => setSelected(conversation.id)}
              >
                <span className="doctor-conversation-avatar">
                  <UserRound size={19} />
                </span>
                <span className="doctor-conversation-info">
                  <strong>{conversation.name}</strong>
                  <small>{conversation.role}</small>
                </span>
              </button>
            ))}

            {filteredConversations.length === 0 && (
              <p className="doctor-messages-empty">
                No conversations found.
              </p>
            )}
          </div>
        </aside>

        <section className="doctor-chat-panel">
          {activeConversation ? (
            <>
              <header className="doctor-chat-header">
                <span className="doctor-conversation-avatar">
                  <Stethoscope size={19} />
                </span>
                <div>
                  <h2>{activeConversation.name}</h2>
                  <p>{activeConversation.role}</p>
                </div>
              </header>

              <div className="doctor-chat-messages">
                {activeConversation.messages.map((item) => (
                  <div
                    key={item.id}
                    className={`doctor-chat-message ${
                      item.sender === "me" ? "sent" : "received"
                    }`}
                  >
                    <p>{item.text}</p>
                    <time>
                      {new Date(item.time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </div>
                ))}
              </div>

              <form className="doctor-chat-form" onSubmit={sendMessage}>
                <input
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Type a message..."
                  aria-label="Message"
                />
                <button
                  type="submit"
                  disabled={!message.trim()}
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            <div className="doctor-messages-empty">
              Select a conversation to view messages.
            </div>
          )}
        </section>
      </section>

      <p className="doctor-messages-notice">
        Demo only: messages stay in this page's current state. They are not
        sent to patients or saved to the hospital database.
      </p>
    </main>
  );
}

export default DoctorMessages;