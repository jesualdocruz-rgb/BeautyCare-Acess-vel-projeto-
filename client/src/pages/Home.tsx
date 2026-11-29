import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  DoorOpen,
  Edit3,
  Heart,
  Home as HomeIcon,
  Info,
  Leaf,
  MapPin,
  Menu,
  MoreHorizontal,
  Minus,
  Plus,
  Phone,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

type Professional = {
  id: number;
  name: string;
  initials: string;
  specialty: string;
  place: string;
  distance: string;
  rating: number;
  reviews: number;
  from: string;
  priceLabel: string;
  description: string;
  tags: string[];
  features: string[];
  modes: string[];
  available: string;
  color: string;
  serviceOptions: { name: string; duration: string; price: string }[];
  times: string[];
};

type Appointment = {
  id: number;
  professional: string;
  service: string;
  date: string;
  time: string;
  mode: string;
  status: "Confirmado" | "Concluído";
  color: string;
  canReview?: boolean;
};

type ProfessionalAppointment = {
  id: number;
  client: string;
  service: string;
  date: string;
  time: string;
  mode: string;
  status: "Confirmado" | "Aguardando confirmação";
  initials: string;
  color: string;
};

type ProfessionalService = {
  id: number;
  name: string;
  duration: string;
  price: string;
  bookings: number;
};

const professionals: Professional[] = [
  {
    id: 1,
    name: "Renata Alves",
    initials: "RA",
    specialty: "Cabelos e escova",
    place: "Atendimento em domicílio",
    distance: "1,2 km",
    rating: 4.9,
    reviews: 128,
    from: "A partir de",
    priceLabel: "R$ 65",
    description:
      "Cuidado tranquilo, no seu ritmo. Renata atende em casa e também em um espaço térreo preparado para receber você.",
    tags: ["Atende em casa", "Profissional capacitada"],
    features: ["Espaço para cadeira de rodas", "Profissional capacitada", "Sem escadas"],
    modes: ["Em domicílio", "No espaço"],
    available: "Hoje, 14:30",
    color: "coral",
    serviceOptions: [
      { name: "Corte feminino", duration: "45 min", price: "R$ 65" },
      { name: "Escova", duration: "40 min", price: "R$ 55" },
      { name: "Corte + escova", duration: "1h 15 min", price: "R$ 95" },
    ],
    times: ["14:30", "16:00", "17:30"],
  },
  {
    id: 2,
    name: "Espaço Bem-Estar",
    initials: "EB",
    specialty: "Cabelo, unhas e barba",
    place: "Centro · Rua da União, 240",
    distance: "2,4 km",
    rating: 4.8,
    reviews: 96,
    from: "A partir de",
    priceLabel: "R$ 45",
    description:
      "Um salão acolhedor, sem pressa e com equipe treinada para oferecer uma experiência confortável e respeitosa.",
    tags: ["Banheiro adaptado", "Entrada acessível"],
    features: ["Rampa de acesso", "Banheiro adaptado", "Espaço para cadeira de rodas", "Profissional capacitada"],
    modes: ["No espaço"],
    available: "Amanhã, 09:00",
    color: "green",
    serviceOptions: [
      { name: "Corte e finalização", duration: "50 min", price: "R$ 70" },
      { name: "Manicure", duration: "45 min", price: "R$ 45" },
      { name: "Barba", duration: "30 min", price: "R$ 40" },
    ],
    times: ["09:00", "10:30", "14:00", "15:30"],
  },
  {
    id: 3,
    name: "Camila Nascimento",
    initials: "CN",
    specialty: "Unhas e cuidados",
    place: "Atendimento em domicílio",
    distance: "3,1 km",
    rating: 5.0,
    reviews: 74,
    from: "A partir de",
    priceLabel: "R$ 50",
    description:
      "Manicure e pedicure com atenção aos detalhes, materiais higienizados e tempo reservado para cada cliente.",
    tags: ["Atende em casa", "Horários flexíveis"],
    features: ["Atendimento em domicílio", "Profissional capacitada", "Materiais higienizados"],
    modes: ["Em domicílio"],
    available: "Hoje, 18:00",
    color: "lilac",
    serviceOptions: [
      { name: "Manicure", duration: "45 min", price: "R$ 50" },
      { name: "Pedicure", duration: "55 min", price: "R$ 60" },
      { name: "Mãos e pés", duration: "1h 30 min", price: "R$ 100" },
    ],
    times: ["18:00", "19:30"],
  },
  {
    id: 4,
    name: "João do Corte",
    initials: "JC",
    specialty: "Cortes e barba",
    place: "Vila Nova · Av. Central, 88",
    distance: "4,6 km",
    rating: 4.7,
    reviews: 61,
    from: "A partir de",
    priceLabel: "R$ 35",
    description:
      "Barbearia acessível, com atendimento individual e comunicação clara em todas as etapas do serviço.",
    tags: ["Banheiro adaptado", "Atendimento individual"],
    features: ["Rampa de acesso", "Banheiro adaptado", "Atendimento individual"],
    modes: ["No espaço", "Em domicílio"],
    available: "Sexta, 08:30",
    color: "blue",
    serviceOptions: [
      { name: "Corte masculino", duration: "35 min", price: "R$ 35" },
      { name: "Barba", duration: "25 min", price: "R$ 30" },
      { name: "Corte + barba", duration: "1h", price: "R$ 60" },
    ],
    times: ["08:30", "10:00", "11:30", "16:00"],
  },
];

