import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
});

export interface Team {
  id: number;
  name: string;
}

export interface Meeting {
  id: number;
  team_id: number;
  start_time: string;
  end_time: string;
  description: string;
  room: string;
}

export const getTeams = () => api.get<Team[]>('/teams');
export const getMeetingsByTeam = (teamId: number) => api.get<Meeting[]>(`/meetings/team/${teamId}`);
export const getMeeting = (id: number) => api.get<Meeting>(`/meetings/${id}`);
export const createMeeting = (data: Omit<Meeting, 'id'>) => api.post('/meetings', data);
export const updateMeeting = (id: number, data: Omit<Meeting, 'id'>) => api.put(`/meetings/${id}`, data);
export const deleteMeeting = (id: number) => api.delete(`/meetings/${id}`);
