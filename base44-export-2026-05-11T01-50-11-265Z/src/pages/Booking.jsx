const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useEffect } from 'react';

import { CheckCircle, Car, Truck, Calendar, Clock, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LightTrailDivider from '../components/LightTrailDivider';

const PACKAGES = [
  { id: 'standard_interior', label: 'A — Standard Interior', price: 110 },
  { id: 'standard_exterior', label: 'B — Standard Exterior', price: 80 },
  { id: 'interior_exterior', label: 'C — Interior & Exterior', price: 175 },
  { id: 'full_package', label: 'D — Full Package', price: 220 },
];

const VEHICLE_TYPES = [
  { id: 'car', label: 'Car / Coupe / Sedan', icon: Car, surcharge: 0 },
  { id: 'suv', label: 'SUV / Crossover', icon: Car, surcharge: 20 },
  { id: 'truck', label: 'Truck / 3-Row Van', icon: Truck, surcharge: 35 },
];

function groupSlotsByDate(slots) {
  const map = {};
  slots
    .filter(s => s.is_available && !s.booked_by)
    .forEach(s => {
      if (!map[s.date]) map[s.date] = [];
      map[s.date].push(s.time);
    });
  // Sort times within each date
  const timeOrder = ['7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'];
  Object.keys(map).forEach(d => {
    map[d].sort((a, b) => timeOrder.indexOf(a) - timeOrder.indexOf(b));
  });
  return map;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function Booking() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '',
    vehicle_type: '', vehicle_make_model: '',
    package: '', date: '', time: '', notes: '',
  });
  const [availableSlots, setAvailableSlots] = useState({});
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSlots();
  }, []);

  async function loadSlots() {
    setLoadingSlots(true);
    const slots = await db.entities.AvailabilitySlot.list();
    // Only show future slots
    const today = new Date().toISOString().split('T')[0];
    const future = slots.filter(s => s.date >= today);
    setAvailableSlots(groupSlotsByDate(future));
    setLoadingSlots(false);
  }

  const selectedPkg = PACKAGES.find(p => p.id === form.package);
  const selectedVehicle = VEHICLE_TYPES.find(v => v.id === form.vehicle_type);
  const basePrice = selectedPkg?.price || 0;
  const surcharge = selectedVehicle?.surcharge || 0;
  const totalPrice = basePrice + surcharge;

  const availableDates = Object.keys(availableSlots).sort();
  const timesForDate = form.date ? (availableSlots[form.date] || []) : [];

  const handleChange = (field, value) => {
    if (field === 'date') {
      setForm(prev => ({ ...prev, date: value, time: '' }));
    } else {
      setForm(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Find and mark the slot as booked
    const slots = await db.entities.AvailabilitySlot.list();
    const slot = slots.find(s => s.date === form.date && s.time === form.time && s.is_available);

    const booking = await db.entities.Booking.create({ ...form, total_price: totalPrice });

    if (slot) {
      await db.entities.AvailabilitySlot.update(slot.id, {
        is_available: false,
        booked_by: form.name,
        booking_id: booking.id,
      });
    }

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-obsidian font-inter">
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-lg">
            <div className="w-20 h-20 border border-cobalt glow-cobalt mx-auto flex items-center justify-center mb-8">
              <CheckCircle className="w-10 h-10 text-cobalt" />
            </div>
            <h1 className="font-bebas text-5xl text-white tracking-wider mb-4">YOU'RE BOOKED!</h1>
            <p className="text-white/50 font-inter text-sm leading-relaxed mb-8">
              Your slot is <span className="text-cobalt font-bold">confirmed and reserved</span>. Desmond will reach out before your appointment to confirm details. Questions? Text <a href="tel:8323361826" className="text-cobalt font-bold">832-336-1826</a>.
            </p>
            <div className="border border-cobalt/20 bg-gunmetal p-6 text-left mb-8">
              <p className="text-cobalt text-xs font-bold tracking-widest mb-4">BOOKING SUMMARY</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Package</span>
                  <span className="text-white font-semibold">{selectedPkg?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Vehicle</span>
                  <span className="text-white font-semibold">{form.vehicle_make_model}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Date</span>
                  <span className="text-white font-semibold">{formatDate(form.date)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Time</span>
                  <span className="text-cobalt font-bold">{form.time}</span>
                </div>
                <LightTrailDivider className="my-3" />
                <div className="flex justify-between">
                  <span className="text-white/50 text-sm">Estimated Total</span>
                  <span className="text-cobalt font-bebas text-2xl">${totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian font-inter">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-16 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-0 right-0 light-trail opacity-30" />
        <p className="text-cobalt text-xs font-semibold tracking-[0.4em] mb-4">SCHEDULE YOUR SERVICE</p>
        <h1 className="font-bebas text-[clamp(3rem,7vw,7rem)] text-white tracking-wider">BOOK YOUR DETAIL</h1>
        <p className="text-white/50 text-sm font-inter max-w-md mx-auto mt-4 leading-relaxed">
          Pick a real open slot below — no waiting, no back-and-forth. Your time is reserved the moment you book.
        </p>
      </section>

      <LightTrailDivider />

      <section className="py-16 px-6 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-12">

          {/* Step 1: Vehicle Type */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-6 uppercase flex items-center gap-3">
              <span className="w-6 h-6 border border-cobalt flex items-center justify-center font-bebas text-sm">1</span>
              Select Your Vehicle
            </p>
            <div className="grid grid-cols-3 gap-3">
              {VEHICLE_TYPES.map((v) => (
                <button key={v.id} type="button" onClick={() => handleChange('vehicle_type', v.id)}
                  className={`p-5 border text-center transition-all duration-200 ${form.vehicle_type === v.id ? 'border-cobalt bg-cobalt/10 glow-cobalt-sm' : 'border-white/10 bg-gunmetal hover:border-white/30'}`}>
                  <v.icon className={`w-8 h-8 mx-auto mb-3 ${form.vehicle_type === v.id ? 'text-cobalt' : 'text-white/40'}`} />
                  <p className={`text-xs font-semibold tracking-wider ${form.vehicle_type === v.id ? 'text-cobalt' : 'text-white/60'}`}>{v.label}</p>
                  {v.surcharge > 0 && <p className="text-white/30 text-xs mt-1">+${v.surcharge}</p>}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Package */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-6 uppercase flex items-center gap-3">
              <span className="w-6 h-6 border border-cobalt flex items-center justify-center font-bebas text-sm">2</span>
              Select Your Package
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PACKAGES.map((pkg) => (
                <button key={pkg.id} type="button" onClick={() => handleChange('package', pkg.id)}
                  className={`p-5 border text-left transition-all duration-200 flex items-center justify-between ${form.package === pkg.id ? 'border-cobalt bg-cobalt/10 glow-cobalt-sm' : 'border-white/10 bg-gunmetal hover:border-white/30'}`}>
                  <span className={`text-sm font-semibold font-inter ${form.package === pkg.id ? 'text-white' : 'text-white/60'}`}>{pkg.label}</span>
                  <span className={`font-bebas text-2xl ${form.package === pkg.id ? 'text-cobalt' : 'text-white/40'}`}>${pkg.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Pick Date & Time — LIVE AVAILABILITY */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-2 uppercase flex items-center gap-3">
              <span className="w-6 h-6 border border-cobalt flex items-center justify-center font-bebas text-sm">3</span>
              Pick an Available Slot
            </p>
            <p className="text-white/30 text-xs font-inter mb-6 ml-9">Real-time availability — these are the only open spots.</p>

            {loadingSlots ? (
              <div className="border border-white/10 bg-gunmetal p-10 text-center">
                <div className="w-6 h-6 border-2 border-cobalt border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-white/30 text-xs font-inter">Loading availability...</p>
              </div>
            ) : availableDates.length === 0 ? (
              <div className="border border-cobalt/20 bg-gunmetal p-8 text-center">
                <Calendar className="w-8 h-8 text-cobalt/30 mx-auto mb-3" />
                <p className="text-white/60 text-sm font-semibold font-inter mb-1">No slots available right now</p>
                <p className="text-white/30 text-xs font-inter">Text Desmond directly at <a href="tel:8323361826" className="text-cobalt font-bold">832-336-1826</a> to arrange a time.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Date picker */}
                <div>
                  <p className="text-white/40 text-xs tracking-widest font-inter block mb-3 uppercase flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> Choose a Date</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {availableDates.map(date => (
                      <button key={date} type="button" onClick={() => handleChange('date', date)}
                        className={`p-4 border text-center transition-all ${form.date === date ? 'border-cobalt bg-cobalt/10 glow-cobalt-sm' : 'border-white/10 bg-gunmetal hover:border-white/30'}`}>
                        <p className={`font-bebas text-lg tracking-wider ${form.date === date ? 'text-cobalt' : 'text-white'}`}>
                          {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </p>
                        <p className={`text-xs font-inter mt-1 ${form.date === date ? 'text-cobalt/60' : 'text-white/30'}`}>
                          {availableSlots[date].length} slot{availableSlots[date].length !== 1 ? 's' : ''} open
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time picker — only shows after date is selected */}
                {form.date && (
                  <div>
                    <p className="text-white/40 text-xs tracking-widest font-inter block mb-3 uppercase flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Choose a Time</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timesForDate.map(time => (
                        <button key={time} type="button" onClick={() => handleChange('time', time)}
                          className={`py-3 px-2 text-xs font-bold tracking-wide border transition-all ${form.time === time ? 'border-cobalt text-cobalt bg-cobalt/10 glow-cobalt-sm' : 'border-white/10 text-white/50 bg-gunmetal hover:border-cobalt/40 hover:text-white'}`}>
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Step 4: Personal Info */}
          <div>
            <p className="text-cobalt text-xs font-bold tracking-[0.3em] mb-6 uppercase flex items-center gap-3">
              <span className="w-6 h-6 border border-cobalt flex items-center justify-center font-bebas text-sm">4</span>
              Your Information
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { field: 'name', label: 'Full Name', type: 'text' },
                { field: 'phone', label: 'Phone Number', type: 'tel' },
                { field: 'email', label: 'Email Address', type: 'email' },
                { field: 'vehicle_make_model', label: 'Vehicle Make & Model', type: 'text' },
              ].map(({ field, label, type }) => (
                <div key={field}>
                  <label className="text-white/40 text-xs tracking-widest font-inter block mb-2 uppercase">{label}</label>
                  <input type={type} required value={form[field]} onChange={(e) => handleChange(field, e.target.value)}
                    placeholder={label} className="input-dark px-0 py-3 text-sm" />
                </div>
              ))}
              <div className="md:col-span-2">
                <label className="text-white/40 text-xs tracking-widest font-inter block mb-2 uppercase">Service Address</label>
                <input type="text" required value={form.address} onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Street address, city, zip" className="input-dark px-0 py-3 text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="text-white/40 text-xs tracking-widest font-inter block mb-2 uppercase">Additional Notes (Optional)</label>
                <textarea value={form.notes} onChange={(e) => handleChange('notes', e.target.value)}
                  rows={3} placeholder="Any special requests or notes about your vehicle..."
                  className="input-dark px-0 py-3 text-sm resize-none w-full" />
              </div>
            </div>
          </div>

          {/* Summary & Submit */}
          <div className="border border-cobalt/20 bg-gunmetal p-6">
            <p className="text-cobalt text-xs font-bold tracking-widest mb-4">BOOKING SUMMARY</p>
            <div className="space-y-2 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Package</span>
                <span className="text-white">{selectedPkg?.label || '—'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Vehicle Type</span>
                <span className="text-white">{selectedVehicle?.label || '—'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Date & Time</span>
                <span className="text-cobalt font-semibold">{form.date ? `${formatDate(form.date)} · ${form.time || '—'}` : '—'}</span>
              </div>
              {surcharge > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Vehicle Surcharge</span>
                  <span className="text-white">+${surcharge}</span>
                </div>
              )}
              <LightTrailDivider className="my-3" />
              <div className="flex justify-between items-center">
                <span className="text-white text-sm font-semibold">Estimated Total</span>
                <span className="font-bebas text-3xl text-cobalt">{totalPrice > 0 ? `$${totalPrice}` : '—'}</span>
              </div>
            </div>
            <button type="submit" disabled={loading || !form.date || !form.time || !form.vehicle_type || !form.package}
              className="btn-cobalt w-full py-4 font-inter font-bold text-sm tracking-[0.25em] uppercase disabled:opacity-40 flex items-center justify-center gap-2">
              {loading ? 'Reserving Your Slot...' : <>Reserve My Slot <ArrowRight className="w-4 h-4" /></>}
            </button>
            <p className="text-white/30 text-xs text-center mt-3 font-inter">
              Your slot is locked in immediately upon booking. Questions? Text <a href="tel:8323361826" className="text-cobalt">832-336-1826</a>
            </p>
          </div>

        </form>
      </section>

      <Footer />
    </div>
  );
}