const initialAppointments: Appointment[] = [
  {
    id: 1,
    professional: "Renata Alves",
    service: "Corte feminino",
    date: "10 de dezembro de 2026",
    time: "14:30",
    mode: "Em domicílio",
    status: "Confirmado",
    color: "coral",
  },
  {
    id: 2,
    professional: "Espaço Bem-Estar",
    service: "Manicure",
    date: "22 de novembro de 2026",
    time: "10:30",
    mode: "No espaço",
    status: "Concluído",
    color: "green",
    canReview: true,
  },
];

const initialProfessionalAppointments: ProfessionalAppointment[] = [
  { id: 1, client: "Maria da Silva", service: "Corte feminino", date: "Hoje, 14:30", time: "14:30", mode: "Em domicílio", status: "Confirmado", initials: "MS", color: "coral" },
  { id: 2, client: "Carlos Eduardo", service: "Corte + escova", date: "Hoje, 16:00", time: "16:00", mode: "No espaço", status: "Confirmado", initials: "CE", color: "blue" },
  { id: 3, client: "Ana Paula", service: "Escova", date: "Amanhã, 09:30", time: "09:30", mode: "Em domicílio", status: "Aguardando confirmação", initials: "AP", color: "lilac" },
];

const initialProfessionalServices: ProfessionalService[] = [
  { id: 1, name: "Corte feminino", duration: "45 min", price: "R$ 65", bookings: 18 },
  { id: 2, name: "Escova", duration: "40 min", price: "R$ 55", bookings: 12 },
  { id: 3, name: "Corte + escova", duration: "1h 15 min", price: "R$ 95", bookings: 9 },
];

const serviceFilters = ["Todos", "Cabelo", "Unhas", "Barba", "Estética"];
const accessibilityFilters = [
  { key: "rampa", label: "Rampa de acesso" },
  { key: "banheiro", label: "Banheiro adaptado" },
  { key: "cadeira", label: "Espaço para cadeira" },
  { key: "capacitado", label: "Profissional capacitada" },
];

function Logo() {
  return (
    <a className="brand" href="#inicio" aria-label="BeautyCare Acessível — início">
      <span className="brand-mark" aria-hidden="true">
        <Leaf size={22} strokeWidth={2.4} />
      </span>
      <span>
        <strong>BeautyCare</strong>
        <small>Acessível</small>
      </span>
    </a>
  );
}

function Rating({ value, reviews }: { value: number; reviews: number }) {
  return (
    <span className="rating" aria-label={`Nota ${value} de 5, ${reviews} avaliações`}>
      <Star size={15} fill="currentColor" aria-hidden="true" /> <b>{value.toFixed(1)}</b> <span>({reviews})</span>
    </span>
  );
}

function FeatureIcon({ feature }: { feature: string }) {
  if (feature.toLowerCase().includes("domicílio")) return <HomeIcon size={15} aria-hidden="true" />;
  if (feature.toLowerCase().includes("rampa") || feature.toLowerCase().includes("cadeira")) return <Accessibility size={15} aria-hidden="true" />;
  if (feature.toLowerCase().includes("banheiro")) return <DoorOpen size={15} aria-hidden="true" />;
  return <Check size={15} aria-hidden="true" />;
}

