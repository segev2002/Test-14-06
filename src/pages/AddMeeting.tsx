import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getTeams, createMeeting } from '../services/api';
import type { Team } from '../services/api';
import CustomDateTimePicker from '../components/CustomDateTimePicker';
import './AddMeeting.css';

const ROOMS = ['Work shop hub', 'Main meeting room', 'Cyber room', 'Green house'];

interface Form { team_id: string; start_time: string; end_time: string; description: string; room: string; }
interface Errors { team_id?: string; start_time?: string; end_time?: string; description?: string; room?: string; }

const nowForInput = () => {
  const d = new Date();
  d.setSeconds(0, 0);
  return d.toISOString().slice(0, 16);
};

export default function AddMeeting() {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>([]);
  const [form, setForm] = useState<Form>({ team_id: '', start_time: '', end_time: '', description: '', room: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getTeams().then(r => setTeams(r.data)).catch(() => setApiError('Failed to load teams'));
  }, []);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.team_id) e.team_id = 'Please select a team';
    if (!form.start_time) {
      e.start_time = 'Start time is required';
    } else if (new Date(form.start_time) <= new Date()) {
      e.start_time = 'Start time must be in the future';
    }
    if (!form.end_time) {
      e.end_time = 'End time is required';
    } else if (form.start_time && new Date(form.end_time) <= new Date(form.start_time)) {
      e.end_time = 'End time must be after start time';
    }
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.room.trim()) e.room = 'Room is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setApiError('');
    try {
      await createMeeting({
        team_id: Number(form.team_id),
        start_time: form.start_time.replace('T', ' ') + ':00',
        end_time: form.end_time.replace('T', ' ') + ':00',
        description: form.description.trim(),
        room: form.room.trim(),
      });
      setSuccess(true);
      setTimeout(() => navigate('/meetings'), 1500);
    } catch {
      setApiError('Failed to create meeting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div className="form-page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1>Schedule Meeting</h1>
      <p className="form-subtitle">Add a new meeting for your development team</p>

      {success   && <div className="form-success">\u2705 Meeting created! Redirecting...</div>}
      {apiError  && <div className="form-api-error">{apiError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="team_id">Development Team *</label>
          <select name="team_id" id="team_id" value={form.team_id} onChange={handleChange}>
            <option value="">Select a team...</option>
            {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
          {errors.team_id && <span className="form-error">{errors.team_id}</span>}
        </div>

        <div className="form-group">
          <label>Start Time *</label>
          <CustomDateTimePicker
            name="start_time"
            value={form.start_time}
            onChange={(n, v) => { setForm(p => ({ ...p, [n]: v })); setErrors(p => ({ ...p, [n]: undefined })); }}
            min={nowForInput()}
            error={!!errors.start_time}
          />
          {errors.start_time && <span className="form-error">{errors.start_time}</span>}
        </div>

        <div className="form-group">
          <label>End Time *</label>
          <CustomDateTimePicker
            name="end_time"
            value={form.end_time}
            onChange={(n, v) => { setForm(p => ({ ...p, [n]: v })); setErrors(p => ({ ...p, [n]: undefined })); }}
            min={form.start_time || nowForInput()}
            error={!!errors.end_time}
          />
          {errors.end_time && <span className="form-error">{errors.end_time}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea name="description" id="description" value={form.description}
            onChange={handleChange} placeholder="What is this meeting about?" />
          {errors.description && <span className="form-error">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="room">Room *</label>
          <select name="room" id="room" value={form.room} onChange={handleChange}>
            <option value="">Select a room...</option>
            {ROOMS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          {errors.room && <span className="form-error">{errors.room}</span>}
        </div>

        <button type="submit" className="btn-primary form-submit-btn" disabled={submitting}>
          {submitting ? 'Scheduling...' : 'Schedule Meeting'}
        </button>
      </form>
    </motion.div>
  );
}
