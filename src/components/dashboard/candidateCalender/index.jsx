import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

const CandidateCalendarScheduler = () => {
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ id: "", title: "", start: null });
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Load saved events from localStorage
  useEffect(() => {
    const savedEvents =
      JSON.parse(localStorage.getItem("calendarEvents")) || [];
    const formattedEvents = savedEvents.map((event) => ({
      ...event,
      start: new Date(event.start), // Convert stored date string to Date object
    }));
    setEvents(formattedEvents);
  }, []);

  // Save events whenever they change
  useEffect(() => {
    if (events.length > 0) {
      localStorage.setItem("calendarEvents", JSON.stringify(events));
    }
  }, [events]);

  // Handle adding a new event
  const handleAddEvent = () => {
    if (newEvent.title.trim() === "") return;
    const newEventData = { ...newEvent, id: Date.now().toString() };
    setEvents([...events, newEventData]);
    setOpen(false);
  };

  // Handle dragging an event
  const handleEventDrop = (eventDropInfo) => {
    const updatedEvents = events.map((event) =>
      event.id === eventDropInfo.event.id
        ? { ...event, start: eventDropInfo.event.start }
        : event
    );
    setEvents(updatedEvents);
  };

  // Show event details first, then allow editing
  const handleEventClick = (clickInfo) => {
    setSelectedEvent({
      id: clickInfo.event.id,
      title: clickInfo.event.title,
      start: clickInfo.event.start,
    });
    setDetailsOpen(true);
  };

  // Open edit modal from details modal
  const handleOpenEdit = () => {
    setDetailsOpen(false);
    setEditOpen(true);
  };

  // Save edited event
  const handleEditEvent = () => {
    setEvents(
      events.map((event) =>
        event.id === selectedEvent.id
          ? { ...event, title: selectedEvent.title, start: selectedEvent.start }
          : event
      )
    );
    setEditOpen(false);
  };

  // Delete an event
  const handleDeleteEvent = () => {
    setEvents(events.filter((event) => event.id !== selectedEvent.id));
    setDetailsOpen(false);
  };

  return (
    <div className="p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        editable={true}
        droppable={true}
        events={events}
        dateClick={(arg) => {
          setNewEvent({ id: "", title: "", start: arg.date });
          setOpen(true);
        }}
        eventDrop={handleEventDrop}
        eventClick={handleEventClick} // First show details
      />

      {/* Add Event Modal */}
      {open && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogTitle>Add New Event</DialogTitle>
            <Input
              type="text"
              placeholder="Event Title"
              value={newEvent.title}
              onChange={(e) =>
                setNewEvent({ ...newEvent, title: e.target.value })
              }
            />
            <Button onClick={handleAddEvent}>Add Event</Button>
          </DialogContent>
        </Dialog>
      )}

      {/* Event Details Modal (First Step) */}
      {detailsOpen && selectedEvent && (
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent>
            <DialogTitle>Schedule Details</DialogTitle>
            <p>
              <strong>Title:</strong> {selectedEvent.title}
            </p>
            <p>
              <strong>Date:</strong> {format(selectedEvent.start, "PPPP p")}
            </p>
            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={handleOpenEdit}>Edit Schedule</Button>
              <Button onClick={handleDeleteEvent} variant="destructive">
                Delete
              </Button>
              <Button onClick={() => setDetailsOpen(false)} variant="secondary">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Event Modal (Second Step) */}
      {editOpen && selectedEvent && (
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent>
            <DialogTitle>Edit Schedule</DialogTitle>
            <Input
              type="text"
              value={selectedEvent.title}
              onChange={(e) =>
                setSelectedEvent({ ...selectedEvent, title: e.target.value })
              }
            />
            <Input
              type="datetime-local"
              value={format(selectedEvent.start, "yyyy-MM-dd'T'HH:mm")}
              onChange={(e) =>
                setSelectedEvent({
                  ...selectedEvent,
                  start: new Date(e.target.value),
                })
              }
            />
            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={handleEditEvent}>Save Changes</Button>
              <Button onClick={() => setEditOpen(false)} variant="secondary">
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default CandidateCalendarScheduler;
