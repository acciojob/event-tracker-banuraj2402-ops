
      buttons: {
        right: [
          {
            text: "Save",
            className: "mm-popup__btn",
            action: () => saveEvent(date, existingEvent)
          }
        ]
      }
    });
  };

  const deleteEvent = eventToDelete => {
    setEvents(currentEvents =>
      currentEvents.filter(event => event.id !== eventToDelete.id)
    );
    Popup.close();
  };

  const openEventOptions = event => {
    Popup.create({
      title: event.title,
      content: (
        <div className="event-details">
          <p>{event.location || "No location added"}</p>
          <p>{moment(event.start).format("MMMM D, YYYY")}</p>
        </div>
      ),
      buttons: {
        left: [
          {
            text: "Delete",
            className: "mm-popup__btn mm-popup__btn--danger",
            action: () => deleteEvent(event)
          }
        ],
        right: [
          {
            text: "Edit",
            className: "mm-popup__btn mm-popup__btn--info",
            action: () => openEventForm(event.start, event)
          }
        ]
      }
    });
  };

  const handleSelectSlot = slotInfo => {
    openEventForm(slotInfo.start);
  };

  const eventStyleGetter = event => ({
    style: {
      backgroundColor: isPastEvent(event) ? PAST_COLOR : UPCOMING_COLOR,
      borderColor: isPastEvent(event) ? PAST_COLOR : UPCOMING_COLOR
    }
  });

  return (
    <div className="app">
      {/* Do not remove the main div */}
      <div className="calendar-shell">
        <div className="calendar-header">
          <h1>Event Tracker</h1>
          <div className="filter-actions">
            <button
              className={`btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`btn ${filter === "past" ? "active" : ""}`}
              onClick={() => setFilter("past")}
            >
              Past
            </button>
            <button
              className={`btn ${filter === "upcoming" ? "active" : ""}`}
              onClick={() => setFilter("upcoming")}
            >
              Upcoming
            </button>
          </div>
        </div>

        <Calendar
          selectable
          localizer={localizer}
          events={visibleEvents}
          startAccessor="start"
          endAccessor="end"
          onSelectSlot={handleSelectSlot}
          onSelectEvent={openEventOptions}
          eventPropGetter={eventStyleGetter}
          views={["month"]}
          defaultView="month"
          popup
        />
      </div>
      <Popup />
    </div>
  );
};

export default App;
