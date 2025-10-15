import React, { useEffect, useState, useMemo } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { useNavigate } from 'react-router-dom';

const locales = {
  'en-US': require('date-fns/locale/en-US'),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const CalendarView = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      const events = data
        .filter((t) => t.dueDate)
        .map((task) => ({
          id: task._id,
          title: task.title,
          start: new Date(task.dueDate),
          end: new Date(task.dueDate),
          allDay: true,
        }));
      setEvents(events);
    };
    fetchTasks();
  }, []);

  const onSelectEvent = (event) => {
    navigate(`/edit-task/${event.id}`);
  };

  const onSelectSlot = (slotInfo) => {
    const dateStr = slotInfo.start.toISOString().substring(0, 10);
    navigate(`/add-task?date=${dateStr}`);
  };

  return (
    <Calendar
      localizer={localizer}
      events={events}
      startAccessor="start"
      endAccessor="end"
      style={{ height: 500, margin: '20px' }}
      selectable
      onSelectEvent={onSelectEvent}
      onSelectSlot={onSelectSlot}
    />
  );
};

export default CalendarView;