function ProfessionalCard({
  professional,
  favorite,
  onFavorite,
  onOpen,
}: {
  professional: Professional;
  favorite: boolean;
  onFavorite: () => void;
  onOpen: () => void;
}) {
  return (
    <article className="professional-card">
      <div className={`avatar avatar-${professional.color}`} aria-hidden="true">
        {professional.initials}
      </div>
      <div className="card-main">
        <div className="card-title-row">
          <div>
            <p className="eyebrow">{professional.specialty}</p>
            <h3>{professional.name}</h3>
          </div>
          <button
            className={`icon-button favorite-button ${favorite ? "is-favorite" : ""}`}
            type="button"
            aria-label={favorite ? `Remover ${professional.name} dos favoritos` : `Adicionar ${professional.name} aos favoritos`}
            onClick={onFavorite}
          >
            <Heart size={20} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="meta-line"><MapPin size={16} aria-hidden="true" /> {professional.place} <span className="dot">·</span> {professional.distance}</div>
        <div className="card-rating"><Rating value={professional.rating} reviews={professional.reviews} /></div>
        <div className="tag-row">
          {professional.tags.map(tag => <span className="tag" key={tag}><Check size={13} aria-hidden="true" /> {tag}</span>)}
        </div>
        <div className="card-bottom">
          <div><small>{professional.from}</small><strong>{professional.priceLabel}</strong></div>
          <button className="text-button" type="button" onClick={onOpen}>Ver perfil <ArrowRight size={16} /></button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [activeView, setActiveView] = useState<"explore" | "appointments" | "professional">("explore");
  const [query, setQuery] = useState("");
  const [selectedService, setSelectedService] = useState("Todos");
  const [selectedMode, setSelectedMode] = useState("Qualquer modalidade");
  const [showFilters, setShowFilters] = useState(false);
  const [activeAccess, setActiveAccess] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<number[]>([1]);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [bookingService, setBookingService] = useState("");
  const [bookingDate, setBookingDate] = useState("10/12/2026");
  const [bookingTime, setBookingTime] = useState("");
  const [bookingMode, setBookingMode] = useState("");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [reviewing, setReviewing] = useState<number | null>(null);
  const [reviewStars, setReviewStars] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredProfessionals = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pt-BR");
    return professionals.filter(professional => {
      const matchesQuery = !normalized || [professional.name, professional.specialty, professional.place, ...professional.features].join(" ").toLocaleLowerCase("pt-BR").includes(normalized);
      const matchesService = selectedService === "Todos" || professional.specialty.toLocaleLowerCase("pt-BR").includes(selectedService.toLocaleLowerCase("pt-BR"));
      const matchesMode = selectedMode === "Qualquer modalidade" || professional.modes.includes(selectedMode);
      const matchesAccess = activeAccess.every(access => {
        const label = accessibilityFilters.find(item => item.key === access)?.label ?? "";
        return professional.features.some(feature => feature.toLocaleLowerCase("pt-BR").includes(label.toLocaleLowerCase("pt-BR")));
      });
      return matchesQuery && matchesService && matchesMode && matchesAccess;
    });
  }, [activeAccess, query, selectedMode, selectedService]);

  const openProfessional = (professional: Professional) => {
    setSelectedProfessional(professional);
    setBookingService(professional.serviceOptions[0].name);
    setBookingTime(professional.times[0]);
    setBookingMode(professional.modes[0]);
  };

  const closeProfessional = () => setSelectedProfessional(null);

  const toggleAccess = (key: string) => {
    setActiveAccess(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key]);
  };

  const confirmBooking = () => {
    if (!selectedProfessional || !bookingService || !bookingTime || !bookingMode) return;
    const newAppointment: Appointment = {
      id: Date.now(),
      professional: selectedProfessional.name,
      service: bookingService,
      date: bookingDate === "10/12/2026" ? "10 de dezembro de 2026" : bookingDate,
      time: bookingTime,
      mode: bookingMode,
      status: "Confirmado",
      color: selectedProfessional.color,
    };
    setAppointments(current => [newAppointment, ...current]);
    closeProfessional();
    setActiveView("appointments");
    toast.success("Agendamento confirmado", { description: `${bookingService} com ${selectedProfessional.name} às ${bookingTime}.` });
  };

  const submitReview = (appointmentId: number) => {
    if (!reviewStars) {
      toast.error("Escolha uma nota de 1 a 5 estrelas.");
      return;
    }
    setAppointments(current => current.map(item => item.id === appointmentId ? { ...item, canReview: false } : item));
    setReviewing(null);
    setReviewStars(0);
    setReviewText("");
    toast.success("Avaliação enviada", { description: "Obrigada por compartilhar sua experiência." });
  };

  const accessibilityClass = `${largeText ? "large-text " : ""}${highContrast ? "high-contrast " : ""}${reducedMotion ? "reduced-motion" : ""}`;

  return (
    <div className={`app-shell ${accessibilityClass}`}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo principal</a>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className={`main-nav ${mobileMenu ? "is-open" : ""}`} aria-label="Navegação principal">
            <button className={activeView === "explore" ? "nav-link active" : "nav-link"} type="button" onClick={() => { setActiveView("explore"); setMobileMenu(false); }}>Encontrar cuidado</button>
            <button className={activeView === "appointments" ? "nav-link active" : "nav-link"} type="button" onClick={() => { setActiveView("appointments"); setMobileMenu(false); }}>Meus agendamentos <span className="nav-count">{appointments.filter(item => item.status === "Confirmado").length}</span></button>
            <button className={activeView === "professional" ? "nav-link active" : "nav-link"} type="button" onClick={() => { setActiveView("professional"); setMobileMenu(false); }}>Sou profissional</button>
          </nav>
          <div className="header-actions">
            <button className="accessibility-trigger" type="button" onClick={() => setShowAccessibility(current => !current)} aria-expanded={showAccessibility} aria-controls="accessibility-panel"><Accessibility size={18} /> <span>Acessibilidade</span></button>
            <button className="profile-button" type="button" onClick={() => toast.info("Para este protótipo, você está navegando como visitante.")}><span className="profile-avatar"><UserRound size={17} /></span><span className="profile-name">Olá, Maria</span><ChevronDown size={16} /></button>
            <button className="menu-button icon-button" type="button" onClick={() => setMobileMenu(current => !current)} aria-label="Abrir menu"><Menu size={22} /></button>
          </div>
        </div>
        {showAccessibility && <AccessibilityPanel largeText={largeText} setLargeText={setLargeText} highContrast={highContrast} setHighContrast={setHighContrast} reducedMotion={reducedMotion} setReducedMotion={setReducedMotion} onClose={() => setShowAccessibility(false)} />}
      </header>

      <main id="conteudo">
        {activeView === "explore" ? (
          <>
            <section className="hero" id="inicio">
              <div className="hero-copy">
                <span className="section-kicker"><Sparkles size={15} /> Cuidado que respeita o seu tempo</span>
                <h1>Encontre um cuidado que combina com você.</h1>
                <p>Profissionais de beleza perto de você, com acessibilidade e acolhimento para tornar cada atendimento mais tranquilo.</p>
                <div className="hero-proof"><ShieldCheck size={18} /><span>Informações claras para você escolher com confiança.</span></div>
              </div>
              <div className="hero-illustration" aria-label="Ilustração abstrata de folhas e cuidado" role="img">
                <span className="sun-shape" /><span className="leaf-shape leaf-one" /><span className="leaf-shape leaf-two" /><span className="flower-shape">✦</span>
                <div className="illustration-note"><Heart size={17} fill="currentColor" /> Feito para você</div>
              </div>
            </section>

            <section className="search-section" aria-labelledby="search-title">
              <div className="search-heading"><div><span className="section-kicker">Comece por aqui</span><h2 id="search-title">O que você procura hoje?</h2></div><span className="step-indicator"><b>1</b> Buscar <span></span> <b>2</b> Escolher <span></span> <b>3</b> Agendar</span></div>
              <div className="search-panel">
                <label className="search-field"><Search size={21} aria-hidden="true" /><span className="sr-only">Buscar por nome, serviço ou bairro</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Digite um serviço, profissional ou bairro" /></label>
                <label className="select-field"><MapPin size={19} aria-hidden="true" /><span className="sr-only">Localização</span><select defaultValue="Pedro II, PI"><option>Pedro II, PI</option><option>Centro, Pedro II</option><option>Usar minha localização</option></select><ChevronDown size={17} aria-hidden="true" /></label>
                <button className="primary-button search-button" type="button" onClick={() => document.getElementById("resultados")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })}>Buscar profissionais <ArrowRight size={18} /></button>
              </div>
              <div className="quick-filters" aria-label="Filtros rápidos">
                <span className="quick-label">Serviço:</span>
                {serviceFilters.map(service => <button key={service} className={selectedService === service ? "filter-pill selected" : "filter-pill"} type="button" onClick={() => setSelectedService(service)}>{service}</button>)}
                <button className={showFilters ? "filter-pill filter-toggle selected" : "filter-pill filter-toggle"} type="button" onClick={() => setShowFilters(current => !current)}><SlidersHorizontal size={16} /> Mais filtros <span className="active-filter-count">{activeAccess.length || ""}</span></button>
              </div>
              {showFilters && <div className="advanced-filters"><div><strong>Modalidade</strong><div className="option-row">{["Qualquer modalidade", "Em domicílio", "No espaço"].map(mode => <button className={selectedMode === mode ? "option-chip selected" : "option-chip"} type="button" key={mode} onClick={() => setSelectedMode(mode)}>{selectedMode === mode && <Check size={14} />} {mode}</button>)}</div></div><div><strong>Recursos de acessibilidade</strong><div className="option-row">{accessibilityFilters.map(item => <button className={activeAccess.includes(item.key) ? "option-chip selected" : "option-chip"} type="button" key={item.key} onClick={() => toggleAccess(item.key)}>{activeAccess.includes(item.key) && <Check size={14} />} {item.label}</button>)}</div></div></div>}
            </section>

            <section className="results-section" id="resultados" aria-labelledby="results-title">
              <div className="section-header"><div><span className="section-kicker">Perto de você</span><h2 id="results-title">Profissionais que podem cuidar de você</h2><p>{filteredProfessionals.length} opções encontradas · ordenadas pela proximidade</p></div><button className="sort-button" type="button" onClick={() => toast.info("A ordenação por proximidade já está ativa.")}>Mais próximos <ChevronDown size={16} /></button></div>
              {filteredProfessionals.length ? <div className="professionals-grid">{filteredProfessionals.map(professional => <ProfessionalCard key={professional.id} professional={professional} favorite={favorites.includes(professional.id)} onFavorite={() => setFavorites(current => current.includes(professional.id) ? current.filter(id => id !== professional.id) : [...current, professional.id])} onOpen={() => openProfessional(professional)} />)}</div> : <div className="empty-state"><span className="empty-icon"><Search size={28} /></span><h3>Não encontramos alguém assim ainda</h3><p>Tente buscar por outro serviço ou retirar algum filtro. Você também pode falar com a gente.</p><button type="button" className="secondary-button" onClick={() => { setQuery(""); setSelectedService("Todos"); setActiveAccess([]); setSelectedMode("Qualquer modalidade"); }}>Limpar filtros</button></div>}
            </section>

            <section className="trust-section"><div className="trust-icon"><ShieldCheck size={25} /></div><div><h2>Escolha com mais tranquilidade</h2><p>Cada profissional pode informar seus recursos de acessibilidade, modalidade de atendimento, avaliações e horários antes de você decidir.</p></div><button className="text-button" type="button" onClick={() => toast.info("Em breve: guia completo para escolher seu atendimento.")}>Como funciona <ArrowRight size={16} /></button></section>
          </>
        ) : activeView === "appointments" ? (
          <AppointmentsView appointments={appointments} onExplore={() => setActiveView("explore")} onReview={(id) => { setReviewing(id); setReviewStars(0); }} reviewing={reviewing} reviewStars={reviewStars} setReviewStars={setReviewStars} reviewText={reviewText} setReviewText={setReviewText} submitReview={submitReview} />
        ) : (
          <ProfessionalDashboard />
        )}
      </main>

      <footer className="site-footer"><div className="footer-brand"><Logo /><p>Beleza acessível para todos.</p></div><div className="footer-links"><button type="button" onClick={() => toast.info("Central de ajuda em breve.")}><CircleHelp size={17} /> Precisa de ajuda?</button><span>© 2026 BeautyCare Acessível</span></div></footer>

      {selectedProfessional && <ProfessionalDialog professional={selectedProfessional} bookingService={bookingService} setBookingService={setBookingService} bookingDate={bookingDate} setBookingDate={setBookingDate} bookingTime={bookingTime} setBookingTime={setBookingTime} bookingMode={bookingMode} setBookingMode={setBookingMode} onClose={closeProfessional} onConfirm={confirmBooking} />}
    </div>
  );
}

