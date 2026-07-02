import React from 'react';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventClickArg, EventDropArg } from '@fullcalendar/core';
import { EventResizeDoneArg } from '@fullcalendar/interaction';

interface CalendarComponentProps {
  events: any[];
  onSelect: (info: any) => void;
  onEventClick: (info: EventClickArg) => void;
  onEventChange: (info: EventDropArg | EventResizeDoneArg) => void;
  calendarRef: React.RefObject<FullCalendar>;
  canEdit?: boolean;
}

const CalendarComponent: React.FC<CalendarComponentProps> = ({ events, onSelect, onEventClick, onEventChange, calendarRef, canEdit = true }) => {
  const today = new Date();
  const initialDateStr = new Date(today.setDate(today.getDate() - today.getDay())).toLocaleDateString('en-CA');

  return (
    <div className="col-md-10">
      <div className="calendar-container">
        <FullCalendar
          ref={calendarRef}
          plugins={[timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          initialDate={initialDateStr}
          firstDay={0}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'timeGridWeek,timeGridDay'
          }}
          selectable={canEdit}
          editable={canEdit}
          eventOverlap={true}
          allDaySlot={false}
          slotMinTime="06:00:00"
          slotMaxTime="20:00:00"
          slotDuration="00:30:00"
          timeZone="UTC"
          events={events}
          dayHeaderFormat={{ weekday: 'long' }}
          height="auto"
          select={onSelect}
          eventClick={onEventClick}
          eventDrop={onEventChange}
          eventResize={onEventChange}
        />
      </div>
    </div>
  );
};

export default CalendarComponent;
