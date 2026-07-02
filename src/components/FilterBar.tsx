import React, { useEffect } from 'react';
import { MOCK_TEACHERS } from '../mockData';

export interface Teacher {
  id: string | number;
  name: string;
  department?: string;
}

interface FilterBarProps {
  selectedProgram: string;
  onProgramChange: (prog: string) => void;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  selectedTeachers: string[];
  onTeacherToggle: (teacherId: string) => void;
}

const PROGRAMS = [
  { id: '', label: 'All Departments' },
  { id: 'ITP', label: 'Information Tech' },
  { id: 'TEP', label: 'Teacher Education' },
  { id: 'CJP', label: 'Criminal Justice' },
  { id: 'HMP', label: 'Hospital Mgmt' },
  { id: 'BAP', label: 'Business Admin' }
];

const FilterBar: React.FC<FilterBarProps> = ({ 
  selectedProgram, onProgramChange, teachers, setTeachers, selectedTeachers, onTeacherToggle 
}) => {
  useEffect(() => {
    if (selectedProgram) {
      setTeachers(MOCK_TEACHERS.filter(t => t.department === selectedProgram));
    } else {
      setTeachers(MOCK_TEACHERS);
    }
  }, [selectedProgram, setTeachers]);

  return (
    <div className="filter-bar mb-4">
      {/* Department Pills */}
      <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
        <span className="text-secondary fw-bold me-2 small text-uppercase">Program</span>
        {PROGRAMS.map(prog => (
          <button 
            key={prog.id}
            className={`btn-pill ${selectedProgram === prog.id ? 'active' : ''}`}
            onClick={() => onProgramChange(prog.id)}
          >
            {prog.label}
          </button>
        ))}
      </div>

      {/* Teacher Chips */}
      <div className="d-flex flex-wrap gap-2 align-items-center">
        <span className="text-secondary fw-bold me-2 small text-uppercase">Instructors</span>
        {teachers.map(teacher => {
          const isSelected = selectedTeachers.includes(teacher.id.toString());
          return (
            <div 
              key={teacher.id}
              className={`chip ${isSelected ? 'active' : ''}`}
              onClick={() => onTeacherToggle(teacher.id.toString())}
            >
              <div className="avatar">{teacher.name.charAt(0)}</div>
              <span>{teacher.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilterBar;
