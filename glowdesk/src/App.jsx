import React, { useState } from 'react';
import {
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  ShieldCheck,
  User,
  Phone,
  Euro,
  MessageCircle,
  LayoutDashboard,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    clientView: 'Client Booking',
    studioView: 'Studio Dashboard',
    studioTagline: 'Lash & Brow Boutique • Europe',
    step1: '1. Select Treatment',
    step2: '2. Date & Time',
    step3: '3. Digital Anamnesis & GDPR',
    fullName: 'Full Name',
    whatsapp: 'WhatsApp Number (with country code)',
    allergiesLabel: 'Allergies, eye sensitivity, or contact lenses?',
    allergiesPlaceholder: 'E.g. None, sensitive eyes, wear contact lenses...',
    gdprText:
      'I confirm the health information above is accurate and consent to data processing under EU GDPR regulations for this appointment.',
    confirmBtn: 'Confirm Appointment',
    bookingSuccessTitle: 'Appointment Confirmed!',
    bookingSuccessSub: 'Your digital consultation form has been securely saved.',
    newBookingBtn: 'Book Another Session',
    dashboardTitle: 'Today & Upcoming Bookings',
    revenueLabel: 'Estimated Revenue',
    bookingsCount: 'Confirmed Sessions',
    sendWhatsapp: 'Send WhatsApp Reminder',
    anamnesisNote: 'Health / Anamnesis Note',
    noAllergies: 'No allergies reported',
  },
  it: {
    clientView: 'Prenotazione Cliente',
    studioView: 'Pannello Studio',
    studioTagline: 'Boutique Ciglia & Sopracciglia • Italia',
    step1: '1. Scegli il Trattamento',
    step2: '2. Data e Orario',
    step3: '3. Anamnesi Digitale & GDPR',
    fullName: 'Nome e Cognome',
    whatsapp: 'Numero WhatsApp (con prefisso)',
    allergiesLabel: 'Allergie, sensibilità oculare o lenti a contatto?',
    allergiesPlaceholder: 'Es. Nessuna, occhi sensibili, porto lenti a contatto...',
    gdprText:
      'Confermo che i dati sanitari sopra indicati sono veritieri e acconsento al trattamento dei dati ai sensi del GDPR UE.',
    confirmBtn: 'Conferma Prenotazione',
    bookingSuccessTitle: 'Prenotazione Confermata!',
    bookingSuccessSub: 'La tua scheda anamnesi digitale è stata salvata con successo.',
    newBookingBtn: 'Nuova Prenotazione',
    dashboardTitle: 'Appuntamenti Confermati',
    revenueLabel: 'Incasso Previsto',
    bookingsCount: 'Appuntamenti',
    sendWhatsapp: 'Invia Promemoria WhatsApp',
    anamnesisNote: 'Note Anamnesi / Salute',
    noAllergies: 'Nessuna allergia segnalata',
  },
  pt: {
    clientView: 'Agendamento Cliente',
    studioView: 'Painel do Estúdio',
    studioTagline: 'Estúdio de Cílios & Sobrancelhas • Europa',
    step1: '1. Escolha o Procedimento',
    step2: '2. Data e Horário',
    step3: '3. Anamnese Digital & GDPR',
    fullName: 'Nome Completo',
    whatsapp: 'WhatsApp (com DDI, ex: +39...)',
    allergiesLabel: 'Alergias, sensibilidade ocular ou lentes de contato?',
    allergiesPlaceholder: 'Ex: Nenhuma, olhos sensíveis, uso lentes de contato...',
    gdprText:
      'Confirmo que as informações de saúde acima são verdadeiras e autorizo o uso dos dados conforme a lei europeia (GDPR).',
    confirmBtn: 'Confirmar Agendamento',
    bookingSuccessTitle: 'Agendamento Confirmado!',
    bookingSuccessSub: 'Sua ficha de anamnese digital foi salva com segurança.',
    newBookingBtn: 'Fazer Novo Agendamento',
    dashboardTitle: 'Agenda & Clientes Confirmadas',
    revenueLabel: 'Faturamento Previsto',
    bookingsCount: 'Atendimentos',
    sendWhatsapp: 'Enviar Lembrete WhatsApp',
    anamnesisNote: 'Ficha de Anamnese',
    noAllergies: 'Nenhuma alergia relatada',
  },
};

