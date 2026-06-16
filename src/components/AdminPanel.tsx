import React, { useState, useEffect } from 'react';
import { 
  X, 
  Trash2, 
  Users, 
  PhoneCall, 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  RefreshCw, 
  CheckCircle,
  Clock,
  Briefcase,
  Layers,
  Inbox
} from 'lucide-react';
import { ApplicationSubmission, BookedMeeting } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [leads, setLeads] = useState<ApplicationSubmission[]>([]);
  const [meetings, setMeetings] = useState<BookedMeeting[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Load from local storage
  const loadData = () => {
    const rawLeads = localStorage.getItem('ramiel_leads');
    const rawMeetings = localStorage.getItem('ramiel_meetings');
    
    setLeads(rawLeads ? JSON.parse(rawLeads) : []);
    setMeetings(rawMeetings ? JSON.parse(rawMeetings) : []);
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  // Listen to custom updates dispatch trigger
  useEffect(() => {
    const handleUpdates = () => {
      loadData();
    };
    window.addEventListener('leads_updated', handleUpdates);
    window.addEventListener('meetings_updated', handleUpdates);
    return () => {
      window.removeEventListener('leads_updated', handleUpdates);
      window.removeEventListener('meetings_updated', handleUpdates);
    };
  }, []);

  if (!isOpen) return null;

  // Prepopulate with elegant mock test data
  const handlePrepopulate = () => {
    const mockLeads: ApplicationSubmission[] = [
      {
        id: 'mock-1',
        fullName: 'Diana Prince',
        email: 'diana@amazon.com',
        phone: '+1 (321) 456-7890',
        experienceLevel: 'experienced',
        commitmentTime: '3-5 Hrs/Day',
        capitalBudget: '$5k+',
        aboutMe: 'Currently runs a small eCommerce store, looking to integrate Ramiel Labs fully to launch 100+ automated products next month.',
        status: 'approved',
        submittedAt: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: 'mock-2',
        fullName: 'Bruce Wayne',
        email: 'bruce@waynecorp.com',
        phone: '+1 (555) 900-1122',
        experienceLevel: 'beginner',
        commitmentTime: '1-2 Hrs/Day',
        capitalBudget: '$5k+',
        aboutMe: 'Seeking hands-free passive channels. Interested in high-end apparel vectors and custom print systems on demand.',
        status: 'pending',
        submittedAt: new Date(Date.now() - 3600000 * 18).toISOString()
      },
      {
        id: 'mock-3',
        fullName: 'Peter Parker',
        email: 'peter@dailybugle.net',
        phone: '+1 (718) 123-4567',
        experienceLevel: 'beginner',
        commitmentTime: 'Flexible',
        capitalBudget: '<$1,000',
        aboutMe: 'Freelance graphic designer who wants to scale up by turning custom artwork vectors into apparel templates automatically.',
        status: 'pending',
        submittedAt: new Date(Date.now() - 3600000 * 42).toISOString()
      }
    ];

    const mockMeetings: BookedMeeting[] = [
      {
        id: 'mock-meet-1',
        applicationId: 'mock-1',
        name: 'Diana Prince',
        email: 'diana@amazon.com',
        date: 'Thu, June 18, 2026',
        timeSlot: '10:45 AM',
        timezone: 'US/Eastern (GMT-4)',
        notes: 'Pre-screened. Match confirmed.',
        bookedAt: new Date(Date.now() - 3600000 * 1).toISOString()
      },
      {
        id: 'mock-meet-2',
        applicationId: 'mock-2',
        name: 'Bruce Wayne',
        email: 'bruce@waynecorp.com',
        date: 'Fri, June 19, 2026',
        timeSlot: '01:30 PM',
        timezone: 'US/Pacific (GMT-7)',
        notes: 'Requested priority integration parameters review.',
        bookedAt: new Date(Date.now() - 3600000 * 16).toISOString()
      }
    ];

    localStorage.setItem('ramiel_leads', JSON.stringify(mockLeads));
    localStorage.setItem('ramiel_meetings', JSON.stringify(mockMeetings));
    loadData();
  };

  // Clear all local records
  const handleClearAll = () => {
    if (confirm('Are you sure you want to scrub all Application Leads and Booked Calls from memory?')) {
      localStorage.removeItem('ramiel_leads');
      localStorage.removeItem('ramiel_meetings');
      loadData();
    }
  };

  // Delete individual lead
  const handleDeleteLead = (id: string) => {
    const raw = localStorage.getItem('ramiel_leads');
    if (!raw) return;
    const items: ApplicationSubmission[] = JSON.parse(raw);
    const updated = items.filter(t => t.id !== id);
    localStorage.setItem('ramiel_leads', JSON.stringify(updated));
    loadData();
  };

  // Delete individual meeting
  const handleDeleteMeeting = (id: string) => {
    const raw = localStorage.getItem('ramiel_meetings');
    if (!raw || !confirm('Cancel this scheduled strategy call?')) return;
    const items: BookedMeeting[] = JSON.parse(raw);
    const updated = items.filter(t => t.id !== id);
    localStorage.setItem('ramiel_meetings', JSON.stringify(updated));
    loadData();
  };

  // Update applicant review status
  const handleUpdateStatus = (id: string, newStatus: 'pending' | 'approved' | 'reviewed') => {
    const raw = localStorage.getItem('ramiel_leads');
    if (!raw) return;
    const items: ApplicationSubmission[] = JSON.parse(raw);
    const updated = items.map(t => {
      if (t.id === id) {
        return { ...t, status: newStatus };
      }
      return t;
    });
    localStorage.setItem('ramiel_leads', JSON.stringify(updated));
    loadData();
  };

  // Stat computations
  const totalLeads = leads.length;
  const totalBooked = meetings.length;
  const cvTotal = leads.reduce((acc, current) => {
    // Arbitrary estimate metric: $3,000 baseline setup contract per client integration opportunity
    if (current.capitalBudget === '$5k+') return acc + 5000;
    if (current.capitalBudget === '$1k - $5k') return acc + 3000;
    return acc + 1500;
  }, 0);

  const filteredLeads = leads.filter(item => {
    if (filterStatus === 'all') return true;
    return item.status === filterStatus;
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in text-neutral-200">
      <div className="relative w-full max-w-6xl h-[90vh] bg-neutral-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Window Header */}
        <div className="px-6 py-4.5 bg-neutral-950/80 border-b border-white/5 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3.5">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20 text-brand-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-black text-[15px] sm:text-[17px] text-white">
                RAMIEL LABS - LEADS & CALLS DESK
              </span>
              <span className="font-mono text-[9px] uppercase text-brand-300 font-bold block">
                Local Storage Developer Sandbox Panel
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrepopulate}
              className="px-3.5 py-2 rounded-lg bg-emerald-500/10 text-emerald-300 font-mono text-[10px] uppercase font-bold tracking-wider hover:bg-emerald-500/20 border border-emerald-500/15 transition-colors cursor-pointer"
              title="Add mock leads to evaluate"
            >
              Fill Mock Test Data
            </button>
            <button
              onClick={handleClearAll}
              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/15 transition-colors cursor-pointer"
              title="Clear all leads memory"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Counters Overview Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-neutral-900 border-b border-white/5 shrink-0">
          
          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/5">
            <div className="flex items-center justify-between text-neutral-500 text-[10px] font-mono uppercase tracking-wider mb-1 font-bold">
              <span>Total Applications</span>
              <Users className="w-4 h-4 text-brand-400" />
            </div>
            <div className="font-display font-black text-2xl text-white">
              {totalLeads} <span className="text-xs font-mono text-neutral-500">submitted</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/5">
            <div className="flex items-center justify-between text-neutral-500 text-[10px] font-mono uppercase tracking-wider mb-1 font-bold">
              <span>Booked Strategy Calls</span>
              <PhoneCall className="w-4 h-4 text-[#f59e0b]" />
            </div>
            <div className="font-display font-black text-2xl text-[#fbbf24]">
              {totalBooked} <span className="text-xs font-mono text-[#f59e0b]">scheduled</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/5">
            <div className="flex items-center justify-between text-neutral-500 text-[10px] font-mono uppercase tracking-wider mb-1 font-bold">
              <span>Leads Conversion Rate</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-black text-2xl text-emerald-400">
              {totalLeads > 0 ? Math.round((totalBooked / totalLeads) * 100) : 0}%
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/5">
            <div className="flex items-center justify-between text-neutral-500 text-[10px] font-mono uppercase tracking-wider mb-1 font-bold">
              <span>Est. pipeline Pipeline value</span>
              <DollarSign className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="font-display font-black text-2xl text-indigo-400">
              ${cvTotal.toLocaleString()}
            </div>
          </div>

        </div>

        {/* Main Double split dashboard lists */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 min-h-0 bg-neutral-900/45">
          
          {/* SEC 1: Booked Strategy Sessions */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-4.5 h-4.5 text-[#fbbf24]" />
              <h3 className="font-display font-extrabold text-[14px] text-white uppercase tracking-wider">
                Calendar Bookings ({totalBooked})
              </h3>
            </div>

            {meetings.length === 0 ? (
              <div className="p-10 text-center rounded-2xl border border-dashed border-white/5 bg-white/[0.005]">
                <Inbox className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
                <p className="font-sans text-xs text-neutral-500">No strategy calls booked in this session memory yet.</p>
                <p className="font-mono text-[9px] text-neutral-600 uppercase mt-1">Submit the onboarding call flow to test.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {meetings.map((meet) => (
                  <div
                    key={meet.id}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-[#f59e0b]/10 flex flex-col justify-between shadow-xs relative"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="font-display font-extrabold text-[14px] text-white">
                          {meet.name}
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-[9px] bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded font-bold">
                            CAL-SLOT
                          </span>
                          <button
                            onClick={() => handleDeleteMeeting(meet.id)}
                            className="text-neutral-500 hover:text-red-400 transition-colors p-1"
                            title="Cancel meeting"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5 font-mono text-[11px] text-neutral-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                          <span>Date:</span> <strong className="text-neutral-200">{meet.date}</strong>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                          <span>Time:</span> <strong className="text-neutral-200">{meet.timeSlot}</strong>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                          <span>Zone:</span> <strong className="text-neutral-300">{meet.timezone}</strong>
                        </div>
                      </div>

                      {meet.notes && (
                        <div className="mt-3.5 p-3 rounded-lg bg-neutral-950 text-neutral-400 text-xs font-sans italic border border-white/5 leading-relaxed">
                          "{meet.notes}"
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>


          {/* SEC 2: Full Applicants Database */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Users className="w-4.5 h-4.5 text-brand-300" />
                <h3 className="font-display font-extrabold text-[14px] text-white uppercase tracking-wider">
                  Qualification Lead Forms ({totalLeads})
                </h3>
              </div>

              {/* Status Tabs filters */}
              <div className="flex bg-neutral-950 p-1 rounded-lg border border-white/5 text-[9px] font-mono tracking-widest font-black uppercase">
                {['all', 'pending', 'approved', 'reviewed'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      filterStatus === st 
                        ? 'bg-brand-500 text-white' 
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="p-10 text-center rounded-2xl border border-dashed border-white/5 bg-white/[0.005]">
                <Inbox className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
                <p className="font-sans text-xs text-neutral-500">No qualification candidates matched this filter state.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-white/[0.015] border border-white/5 shadow-xs flex flex-col md:flex-row md:items-start md:justify-between gap-5 transition-colors hover:bg-white/[0.025]"
                  >
                    {/* Basic details info */}
                    <div className="space-y-3.5 max-w-xl">
                      <div>
                        
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="font-display font-black text-base text-white">
                            {item.fullName}
                          </span>
                          
                          <span className={`font-mono text-[8px] font-bold px-2 py-0.5 rounded uppercase leading-none ${
                            item.status === 'approved' 
                              ? 'bg-emerald-500/20 text-emerald-400' 
                              : item.status === 'reviewed' 
                              ? 'bg-neutral-500/20 text-neutral-300' 
                              : 'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {item.status}
                          </span>
                        </div>

                        {/* Contacts */}
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-500">
                          <span>Email: <strong className="text-neutral-300">{item.email}</strong></span>
                          <span>Phone: <strong className="text-neutral-300">{item.phone}</strong></span>
                        </div>
                      </div>

                      {/* parameters details stats */}
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2.5 rounded-lg bg-neutral-950 border border-white/5">
                          <span className="font-mono text-[8px] text-neutral-500 uppercase block mb-1">Background</span>
                          <span className="font-display font-medium text-xs text-white uppercase">{item.experienceLevel}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-neutral-950 border border-white/5">
                          <span className="font-mono text-[8px] text-neutral-500 uppercase block mb-1">Weekly Commitment</span>
                          <span className="font-display font-medium text-xs text-white uppercase">{item.commitmentTime}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-neutral-950 border border-white/5">
                          <span className="font-mono text-[8px] text-neutral-500 uppercase block mb-1">Starting Capital</span>
                          <span className="font-display font-medium text-xs text-[#6ee7b7] uppercase">{item.capitalBudget}</span>
                        </div>
                      </div>

                      {/* Cover biography text */}
                      {item.aboutMe && (
                        <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed">
                          <strong className="font-bold text-neutral-300">Motivation:</strong> "{item.aboutMe}"
                        </p>
                      )}
                    </div>

                    {/* Actions and status adjustments */}
                    <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-4 p-4 md:p-0 bg-neutral-950 md:bg-transparent rounded-xl">
                      
                      <div className="font-mono text-[10px] text-neutral-500 uppercase">
                        {new Date(item.submittedAt).toLocaleDateString()}
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Selector toggle */}
                        <select
                          value={item.status}
                          onChange={(e) => handleUpdateStatus(item.id, e.target.value as any)}
                          className="px-2 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[10px] text-white text-xs"
                        >
                          <option value="pending" className="text-neutral-900 bg-white">Set Pending</option>
                          <option value="approved" className="text-neutral-900 bg-white">Approve Opportunity</option>
                          <option value="reviewed" className="text-neutral-900 bg-white">Mark Flag Completed</option>
                        </select>

                        {/* Delete candidate button */}
                        <button
                          onClick={() => {
                            if (confirm(`Remove candidate ${item.fullName}?`)) {
                              handleDeleteLead(item.id);
                            }
                          }}
                          className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/15 rounded-md transition-colors cursor-pointer"
                          title="Purge Application"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Modal Window Footer */}
        <div className="px-6 py-4 bg-neutral-950/80 border-t border-white/5 flex items-center justify-between text-neutral-500 text-[10px] font-mono uppercase tracking-widest shrink-0">
          <span>Sandbox Database (localStorage Synchronizer)</span>
          <span>Security Level: Active Session Client-Auth</span>
        </div>

      </div>
    </div>
  );
}
