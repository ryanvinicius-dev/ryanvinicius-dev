import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Lock,
  LogOut,
  MessageCircle,
  AlertTriangle,
  Globe,
  Coins,
  User,
  Phone,
  FileText,
  Loader2,
  RefreshCw,
  SlidersHorizontal,
  Save,
  Plus,
  X,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Scissors,
  Image as ImageIcon,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  Store,
  UserPlus,
  LogIn,
  ArrowLeft
} from 'lucide-react';
import { supabase } from './supabaseClient';

const CURRENCIES = {
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)' },
  BRL: { code: 'BRL', symbol: 'R$', label: 'BRL (R$)' }
};

const TRANSLATIONS = {
  en: {
    brandSubtitle: 'Beauty & Lash Studio SaaS Platform',
    defaultStudioName: 'GlowDesk Studio',
    // Public Client Booking View
    heroTitle: 'Book Your Session',
    heroDesc:
      'Select your treatment, pick a green open day on the calendar, choose a time, and complete your GDPR form.',
    studioNotFoundTitle: 'Studio Not Found',
    studioNotFoundDesc:
      'The booking link you opened does not match any active studio. Please double-check the link with your studio.',
    createYourOwnStudioCta: 'Are you a studio owner? Create your GlowDesk page',
    openInMaps: 'Open Map',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Select Treatment',
    noServicesConfigured: 'This studio has not published treatments yet. Please check back soon.',
    selectDateTime: '2. Calendar & Available Time',
    legendOpen: 'Open',
    legendSoldOut: 'Sold Out',
    legendClosed: 'Closed',
    soldOutBadge: 'Sold Out',
    pickOpenDayHint: 'Click a green day on the calendar to see available time slots.',
    dayClosed: 'Studio is closed on this selected date.',
    daySoldOut: 'All time slots for this day are booked (Sold Out).',
    noSlotsForDay: 'No open slots configured for this day.',
    yourDetails: '3. Client Details & GDPR Health Form',
    fullName: 'Full Name',
    phone: 'WhatsApp / Phone (with country code)',
    allergiesLabel: 'Allergies, eye sensitivity, or medical notes (Anamnesis)',
    allergiesPlaceholder: 'e.g., Latex allergy, sensitive eyes, pregnancy, or "None"',
    gdprText:
      'I consent to the processing of my personal and health data (Anamnesis) strictly for appointment and safety purposes in compliance with EU GDPR (Regulation 2016/679).',
    confirmBooking: 'Confirm Booking',
    submitting: 'Saving to cloud...',
    slotTakenError: 'This date and time slot was just booked. Please select another time.',
    bookingSuccessTitle: 'Appointment Confirmed!',
    bookingSuccessDesc:
      'Your booking and GDPR health record have been securely encrypted and saved.',
    bookAnother: 'Book Another Appointment',
    poweredBy: 'Powered by GlowDesk',
    // Studio Portal (Auth: Sign In / Sign Up)
    portalHeroBadge: 'For Beauty, Lash & Aesthetics Studios',
    portalHeroTitle: 'Your Own Online Booking Link in Minutes',
    portalHeroDesc:
      'Create your studio account, customize treatments, prices, currency, calendar days, and share your exclusive booking link on Instagram and WhatsApp.',
    tabSignIn: 'Studio Sign In',
    tabSignUp: 'Create Studio Account',
    email: 'Studio Email',
    password: 'Password (min. 6 characters)',
    newStudioNameLabel: 'Your Studio Name',
    newStudioNamePlaceholder: 'e.g., Bella Lash & Beauty',
    newSlugLabel: 'Your Exclusive Link Handle (Slug)',
    newSlugPlaceholder: 'bella-lash',
    newSlugHint: 'Your client link will be:',
    signInBtn: 'Sign In to My Studio',
    signingIn: 'Signing in...',
    signUpBtn: 'Create My Studio & Open Dashboard',
    signingUp: 'Creating studio...',
    signUpCheckEmail:
      'Account created! If email confirmation is active on Supabase, confirm your email and sign in.',
    slugTakenError: 'This link handle is already in use. Please choose another one.',
    // Studio Owner Dashboard
    shareBoxTitle: 'Your Exclusive Client Booking Link',
    shareBoxDesc:
      'Share this link on Instagram bio or WhatsApp. Clients only see your studio and booking calendar.',
    copyLinkBtn: 'Copy Client Link',
    copiedBtn: 'Copied!',
    openClientPageBtn: 'Preview Client Page',
    logout: 'Sign Out',
    totalRevenue: 'Projected Revenue',
    totalBookings: 'Total Bookings',
    gdprCompliance: 'GDPR Status',
    gdprActive: '100% Encrypted',
    profileTitle: 'Studio Identity, Link Handle, Currency & Social Links',
    profileDesc:
      'Customize your studio name, public link handle, currency, address, and social contact buttons.',
    studioNameLabel: 'Studio Name',
    studioNamePlaceholder: 'e.g., Bella Lash & Beauty Studio',
    slugEditLabel: 'Public Link Handle (Slug)',
    currencyLabel: 'Currency',
    locationTextLabel: 'Studio Address / City',
    locationTextPlaceholder: 'e.g., Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Google Maps Link (Optional)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'WhatsApp Number or Link',
    whatsappUrlPlaceholder: '+39 333 1234567 or https://wa.me/...',
    instagramUrlLabel: 'Instagram Link',
    instagramUrlPlaceholder: 'https://instagram.com/yourstudio',
    facebookUrlLabel: 'Facebook Link',
    facebookUrlPlaceholder: 'https://facebook.com/yourstudio',
    saveProfileBtn: 'Save Studio Info',
    savingProfile: 'Saving...',
    profileSaved: 'Studio info updated!',
    servicesManagerTitle: 'Studio Procedures & Treatments',
    servicesManagerDesc:
      'Create treatments with name, price, description, and an optional photo URL.',
    serviceNameLabel: 'Treatment Name',
    serviceNamePlaceholder: 'e.g., Russian Volume Lashes',
    servicePriceLabel: 'Price',
    serviceDurationLabel: 'Duration',
    servicePhotoLabel: 'Photo URL (Optional)',
    servicePhotoPlaceholder: 'https://... (leave empty if no photo)',
    serviceDescLabel: 'Description',
    serviceDescPlaceholder: 'Describe what is included, session length, care tips...',
    addServiceBtn: 'Add Treatment',
    addingService: 'Adding...',
    serviceFormError: 'Please enter a valid treatment name and price.',
    serviceAddedFeedback: 'Treatment added!',
    noServicesInAdmin: 'No treatments created yet.',
    optionalBadge: 'Optional',
    availabilityTitle: 'Calendar Working Days & Custom Hours',
    availabilityDesc:
      'Click calendar days to toggle green (open) days, then save. Also manage your free time slots.',
    calendarMonthLabel: 'Select Working Days on Calendar',
    openSlots: 'Custom Time Slots',
    addSlotBtn: 'Add Slot',
    invalidSlotError: 'Enter a valid time in HH:MM format (e.g., 10:30).',
    duplicateSlotError: 'This time slot is already in your list.',
    saveAvailability: 'Save Schedule',
    savingAvailability: 'Saving...',
    availabilitySaved: 'Schedule updated!',
    upcomingAppointments: 'Client Appointments & Anamnesis',
    noBookings: 'No appointments booked yet. Share your client link above to receive bookings!',
    whatsappReminder: 'Send Reminder',
    cancelBooking: 'Cancel',
    cancellingBooking: 'Cancelling...',
    allergyAlert: 'Health / Allergy Note:',
    noAllergies: 'No allergies reported',
    refresh: 'Refresh',
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Hello ${name}! ✨ Confirming your ${service} appointment at ${studio} on ${date} at ${time}. Reply YES to confirm!`
  },
  it: {
    brandSubtitle: 'Piattaforma SaaS per Studi Estetici e Lash',
    defaultStudioName: 'GlowDesk Studio',
    heroTitle: 'Prenota il Tuo Trattamento',
    heroDesc:
      'Scegli il servizio, tocca un giorno verde sul calendario, seleziona l’orario e compila la scheda GDPR.',
    studioNotFoundTitle: 'Studio Non Trovato',
    studioNotFoundDesc:
      'Il link aperto non corrisponde a nessuno studio attivo. Verifica il link direttamente con il tuo studio.',
    createYourOwnStudioCta: 'Hai uno studio estetico? Crea la tua pagina GlowDesk',
    openInMaps: 'Apri Mappa',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Scegli il Trattamento',
    noServicesConfigured: 'Questo studio non ha ancora pubblicato trattamenti. Riprova a breve.',
    selectDateTime: '2. Calendario e Orario Disponibile',
    legendOpen: 'Aperto',
    legendSoldOut: 'Esaurito',
    legendClosed: 'Chiuso',
    soldOutBadge: 'Esaurito',
    pickOpenDayHint: 'Seleziona un giorno verde sul calendario per vedere gli orari liberi.',
    dayClosed: 'Lo studio è chiuso in questa data.',
    daySoldOut: 'Tutti gli orari di questo giorno sono occupati (Esaurito).',
    noSlotsForDay: 'Nessun orario disponibile configurato per questo giorno.',
    yourDetails: '3. Dati Cliente e Scheda Anamnesi GDPR',
    fullName: 'Nome e Cognome',
    phone: 'WhatsApp / Telefono (con prefisso)',
    allergiesLabel: 'Allergie, sensibilità oculare o note mediche (Anamnesi)',
    allergiesPlaceholder: 'Es: Allergia al lattice, occhi sensibili, gravidanza o "Nessuna"',
    gdprText:
      'Acconsento al trattamento dei miei dati personali e sanitari (Anamnesi) esclusivamente per finalità di prenotazione e sicurezza ai sensi del GDPR UE (Regolamento 2016/679).',
    confirmBooking: 'Conferma Prenotazione',
    submitting: 'Salvataggio nel cloud...',
    slotTakenError: 'Questo orario è appena stato prenotato. Scegli un altro slot.',
    bookingSuccessTitle: 'Prenotazione Confermata!',
    bookingSuccessDesc:
      'La tua prenotazione e la scheda GDPR sono state salvate in sicurezza.',
    bookAnother: 'Nuova Prenotazione',
    poweredBy: 'Gestito con GlowDesk',
    portalHeroBadge: 'Per Studi Estetici, Lash e Bellezza',
    portalHeroTitle: 'Il Tuo Link di Prenotazione Online in Pochi Minuti',
    portalHeroDesc:
      'Crea l’account del tuo studio, imposta trattamenti, prezzi, valuta e calendario, e condividi il tuo link esclusivo su Instagram e WhatsApp.',
    tabSignIn: 'Accedi allo Studio',
    tabSignUp: 'Registra Nuovo Studio',
    email: 'Email dello Studio',
    password: 'Password (min. 6 caratteri)',
    newStudioNameLabel: 'Nome del Tuo Studio',
    newStudioNamePlaceholder: 'Es: Studio Lash & Beauty Giulia',
    newSlugLabel: 'Identificativo del Link (Slug)',
    newSlugPlaceholder: 'studio-giulia',
    newSlugHint: 'Il link per le tue clienti sarà:',
    signInBtn: 'Accedi al Mio Studio',
    signingIn: 'Accesso in corso...',
    signUpBtn: 'Crea il Mio Studio e Apri Dashboard',
    signingUp: 'Creazione studio...',
    signUpCheckEmail:
      'Account creato! Se la conferma email è attiva su Supabase, conferma l’email e accedi.',
    slugTakenError: 'Questo identificativo link è già in uso. Scegline un altro.',
    shareBoxTitle: 'Il Tuo Link Esclusivo per le Clienti',
    shareBoxDesc:
      'Condividi questo link nella bio di Instagram o su WhatsApp. Le clienti vedranno solo il tuo studio e il tuo calendario.',
    copyLinkBtn: 'Copia Link Clienti',
    copiedBtn: 'Copiato!',
    openClientPageBtn: 'Anteprima Pagina Clienti',
    logout: 'Esci',
    totalRevenue: 'Incasso Previsto',
    totalBookings: 'Prenotazioni Totali',
    gdprCompliance: 'Conformità GDPR',
    gdprActive: '100% Protetto',
    profileTitle: 'Identità Studio, Link, Valuta e Social',
    profileDesc:
      'Personalizza nome studio, identificativo link, valuta, indirizzo e pulsanti di contatto.',
    studioNameLabel: 'Nome dello Studio',
    studioNamePlaceholder: 'Es: Studio Estetica & Lash Giulia',
    slugEditLabel: 'Identificativo Link (Slug)',
    currencyLabel: 'Valuta',
    locationTextLabel: 'Indirizzo / Città dello Studio',
    locationTextPlaceholder: 'Es: Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Link Google Maps (Opzionale)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'Numero o Link WhatsApp',
    whatsappUrlPlaceholder: '+39 333 1234567 oppure https://wa.me/...',
    instagramUrlLabel: 'Link Instagram',
    instagramUrlPlaceholder: 'https://instagram.com/tuostudio',
    facebookUrlLabel: 'Link Facebook',
    facebookUrlPlaceholder: 'https://facebook.com/tuostudio',
    saveProfileBtn: 'Salva Info Studio',
    savingProfile: 'Salvataggio...',
    profileSaved: 'Informazioni dello studio salvate!',
    servicesManagerTitle: 'Trattamenti e Servizi dello Studio',
    servicesManagerDesc:
      'Crea i trattamenti con nome, prezzo, descrizione e foto opzionale.',
    serviceNameLabel: 'Nome Trattamento',
    serviceNamePlaceholder: 'Es: Volume Russo Ciglia',
    servicePriceLabel: 'Prezzo',
    serviceDurationLabel: 'Durata',
    servicePhotoLabel: 'URL Foto (Opzionale)',
    servicePhotoPlaceholder: 'https://... (lascia vuoto se senza foto)',
    serviceDescLabel: 'Descrizione',
    serviceDescPlaceholder: 'Descrivi il trattamento, la durata o consigli utili...',
    addServiceBtn: 'Aggiungi Trattamento',
    addingService: 'Aggiunta...',
    serviceFormError: 'Inserisci un nome e un prezzo valido per il trattamento.',
    serviceAddedFeedback: 'Trattamento aggiunto!',
    noServicesInAdmin: 'Nessun trattamento creato finora.',
    optionalBadge: 'Opzionale',
    availabilityTitle: 'Calendario Giorni Aperti e Orari Personalizzati',
    availabilityDesc:
      'Tocca i giorni sul calendario per attivarli in verde e salva. Gestisci anche gli orari liberi.',
    calendarMonthLabel: 'Seleziona i Giorni sul Calendario',
    openSlots: 'Orari Liberi',
    addSlotBtn: 'Aggiungi Orario',
    invalidSlotError: 'Inserisci un orario valido nel formato HH:MM (es. 10:30).',
    duplicateSlotError: 'Questo orario è già presente nell’elenco.',
    saveAvailability: 'Salva Orari',
    savingAvailability: 'Salvataggio...',
    availabilitySaved: 'Disponibilità aggiornata!',
    upcomingAppointments: 'Appuntamenti e Schede Anamnesi',
    noBookings: 'Nessuna prenotazione trovata. Condividi il tuo link clienti qui sopra!',
    whatsappReminder: 'Invia Promemoria',
    cancelBooking: 'Annulla',
    cancellingBooking: 'Annullamento...',
    allergyAlert: 'Nota Medica / Allergia:',
    noAllergies: 'Nessuna allergia segnalata',
    refresh: 'Aggiorna',
    daysShort: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Ciao ${name}! ✨ Ti ricordiamo il tuo appuntamento per ${service} presso ${studio} il ${date} alle ${time}. Rispondi SÌ per confermare!`
  },
  pt: {
    brandSubtitle: 'Plataforma SaaS para Estúdios de Beleza & Lash',
    defaultStudioName: 'GlowDesk Studio',
    heroTitle: 'Agende Sua Sessão',
    heroDesc:
      'Escolha o procedimento, toque em um dia verde no calendário, escolha o horário e preencha a ficha GDPR.',
    studioNotFoundTitle: 'Estúdio Não Encontrado',
    studioNotFoundDesc:
      'O link acessado não corresponde a nenhum estúdio ativo. Confirme o link diretamente com o estúdio.',
    createYourOwnStudioCta: 'Tem um estúdio? Crie sua página no GlowDesk',
    openInMaps: 'Ver no Mapa',
    whatsappBtnLabel: 'WhatsApp',
    instagramBtnLabel: 'Instagram',
    facebookBtnLabel: 'Facebook',
    selectService: '1. Escolha o Procedimento',
    noServicesConfigured: 'Este estúdio ainda não publicou procedimentos. Volte em breve.',
    selectDateTime: '2. Calendário e Horário Disponível',
    legendOpen: 'Aberto',
    legendSoldOut: 'Esgotado',
    legendClosed: 'Fechado',
    soldOutBadge: 'Esgotado',
    pickOpenDayHint: 'Toque em um dia verde no calendário para ver os horários disponíveis.',
    dayClosed: 'O estúdio não abre neste dia.',
    daySoldOut: 'Todos os horários desse dia já foram preenchidos (Esgotado).',
    noSlotsForDay: 'Nenhum horário livre configurado para este dia.',
    yourDetails: '3. Seus Dados e Ficha GDPR',
    fullName: 'Nome Completo',
    phone: 'WhatsApp / Telefone (com código do país)',
    allergiesLabel: 'Alergias, sensibilidade ocular ou observações médicas (Anamnese)',
    allergiesPlaceholder: 'Ex: Alergia a látex, olhos sensíveis, gestante ou "Nenhuma"',
    gdprText:
      'Autorizo o tratamento dos meus dados pessoais e de saúde (Anamnese) estritamente para fins de agendamento e segurança, em conformidade com o GDPR Europeu (Regulamento 2016/679).',
    confirmBooking: 'Confirmar Agendamento',
    submitting: 'Salvando na nuvem...',
    slotTakenError: 'Esse dia e horário já foram reservados. Escolha outro horário disponível.',
    bookingSuccessTitle: 'Agendamento Confirmado!',
    bookingSuccessDesc:
      'Seu horário e ficha de saúde GDPR foram criptografados e salvos com sucesso.',
    bookAnother: 'Fazer Novo Agendamento',
    poweredBy: 'Feito com GlowDesk',
    portalHeroBadge: 'Para Estúdios de Cílios, Estética e Beleza',
    portalHeroTitle: 'Seu Link Próprio de Agendamento em Poucos Minutos',
    portalHeroDesc:
      'Crie a conta do seu estúdio, configure procedimentos, valores, moeda e calendário, e compartilhe seu link exclusivo no Instagram e WhatsApp.',
    tabSignIn: 'Entrar no Meu Estúdio',
    tabSignUp: 'Cadastrar Novo Estúdio',
    email: 'E-mail do Estúdio',
    password: 'Senha (mínimo 6 caracteres)',
    newStudioNameLabel: 'Nome do Seu Estúdio',
    newStudioNamePlaceholder: 'Ex: Studio Lash & Beleza',
    newSlugLabel: 'Identificador do Seu Link (Slug)',
    newSlugPlaceholder: 'studio-lash',
    newSlugHint: 'O link para suas clientes será:',
    signInBtn: 'Entrar no Painel do Estúdio',
    signingIn: 'Entrando...',
    signUpBtn: 'Criar Meu Estúdio e Abrir Painel',
    signingUp: 'Criando estúdio...',
    signUpCheckEmail:
      'Conta criada! Se a confirmação de e-mail estiver ativa no Supabase, confirme seu e-mail e faça login.',
    slugTakenError: 'Esse identificador de link já está em uso. Escolha outro.',
    shareBoxTitle: 'Seu Link Exclusivo para Clientes',
    shareBoxDesc:
      'Coloque este link na bio do Instagram ou envie no WhatsApp. Suas clientes veem apenas o seu estúdio e sua agenda.',
    copyLinkBtn: 'Copiar Link para Clientes',
    copiedBtn: 'Link Copiado!',
    openClientPageBtn: 'Abrir Página da Cliente',
    logout: 'Sair',
    totalRevenue: 'Faturamento Previsto',
    totalBookings: 'Total de Agendamentos',
    gdprCompliance: 'Status GDPR',
    gdprActive: '100% Protegido',
    profileTitle: 'Identidade do Estúdio, Link, Moeda & Redes Sociais',
    profileDesc:
      'Personalize nome do estúdio, identificador do link, moeda, endereço e botões de contato.',
    studioNameLabel: 'Nome do Estúdio',
    studioNamePlaceholder: 'Ex: Studio Lash & Beleza',
    slugEditLabel: 'Identificador do Link (Slug)',
    currencyLabel: 'Moeda',
    locationTextLabel: 'Endereço / Cidade do Estúdio',
    locationTextPlaceholder: 'Ex: Via Roma 12, Belvedere Marittimo',
    mapsUrlLabel: 'Link do Mapa (Opcional)',
    mapsUrlPlaceholder: 'https://maps.google.com/...',
    whatsappUrlLabel: 'Número ou Link do WhatsApp',
    whatsappUrlPlaceholder: '+39 333 1234567 ou https://wa.me/...',
    instagramUrlLabel: 'Link do Instagram',
    instagramUrlPlaceholder: 'https://instagram.com/seustudio',
    facebookUrlLabel: 'Link do Facebook',
    facebookUrlPlaceholder: 'https://facebook.com/seustudio',
    saveProfileBtn: 'Salvar Dados do Estúdio',
    savingProfile: 'Salvando...',
    profileSaved: 'Dados do estúdio salvos!',
    servicesManagerTitle: 'Procedimentos do Estúdio',
    servicesManagerDesc:
      'Crie os procedimentos com nome, valor, descrição e foto opcional.',
    serviceNameLabel: 'Nome do Procedimento',
    serviceNamePlaceholder: 'Ex: Volume Brasileiro Cílios',
    servicePriceLabel: 'Valor',
    serviceDurationLabel: 'Duração',
    servicePhotoLabel: 'Link da Foto (Opcional)',
    servicePhotoPlaceholder: 'https://... (deixe vazio se não quiser foto)',
    serviceDescLabel: 'Descrição',
    serviceDescPlaceholder: 'Descreva o procedimento, detalhes ou cuidados...',
    addServiceBtn: 'Adicionar Procedimento',
    addingService: 'Adicionando...',
    serviceFormError: 'Preencha o nome e um valor válido para o procedimento.',
    serviceAddedFeedback: 'Procedimento adicionado!',
    noServicesInAdmin: 'Nenhum procedimento cadastrado ainda.',
    optionalBadge: 'Opcional',
    availabilityTitle: 'Calendário de Dias Abertos e Horários Livres',
    availabilityDesc:
      'Clique nos dias do calendário para deixar em verde e clique em salvar. Configure também os horários.',
    calendarMonthLabel: 'Clique nos Dias do Calendário',
    openSlots: 'Horários Livres',
    addSlotBtn: 'Adicionar Horário',
    invalidSlotError: 'Digite um horário válido no formato HH:MM (ex: 10:30).',
    duplicateSlotError: 'Esse horário já está na lista.',
    saveAvailability: 'Salvar Disponibilidade',
    savingAvailability: 'Salvando...',
    availabilitySaved: 'Disponibilidade salva!',
    upcomingAppointments: 'Agenda & Fichas de Anamnese',
    noBookings: 'Nenhum agendamento encontrado ainda. Compartilhe seu link acima!',
    whatsappReminder: 'Lembrete WhatsApp',
    cancelBooking: 'Cancelar',
    cancellingBooking: 'Cancelando...',
    allergyAlert: 'Alerta de Saúde / Alergia:',
    noAllergies: 'Nenhuma alergia relatada',
    refresh: 'Atualizar',
    daysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    whatsappMsg: (studio, name, service, date, time) =>
      `Olá ${name}! ✨ Confirmando seu horário de ${service} no ${studio} dia ${date} às ${time}. Responda SIM para confirmar!`
  }
};