const SERVICES = [
  {
    id: 'volume-russian',
    name: {
      en: 'Russian Volume Lash Extensions',
      it: 'Extension Ciglia Volume Russo',
      pt: 'Extensão de Cílios Volume Russo',
    },
    duration: '120 min',
    price: 75,
  },
  {
    id: 'classic-set',
    name: {
      en: 'Classic One-by-One Lashes',
      it: 'Extension Ciglia Effetto Naturale',
      pt: 'Extensão Fio a Fio Clássico',
    },
    duration: '90 min',
    price: 55,
  },
  {
    id: 'lash-refill',
    name: {
      en: 'Lash Refill (2–3 Weeks)',
      it: 'Ritocco Ciglia (2–3 Settimane)',
      pt: 'Manutenção de Cílios (15–21 dias)',
    },
    duration: '60 min',
    price: 40,
  },
  {
    id: 'brow-lamination',
    name: {
      en: 'Brow Lamination & Tint',
      it: 'Laminazione Sopracciglia & Tinta',
      pt: 'Brow Lamination & Design',
    },
    duration: '45 min',
    price: 35,
  },
];

const TIME_SLOTS = ['09:30', '11:30', '14:30', '16:30', '18:00'];

export default function App() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('client'); // 'client' | 'studio'
  const t = TRANSLATIONS[lang];

  // Form states
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [selectedTime, setSelectedTime] = useState('11:30');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [allergies, setAllergies] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sample initial bookings (will connect to Supabase in Phase 2)
  const [bookings, setBookings] = useState([
    {
      id: 1,
      clientName: 'Giulia Rossi',
      clientPhone: '393401234567',
      serviceName: 'Russian Volume Lash Extensions',
      date: new Date().toISOString().split('T')[0],
      time: '09:30',
      price: 75,
      allergies: 'Wears contact lenses',
      gdprAccepted: true,
    },
    {
      id: 2,
      clientName: 'Sofia Conti',
      clientPhone: '393497654321',
      serviceName: 'Brow Lamination & Tint',
      date: new Date().toISOString().split('T')[0],
      time: '14:30',
      price: 35,
      allergies: '',
      gdprAccepted: true,
    },
  ]);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !gdprAccepted) return;

    const newBooking = {
      id: Date.now(),
      clientName: clientName.trim(),
      clientPhone: clientPhone.replace(/\D/g, ''),
      serviceName: selectedService.name[lang],
      date: selectedDate,
      time: selectedTime,
      price: selectedService.price,
      allergies: allergies.trim(),
      gdprAccepted: true,
    };

    setBookings([newBooking, ...bookings]);
    setSubmitted(true);
  };

  const resetForm = () => {
    setClientName('');
    setClientPhone('');
    setAllergies('');
    setGdprAccepted(false);
    setSubmitted(false);
  };

  const buildWhatsappUrl = (booking) => {
    const messages = {
      en: `Hi ${booking.clientName}! ✨ Reminder of your ${booking.serviceName} appointment at GlowDesk Studio on ${booking.date} at ${booking.time}. See you soon!`,
      it: `Ciao ${booking.clientName}! ✨ Ti ricordiamo il tuo appuntamento per ${booking.serviceName} il ${booking.date} alle ${booking.time}. A presto!`,
      pt: `Olá ${booking.clientName}! ✨ Passando para confirmar seu horário de ${booking.serviceName} no dia ${booking.date} às ${booking.time}. Até breve!`,
    };
    return `https://wa.me/${booking.clientPhone}?text=${encodeURIComponent(
      messages[lang]
    )}`;
  };

  const totalRevenue = bookings.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="bg-rose-500 text-white p-2 rounded-xl shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-stone-900 leading-none">
                GlowDesk
              </h1>
              <span className="text-[11px] text-stone-500 font-medium">
                {t.studioTagline}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="flex bg-stone-100 p-1 rounded-lg text-xs font-semibold">
              {['en', 'it', 'pt'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-md uppercase transition ${
                    lang === code
                      ? 'bg-white text-rose-600 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Mode Switcher */}
            <button
              onClick={() => setView(view === 'client' ? 'studio' : 'client')}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-stone-900 text-white hover:bg-stone-800 transition cursor-pointer"
            >
              {view === 'client' ? (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>{t.studioView}</span>
                </>
              ) : (
                <>
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.clientView}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {view === 'client' ? (
          /* ================= CLIENT BOOKING VIEW ================= */
          submitted ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center shadow-xs max-w-md mx-auto mt-6">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-stone-900 mb-2">
                {t.bookingSuccessTitle}
              </h2>
              <p className="text-sm text-stone-600 mb-6">{t.bookingSuccessSub}</p>

              <div className="bg-stone-50 rounded-xl p-4 text-left text-sm space-y-2 mb-6 border border-stone-100">
                <p>
                  <span className="text-stone-500">Service:</span>{' '}
                  <strong className="text-stone-900">
                    {selectedService.name[lang]}
                  </strong>
                </p>
                <p>
                  <span className="text-stone-500">Date & Time:</span>{' '}
                  <strong className="text-stone-900">
                    {selectedDate} • {selectedTime}
                  </strong>
                </p>
                <p>
                  <span className="text-stone-500">Total:</span>{' '}
                  <strong className="text-rose-600">
                    €{selectedService.price.toFixed(2)}
                  </strong>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setView('studio')}
                  className="w-full py-2.5 px-4 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition cursor-pointer"
                >
                  {t.studioView}
                </button>
                <button
                  onClick={resetForm}
                  className="w-full py-2.5 px-4 rounded-xl border border-stone-200 text-stone-700 text-sm font-medium hover:bg-stone-50 transition cursor-pointer"
                >
                  {t.newBookingBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirmBooking} className="space-y-6">
              {/* Step 1: Services */}
              <section className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                <h2 className="font-bold text-base text-stone-900 mb-3">
                  {t.step1}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map((service) => {
                    const active = selectedService.id === service.id;
                    return (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => setSelectedService(service)}
                        className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                          active
                            ? 'border-rose-500 bg-rose-50/60 ring-1 ring-rose-500'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-semibold text-sm text-stone-900">
                            {service.name[lang]}
                          </span>
                          <span className="font-bold text-sm text-rose-600 shrink-0">
                            €{service.price}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-stone-500 mt-2">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{service.duration}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Step 2: Date & Time */}
              <section className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                <h2 className="font-bold text-base text-stone-900 mb-3">
                  {t.step2}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 inline mr-1" />
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      <Clock className="w-3.5 h-3.5 inline mr-1" />
                      Available Slots
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                            selectedTime === slot
                              ? 'bg-rose-500 text-white border-rose-500'
                              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 3: Digital Anamnesis & GDPR */}
              <section className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-base text-stone-900">
                    {t.step3}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    EU GDPR Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      <User className="w-3.5 h-3.5 inline mr-1" />
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Giulia Rossi"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      <Phone className="w-3.5 h-3.5 inline mr-1" />
                      {t.whatsapp}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+39 340 000 0000"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-rose-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    <AlertCircle className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
                    {t.allergiesLabel}
                  </label>
                  <textarea
                    rows="2"
                    placeholder={t.allergiesPlaceholder}
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={gdprAccepted}
                    onChange={(e) => setGdprAccepted(e.target.checked)}
                    className="mt-0.5 accent-rose-500 w-4 h-4"
                  />
                  <span className="text-xs text-stone-600 leading-relaxed">
                    {t.gdprText}
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-sm transition cursor-pointer"
                >
                  {t.confirmBtn} • €{selectedService.price}
                </button>
              </section>
            </form>
          )
        ) : (
          /* ================= STUDIO DASHBOARD VIEW ================= */
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                <div className="flex items-center gap-2 text-stone-500 text-xs font-semibold mb-1">
                  <Euro className="w-4 h-4 text-emerald-600" />
                  <span>{t.revenueLabel}</span>
                </div>
                <p className="text-2xl font-bold text-stone-900">
                  €{totalRevenue.toFixed(2)}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
                <div className="flex items-center gap-2 text-stone-500 text-xs font-semibold mb-1">
                  <Calendar className="w-4 h-4 text-rose-500" />
                  <span>{t.bookingsCount}</span>
                </div>
                <p className="text-2xl font-bold text-stone-900">
                  {bookings.length}
                </p>
              </div>
            </div>

            {/* Bookings List */}
            <div className="space-y-3">
              <h2 className="font-bold text-base text-stone-900">
                {t.dashboardTitle}
              </h2>

              {bookings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900">
                        {item.clientName}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600">
                        €{item.price}
                      </span>
                      {item.gdprAccepted && (
                        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          GDPR ✓
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-stone-600 font-medium">
                      {item.serviceName} •{' '}
                      <span className="text-stone-900">
                        {item.date} ({item.time})
                      </span>
                    </p>
                    <p className="text-xs text-stone-500">
                      <strong>{t.anamnesisNote}:</strong>{' '}
                      {item.allergies || t.noAllergies}
                    </p>
                  </div>

                  <a
                    href={buildWhatsappUrl(item)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.sendWhatsapp}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}