function AccessibilityPanel({ largeText, setLargeText, highContrast, setHighContrast, reducedMotion, setReducedMotion, onClose }: { largeText: boolean; setLargeText: (value: boolean) => void; highContrast: boolean; setHighContrast: (value: boolean) => void; reducedMotion: boolean; setReducedMotion: (value: boolean) => void; onClose: () => void }) {
  return <div className="accessibility-panel" id="accessibility-panel"><div><strong><Accessibility size={18} /> Preferências de acessibilidade</strong><p>Adapte a experiência para ficar mais confortável para você.</p></div><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar preferências"><X size={19} /></button><div className="access-options"><label className="switch-row"><span><Plus size={17} /> Texto maior</span><input type="checkbox" checked={largeText} onChange={event => setLargeText(event.target.checked)} /><i /></label><label className="switch-row"><span><Minus size={17} /> Alto contraste</span><input type="checkbox" checked={highContrast} onChange={event => setHighContrast(event.target.checked)} /><i /></label><label className="switch-row"><span><CircleHelp size={17} /> Reduzir movimento</span><input type="checkbox" checked={reducedMotion} onChange={event => setReducedMotion(event.target.checked)} /><i /></label></div></div>;
}

function ProfessionalDialog({ professional, bookingService, setBookingService, bookingDate, setBookingDate, bookingTime, setBookingTime, bookingMode, setBookingMode, onClose, onConfirm }: { professional: Professional; bookingService: string; setBookingService: (value: string) => void; bookingDate: string; setBookingDate: (value: string) => void; bookingTime: string; setBookingTime: (value: string) => void; bookingMode: string; setBookingMode: (value: string) => void; onClose: () => void; onConfirm: () => void }) {
  return <div className="dialog-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section className="professional-dialog" role="dialog" aria-modal="true" aria-labelledby="professional-dialog-title"><div className="dialog-top"><button className="back-button" type="button" onClick={onClose}><ChevronLeft size={18} /> Voltar</button><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar perfil"><X size={20} /></button></div><div className="dialog-profile"><div className={`avatar avatar-${professional.color} avatar-large`} aria-hidden="true">{professional.initials}</div><div><span className="section-kicker">Perfil verificado</span><h2 id="professional-dialog-title">{professional.name}</h2><p>{professional.specialty} · <Rating value={professional.rating} reviews={professional.reviews} /></p><div className="meta-line"><MapPin size={16} /> {professional.place} · {professional.distance}</div></div></div><div className="dialog-body"><div className="profile-info"><div className="info-block"><h3>Sobre o atendimento</h3><p>{professional.description}</p></div><div className="info-block"><h3>Recursos de acessibilidade</h3><div className="feature-list">{professional.features.map(feature => <span key={feature}><FeatureIcon feature={feature} /> {feature}</span>)}</div></div><div className="info-block"><h3>O que as pessoas dizem</h3><blockquote>“Me senti muito respeitada e consegui agendar sem dificuldade. Recomendo!”<cite>— Ana, cliente BeautyCare</cite></blockquote></div></div><div className="booking-card"><div className="booking-card-header"><CalendarDays size={19} /><div><h3>Agende seu horário</h3><p>Leva menos de 1 minuto</p></div></div><label>Escolha o serviço<select value={bookingService} onChange={event => setBookingService(event.target.value)}>{professional.serviceOptions.map(option => <option key={option.name} value={option.name}>{option.name} · {option.price}</option>)}</select></label><label>Escolha a data<input type="date" value={bookingDate.includes("/") ? "2026-12-10" : bookingDate} onChange={event => setBookingDate(event.target.value)} min="2026-11-29" /></label><div><span className="form-label">Horário disponível</span><div className="time-grid">{professional.times.map(time => <button className={bookingTime === time ? "time-slot selected" : "time-slot"} type="button" key={time} onClick={() => setBookingTime(time)}><Clock3 size={14} /> {time}</button>)}</div></div><div><span className="form-label">Como você prefere?</span><div className="mode-grid">{professional.modes.map(mode => <button className={bookingMode === mode ? "mode-option selected" : "mode-option"} type="button" key={mode} onClick={() => setBookingMode(mode)}>{mode === "Em domicílio" ? <HomeIcon size={16} /> : <DoorOpen size={16} />} {mode}</button>)}</div></div><button className="primary-button full-button" type="button" onClick={onConfirm}>Confirmar agendamento <ArrowRight size={18} /></button><p className="booking-note"><ShieldCheck size={15} /> Você poderá cancelar ou alterar depois.</p></div></div></section></div>;
}