const DEFAULT_TIME_SLOTS = ['09:30', '11:30', '14:00', '16:00', '18:00'];

function slugify(value) {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function isValidTimeSlot(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function toDateKey(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function buildMonthCells(year, monthIndex) {
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstWeekday; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      day,
      dateKey: toDateKey(year, monthIndex, day)
    });
  }
  return cells;
}

function normalizeWhatsAppHref(rawValue) {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

function normalizeSocialHref(rawValue) {
  const trimmed = (rawValue || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getInitialStudioSlugFromUrl() {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return slugify(params.get('studio') || '');
}

export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  // URL mode: if ?studio=slug is present -> Public Client Booking Page
  // Otherwise -> Studio Owner SaaS Portal (Sign In / Sign Up / Dashboard)
  const [publicStudioSlug, setPublicStudioSlug] = useState(getInitialStudioSlugFromUrl);
  const isClientPublicMode = Boolean(publicStudioSlug);

  const now = useMemo(() => new Date(), []);
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  // Loaded Studio Record (either public studio by slug or logged-in owner's studio)
  const [studioId, setStudioId] = useState(null);
  const [loadingStudio, setLoadingStudio] = useState(true);
  const [studioNotFound, setStudioNotFound] = useState(false);

  // Studio Profile Fields
  const [studioSlug, setStudioSlug] = useState('');
  const [studioName, setStudioName] = useState('');
  const [currencyCode, setCurrencyCode] = useState('EUR');
  const [locationText, setLocationText] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Services State
  const [services, setServices] = useState([]);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [serviceNameInput, setServiceNameInput] = useState('');
  const [servicePriceInput, setServicePriceInput] = useState('');
  const [serviceDurationInput, setServiceDurationInput] = useState('60 min');
  const [servicePhotoInput, setServicePhotoInput] = useState('');
  const [serviceDescInput, setServiceDescInput] = useState('');
  const [addingService, setAddingService] = useState(false);
  const [serviceError, setServiceError] = useState('');
  const [serviceFeedback, setServiceFeedback] = useState('');

  // Studio Availability State
  const [openDates, setOpenDates] = useState([]);
  const [availableSlots, setAvailableSlots] = useState(DEFAULT_TIME_SLOTS);
  const [newSlotInput, setNewSlotInput] = useState('10:00');
  const [slotError, setSlotError] = useState('');
  const [savingAvailability, setSavingAvailability] = useState(false);
  const [availabilityFeedback, setAvailabilityFeedback] = useState('');

  // Client Booking Form State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+39 ');
  const [allergies, setAllergies] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Auth & Sign-Up State (Studio Owner Portal)
  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [signupStudioName, setSignupStudioName] = useState('');
  const [signupSlug, setSignupSlug] = useState('');
  const [signupCurrency, setSignupCurrency] = useState('EUR');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');

  // Bookings State
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const activeCurrency = CURRENCIES[currencyCode] || CURRENCIES.EUR;
  const currencySymbol = activeCurrency.symbol;

  const formatMoney = (value) => {
    const num = Number(value || 0);
    return `${currencySymbol}${num.toFixed(2)}`;
  };

  const formatCompactMoney = (value) => {
    const num = Number(value || 0);
    return `${currencySymbol}${num}`;
  };

  const selectedService = useMemo(() => {
    return services.find((s) => s.id === selectedServiceId) || services[0] || null;
  }, [services, selectedServiceId]);

  const displayStudioName = studioName.trim() || t.defaultStudioName;

  const clientShareUrl = useMemo(() => {
    if (typeof window === 'undefined' || !studioSlug) return '';
    return `${window.location.origin}/?studio=${encodeURIComponent(studioSlug)}`;
  }, [studioSlug]);

  const populateStudioState = (profile) => {
    setStudioId(profile.id);
    setStudioSlug(profile.slug || '');
    setStudioName(profile.studio_name || '');
    setCurrencyCode(profile.currency && CURRENCIES[profile.currency] ? profile.currency : 'EUR');
    setLocationText(profile.location_text || '');
    setMapsUrl(profile.maps_url || '');
    setWhatsappUrl(profile.whatsapp_url || '');
    setInstagramUrl(profile.instagram_url || '');
    setFacebookUrl(profile.facebook_url || '');
  };

  const loadStudioResources = async (targetStudioId) => {
    if (!targetStudioId) return;

    const [servicesRes, availRes, bookingsRes] = await Promise.all([
      supabase
        .from('studio_services')
        .select('*')
        .eq('studio_id', targetStudioId)
        .order('created_at', { ascending: true }),
      supabase
        .from('studio_availability')
        .select('open_dates, time_slots')
        .eq('studio_id', targetStudioId)
        .maybeSingle(),
      supabase
        .from('bookings')
        .select('*')
        .eq('studio_id', targetStudioId)
        .order('booking_date', { ascending: true })
        .order('booking_time', { ascending: true })
    ]);

    if (!servicesRes.error && Array.isArray(servicesRes.data)) {
      setServices(servicesRes.data);
      setSelectedServiceId(servicesRes.data[0]?.id || '');
    } else {
      setServices([]);
      setSelectedServiceId('');
    }

    if (!availRes.error && availRes.data) {
      const sorted = Array.isArray(availRes.data.open_dates)
        ? [...availRes.data.open_dates].sort((a, b) => a.localeCompare(b))
        : [];
      setOpenDates(sorted);
      setAvailableSlots(
        Array.isArray(availRes.data.time_slots) ? availRes.data.time_slots : DEFAULT_TIME_SLOTS
      );
    } else {
      setOpenDates([]);
      setAvailableSlots(DEFAULT_TIME_SLOTS);
    }

    if (!bookingsRes.error && Array.isArray(bookingsRes.data)) {
      setBookings(bookingsRes.data);
    } else {
      setBookings([]);
    }
  };

  // Load Public Studio when ?studio=slug is in the URL
  useEffect(() => {
    if (!isClientPublicMode) return;

    let cancelled = false;

    const fetchPublicStudio = async () => {
      setLoadingStudio(true);
      setStudioNotFound(false);

      const { data, error } = await supabase
        .from('studio_profile')
        .select('*')
        .ilike('slug', publicStudioSlug)
        .maybeSingle();

      if (cancelled) return;

      if (error || !data) {
        setStudioNotFound(true);
        setStudioId(null);
        setLoadingStudio(false);
        return;
      }

      populateStudioState(data);
      await loadStudioResources(data.id);
      if (!cancelled) {
        setLoadingStudio(false);
      }
    };

    fetchPublicStudio();

    return () => {
      cancelled = true;
    };
  }, [isClientPublicMode, publicStudioSlug]);

  // Listen to Auth Session for Studio Owner Portal
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!isClientPublicMode && !session) {
        setLoadingStudio(false);
      }
    });

   const {
  data: { subscription }
} = supabase.auth.onAuthStateChange((event, nextSession) => {
  if (event === 'TOKEN_REFRESHED') return;

  setSession((prevSession) => {
    const prevId = prevSession?.user?.id ?? null;
    const nextId = nextSession?.user?.id ?? null;
    return prevId === nextId ? prevSession : nextSession;
  });
});

    return () => subscription.unsubscribe();
  }, [isClientPublicMode]);

  // Load or Create Studio Profile for Logged-in Owner
  useEffect(() => {
    if (isClientPublicMode) return;

    if (!session?.user) {
      setStudioId(null);
      setLoadingStudio(false);
      return;
    }

    let cancelled = false;

    const ensureOwnerStudio = async () => {
      setLoadingStudio(true);

      const { data: existingProfile } = await supabase
        .from('studio_profile')
        .select('*')
        .eq('user_id', session.user.id)
        .maybeSingle();

      if (cancelled) return;

      if (existingProfile) {
        populateStudioState(existingProfile);
        await loadStudioResources(existingProfile.id);
        if (!cancelled) setLoadingStudio(false);
        return;
      }

      // Create initial studio record for newly registered user
      const metaName =
        session.user.user_metadata?.studio_name ||
        session.user.email?.split('@')[0] ||
        'My Beauty Studio';
      const baseSlug =
        slugify(session.user.user_metadata?.slug || metaName) ||
        `studio-${session.user.id.slice(0, 6)}`;
      const metaCurrency = session.user.user_metadata?.currency || 'EUR';

      let createdProfile = null;
      const attemptSlugs = [baseSlug, `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`];

      for (const candidateSlug of attemptSlugs) {
        const { data: inserted, error: insertErr } = await supabase
          .from('studio_profile')
          .insert([
            {
              user_id: session.user.id,
              slug: candidateSlug,
              studio_name: metaName,
              currency: CURRENCIES[metaCurrency] ? metaCurrency : 'EUR'
            }
          ])
          .select()
          .single();

        if (!insertErr && inserted) {
          createdProfile = inserted;
          break;
        }
      }

      if (cancelled) return;

      if (createdProfile) {
        await supabase.from('studio_availability').upsert({
          studio_id: createdProfile.id,
          open_dates: [],
          time_slots: DEFAULT_TIME_SLOTS,
          updated_at: new Date().toISOString()
        });

        populateStudioState(createdProfile);
        await loadStudioResources(createdProfile.id);
      }

      if (!cancelled) setLoadingStudio(false);
    };

    ensureOwnerStudio();

    return () => {
      cancelled = true;
    };
  }, [isClientPublicMode, session]);

  const refreshAllData = async () => {
    if (!studioId) return;
    setLoadingBookings(true);
    const { data: profile } = await supabase
      .from('studio_profile')
      .select('*')
      .eq('id', studioId)
      .maybeSingle();
    if (profile) {
      populateStudioState(profile);
    }
    await loadStudioResources(studioId);
    setLoadingBookings(false);
  };

  const handleCopyClientLink = async () => {
    if (!clientShareUrl) return;
    try {
      await navigator.clipboard.writeText(clientShareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      window.prompt('Copy client link:', clientShareUrl);
    }
  };

  const handleSwitchToPortal = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('studio');
    window.history.pushState({}, '', url.pathname);
    setPublicStudioSlug('');
    setStudioNotFound(false);
    setBookingSuccess(false);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!studioId) return;

    setSavingProfile(true);
    setProfileFeedback('');

    const cleanSlug = slugify(studioSlug) || `studio-${studioId}`;

    const { error } = await supabase
      .from('studio_profile')
      .update({
        studio_name: studioName.trim() || null,
        slug: cleanSlug,
        currency: currencyCode,
        location_text: locationText.trim() || null,
        maps_url: mapsUrl.trim() || null,
        whatsapp_url: whatsappUrl.trim() || null,
        instagram_url: instagramUrl.trim() || null,
        facebook_url: facebookUrl.trim() || null,
        updated_at: new Date().toISOString()
      })
      .eq('id', studioId);

    setSavingProfile(false);

    if (error) {
      if (error.message?.toLowerCase().includes('duplicate') || error.code === '23505') {
        setProfileFeedback(t.slugTakenError);
      } else {
        setProfileFeedback(`Erro: ${error.message}`);
      }
      return;
    }

    setStudioSlug(cleanSlug);
    setProfileFeedback(t.profileSaved);
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!studioId) return;

    setServiceError('');
    setServiceFeedback('');

    const cleanName = serviceNameInput.trim();
    const numericPrice = Number(String(servicePriceInput).replace(',', '.'));
    const cleanPhoto = servicePhotoInput.trim();
    const cleanDesc = serviceDescInput.trim();
    const cleanDuration = serviceDurationInput.trim() || '60 min';

    if (!cleanName || Number.isNaN(numericPrice) || numericPrice < 0) {
      setServiceError(t.serviceFormError);
      return;
    }

    setAddingService(true);

    const { data, error } = await supabase
      .from('studio_services')
      .insert([
        {
          studio_id: studioId,
          name: cleanName,
          description: cleanDesc || null,
          price: numericPrice,
          duration: cleanDuration,
          image_url: cleanPhoto || null
        }
      ])
      .select()
      .single();

    setAddingService(false);

    if (error) {
      setServiceError(error.message);
      return;
    }

    if (data) {
      setServices((prev) => [...prev, data]);
      if (!selectedServiceId) {
        setSelectedServiceId(data.id);
      }
    }

    setServiceNameInput('');
    setServicePriceInput('');
    setServicePhotoInput('');
    setServiceDescInput('');
    setServiceFeedback(t.serviceAddedFeedback);
  };

  const handleDeleteService = async (serviceId) => {
    const { error } = await supabase.from('studio_services').delete().eq('id', serviceId);
    if (!error) {
      const updated = services.filter((s) => s.id !== serviceId);
      setServices(updated);
      if (selectedServiceId === serviceId) {
        setSelectedServiceId(updated[0]?.id || '');
      }
    }
  };

  const bookedByDate = useMemo(() => {
    const map = new Map();
    for (const item of bookings) {
      if (!map.has(item.booking_date)) {
        map.set(item.booking_date, new Set());
      }
      map.get(item.booking_date).add(item.booking_time);
    }
    return map;
  }, [bookings]);

  const isDateSoldOut = (dateKey) => {
    if (!openDates.includes(dateKey)) return false;
    if (availableSlots.length === 0) return true;
    const bookedSet = bookedByDate.get(dateKey) || new Set();
    return availableSlots.every((slot) => bookedSet.has(slot));
  };

  const isDateOpen = openDates.includes(bookingDate);
  const selectedDateSoldOut = isDateSoldOut(bookingDate);

  const bookedTimesForDate = useMemo(() => {
    return bookedByDate.get(bookingDate) || new Set();
  }, [bookedByDate, bookingDate]);

  useEffect(() => {
    if (!isDateOpen || selectedDateSoldOut) {
      setBookingTime('');
      return;
    }
    const firstFree = availableSlots.find((slot) => !bookedTimesForDate.has(slot));
    if (!bookingTime || bookedTimesForDate.has(bookingTime) || !availableSlots.includes(bookingTime)) {
      setBookingTime(firstFree || '');
    }
  }, [isDateOpen, selectedDateSoldOut, availableSlots, bookedTimesForDate, bookingTime]);

  const monthTitle = useMemo(() => {
    const locale = lang === 'pt' ? 'pt-BR' : lang === 'it' ? 'it-IT' : 'en-US';
    const label = new Date(calYear, calMonth, 1).toLocaleDateString(locale, {
      month: 'long',
      year: 'numeric'
    });
    return label.charAt(0).toUpperCase() + label.slice(1);
  }, [calYear, calMonth, lang]);

  const monthCells = useMemo(() => buildMonthCells(calYear, calMonth), [calYear, calMonth]);

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const toggleCalendarDayInAdmin = (dateKey) => {
    setAvailabilityFeedback('');
    setOpenDates((prev) =>
      prev.includes(dateKey)
        ? prev.filter((d) => d !== dateKey)
        : [...prev, dateKey].sort((a, b) => a.localeCompare(b))
    );
  };

  const handleAddCustomSlot = () => {
    setSlotError('');
    setAvailabilityFeedback('');

    const trimmed = newSlotInput.trim();
    if (!isValidTimeSlot(trimmed)) {
      setSlotError(t.invalidSlotError);
      return;
    }

    if (availableSlots.includes(trimmed)) {
      setSlotError(t.duplicateSlotError);
      return;
    }

    setAvailableSlots((prev) => [...prev, trimmed].sort((a, b) => a.localeCompare(b)));
  };

  const handleRemoveSlot = (slotToRemove) => {
    setSlotError('');
    setAvailabilityFeedback('');
    setAvailableSlots((prev) => prev.filter((slot) => slot !== slotToRemove));
  };

  const handleSaveAvailability = async () => {
    if (!studioId) return;

    setSavingAvailability(true);
    setAvailabilityFeedback('');

    const { error } = await supabase.from('studio_availability').upsert(
      {
        studio_id: studioId,
        open_dates: openDates,
        time_slots: availableSlots,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'studio_id' }
    );

    setSavingAvailability(false);

    if (error) {
      setAvailabilityFeedback(`Erro: ${error.message}`);
      return;
    }

    setAvailabilityFeedback(t.availabilitySaved);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!studioId) {
      setFormError(t.studioNotFoundDesc);
      return;
    }

    if (!selectedService) {
      setFormError(t.noServicesConfigured);
      return;
    }

    if (!bookingDate || !isDateOpen) {
      setFormError(t.dayClosed);
      return;
    }

    if (selectedDateSoldOut || !bookingTime || bookedTimesForDate.has(bookingTime)) {
      setFormError(t.slotTakenError);
      return;
    }

    if (!clientName.trim() || !clientPhone.trim() || !gdprAccepted) {
      setFormError('Please fill in all required fields and accept the GDPR notice.');
      return;
    }

    setSubmitting(true);

    const { data: existing, error: checkError } = await supabase
      .from('bookings')
      .select('id')
      .eq('studio_id', studioId)
      .eq('booking_date', bookingDate)
      .eq('booking_time', bookingTime)
      .limit(1);

    if (checkError) {
      setSubmitting(false);
      setFormError(checkError.message);
      return;
    }

    if (existing && existing.length > 0) {
      setSubmitting(false);
      await loadStudioResources(studioId);
      setFormError(t.slotTakenError);
      return;
    }

    const { error } = await supabase.from('bookings').insert([
      {
        studio_id: studioId,
        client_name: clientName.trim(),
        client_phone: clientPhone.trim(),
        service_name: selectedService.name,
        booking_date: bookingDate,
        booking_time: bookingTime,
        price: Number(selectedService.price || 0),
        allergies: allergies.trim() || null,
        gdpr_accepted: gdprAccepted
      }
    ]);

    setSubmitting(false);

    if (error) {
      setFormError(`Error saving booking: ${error.message}`);
      return;
    }

    await loadStudioResources(studioId);
    setBookingSuccess(true);
    setClientName('');
    setClientPhone('+39 ');
    setAllergies('');
    setGdprAccepted(false);
  };

  const handleCancelBooking = async (bookingId) => {
    setCancellingId(bookingId);
    const { error } = await supabase.from('bookings').delete().eq('id', bookingId);
    setCancellingId(null);

    if (!error) {
      setBookings((prev) => prev.filter((item) => item.id !== bookingId));
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthInfo('');

    if (authMode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword
      });
      setAuthLoading(false);
      if (error) {
        setAuthError(error.message);
      }
      return;
    }

    // Sign Up new studio owner
    const cleanName = signupStudioName.trim();
    const cleanSlug = slugify(signupSlug || cleanName);

    if (!cleanName || !cleanSlug) {
      setAuthLoading(false);
      setAuthError('Please enter your studio name and link handle.');
      return;
    }

    const { data: slugExists } = await supabase
      .from('studio_profile')
      .select('id')
      .ilike('slug', cleanSlug)
      .maybeSingle();

    if (slugExists) {
      setAuthLoading(false);
      setAuthError(t.slugTakenError);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: authEmail.trim(),
      password: authPassword,
      options: {
        data: {
          studio_name: cleanName,
          slug: cleanSlug,
          currency: signupCurrency
        }
      }
    });

    setAuthLoading(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (!data.session) {
      setAuthInfo(t.signUpCheckEmail);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const openWhatsAppReminder = (booking) => {
    const cleanPhone = booking.client_phone.replace(/\D/g, '');
    const text = encodeURIComponent(
      t.whatsappMsg(
        displayStudioName,
        booking.client_name,
        booking.service_name,
        booking.booking_date,
        booking.booking_time
      )
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  const totalRevenue = bookings.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const clientWhatsAppHref = normalizeWhatsAppHref(whatsappUrl);
  const clientInstagramHref = normalizeSocialHref(instagramUrl);
  const clientFacebookHref = normalizeSocialHref(facebookUrl);
  const clientMapsHref = normalizeSocialHref(mapsUrl);
  const hasAnyStudioInfo =
    Boolean(locationText.trim()) ||
    Boolean(clientMapsHref) ||
    Boolean(clientWhatsAppHref) ||
    Boolean(clientInstagramHref) ||
    Boolean(clientFacebookHref);

  const previewOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://glowdesk.app';

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans flex flex-col">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-stone-900 leading-none">
                {isClientPublicMode ? (
                  <>
                    {displayStudioName}{' '}
                    <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full ml-1">
                      {currencyCode}
                    </span>
                  </>
                ) : (
                  <>
                    GlowDesk{' '}
                    <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full ml-1">
                      SaaS
                    </span>
                  </>
                )}
              </h1>
              <p className="text-xs text-stone-500 mt-0.5">
                {isClientPublicMode ? t.poweredBy : t.brandSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-stone-100 rounded-lg p-1 text-xs font-medium">
              <Globe className="w-3.5 h-3.5 text-stone-500 mx-1.5" />
              {['en', 'it', 'pt'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-md uppercase transition ${
                    lang === code
                      ? 'bg-white text-stone-900 shadow-xs font-semibold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto px-4 py-8 flex-1">
        {loadingStudio ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-rose-600" />
            <p className="text-sm text-stone-500">Loading...</p>
          </div>
        ) : isClientPublicMode ? (
          /* =========================================================
             PUBLIC CLIENT BOOKING VIEW (?studio=slug) — NO ADMIN BUTTONS
             ========================================================= */
          studioNotFound ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center space-y-4 max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                <Store className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-stone-900">{t.studioNotFoundTitle}</h2>
              <p className="text-sm text-stone-500">{t.studioNotFoundDesc}</p>
              <button
                type="button"
                onClick={handleSwitchToPortal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 pt-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t.createYourOwnStudioCta}
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-100 mb-1">
                  {displayStudioName}
                </p>
                <h2 className="text-2xl font-bold">{t.heroTitle}</h2>
                <p className="text-rose-100 text-sm mt-1">{t.heroDesc}</p>

                {hasAnyStudioInfo && (
                  <div className="mt-5 pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {locationText.trim() && (
                      <div className="flex items-center gap-2 text-xs text-white/95">
                        <MapPin className="w-4 h-4 shrink-0 text-rose-100" />
                        <span>{locationText.trim()}</span>
                        {clientMapsHref && (
                          <a
                            href={clientMapsHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 underline font-semibold text-white hover:text-rose-100 ml-1"
                          >
                            {t.openInMaps}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {clientWhatsAppHref && (
                        <a
                          href={clientWhatsAppHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                        >
                          <span aria-hidden="true">💬</span>
                          {t.whatsappBtnLabel}
                        </a>
                      )}
                      {clientInstagramHref && (
                        <a
                          href={clientInstagramHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                        >
                          <span aria-hidden="true">📸</span>
                          {t.instagramBtnLabel}
                        </a>
                      )}
                      {clientFacebookHref && (
                        <a
                          href={clientFacebookHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-semibold px-3 py-1.5 rounded-xl shadow-2xs transition"
                        >
                          <span aria-hidden="true">📘</span>
                          {t.facebookBtnLabel}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {bookingSuccess ? (
                <div className="p-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">{t.bookingSuccessTitle}</h3>
                  <p className="text-stone-600 max-w-md mx-auto text-sm">{t.bookingSuccessDesc}</p>
                  <button
                    onClick={() => setBookingSuccess(false)}
                    className="mt-4 inline-flex items-center gap-2 bg-stone-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-stone-800 transition"
                  >
                    {t.bookAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="p-6 md:p-8 space-y-8">
                  <div>
                    <label className="block text-sm font-semibold text-stone-900 mb-3">
                      {t.selectService}
                    </label>

                    {services.length === 0 ? (
                      <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-4 py-3 rounded-xl">
                        {t.noServicesConfigured}
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {services.map((service) => {
                          const active = selectedService?.id === service.id;
                          return (
                            <button
                              type="button"
                              key={service.id}
                              onClick={() => setSelectedServiceId(service.id)}
                              className={`text-left p-3.5 rounded-xl border-2 transition flex gap-3 items-start ${
                                active
                                  ? 'border-rose-600 bg-rose-50/50'
                                  : 'border-stone-200 hover:border-stone-300'
                              }`}
                            >
                              {service.image_url && (
                                <img
                                  src={service.image_url}
                                  alt={service.name}
                                  className="w-16 h-16 rounded-lg object-cover shrink-0 border border-stone-200"
                                />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-semibold text-stone-900 text-sm leading-snug">
                                    {service.name}
                                  </p>
                                  <span className="font-bold text-rose-600 text-sm shrink-0">
                                    {formatCompactMoney(service.price)}
                                  </span>
                                </div>
                                {service.description && (
                                  <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                                    {service.description}
                                  </p>
                                )}
                                {service.duration && (
                                  <p className="text-[11px] text-stone-400 mt-1.5 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {service.duration}
                                  </p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="block text-sm font-semibold text-stone-900">
                        {t.selectDateTime}
                      </label>
                      <div className="flex items-center gap-3 text-xs font-medium">
                        <span className="inline-flex items-center gap-1.5 text-emerald-800">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                          {t.legendOpen}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-amber-800">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                          {t.legendSoldOut}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-stone-500">
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
                          {t.legendClosed}
                        </span>
                      </div>
                    </div>

                    <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-sm text-stone-900">{monthTitle}</span>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="p-2 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-stone-500">
                        {t.daysShort.map((d) => (
                          <div key={d} className="py-1">
                            {d}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1.5">
                        {monthCells.map((cell, index) => {
                          if (!cell) {
                            return <div key={`empty-${index}`} className="h-14 rounded-xl" />;
                          }

                          const open = openDates.includes(cell.dateKey);
                          const soldOut = open && isDateSoldOut(cell.dateKey);
                          const selected = bookingDate === cell.dateKey;
                          const disabled = !open || soldOut;

                          let dayClasses =
                            'bg-white text-stone-400 border-stone-200 cursor-not-allowed';
                          if (soldOut) {
                            dayClasses =
                              'bg-amber-50 text-amber-800 border-amber-300 cursor-not-allowed';
                          } else if (open) {
                            dayClasses = selected
                              ? 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300'
                              : 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200';
                          }

                          return (
                            <button
                              type="button"
                              key={cell.dateKey}
                              disabled={disabled}
                              onClick={() => setBookingDate(cell.dateKey)}
                              className={`h-14 rounded-xl border flex flex-col items-center justify-center transition ${dayClasses}`}
                            >
                              <span className="text-xs font-bold leading-none">{cell.day}</span>
                              {soldOut && (
                                <span className="text-[9px] font-bold uppercase mt-1 leading-none">
                                  {t.soldOutBadge}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      {!bookingDate ? (
                        <p className="text-xs text-stone-600 bg-stone-50 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                          {t.pickOpenDayHint}
                        </p>
                      ) : !isDateOpen ? (
                        <p className="text-xs text-stone-600 bg-stone-100 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                          {t.dayClosed}
                        </p>
                      ) : selectedDateSoldOut ? (
                        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-2.5 rounded-xl">
                          {t.daySoldOut}
                        </p>
                      ) : availableSlots.length === 0 ? (
                        <p className="text-xs text-stone-500 bg-stone-50 border border-stone-200 px-3.5 py-2.5 rounded-xl">
                          {t.noSlotsForDay}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-xs font-semibold text-stone-700">{bookingDate}</p>
                          <div className="flex flex-wrap gap-2">
                            {availableSlots.map((slot) => {
                              const isBooked = bookedTimesForDate.has(slot);
                              const isSelected = bookingTime === slot && !isBooked;
                              return (
                                <button
                                  type="button"
                                  key={slot}
                                  disabled={isBooked}
                                  onClick={() => setBookingTime(slot)}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                                    isBooked
                                      ? 'bg-stone-100 text-stone-400 border-stone-200 line-through cursor-not-allowed'
                                      : isSelected
                                        ? 'bg-stone-900 text-white border-stone-900'
                                        : 'bg-white text-stone-700 border-stone-300 hover:border-stone-400'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-stone-900">
                      {t.yourDetails}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-600 mb-1">
                          {t.fullName} *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Giulia Rossi"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-600 mb-1">
                          {t.phone} *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+39 333 1234567"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        {t.allergiesLabel}
                      </label>
                      <textarea
                        rows={2}
                        placeholder={t.allergiesPlaceholder}
                        value={allergies}
                        onChange={(e) => setAllergies(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <label className="flex items-start gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={gdprAccepted}
                        onChange={(e) => setGdprAccepted(e.target.checked)}
                        className="mt-1 rounded text-rose-600 focus:ring-rose-500"
                      />
                      <span className="text-xs text-stone-600 leading-relaxed flex items-start gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        {t.gdprText}
                      </span>
                    </label>
                  </div>

                  {formError && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={
                      submitting ||
                      !selectedService ||
                      !isDateOpen ||
                      selectedDateSoldOut ||
                      !bookingTime
                    }
                    className="w-full bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl shadow-sm transition flex items-center justify-center gap-2 text-sm"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {t.submitting}
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        {t.confirmBooking}
                        {selectedService ? ` — ${formatCompactMoney(selectedService.price)}` : ''}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )
        ) : !session ? (
          /* =========================================================
             STUDIO OWNER PORTAL (ROOT URL): SIGN IN OR REGISTER STUDIO
             ========================================================= */
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-stone-900 to-stone-800 rounded-2xl p-7 text-white shadow-sm">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-rose-600/20 text-rose-200 border border-rose-500/30 px-3 py-1 rounded-full">
                <Store className="w-3.5 h-3.5" />
                {t.portalHeroBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-3">{t.portalHeroTitle}</h2>
              <p className="text-stone-300 text-sm mt-2 max-w-2xl">{t.portalHeroDesc}</p>
            </div>

            <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="grid grid-cols-2 border-b border-stone-200 bg-stone-50">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setAuthError('');
                    setAuthInfo('');
                  }}
                  className={`py-3.5 text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    authMode === 'signin'
                      ? 'bg-white text-stone-900 border-b-2 border-rose-600'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  {t.tabSignIn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError('');
                    setAuthInfo('');
                  }}
                  className={`py-3.5 text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    authMode === 'signup'
                      ? 'bg-white text-stone-900 border-b-2 border-rose-600'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  {t.tabSignUp}
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="p-6 sm:p-8 space-y-4">
                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        {t.newStudioNameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={signupStudioName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSignupStudioName(val);
                          setSignupSlug(slugify(val));
                        }}
                        placeholder={t.newStudioNamePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          {t.newSlugLabel} *
                        </label>
                        <input
                          type="text"
                          required
                          value={signupSlug}
                          onChange={(e) => setSignupSlug(slugify(e.target.value))}
                          placeholder={t.newSlugPlaceholder}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          {t.currencyLabel}
                        </label>
                        <select
                          value={signupCurrency}
                          onChange={(e) => setSignupCurrency(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                        >
                          {Object.values(CURRENCIES).map((curr) => (
                            <option key={curr.code} value={curr.code}>
                              {curr.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-500 bg-stone-50 border border-stone-200 px-3 py-2 rounded-lg break-all">
                      {t.newSlugHint}{' '}
                      <strong className="text-stone-800">
                        {previewOrigin}/?studio={signupSlug || 'your-studio'}
                      </strong>
                    </p>
                  </>
                )}

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">{t.email} *</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="studio@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t.password} *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {authError}
                  </p>
                )}

                {authInfo && (
                  <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    {authInfo}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
                >
                  {authLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {authMode === 'signin' ? t.signingIn : t.signingUp}
                    </>
                  ) : authMode === 'signin' ? (
                    t.signInBtn
                  ) : (
                    t.signUpBtn
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* =========================================================
             LOGGED-IN STUDIO OWNER DASHBOARD
             ========================================================= */
          <div className="space-y-6">
            {/* Top Session Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200">
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <strong className="text-stone-900">{displayStudioName}</strong>
                <span className="text-stone-400">•</span>
                <span>{session.user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={refreshAllData}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingBookings ? 'animate-spin' : ''}`} />
                  {t.refresh}
                </button>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.logout}
                </button>
              </div>
            </div>

            {/* Exclusive Client Link Share Box */}
            <div className="bg-gradient-to-r from-rose-600 to-rose-500 rounded-2xl p-5 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  {t.shareBoxTitle}
                </h2>
                <p className="text-xs text-rose-100">{t.shareBoxDesc}</p>
                <p className="text-xs font-mono bg-black/20 px-3 py-1.5 rounded-lg truncate mt-2">
                  {clientShareUrl}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyClientLink}
                  className="inline-flex items-center gap-1.5 bg-white text-stone-900 hover:bg-rose-50 text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      {t.copiedBtn}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {t.copyLinkBtn}
                    </>
                  )}
                </button>
                <a
                  href={clientShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-rose-700/70 hover:bg-rose-700 text-white border border-white/25 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {t.openClientPageBtn}
                </a>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.totalRevenue}</span>
                  <Coins className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-2xl font-bold text-stone-900 mt-2">{formatMoney(totalRevenue)}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.totalBookings}</span>
                  <Calendar className="w-4 h-4 text-rose-600" />
                </div>
                <p className="text-2xl font-bold text-stone-900 mt-2">{bookings.length}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
                  <span>{t.gdprCompliance}</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-lg font-bold text-emerald-700 mt-2">{t.gdprActive}</p>
              </div>
            </div>

            {/* Studio Identity, Slug, Currency, Location & Social Links */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div>
                <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  {t.profileTitle}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.profileDesc}</p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.studioNameLabel}
                    </label>
                    <input
                      type="text"
                      value={studioName}
                      onChange={(e) => setStudioName(e.target.value)}
                      placeholder={t.studioNamePlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.slugEditLabel}
                    </label>
                    <input
                      type="text"
                      value={studioSlug}
                      onChange={(e) => setStudioSlug(slugify(e.target.value))}
                      placeholder="bella-lash"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.currencyLabel}
                    </label>
                    <select
                      value={currencyCode}
                      onChange={(e) => setCurrencyCode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      {Object.values(CURRENCIES).map((curr) => (
                        <option key={curr.code} value={curr.code}>
                          {curr.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.locationTextLabel}
                    </label>
                    <input
                      type="text"
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      placeholder={t.locationTextPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.mapsUrlLabel}
                    </label>
                    <input
                      type="url"
                      value={mapsUrl}
                      onChange={(e) => setMapsUrl(e.target.value)}
                      placeholder={t.mapsUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      💬 {t.whatsappUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={whatsappUrl}
                      onChange={(e) => setWhatsappUrl(e.target.value)}
                      placeholder={t.whatsappUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      📸 {t.instagramUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder={t.instagramUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      📘 {t.facebookUrlLabel}
                    </label>
                    <input
                      type="text"
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder={t.facebookUrlPlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                {profileFeedback && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    {profileFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  {savingProfile ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  {savingProfile ? t.savingProfile : t.saveProfileBtn}
                </button>
              </form>
            </div>

            {/* Studio Procedures Manager */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div>
                <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-rose-600" />
                  {t.servicesManagerTitle}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{t.servicesManagerDesc}</p>
              </div>

              <form onSubmit={handleAddService} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.serviceNameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={serviceNameInput}
                      onChange={(e) => setServiceNameInput(e.target.value)}
                      placeholder={t.serviceNamePlaceholder}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.servicePriceLabel} ({currencySymbol}) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={servicePriceInput}
                      onChange={(e) => setServicePriceInput(e.target.value)}
                      placeholder="75"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">
                      {t.serviceDurationLabel}
                    </label>
                    <input
                      type="text"
                      value={serviceDurationInput}
                      onChange={(e) => setServiceDurationInput(e.target.value)}
                      placeholder="90 min"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between text-xs font-medium text-stone-700 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5 text-stone-400" />
                      {t.servicePhotoLabel}
                    </span>
                    <span className="text-[11px] text-stone-400">{t.optionalBadge}</span>
                  </label>
                  <input
                    type="url"
                    value={servicePhotoInput}
                    onChange={(e) => setServicePhotoInput(e.target.value)}
                    placeholder={t.servicePhotoPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t.serviceDescLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={serviceDescInput}
                    onChange={(e) => setServiceDescInput(e.target.value)}
                    placeholder={t.serviceDescPlaceholder}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                {serviceError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {serviceError}
                  </p>
                )}

                {serviceFeedback && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                    {serviceFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={addingService}
                  className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                >
                  {addingService ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  {addingService ? t.addingService : t.addServiceBtn}
                </button>
              </form>

              <div className="border-t border-stone-200 pt-4">
                {services.length === 0 ? (
                  <p className="text-xs text-stone-400">{t.noServicesInAdmin}</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className="p-3.5 rounded-xl border border-stone-200 bg-stone-50/50 flex items-start justify-between gap-3"
                      >
                        <div className="flex gap-3 min-w-0">
                          {service.image_url && (
                            <img
                              src={service.image_url}
                              alt={service.name}
                              className="w-12 h-12 rounded-lg object-cover shrink-0 border border-stone-200"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 text-xs truncate">
                              {service.name} — {formatCompactMoney(service.price)}
                            </p>
                            {service.description && (
                              <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-2">
                                {service.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteService(service.id)}
                          aria-label={`Delete ${service.name}`}
                          className="text-stone-400 hover:text-rose-600 transition shrink-0 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Admin Visual Calendar + Custom Hours */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-rose-600" />
                    {t.availabilityTitle}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">{t.availabilityDesc}</p>
                </div>

                <button
                  type="button"
                  onClick={handleSaveAvailability}
                  disabled={savingAvailability}
                  className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  {savingAvailability ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  {savingAvailability ? t.savingAvailability : t.saveAvailability}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 items-start">
                <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/50 space-y-3">
                  <p className="text-xs font-semibold text-stone-700">{t.calendarMonthLabel}</p>

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-xs text-stone-900">{monthTitle}</span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-stone-500">
                    {t.daysShort.map((d) => (
                      <div key={d} className="py-1">
                        {d}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {monthCells.map((cell, index) => {
                      if (!cell) {
                        return <div key={`admin-empty-${index}`} className="h-10 rounded-lg" />;
                      }

                      const isSelectedGreen = openDates.includes(cell.dateKey);
                      return (
                        <button
                          type="button"
                          key={cell.dateKey}
                          onClick={() => toggleCalendarDayInAdmin(cell.dateKey)}
                          className={`h-10 rounded-lg border text-xs font-bold transition ${
                            isSelectedGreen
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                              : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-stone-700">{t.openSlots}</p>

                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={newSlotInput}
                      onChange={(e) => setNewSlotInput(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-900"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSlot}
                      className="inline-flex items-center gap-1 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {t.addSlotBtn}
                    </button>
                  </div>

                  {slotError && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg">
                      {slotError}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {availableSlots.map((slot) => (
                      <span
                        key={slot}
                        className="inline-flex items-center gap-1.5 bg-stone-900 text-white px-3 py-1.5 rounded-xl text-xs font-semibold"
                      >
                        {slot}
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(slot)}
                          aria-label={`Remove ${slot}`}
                          className="text-stone-300 hover:text-white transition"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {availabilityFeedback && (
                <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                  {availabilityFeedback}
                </p>
              )}
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
                <h3 className="font-bold text-stone-900 text-base">{t.upcomingAppointments}</h3>
              </div>

              {loadingBookings ? (
                <div className="p-10 text-center text-stone-500 text-sm flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading...
                </div>
              ) : bookings.length === 0 ? (
                <div className="p-10 text-center text-stone-500 text-sm">{t.noBookings}</div>
              ) : (
                <div className="divide-y divide-stone-200">
                  {bookings.map((booking) => {
                    const isCancelling = cancellingId === booking.id;
                    return (
                      <div
                        key={booking.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50/60 transition"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-stone-400" />
                              {booking.client_name}
                            </span>
                            <span className="text-xs font-semibold bg-rose-50 text-rose-700 px-2.5 py-0.5 rounded-full">
                              {booking.service_name} ({formatCompactMoney(booking.price)})
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> {booking.booking_date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {booking.booking_time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5" /> {booking.client_phone}
                            </span>
                          </div>

                          <div className="pt-1">
                            {booking.allergies ? (
                              <span className="inline-flex items-center gap-1.5 text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                <strong>{t.allergyAlert}</strong> {booking.allergies}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-stone-400">
                                <FileText className="w-3 h-3" /> {t.noAllergies}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            onClick={() => openWhatsAppReminder(booking)}
                            className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                          >
                            <MessageCircle className="w-4 h-4" />
                            {t.whatsappReminder}
                          </button>

                          <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => handleCancelBooking(booking.id)}
                            className="inline-flex items-center justify-center gap-1.5 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition"
                          >
                            {isCancelling ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                            {isCancelling ? t.cancellingBooking : t.cancelBooking}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}