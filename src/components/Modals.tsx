import React, { useState, useEffect } from 'react';
import { Teacher } from './FilterBar';

export interface Room {
  id: string | number;
  name: string;
  capacity?: number;
}

export interface ModalData {
  id?: string;
  class_name?: string;
  room_id?: string | number;
  teacher_id?: string | number;
  start?: string;
  end?: string;
  day?: string;
  startTimeFormatted?: string;
  endTimeFormatted?: string;
}

export interface ClassModalState {
  isOpen: boolean;
  type: 'create' | 'edit';
  data: ModalData;
}

export interface ConflictRoomModalState {
  isOpen: boolean;
  availableRooms: Room[];
  conflicts: any[];
  pendingRequest: any;
}

interface ModalWrapperProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  id: string;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ isOpen, children, id }) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="modal fade show d-block" id={id} tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered justify-content-center">
          {children}
        </div>
      </div>
    </>
  );
}

interface ModalsProps {
  rooms: Room[];
  teachers: Teacher[];
  classModal: ClassModalState;
  setClassModal: React.Dispatch<React.SetStateAction<ClassModalState>>;
  conflictRoomModal: ConflictRoomModalState;
  setConflictRoomModal: React.Dispatch<React.SetStateAction<ConflictRoomModalState>>;
  conflictTeacherModal: boolean;
  setConflictTeacherModal: React.Dispatch<React.SetStateAction<boolean>>;
  deleteConfirmModal: { isOpen: boolean, eventId: string | null };
  setDeleteConfirmModal: React.Dispatch<React.SetStateAction<{ isOpen: boolean, eventId: string | null }>>;
  processFormSubmit: (pendingRequest: any) => void;
  handleDelete: (id: string) => void;
  canEdit?: boolean;
}

