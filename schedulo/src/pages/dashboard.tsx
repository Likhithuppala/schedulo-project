import React, { useEffect, useRef, useState } from "react";
import { List, Input } from "antd";
import {
  SearchOutlined,
  ShareAltOutlined,
  NotificationOutlined,
  LogoutOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/event-context";
import GlossyButton from "../common-components/button";
import BackButton from "../common-components/back-button";
import "./dashboard.css";

const Dashboard: React.FC = () => {
  const { events } = useEvents();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  // close on click outside
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (!menuOpen) return;
      if (
        menuRef.current &&
        hamburgerRef.current &&
        !menuRef.current.contains(target) &&
        !hamburgerRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <div className="dashboard-container">
      {/* fixed back button (left) */}
      <div
        className="top-left"
        onClick={() => {
          navigate("/login");
        }}
      >
    <BackButton className="back-button" to="/landing-page" />  
    </div>

      {/* fixed hamburger (right) */}
      <button
        ref={hamburgerRef}
        className="hamburger-btn"
        aria-expanded={menuOpen}
        aria-label="Open menu"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <MenuOutlined />
      </button>

      {/* dropdown panel - positioned close to the left and below hamburger */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="dropdown-panel"
          role="menu"
          aria-label="Dashboard options"
        >
          <button
            className="dropdown-item"
            onClick={() => {
              setMenuOpen(false);
              // navigate to share form
              navigate("/share-form");
            }}
            role="menuitem"
          >
            <ShareAltOutlined className="dropdown-icon" />
            <span>Share Form</span>
          </button>

          <button
            className="dropdown-item"
            onClick={() => {
              setMenuOpen(false);
              // navigate to broadcast event page
              navigate("/broadcast-event");
            }}
            role="menuitem"
          >
            <NotificationOutlined className="dropdown-icon" />
            <span>Broadcast Event</span>
          </button>

          <button
            className="dropdown-item danger"
            onClick={() => {
              setMenuOpen(false);
              // example logout action
              navigate("/logout");
            }}
            role="menuitem"
          >
            <LogoutOutlined className="dropdown-icon" />
            <span>Logout</span>
          </button>
        </div>
      )}

      {/* Enhanced Header at the top center */}
      <header className="dashboard-header">
        <h1>Dashboard</h1>
      </header>

      {/* Centered content (search, create button, empty text or list) */}
      <main className="center-area">
        <Input
          className="search-input"
          placeholder="Search events"
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <GlossyButton
          onClick={() => {
            navigate("/event-editor/create");
          }}
        >
          Create Event
        </GlossyButton>

        {events.length === 0 ? (
          <p className="no-events">No events yet. Create your first event!</p>
        ) : (
          <List
            className="event-list"
            dataSource={events.filter((e) =>
              e.title.toLowerCase().includes(search.toLowerCase())
            )}
            renderItem={(event) => (
              <List.Item className="event-item">
                <img
                  src={event.profilePhoto}
                  alt="photo"
                  className="event-photo"
                />
                <div className="event-details">
                  <h3>{event.title}</h3>
                  <p>
                    {event.date} {event.time}
                  </p>
                  <p>
                    Reminders: {event.reminders.map((r) => r.time).join(", ")}
                  </p>
                </div>
                <GlossyButton
                  onClick={() => navigate(`/event-editor/edit/${event.id}`)}
                  className="edit-button"
                >
                  Edit
                </GlossyButton>
                <GlossyButton
                  danger
                  onClick={() => {}}
                  className="delete-button"
                >
                  Delete
                </GlossyButton>
              </List.Item>
            )}
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;