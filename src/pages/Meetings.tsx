import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getTeams, getMeetingsByTeam, deleteMeeting } from '../services/api';
import type { Team, Meeting } from '../services/api';
import './Meetings.css';

import workshopHubImg from '../assets/rooms/workshop-hub.png';
import mainMeetingRoomImg from '../assets/rooms/main-meeting-room.png';
import cyberRoomImg from '../assets/rooms/cyber-room.png';
import greenHouseImg from '../assets/rooms/green-house.png';

const roomImages: Record<string, string> = {
  'Work shop hub': workshopHubImg,
  'Main meeting room': mainMeetingRoomImg,
  'Cyber room': cyberRoomImg,
  'Green house': greenHouseImg,
};

const getDuration = (start: string, end: string): string => {
  const diff = new Date(end).getTime() - new Date(start).getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}min`;
};

const formatDT = (dt: string): string =>
  new Date(dt).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

type GroupedMeetings = { team: Team; meetings: Meeting[] }[];

export default function Meetings() {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>([]);
  const [grouped, setGrouped] = useState<GroupedMeetings>([]);
  const [filterTeamId, setFilterTeamId] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      setError('');
      try {
        const teamsRes = await getTeams();
        const allTeams = teamsRes.data;
        setTeams(allTeams);
        const results = await Promise.all(
          allTeams.map(t => getMeetingsByTeam(t.id).then(r => ({ team: t, meetings: r.data })))
        );
        setGrouped(results);
      } catch {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  const handleDelete = async (meetingId: number, teamId: number) => {
    if (!confirm('Delete this meeting?')) return;
    try {
      await deleteMeeting(meetingId);
      setGrouped(prev =>
        prev.map(g =>
          g.team.id === teamId
            ? { ...g, meetings: g.meetings.filter(m => m.id !== meetingId) }
            : g
        )
      );
    } catch {
      setError('Failed to delete meeting');
    }
  };

  const visibleGroups = filterTeamId === 'all'
    ? grouped
    : grouped.filter(g => g.team.id === filterTeamId);

  return (
    <div className="meetings-page">
      <motion.div
        className="meetings-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Meetings</h1>
        <p>View all team meetings or filter by a specific development team</p>
      </motion.div>

      <motion.div
        className="meetings-select-wrap"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <select
          className="meetings-select"
          value={filterTeamId}
          onChange={e => setFilterTeamId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
        >
          <option value="all">All Teams</option>
          {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </motion.div>

      {error && <div className="meetings-error">{error}</div>}
      {loading && <div className="meetings-loading">Loading meetings...</div>}

      {!loading && (
        <AnimatePresence>
          {visibleGroups.map((group, gi) => (
            <motion.div
              key={group.team.id}
              className="meetings-group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: gi * 0.07 }}
            >
              <div className="meetings-team-info">
                <div className="meetings-team-dot" />
                <span className="meetings-team-name">{group.team.name}</span>
                <span className="meetings-count">
                  {group.meetings.length} meeting{group.meetings.length !== 1 ? 's' : ''}
                </span>
              </div>

              {group.meetings.length === 0 ? (
                <div className="meetings-empty">No meetings for this team.</div>
              ) : (
                <div className="meetings-list">
                  {group.meetings.map((meeting, i) => {
                    const future = new Date(meeting.start_time) > new Date();
                    return (
                      <motion.div
                        key={meeting.id}
                        className={`meeting-card ${future ? 'future' : 'past'}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25, delay: i * 0.04 }}
                        layout
                      >
                        <div className="meeting-card-inner">
                          <div className="meeting-card-left">
                            <div className="meeting-card-header">
                              <span className="meeting-status-badge">
                                {future ? 'Upcoming' : 'Past'}
                              </span>
                              <span className="meeting-duration">
                                ⏱ {getDuration(meeting.start_time, meeting.end_time)}
                              </span>
                            </div>

                            <h3 className="meeting-description">{meeting.description}</h3>

                            <div className="meeting-meta">
                              <div className="meeting-meta-item">
                                <span className="meta-label">Room</span>
                                <span className="meta-value">{meeting.room}</span>
                              </div>
                              <div className="meeting-meta-item">
                                <span className="meta-label">Start</span>
                                <span className="meta-value">{formatDT(meeting.start_time)}</span>
                              </div>
                              <div className="meeting-meta-item">
                                <span className="meta-label">End</span>
                                <span className="meta-value">{formatDT(meeting.end_time)}</span>
                              </div>
                            </div>

                            <div className="meeting-actions">
                              <button className="btn-edit" onClick={() => navigate(`/edit-meeting/${meeting.id}`)}>Edit</button>
                              <button className="btn-danger" onClick={() => handleDelete(meeting.id, group.team.id)}>Delete</button>
                            </div>
                          </div>

                          {roomImages[meeting.room] && (
                            <div className="meeting-card-room-img">
                              <img src={roomImages[meeting.room]} alt={meeting.room} />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