function ProfessionalDashboard() {
  const [professionalAppointments, setProfessionalAppointments] = useState(initialProfessionalAppointments);
  const [professionalServices, setProfessionalServices] = useState(initialProfessionalServices);
  const [activeTab, setActiveTab] = useState<"agenda" | "services">("agenda");
  const [available, setAvailable] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState("");

  const confirmAppointment = (id: number) => {
    setProfessionalAppointments(current => current.map(item => item.id === id ? { ...item, status: "Confirmado" } : item));
    toast.success("Agendamento confirmado", { description: "A cliente receberá uma notificação." });
  };

  const addService = () => {
    if (!newServiceName.trim() || !newServicePrice.trim()) {
      toast.error("Preencha o nome e o valor do serviço.");
      return;
    }
    setProfessionalServices(current => [...current, { id: Date.now(), name: newServiceName.trim(), duration: "45 min", price: `R$ ${newServicePrice}`, bookings: 0 }]);
    setNewServiceName("");
    setNewServicePrice("");
    setShowServiceForm(false);
    toast.success("Serviço adicionado ao seu perfil.");
  };

  return (
    <section className="professional-page">
      <div className="professional-welcome">
        <div>
          <span className="section-kicker"><BriefcaseBusiness size={15} /> Área do profissional</span>
          <h1>Bom dia, Renata.</h1>
          <p>Veja sua agenda, acompanhe seus atendimentos e mantenha seu perfil sempre atualizado.</p>
        </div>
        <div className="professional-status">
          <span className={available ? "status-dot online" : "status-dot offline"} />
          <div><strong>{available ? "Recebendo novos agendamentos" : "Agenda pausada"}</strong><small>{available ? "Seu perfil está visível para clientes." : "Clientes não verão novos horários."}</small></div>
          <button className="availability-toggle" type="button" onClick={() => setAvailable(current => !current)}>{available ? "Pausar" : "Ativar"}</button>
        </div>
      </div>

      <div className="professional-stats">
        <div className="professional-stat"><span className="stat-icon coral"><CalendarDays size={19} /></span><div><strong>8</strong><small>Atendimentos este mês</small></div><span className="stat-trend">+12%</span></div>
        <div className="professional-stat"><span className="stat-icon green"><BarChart3 size={19} /></span><div><strong>R$ 1.280</strong><small>Faturamento estimado</small></div><span className="stat-trend">+8%</span></div>
        <div className="professional-stat"><span className="stat-icon lilac"><Star size={19} /></span><div><strong>4,9</strong><small>Avaliação média</small></div><span className="stat-trend neutral">128 notas</span></div>
        <div className="professional-stat"><span className="stat-icon blue"><UsersRound size={19} /></span><div><strong>76%</strong><small>Clientes retornam</small></div><span className="stat-trend">+5%</span></div>
      </div>

      <div className="professional-content-grid">
        <div className="professional-main-column">
          <div className="professional-tabs" role="tablist" aria-label="Conteúdo profissional">
            <button className={activeTab === "agenda" ? "professional-tab active" : "professional-tab"} type="button" role="tab" aria-selected={activeTab === "agenda"} onClick={() => setActiveTab("agenda")}><CalendarDays size={17} /> Minha agenda <span>3</span></button>
            <button className={activeTab === "services" ? "professional-tab active" : "professional-tab"} type="button" role="tab" aria-selected={activeTab === "services"} onClick={() => setActiveTab("services")}><BriefcaseBusiness size={17} /> Meus serviços <span>{professionalServices.length}</span></button>
          </div>
          {activeTab === "agenda" ? (
            <div className="professional-panel">
              <div className="panel-heading"><div><h2>Próximos atendimentos</h2><p>Quinta-feira, 10 de dezembro de 2026</p></div><button className="outline-button" type="button" onClick={() => toast.info("A visão de calendário completo será adicionada em breve.")}>Ver calendário <ArrowRight size={16} /></button></div>
              <div className="professional-appointments">{professionalAppointments.map(appointment => <ProfessionalAppointmentRow key={appointment.id} appointment={appointment} onConfirm={() => confirmAppointment(appointment.id)} />)}</div>
            </div>
          ) : (
            <div className="professional-panel">
              <div className="panel-heading"><div><h2>Serviços oferecidos</h2><p>Esses dados aparecem no seu perfil público.</p></div><button className="primary-button compact-button" type="button" onClick={() => setShowServiceForm(current => !current)}><Plus size={16} /> Adicionar serviço</button></div>
              {showServiceForm && <div className="service-form"><label>Nome do serviço<input value={newServiceName} onChange={event => setNewServiceName(event.target.value)} placeholder="Ex.: Hidratação" /></label><label>Preço<input value={newServicePrice} onChange={event => setNewServicePrice(event.target.value)} placeholder="80" inputMode="decimal" /></label><button className="primary-button compact-button" type="button" onClick={addService}>Salvar serviço</button></div>}
              <div className="service-list">{professionalServices.map(service => <div className="service-row" key={service.id}><div className="service-symbol"><Sparkles size={17} /></div><div className="service-name"><strong>{service.name}</strong><span>{service.duration} · {service.bookings} agendamentos este mês</span></div><strong className="service-price">{service.price}</strong><button className="icon-button" type="button" aria-label={`Editar ${service.name}`} onClick={() => toast.info("Edição completa disponível quando o banco estiver conectado.")}><Edit3 size={17} /></button></div>)}</div>
            </div>
          )}
          <div className="professional-panel accessibility-profile-panel"><div className="panel-heading"><div><h2>Seu perfil de acessibilidade</h2><p>Informações que ajudam clientes a escolher com segurança.</p></div><button className="outline-button" type="button" onClick={() => setEditingProfile(current => !current)}><Edit3 size={16} /> Editar perfil</button></div>{editingProfile ? <div className="profile-edit-form"><label><input type="checkbox" defaultChecked /> Atendimento em domicílio</label><label><input type="checkbox" defaultChecked /> Profissional capacitada para atender pessoas com deficiência</label><label><input type="checkbox" /> Rampa de acesso no espaço</label><label><input type="checkbox" /> Banheiro adaptado</label><button className="primary-button compact-button" type="button" onClick={() => { setEditingProfile(false); toast.success("Perfil atualizado com sucesso."); }}>Salvar informações</button></div> : <div className="profile-feature-grid"><span><Check size={16} /> Atendimento em domicílio</span><span><Check size={16} /> Profissional capacitada</span><span><Check size={16} /> Espaço sem escadas</span><span className="missing"><Plus size={16} /> Adicionar outro recurso</span></div>}</div>
        </div>
        <aside className="professional-side-column">
          <div className="professional-profile-card"><div className="profile-card-top"><div className="avatar avatar-coral avatar-large">RA</div><button className="icon-button" type="button" aria-label="Mais opções do perfil" onClick={() => toast.info("Mais opções do perfil em breve.")}><MoreHorizontal size={20} /></button></div><span className="section-kicker">Seu perfil público</span><h2>Renata Alves</h2><p>Cabelos e escova · Pedro II, PI</p><div className="profile-rating"><Rating value={4.9} reviews={128} /></div><div className="profile-completion"><div><span>Perfil completo</span><strong>82%</strong></div><div className="progress-track"><span /></div><small>Adicione fotos do seu espaço para chegar a 100%.</small></div><button className="secondary-button full-button" type="button" onClick={() => toast.info("O perfil público será aberto quando houver autenticação.")}>Visualizar meu perfil</button></div>
          <div className="professional-help-card"><div className="help-bubble"><CircleHelp size={21} /></div><div><h3>Precisa de ajuda?</h3><p>Fale com nosso suporte para profissionais.</p></div><button type="button" aria-label="Entrar em contato com suporte" onClick={() => toast.info("Suporte para profissionais em breve.")}><Phone size={17} /></button></div>
        </aside>
      </div>
    </section>
  );
}

