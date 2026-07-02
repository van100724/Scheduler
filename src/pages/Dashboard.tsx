import React, { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import { useNavigate } from 'react-router-dom';
import FilterBar, { Teacher } from '../components/FilterBar';
import CalendarComponent from '../components/CalendarComponent';
import Modals, { Room, ClassModalState, ConflictRoomModalState } from '../components/Modals';
import { MOCK_ROOMS, MOCK_EVENTS, MOCK_TEACHERS } from '../mockData';

interface DashboardProps {
  user: any;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [selectedProgram, setSelectedProgram] = useState<string>('');
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [events, setEvents] = useState<any[]>(MOCK_EVENTS);
  const calendarRef = useRef<FullCalendar>(null);
  const navigate = useNavigate();

  const [classModal, setClassModal] = useState<ClassModalState>({ isOpen: false, type: 'create', data: {} });
  const [conflictRoomModal, setConflictRoomModal] = useState<ConflictRoomModalState>({ isOpen: false, availableRooms: [], conflicts: [], pendingRequest: null });
  const [conflictTeacherModal, setConflictTeacherModal] = useState<boolean>(false);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState<{ isOpen: boolean, eventId: string | null }>({ isOpen: false, eventId: null });

  const canEdit = user?.role === 'PROGRAM_HEAD';

  useEffect(() => {
    setRooms(MOCK_ROOMS);
  }, []);

  const handleTeacherToggle = (teacherId: string) => {
    setSelectedTeachers(prev => 
      prev.includes(teacherId) ? prev.filter(id => id !== teacherId) : [...prev, teacherId]
    );
  };

  // Filter events based on selected program and selected teachers
  const filteredEvents = events.filter(e => {
    const matchProgram = selectedProgram ? e.extendedProps?.program === selectedProgram : true;
    const matchTeacher = selectedTeachers.length > 0 ? selectedTeachers.includes(e.extendedProps?.teacher_id?.toString()) : true;
    return matchProgram && matchTeacher;
  });

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const formatTime = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const h = date.getUTCHours(), m = date.getUTCMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = (h + 11) % 12 + 1;
    return `${hour12}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const getDayName = (dateStr: string) => {
    if (!dateStr) return '';
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(dateStr).getDay()];
  };

  const handleSelect = (info: any) => {
    if (!canEdit) return;
    setClassModal({
      isOpen: true,
      type: 'create',
      data: {
        start: info.startStr,
        end: info.endStr,
        day: getDayName(info.startStr),
        startTimeFormatted: formatTime(info.startStr),
        endTimeFormatted: formatTime(info.endStr)
      }
    });
  };

  const handleEventClick = (info: any) => {
    const { event } = info;
    setClassModal({
      isOpen: true,
      type: 'edit',
      data: {
        id: event.id,
        class_name: event.title.split(' (')[0].trim(),
        room_id: event.extendedProps.room_id,
        teacher_id: event.extendedProps.teacher_id,
        start: event.start.toISOString(),
        end: event.end?.toISOString() || '',
        day: getDayName(event.start.toISOString()),
        startTimeFormatted: formatTime(event.start.toISOString()),
        endTimeFormatted: formatTime(event.end?.toISOString() || '')
      }
    });
  };

  const processFormSubmit = (pendingRequest: any) => {
    if (!canEdit) return;
    const { action, data } = pendingRequest;
    
    const teacher = MOCK_TEACHERS.find(t => t.id.toString() === data.teacher_id);
    const teacherName = teacher ? teacher.name : 'Unknown';
    const program = teacher ? teacher.department : '';

    if (action === 'create') {
      const newEvent = {
        id: Date.now().toString(),
        title: `${data.class_name} (${teacherName})`,
        start: data.start,
        end: data.end,
        extendedProps: { room_id: data.room_id, teacher_id: data.teacher_id, program }
      };
      setEvents([...events, newEvent]);
    } else {
      setEvents(events.map(ev => {
        if (ev.id === data.id) {
          return {
            ...ev,
            title: `${data.class_name} (${teacherName})`,
            start: data.start,
            end: data.end,
            extendedProps: { room_id: data.room_id, teacher_id: data.teacher_id, program }
          };
        }
        return ev;
      }));
    }
    
    setClassModal(prev => ({...prev, isOpen: false}));
  };

  const handleEventChange = (info: any) => {
    if (!canEdit) {
      info.revert();
      return;
    }
    const { event } = info;
    setEvents(events.map(ev => {
      if (ev.id === event.id) {
        return {
          ...ev,
          start: event.start.toISOString(),
          end: event.end?.toISOString() || ev.end
        };
      }
      return ev;
    }));
  };

  const handleDelete = (id: string) => {
    if (!canEdit) return;
    setEvents(events.filter(ev => ev.id !== id));
    setDeleteConfirmModal({ isOpen: false, eventId: null });
    setClassModal(prev => ({...prev, isOpen: false}));
  };

  return (
    <div className="container-fluid py-4 px-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <div>
          <h2 className="mb-1 fw-bolder">Class Schedule Hub</h2>
          <p className="text-secondary mb-0 small">Welcome, {user?.name} &mdash; <span className="badge bg-primary text-white">{user?.role}</span></p>
        </div>
        <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Sign Out</button>
      </div>
      
      {/* Filter Bar */}
      <FilterBar 
        selectedProgram={selectedProgram}
        onProgramChange={setSelectedProgram}
        teachers={teachers}
        setTeachers={setTeachers}
        selectedTeachers={selectedTeachers}
        onTeacherToggle={handleTeacherToggle}
      />
      
      {/* Calendar Area */}
      <div className="row mt-4">
        <div className="col-12">
          <CalendarComponent 
            events={filteredEvents}
            calendarRef={calendarRef}
            onSelect={handleSelect}
            onEventClick={handleEventClick}
            onEventChange={handleEventChange}
            canEdit={canEdit}
          />
        </div>
      </div>
      
      <Modals 
        rooms={rooms} 
        teachers={teachers}
        classModal={classModal}
        setClassModal={setClassModal}
        conflictRoomModal={conflictRoomModal}
        setConflictRoomModal={setConflictRoomModal}
        conflictTeacherModal={conflictTeacherModal}
        setConflictTeacherModal={setConflictTeacherModal}
        deleteConfirmModal={deleteConfirmModal}
        setDeleteConfirmModal={setDeleteConfirmModal}
        processFormSubmit={processFormSubmit}
        handleDelete={handleDelete}
        canEdit={canEdit}
      />
    </div>
  );
};

export default Dashboard;
