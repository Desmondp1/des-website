const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect } from 'react';

import { Plus, Trash2, Lock, Unlock, ChevronLeft, ChevronRight, Calendar, Clock, RefreshCw, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import LightTrailDivider from '../components/LightTrailDivider';

const TIME_SLOTS = [
  '7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM',
  '12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'
];

function getWeekDates(offset = 0) {
  const dates = [];
  const today = new Date();
  today.setDate(today.getDate() + offset * 7);
  // Find next Friday
  const day = today.getDay();
  const daysUntilFri = (5 - day + 7) % 7 || 7;
  const fri = new Date(today);
  fri.setDate(today.getDate() + (offset === 0 ? daysUntilFri : 0));
  for (let i = 0; i < 3; i++) {
    const d = new Date(fri);
    d.setDate(fri.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function Admin() {
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [weekOffset, setWeekOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [activeTab, setActiveTab] = useState('schedule');
  const [toast, setToast] = useState(null);

  const weekDates = getWeekDates(weekOffset);

  useEffect(() => { loadData(); }, [weekOffset]);

  async function loadData() {
    setLoading(true);
    const [s, b] = await Promise.all([
      db.entities.AvailabilitySlot.list(),
      db.entities.Booking.list('-created_date', 50),
    ]);
    setSlots(s);
    setBookings(b);
    setLoading(false);
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function getSlot(date, time) {
    return slots.find(s => s.date === date && s.time === time);
  }

  async function toggleSlot(date, time) {
    const existing = getSlot(date, time);
    setSaving(`${date}-${time}`);
    if (existing) {
      if (!existing.is_available && existing.booked_by) {
        showToast('This slot is booked — cancel the booking first.');
        setSaving(null);
        return;
      }
      await db.entities.AvailabilitySlot.delete(existing.id);
      setSlots(prev => prev.filter(s => s.id !== existing.id));
      showToast('Slot removed');
    } else {
      const created = await db.entities.AvailabilitySlot.create({ date, time, is_available: true });
      setSlots(prev => [...prev, created]);
      showToast('Slot opened');
    }
    setSaving(null);
  }

  async function blockSlot(date, time) {
    const existing = getSlot(date, time);
    if (!existing) return;
    setSaving(`${date}-${time}`);
    const updated = await db.entities.AvailabilitySlot.update(existing.id, { is_available: false, notes: 'Blocked by admin' });
    setSlots(prev => prev.map(s => s.id === existing.id ? { ...s, ...updated } : s));
    showToast('Slot blocked');
    setSaving(null);
  }

  async function openAllDay(date) {
    setSaving(`day-${date}`);
    for (const time of TIME_SLOTS) {
      const existing = getSlot(date, time);
      if (!existing) {
        const created = await db.entities.AvailabilitySlot.create({ date, time, is_available: true });
        setSlots(prev => [...prev, created]);
      }
    }
    showToast(`All slots opened for ${formatDate(date)}`);
    setSaving(null);
  }

  async function clearDay(date) {
    setSaving(`day-${date}`);
    const daySlots = slots.filter(s => s.date === date && !s.booked_by);
    for (const s of daySlots) {
      await db.entities.AvailabilitySlot.delete(s.id);
    }
    setSlots(prev => prev.filter(s => !(s.date === date && !s.booked_by)));
    showToast(`Cleared unbooked slots for ${formatDate(date)}`);
    setSaving(null);
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const allBookings = bookings;

  async function updateBookingStatus(id, status) {
    await db.entities.Booking.update(id, { status });
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    showToast(`Booking ${status}`);
  }

  const packageLabels = {
    standard_interior: 'A — Standard Interior',
    standard_exterior: 'B — Standard Exterior',
    interior_exterior: 'C — Interior & Exterior',
    full_package: 'D — Full Package',
  };

  const statusColors = {
    pending: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
    confirmed: 'text-cobalt border-cobalt/30 bg-cobalt/10',
    completed: 'text-green-400 border-green-400/30 bg-green-400/10',
    cancelled: 'text-red-400 border-red-400/30 bg-red-400/10',
  };

  return (
    <div className="min-h-screen bg-obsidian font-inter">
      <Navbar />

      {/* Toast */}
      {toast && (
        <div className="fixed top-24 right-6 z-50 bg-cobalt text-white px-5 py-3 flex items-center gap-2 text-sm font-semibold shadow-xl animate-fade-in-up">
          <CheckCircle className="w-4 h-4" /> {toast}
        </div>
      )}

      <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-1">ADMIN PANEL</p>
            <h1 className="font-bebas text-4xl text-white tracking-wider">SCHEDULE MANAGER</h1>
          </div>
          <button onClick={loadData} className="btn-outline-cobalt px-4 py-2.5 text-xs font-bold tracking-wider flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>

        <LightTrailDivider className="mb-8" />

        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-10">
          {[['schedule', 'My Schedule'], ['bookings', `Bookings ${pendingBookings.length > 0 ? `(${pendingBookings.length} pending)` : ''}`]].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase transition-all border-b-2 -mb-px ${
                activeTab === id ? 'border-cobalt text-cobalt' : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* SCHEDULE TAB */}
        {activeTab === 'schedule' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <button onClick={() => setWeekOffset(w => w - 1)} className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-cobalt transition-all">
                  <ChevronLeft className="w-4 h-4 text-white/60" />
                </button>
                <span className="text-white text-sm font-semibold font-inter">
                  {formatDate(weekDates[0])} — {formatDate(weekDates[2])}
                </span>
                <button onClick={() => setWeekOffset(w => w + 1)} className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-cobalt transition-all">
                  <ChevronRight className="w-4 h-4 text-white/60" />
                </button>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/40 font-inter">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-cobalt/20 border border-cobalt/60 inline-block" /> Open</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-900/30 border border-red-400/40 inline-block" /> Booked</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-white/5 border border-white/10 inline-block" /> Closed</span>
              </div>
            </div>

            <p className="text-white/30 text-xs font-inter mb-6">Click a slot to open/close it. Green = open for customers to book.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {weekDates.map(date => (
                <div key={date} className="border border-white/10 bg-gunmetal">
                  <div className="p-4 border-b border-white/10 flex items-center justify-between">
                    <div>
                      <p className="font-bebas text-xl text-white tracking-wider">{formatDate(date)}</p>
                      <p className="text-white/30 text-xs font-inter">{slots.filter(s => s.date === date && s.is_available && !s.booked_by).length} slots open</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openAllDay(date)}
                        title="Open all day"
                        className="w-8 h-8 border border-cobalt/30 flex items-center justify-center hover:border-cobalt hover:bg-cobalt/10 transition-all"
                      >
                        <Unlock className="w-3.5 h-3.5 text-cobalt" />
                      </button>
                      <button
                        onClick={() => clearDay(date)}
                        title="Clear unbooked slots"
                        className="w-8 h-8 border border-red-400/20 flex items-center justify-center hover:border-red-400/50 hover:bg-red-400/10 transition-all"
                      >
                        <Lock className="w-3.5 h-3.5 text-red-400/60" />
                      </button>
                    </div>
                  </div>
                  <div className="p-3 space-y-1.5">
                    {TIME_SLOTS.map(time => {
                      const slot = getSlot(date, time);
                      const isBooked = slot && !slot.is_available && slot.booked_by;
                      const isOpen = slot && slot.is_available;
                      const isSaving = saving === `${date}-${time}`;
                      return (
                        <button
                          key={time}
                          onClick={() => toggleSlot(date, time)}
                          disabled={isSaving || isBooked}
                          className={`w-full px-3 py-2.5 text-xs font-semibold tracking-wider flex items-center justify-between transition-all border ${
                            isBooked
                              ? 'bg-red-900/20 border-red-400/30 text-red-300 cursor-not-allowed'
                              : isOpen
                              ? 'bg-cobalt/10 border-cobalt/40 text-cobalt hover:bg-cobalt/20'
                              : 'bg-white/3 border-white/8 text-white/25 hover:border-white/20 hover:text-white/50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Clock className="w-3 h-3 opacity-60" />
                            {time}
                          </span>
                          {isBooked && <span className="text-red-300/60 text-xs">BOOKED</span>}
                          {isOpen && !isBooked && <span className="text-cobalt/60 text-xs">OPEN</span>}
                          {!slot && <span className="text-white/20 text-xs">CLOSED</span>}
                          {isSaving && <RefreshCw className="w-3 h-3 animate-spin text-cobalt" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-20 text-white/30 text-sm font-inter">Loading bookings...</div>
            ) : allBookings.length === 0 ? (
              <div className="text-center py-20">
                <Calendar className="w-10 h-10 text-white/10 mx-auto mb-3" />
                <p className="text-white/30 text-sm font-inter">No bookings yet</p>
              </div>
            ) : allBookings.map(b => (
              <div key={b.id} className={`border bg-gunmetal p-6 ${b.status === 'pending' ? 'border-yellow-400/20' : 'border-white/10'}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                    <div>
                      <p className="text-white/30 text-xs tracking-widest mb-1">CUSTOMER</p>
                      <p className="text-white font-semibold text-sm">{b.name}</p>
                      <p className="text-white/40 text-xs">{b.phone}</p>
                    </div>
                    <div>
                      <p className="text-white/30 text-xs tracking-widest mb-1">DATE & TIME</p>
                      <p className="text-white font-semibold text-sm">{b.date}</p>
                      <p className="text-white/40 text-xs">{b.time || 'TBD'}</p>
                    </div>
                    <div>
                      <p className="text-white/30 text-xs tracking-widest mb-1">PACKAGE</p>
                      <p className="text-white font-semibold text-sm">{packageLabels[b.package] || b.package}</p>
                      <p className="text-cobalt text-xs font-bold">{b.total_price ? `$${b.total_price}` : '—'}</p>
                    </div>
                    <div>
                      <p className="text-white/30 text-xs tracking-widest mb-1">VEHICLE</p>
                      <p className="text-white font-semibold text-sm">{b.vehicle_make_model || '—'}</p>
                      <p className="text-white/40 text-xs capitalize">{b.vehicle_type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 border text-xs font-bold tracking-widest uppercase ${statusColors[b.status] || 'text-white/40 border-white/10'}`}>
                      {b.status}
                    </span>
                    {b.status === 'pending' && (
                      <>
                        <button onClick={() => updateBookingStatus(b.id, 'confirmed')} className="btn-cobalt px-4 py-2 text-xs font-bold tracking-wider">CONFIRM</button>
                        <button onClick={() => updateBookingStatus(b.id, 'cancelled')} className="text-red-400/60 hover:text-red-400 text-xs font-bold tracking-wider transition-colors">CANCEL</button>
                      </>
                    )}
                    {b.status === 'confirmed' && (
                      <button onClick={() => updateBookingStatus(b.id, 'completed')} className="btn-outline-cobalt px-4 py-2 text-xs font-bold tracking-wider">MARK DONE</button>
                    )}
                  </div>
                </div>
                {b.address && <p className="text-white/30 text-xs font-inter mt-3 border-t border-white/5 pt-3">📍 {b.address}</p>}
                {b.notes && <p className="text-white/30 text-xs font-inter mt-1">📝 {b.notes}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}