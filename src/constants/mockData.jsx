import React from 'react';
import { Briefcase, Users, Clock, CheckCircle2 } from 'lucide-react';

export const dashboardStats = [
  { title: "Open Positions", value: "18", sub: "Active roles", icon: <Briefcase className="w-5 h-5 text-blue-600" />, bg: "bg-blue-100 dark:bg-blue-900/30" },
  { title: "Total Candidates", value: "302", sub: "81 shortlisted", icon: <Users className="w-5 h-5 text-indigo-600" />, bg: "bg-indigo-100 dark:bg-indigo-900/30" },
  { title: "Avg Time to Fill", value: "45 days", sub: "↗ +12%", subColor: "text-emerald-500", icon: <Clock className="w-5 h-5 text-purple-600" />, bg: "bg-purple-100 dark:bg-purple-900/30" },
  { title: "Offer Acceptance", value: "82%", sub: "↗ +5%", subColor: "text-emerald-500", icon: <CheckCircle2 className="w-5 h-5 text-indigo-600" />, bg: "bg-indigo-100 dark:bg-indigo-900/30" }
];

export const initialPositions = [
  { id: "REQ-2024-0042", role: "Senior Software Engineer", bu: "Engineering", location: "San Francisco, CA", candidates: 24, short: 6, flag: "Long time-to-fill", flagType: "danger", status: "Open", date: "2026-03-06" },
  { id: "REQ-2024-0039", role: "Product Manager", bu: "Product", location: "New York, NY", candidates: 18, short: 4, flag: "-", flagType: "none", status: "Open", date: "2026-03-06" },
  { id: "REQ-2024-0045", role: "UX Designer", bu: "Design", location: "Remote", candidates: 8, short: 3, flag: "Low pipeline", flagType: "warning", status: "Open", date: "2026-03-06" }
];