const Modals: React.FC<ModalsProps> = ({
  rooms,
  teachers,
  classModal,
  setClassModal,
  conflictRoomModal,
  setConflictRoomModal,
  conflictTeacherModal,
  setConflictTeacherModal,
  deleteConfirmModal,
  setDeleteConfirmModal,
  processFormSubmit,
  handleDelete,
  canEdit = true
}) => {
  const [formData, setFormData] = useState({ class_name: '', room_id: '', teacher_id: '' });
  
  useEffect(() => {
    if (classModal.isOpen) {
      setFormData({
        class_name: classModal.data.class_name || '',
        room_id: classModal.data.room_id?.toString() || '',
        teacher_id: classModal.data.teacher_id?.toString() || ''
      });
    }
  }, [classModal]);

  const onClassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: classModal.data.id || '',
      start: classModal.data.start,
      end: classModal.data.end,
      day: classModal.data.day,
      ...formData
    };
    processFormSubmit({
      action: classModal.type,
      data: payload,
      isEventChange: false
    });
  };

  const handleConflictRoomOk = () => {
    const selectedRoom = (document.getElementById('conflictRoomSelect') as HTMLSelectElement).value;
    const { pendingRequest } = conflictRoomModal;
    if (pendingRequest && pendingRequest.data) {
      pendingRequest.data.room_id = selectedRoom;
      processFormSubmit(pendingRequest);
    }
    setConflictRoomModal(prev => ({...prev, isOpen: false}));
  };

  return (
    <>
      <ModalWrapper isOpen={classModal.isOpen} onClose={() => setClassModal(p => ({...p, isOpen: false}))} id="classModal">
        <form onSubmit={onClassSubmit} className="w-100">
          <div className="modal-content">
            <div className="modal-header bg-primary">
              <h5 className="modal-title">{classModal.type === 'create' ? 'Schedule Class' : 'Edit Class'}</h5>
              <button type="button" className="btn-close" onClick={() => setClassModal(p => ({...p, isOpen: false}))}></button>
            </div>
            <div className="modal-body">
              <div className="row mb-3">
                <label className="col-sm-3 col-form-label">Class Name</label>
                <div className="col-sm-9">
                  <input type="text" className="form-control" required disabled={!canEdit}
                    value={formData.class_name} onChange={e => setFormData({...formData, class_name: e.target.value})} />
                </div>
              </div>
              <div className="row mb-3">
                <label className="col-sm-3 col-form-label">Room</label>
                <div className="col-sm-9">
                  <select className="form-select" required disabled={!canEdit} value={formData.room_id} onChange={e => setFormData({...formData, room_id: e.target.value})}>
                    <option value="">Select a room...</option>
                    {rooms.map(r => <option key={r.id} value={r.id}>{r.name} (Cap: {r.capacity || 'N/A'})</option>)}
                  </select>
                </div>
              </div>
              <div className="row mb-3">
                <label className="col-sm-3 col-form-label">Teacher</label>
                <div className="col-sm-9">
                  <select className="form-select" required disabled={!canEdit} value={formData.teacher_id} onChange={e => setFormData({...formData, teacher_id: e.target.value})}>
                    <option value="">Select a teacher...</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <hr />
              <p><strong>Day:</strong> {classModal.data.day}</p>
              <p><strong>Start Time:</strong> {classModal.data.startTimeFormatted}</p>
              <p><strong>End Time:</strong> {classModal.data.endTimeFormatted}</p>
            </div>
            <div className="modal-footer">
              {canEdit && <button type="submit" className="btn btn-primary">Save</button>}
              {(classModal.type === 'edit' && canEdit) && (
                <button type="button" className="btn btn-danger me-2" onClick={() => setDeleteConfirmModal({isOpen: true, eventId: classModal.data.id || null})}>Delete</button>
              )}
              <button type="button" className="btn btn-secondary" onClick={() => setClassModal(p => ({...p, isOpen: false}))}>
                {canEdit ? 'Cancel' : 'Close'}
              </button>
            </div>
          </div>
        </form>
      </ModalWrapper>

      <ModalWrapper isOpen={conflictRoomModal.isOpen} onClose={() => setConflictRoomModal(p => ({...p, isOpen: false}))} id="conflictRoomModal">
        <div className="modal-content" style={{maxWidth: '400px', margin: '0 auto'}}>
          <div className="modal-header bg-danger">
            <h5 className="modal-title">Scheduling Conflict</h5>
            <button type="button" className="btn-close" onClick={() => setConflictRoomModal(p => ({...p, isOpen: false}))}></button>
          </div>
          <div className="modal-body">
            <p>That time slot is already taken in the chosen room.</p>
            <ul className="mb-2">
              {conflictRoomModal.conflicts.map(c => <li key={c.id}>{c.class_name}</li>)}
            </ul>
            <p>Please pick an available room:</p>
            <select id="conflictRoomSelect" className="form-select">
              {conflictRoomModal.availableRooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-danger" onClick={handleConflictRoomOk}>Use Selected Room</button>
            <button type="button" className="btn btn-secondary" onClick={() => setConflictRoomModal(p => ({...p, isOpen: false}))}>Cancel</button>
          </div>
        </div>
      </ModalWrapper>

      <ModalWrapper isOpen={conflictTeacherModal} onClose={() => setConflictTeacherModal(false)} id="conflictTeacherModal">
        <div className="modal-content" style={{maxWidth: '400px', margin: '0 auto'}}>
          <div className="modal-header bg-danger">
            <h5 className="modal-title">Double Booked Conflict</h5>
            <button type="button" className="btn-close" onClick={() => setConflictTeacherModal(false)}></button>
          </div>
          <div className="modal-body">
            <p>The teacher is already scheduled at that time.</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-danger" onClick={() => setConflictTeacherModal(false)}>Ok</button>
          </div>
        </div>
      </ModalWrapper>

      <ModalWrapper isOpen={deleteConfirmModal.isOpen} onClose={() => setDeleteConfirmModal(p => ({...p, isOpen: false}))} id="deleteConfirmModal">
         <div className="modal-content" style={{maxWidth: '400px', margin: '0 auto'}}>
            <div className="modal-header bg-danger">
                <h5 className="modal-title">Delete Class</h5>
                <button type="button" className="btn-close" onClick={() => setDeleteConfirmModal(p => ({...p, isOpen: false}))}></button>
            </div>
            <div className="modal-body">
                <p>Are you sure you want to delete this class?</p>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-danger" onClick={() => deleteConfirmModal.eventId && handleDelete(deleteConfirmModal.eventId)}>Delete</button>
                <button type="button" className="btn btn-secondary" onClick={() => setDeleteConfirmModal(p => ({...p, isOpen: false}))}>Cancel</button>
            </div>
        </div>
      </ModalWrapper>
    </>
  );
};

export default Modals;