function ProfessionalAppointmentRow({ appointment, onConfirm }: { appointment: ProfessionalAppointment; onConfirm: () => void }) {
  return <article className="professional-appointment-row"><div className={`avatar avatar-small avatar-${appointment.color}`} aria-hidden="true">{appointment.initials}</div><div className="professional-appointment-info"><div><strong>{appointment.client}</strong><span>{appointment.service}</span></div><div className="professional-appointment-details"><span><CalendarDays size={14} /> {appointment.date}</span><span><Clock3 size={14} /> {appointment.time}</span><span>{appointment.mode}</span></div></div><div className="professional-appointment-actions">{appointment.status === "Aguardando confirmação" ? <button className="confirm-button" type="button" onClick={onConfirm}><Check size={15} /> Confirmar</button> : <span className="status-badge confirmed">Confirmado</span>}<button className="icon-button" type="button" aria-label={`Mais opções para ${appointment.client}`} onClick={() => toast.info("Alteração e cancelamento estarão disponíveis com a conta conectada.")}><MoreHorizontal size={18} /></button></div></article>;
}

function AppointmentsView({ appointments, onExplore, onReview, reviewing, reviewStars, setReviewStars, reviewText, setReviewText, submitReview }: { appointments: Appointment[]; onExplore: () => void; onReview: (id: number) => void; reviewing: number | null; reviewStars: number; setReviewStars: (value: number) => void; reviewText: string; setReviewText: (value: string) => void; submitReview: (id: number) => void }) {
  const upcoming = appointments.filter(item => item.status === "Confirmado");
  const history = appointments.filter(item => item.status === "Concluído");
  return <section className="appointments-page"><div className="page-heading"><div><span className="section-kicker">Sua jornada de cuidado</span><h1>Meus agendamentos</h1><p>Acompanhe seus próximos horários e veja o que já viveu com a BeautyCare.</p></div><button className="primary-button" type="button" onClick={onExplore}><Search size={18} /> Encontrar profissional</button></div><div className="appointments-layout"><div className="appointment-column"><div className="column-heading"><h2>Próximos atendimentos</h2><span>{upcoming.length}</span></div>{upcoming.length ? upcoming.map(appointment => <AppointmentCard key={appointment.id} appointment={appointment} />) : <EmptyAppointments onExplore={onExplore} />}</div><div className="appointment-column"><div className="column-heading"><h2>Histórico</h2><span>{history.length}</span></div>{history.map(appointment => <div key={appointment.id}><AppointmentCard appointment={appointment} />{appointment.canReview && (reviewing === appointment.id ? <ReviewForm stars={reviewStars} setStars={setReviewStars} text={reviewText} setText={setReviewText} onSubmit={() => submitReview(appointment.id)} /> : <button className="review-cta" type="button" onClick={() => onReview(appointment.id)}><Star size={17} /> Avaliar atendimento</button>)}</div>)}</div></div><div className="appointments-help"><div className="help-bubble"><UsersRound size={24} /></div><div><h3>Precisa de ajuda com um agendamento?</h3><p>Estamos aqui para ajudar você a encontrar a melhor opção.</p></div><button className="text-button" type="button" onClick={() => toast.info("Nossa equipe de apoio estará disponível em breve.")}>Falar com apoio <ArrowRight size={16} /></button></div></section>;
}

function AppointmentCard({ appointment }: { appointment: Appointment }) {
  return <article className="appointment-card"><div className={`appointment-accent accent-${appointment.color}`} /><div className={`avatar avatar-small avatar-${appointment.color}`} aria-hidden="true">{appointment.professional.split(" ").map(name => name[0]).slice(0, 2).join("")}</div><div className="appointment-info"><div className="appointment-title"><div><h3>{appointment.service}</h3><p>com {appointment.professional}</p></div><span className={appointment.status === "Confirmado" ? "status-badge confirmed" : "status-badge completed"}>{appointment.status}</span></div><div className="appointment-meta"><span><CalendarDays size={16} /> {appointment.date}</span><span><Clock3 size={16} /> {appointment.time}</span><span>{appointment.mode === "Em domicílio" ? <HomeIcon size={16} /> : <DoorOpen size={16} />} {appointment.mode}</span></div></div><button className="icon-button appointment-more" type="button" aria-label="Mais opções" onClick={() => toast.info("Opções de alteração e cancelamento em breve.")}><ChevronRight size={19} /></button></article>;
}

function EmptyAppointments({ onExplore }: { onExplore: () => void }) {
  return <div className="empty-appointments"><CalendarDays size={28} /><h3>Nenhum próximo atendimento</h3><p>Encontre um profissional e escolha um horário para cuidar de você.</p><button className="secondary-button" type="button" onClick={onExplore}>Explorar profissionais</button></div>;
}

function ReviewForm({ stars, setStars, text, setText, onSubmit }: { stars: number; setStars: (value: number) => void; text: string; setText: (value: string) => void; onSubmit: () => void }) {
  return <div className="review-form"><strong>Como foi seu atendimento?</strong><div className="star-picker" aria-label="Escolha uma nota de 1 a 5"><span className="sr-only">Escolha uma nota</span>{[1, 2, 3, 4, 5].map(star => <button key={star} type="button" aria-label={`${star} estrelas`} className={star <= stars ? "active" : ""} onClick={() => setStars(star)}><Star size={23} fill="currentColor" /></button>)}</div><textarea value={text} onChange={event => setText(event.target.value)} placeholder="Conte como foi (opcional)" rows={3} /><button className="primary-button" type="button" onClick={onSubmit}>Enviar avaliação</button></div>;
}
