import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  SlidersHorizontal,
  Star,
  UserRound,
  UsersRound,
} from "lucide-react";

type Screen = "splash" | "onboarding1" | "onboarding2" | "login" | "welcome" | "signup" | "home" | "search" | "filters" | "profile" | "schedule" | "booking" | "confirmed" | "appointments" | "review" | "discounts" | "pro";

type Professional = {
  id: number;
  name: string;
  initials: string;
  specialty: string;
  location: string;
  category: string;
  price: string;
  rating: number;
  color: string;
  services: { name: string; price: string }[];
  accessibility: string[];
  image?: string;
};

const assetUrl = (fileName: string) => `${import.meta.env.BASE_URL}assets/${fileName}`;

const professionals: Professional[] = [
  { id: 1, name: "Ana Bella", initials: "AB", specialty: "Cabelo e maquiagem", location: "Pedro II - PI", category: "Cabelo", price: "R$ 40,00", rating: 4.9, color: "pink", image: assetUrl("beautycare-2.webp"), services: [{ name: "Escova", price: "R$ 40,00" }, { name: "Corte feminino", price: "R$ 50,00" }, { name: "Hidratação", price: "R$ 65,00" }], accessibility: ["Atendimento em domicílio", "Profissional capacitada"] },
  { id: 2, name: "Mônica", initials: "MO", specialty: "Unhas e cuidados", location: "Centro - PI", category: "Unhas", price: "R$ 35,00", rating: 4.8, color: "lilac", services: [{ name: "Manicure", price: "R$ 35,00" }, { name: "Pedicure", price: "R$ 45,00" }], accessibility: ["Atendimento em domicílio"] },
  { id: 3, name: "Juliana Souza", initials: "JS", specialty: "Maquiagem social", location: "São José - PI", category: "Maquiagem", price: "R$ 80,00", rating: 5.0, color: "blue", services: [{ name: "Maquiagem social", price: "R$ 80,00" }, { name: "Produção completa", price: "R$ 120,00" }], accessibility: ["Espaço acessível", "Atendimento em domicílio"] },
];

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <div className={`purple-brand ${compact ? "compact" : ""}`}><span className="purple-mark"><span>◒</span></span><strong>BeautyCare</strong><small>{compact ? "" : "Seu momento, sua beleza."}</small></div>;
}

function BeautyArt() {
  return <div className="beauty-art" aria-hidden="true"><span className="art-plant plant-left">✿</span><span className="art-mirror">◯</span><span className="art-brush brush-one">✦</span><span className="art-brush brush-two">│</span><span className="art-pot">◡</span></div>;
}

function PurpleButton({ children, onClick, variant = "primary", type = "button" }: { children: React.ReactNode; onClick?: () => void; variant?: "primary" | "outline" | "light"; type?: "button" | "submit" }) {
  return <button type={type} className={`purple-button ${variant}`} onClick={onClick}>{children}</button>;
}

function Field({ label, placeholder, icon, type = "text", value, onChange }: { label: string; placeholder: string; icon?: React.ReactNode; type?: string; value?: string; onChange?: (value: string) => void }) {
  return <label className="prototype-field"><span>{label}</span><div>{icon}{<input type={type} placeholder={placeholder} value={value} onChange={event => onChange?.(event.target.value)} />}</div></label>;
}

async function localAuthRequest(path: string, payload: Record<string, string>) {
  const apiBase = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
  const response = await fetch(`${apiBase}/api/auth/${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "Não foi possível concluir a operação.");
  return body as { user?: { name?: string } };
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [selectedProfessional, setSelectedProfessional] = useState(professionals[0]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas as categorias");
  const [selectedDate, setSelectedDate] = useState("20/08/2026");
  const [selectedTime, setSelectedTime] = useState("15:00");
  const [currentUserName, setCurrentUserName] = useState("Maria");

  const loginLocal = async (email: string, password: string) => {
    try {
      const result = await localAuthRequest("login", { email, password });
      setCurrentUserName(result.user?.name || email.split("@")[0]);
      setScreen("home");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível entrar.");
    }
  };

  const signupLocal = async (name: string, email: string, password: string) => {
    try {
      await localAuthRequest("register", { name, email, password });
      setCurrentUserName(name);
      toast.success("Conta criada com sucesso.");
      setScreen("home");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível criar a conta.");
    }
  };

  const filteredProfessionals = professionals.filter(item => {
    const text = `${item.name} ${item.specialty} ${item.location}`.toLocaleLowerCase("pt-BR");
    return (!query || text.includes(query.toLocaleLowerCase("pt-BR"))) && (category === "Todas as categorias" || item.category === category);
  });

  const openProfile = (professional: Professional) => {
    setSelectedProfessional(professional);
    setScreen("profile");
  };

  const book = () => {
    toast.success("Agendamento confirmado", { description: `Seu horário com ${selectedProfessional.name} foi reservado.` });
  };

  return <div className="prototype-shell"><div className="prototype-phone">
    {screen === "splash" && <SplashPage onNext={() => setScreen("onboarding1")} />}
    {screen === "onboarding1" && <OnboardingPage step={1} title="Serviços de Beleza Perto de Você" text="Encontre profissionais acessíveis e qualificados para cuidar de você." image={assetUrl("beautycare-1.webp")} onBack={() => setScreen("splash")} onNext={() => setScreen("onboarding2")} />}
    {screen === "onboarding2" && <OnboardingPage step={2} title="Profissionais Acessíveis e Qualificados" text="Escolha com segurança, agende com facilidade e aproveite seu momento." image={assetUrl("beautycare-1.webp")} onBack={() => setScreen("onboarding1")} onNext={() => setScreen("welcome")} />}
    {screen === "login" && <LoginPage onLogin={() => setScreen("welcome")} onSignup={() => setScreen("signup")} />}
    {screen === "welcome" && <WelcomePage onBack={() => setScreen("onboarding2")} onSignup={() => setScreen("signup")} onLogin={loginLocal} />}
    {screen === "signup" && <SignupPage onBack={() => setScreen("welcome")} onComplete={signupLocal} />}
    {screen === "home" && <HomePage userName={currentUserName} onSearch={() => setScreen("search")} onDiscounts={() => setScreen("discounts")} onOpen={openProfile} />}
    {screen === "search" && <SearchPage query={query} setQuery={setQuery} professionals={filteredProfessionals} onFilter={() => setScreen("filters")} onOpen={openProfile} onPro={() => setScreen("pro")} onHome={() => setScreen("home")} onDiscounts={() => setScreen("discounts")} />}
    {screen === "filters" && <FiltersPage category={category} setCategory={setCategory} onBack={() => setScreen("search")} onApply={() => setScreen("search")} />}
    {screen === "profile" && <ProfilePage professional={selectedProfessional} onBack={() => setScreen("search")} onBook={() => setScreen("schedule")} />}
    {screen === "schedule" && <SchedulePage professional={selectedProfessional} date={selectedDate} time={selectedTime} setDate={setSelectedDate} setTime={setSelectedTime} onBack={() => setScreen("profile")} onContinue={() => setScreen("booking")} />}
    {screen === "booking" && <BookingPage professional={selectedProfessional} date={selectedDate} time={selectedTime} onBack={() => setScreen("schedule")} onConfirm={() => { book(); setScreen("confirmed"); }} />}
    {screen === "confirmed" && <ConfirmationPage professional={selectedProfessional} date={selectedDate} time={selectedTime} onViewAppointments={() => setScreen("appointments")} />}
    {screen === "appointments" && <AppointmentsPage onBack={() => setScreen("search")} onReview={() => setScreen("review")} />}
    {screen === "review" && <ReviewPage professional={selectedProfessional} onBack={() => setScreen("appointments")} onSubmit={() => { toast.success("Avaliação enviada"); setScreen("appointments"); }} />}
    {screen === "discounts" && <DiscountsPage onBack={() => setScreen("home")} onOpen={openProfile} />}
    {screen === "pro" && <ProfessionalPage onBack={() => setScreen("search")} />}
  </div></div>;
}

function SplashPage({ onNext }: { onNext: () => void }) {
  return <PrototypePage className="splash-page"><div className="splash-heart">♡</div><BrandLogo /><p className="splash-accessible">Acessível</p><p className="splash-copy">Beleza, cuidado e autonomia<br />para todos.</p><button className="splash-next" type="button" onClick={onNext}>COMEÇAR <ArrowRight size={14} /></button></PrototypePage>;
}

function OnboardingPage({ step, title, text, image, onBack, onNext }: { step: number; title: string; text: string; image: string; onBack: () => void; onNext: () => void }) {
  return <PrototypePage className="onboarding-page"><PageBack onClick={onBack} /><div className="onboarding-image"><img src={image} alt="Profissional de beleza oferecendo atendimento inclusivo" /></div><h1 className="prototype-title">{title}</h1><p className="prototype-subtitle">{text}</p><PurpleButton onClick={onNext}>PRÓXIMO <ArrowRight size={14} /></PurpleButton><div className="onboarding-dots"><i className={step === 1 ? "active" : ""} /><i className={step === 2 ? "active" : ""} /><i /></div></PrototypePage>;
}

function HomePage({ userName, onSearch, onDiscounts, onOpen }: { userName: string; onSearch: () => void; onDiscounts: () => void; onOpen: (professional: Professional) => void }) {
  return <PrototypePage className="home-page"><div className="app-topbar"><button className="prototype-icon-button" type="button" onClick={() => toast.info("Menu em breve.")}><Menu size={18} /></button><strong><span className="topbar-heart">♡</span> Home</strong><button className="prototype-icon-button" type="button" onClick={() => toast.info("Notificações em breve.")}><Heart size={17} /></button></div><div className="home-welcome"><div><p>Olá, {userName}</p><span>Vamos cuidar de você hoje?</span></div><span className="home-user"><UserRound size={18} /></span></div><div className="home-hero"><div><strong>Seu momento<br />de beleza</strong><small>Encontre cuidado perto de você.</small></div><img src={assetUrl("beautycare-1.webp")} alt="Mulheres em um atendimento de beleza inclusivo" /></div><button className="home-search" type="button" onClick={onSearch}><Search size={16} /> Buscar serviços...</button><div className="home-categories"><button type="button" onClick={onSearch}><span>✂</span><small>Corte</small></button><button type="button" onClick={onSearch}><span>♧</span><small>Manicure</small></button><button type="button" onClick={onSearch}><span>✦</span><small>Massagem</small></button></div><div className="home-section-heading"><strong>Profissionais perto de você</strong><button type="button" onClick={onSearch}>Ver todos <ArrowRight size={12} /></button></div><button className="home-pro-card" type="button" onClick={() => onOpen(professionals[0])}><img src={professionals[0].image} alt="Ana Bella" /><span><strong>Ana Bella</strong><small>Cabelo e maquiagem</small><em><Star size={10} fill="currentColor" /> 4.9 · 1,6 km</em></span><ArrowRight size={15} /></button><button className="discount-banner" type="button" onClick={onDiscounts}><span>OFERTA ESPECIAL</span><strong>Cuide de você<br />com até 30% OFF</strong><small>Ver descontos <ArrowRight size={12} /></small><img src={assetUrl("beautycare-3.webp")} alt="Oferta de beleza" /></button><HomeNav active="home" onHome={() => {}} onSearch={onSearch} onDiscounts={onDiscounts} /></PrototypePage>;
}

function DiscountsPage({ onBack, onOpen }: { onBack: () => void; onOpen: (professional: Professional) => void }) {
  return <PrototypePage className="discounts-page"><div className="app-topbar"><PageBack onClick={onBack} /><strong>Descontos</strong><span className="topbar-heart">♡</span></div><h1 className="prototype-title left-title">Ofertas para você</h1><p className="prototype-subtitle left-subtitle">Cuide de você gastando menos.</p><div className="discount-feature"><img src={assetUrl("beautycare-3.webp")} alt="Mulher recebendo cuidado de beleza" /><div><span>OFERTA DA SEMANA</span><strong>Até 30% OFF</strong><small>Em serviços selecionados de profissionais parceiros.</small><button type="button" onClick={() => onOpen(professionals[0])}>Aproveitar <ArrowRight size={13} /></button></div></div><div className="discount-section-title">Descontos próximos de você</div><div className="discount-cards"><button type="button" onClick={() => onOpen(professionals[0])}><span className="discount-tag">30% OFF</span><strong>Escova + hidratação</strong><small>Ana Bella · até domingo</small><b>R$ 73,50</b></button><button type="button" onClick={() => onOpen(professionals[1])}><span className="discount-tag">20% OFF</span><strong>Mãos e pés</strong><small>Mônica · esta semana</small><b>R$ 64,00</b></button></div></PrototypePage>;
}

function LoginPage({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  return <PrototypePage className="login-page"><BrandLogo /><BeautyArt /><p className="login-caption">Seu momento, sua beleza.</p><div className="login-actions"><PurpleButton onClick={onLogin}>ENTRAR</PurpleButton><PurpleButton variant="outline" onClick={onSignup}>CRIAR CONTA</PurpleButton></div></PrototypePage>;
}

function WelcomePage({ onBack, onSignup, onLogin }: { onBack: () => void; onSignup: () => void; onLogin: (email: string, password: string) => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return <PrototypePage><PageBack onClick={onBack} /><BrandLogo compact /><h1 className="prototype-title">Bem-vindo de volta!</h1><p className="prototype-subtitle">Entre para encontrar profissionais perto de você.</p><form className="prototype-form" onSubmit={event => { event.preventDefault(); void onLogin(email, password); }}><Field label="E-mail" placeholder="Digite seu e-mail" icon={<Mail size={13} />} type="email" value={email} onChange={setEmail} /><Field label="Senha" placeholder="Digite sua senha" icon={<LockKeyhole size={13} />} type="password" value={password} onChange={setPassword} /><button className="forgot-link" type="button">Esqueci minha senha</button><PurpleButton type="submit">ENTRAR</PurpleButton></form><p className="bottom-prompt">Ainda não possui uma conta?</p><button className="text-link" type="button" onClick={onSignup}>Criar conta</button></PrototypePage>;
}

function SignupPage({ onBack, onComplete }: { onBack: () => void; onComplete: (name: string, email: string, password: string) => Promise<void> }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  return <PrototypePage><PageBack onClick={onBack} /><BrandLogo compact /><h1 className="prototype-title">Crie sua conta</h1><p className="prototype-subtitle">Preencha os dados abaixo para começar.</p><form className="prototype-form signup-form" onSubmit={event => { event.preventDefault(); if (password !== confirmation) { toast.error("As senhas não coincidem."); return; } void onComplete(name, email, password); }}><Field label="Nome completo" placeholder="Digite seu nome" icon={<UserRound size={13} />} value={name} onChange={setName} /><Field label="E-mail" placeholder="Digite seu e-mail" icon={<Mail size={13} />} type="email" value={email} onChange={setEmail} /><Field label="Telefone" placeholder="(00) 00000-0000" icon={<Phone size={13} />} /><Field label="Senha" placeholder="Crie uma senha" icon={<LockKeyhole size={13} />} type="password" value={password} onChange={setPassword} /><Field label="Confirme sua senha" placeholder="Digite novamente" icon={<LockKeyhole size={13} />} type="password" value={confirmation} onChange={setConfirmation} /><PurpleButton type="submit">CRIAR CONTA</PurpleButton></form><p className="terms-copy">Ao criar sua conta, você concorda com nossos termos de uso.</p></PrototypePage>;
}

function SearchPage({ query, setQuery, professionals: results, onFilter, onOpen, onPro, onHome, onDiscounts }: { query: string; setQuery: (value: string) => void; professionals: Professional[]; onFilter: () => void; onOpen: (professional: Professional) => void; onPro: () => void; onHome: () => void; onDiscounts: () => void }) {
  return <PrototypePage className="search-page"><div className="search-top"><BrandLogo compact /><button className="prototype-icon-button" type="button" onClick={() => toast.info("Menu do usuário em breve.")}><Menu size={18} /></button></div><h1 className="prototype-title left-title">Encontre seu profissional</h1><p className="prototype-subtitle left-subtitle">Escolha quem combina com você.</p><div className="prototype-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar serviço" /></div><div className="mini-label">Categoria</div><button className="select-prototype" type="button" onClick={onFilter}>{"Todas as categorias"}<ChevronDown size={15} /></button><div className="mini-label location-label">Localização</div><button className="select-prototype" type="button"><MapPin size={14} /> Pedro II - PI <ChevronDown size={15} /></button><div className="list-heading"><strong>Profissionais disponíveis</strong><button type="button" onClick={onFilter}><SlidersHorizontal size={14} /> Filtrar</button></div><div className="professional-list">{results.map(professional => <button className="mini-professional" type="button" key={professional.id} onClick={() => onOpen(professional)}>{professional.image ? <img className="mini-photo" src={professional.image} alt="" /> : <span className={`mini-avatar ${professional.color}`}>{professional.initials}</span>}<span className="mini-professional-copy"><strong>{professional.name}</strong><small>{professional.specialty}</small><span><Star size={10} fill="currentColor" /> {professional.rating}</span></span><span className="category-badge">{professional.category}</span></button>)}{!results.length && <p className="empty-prototype">Nenhum profissional encontrado.</p>}</div><button className="pro-entry" type="button" onClick={onPro}><UsersRound size={14} /> Sou profissional? Acesse sua área</button><HomeNav active="search" onHome={onHome} onSearch={() => {}} onDiscounts={onDiscounts} /> </PrototypePage>;
}

function FiltersPage({ category, setCategory, onBack, onApply }: { category: string; setCategory: (value: string) => void; onBack: () => void; onApply: () => void }) {
  return <PrototypePage className="filters-page"><PageBack onClick={onBack} /><div className="filter-logo"><BrandLogo compact /></div><h1 className="prototype-title left-title">Encontre seu profissional</h1><p className="prototype-subtitle left-subtitle">Refine sua busca para encontrar o melhor atendimento.</p><div className="mini-label">Categoria</div><div className="filter-fields"><button className="select-prototype" type="button" onClick={() => setCategory(category === "Cabelo" ? "Todas as categorias" : "Cabelo")}>{category}<ChevronDown size={15} /></button><button className="select-prototype" type="button" onClick={() => setCategory(category === "Unhas" ? "Todas as categorias" : "Unhas")}>{category === "Cabelo" ? "Unhas" : "Tipo de atendimento"}<ChevronDown size={15} /></button><button className="select-prototype" type="button"><MapPin size={14} /> Pedro II - PI <ChevronDown size={15} /></button></div><div className="mini-label distance-label">Distância</div><input className="distance-range" type="range" min="1" max="20" defaultValue="8" /><div className="range-labels"><span>Até 5 km</span><span>Até 20 km</span></div><PurpleButton onClick={onApply}>CONFIRMAR</PurpleButton></PrototypePage>;
}

function SchedulePage({ professional, date, time, setDate, setTime, onBack, onContinue }: { professional: Professional; date: string; time: string; setDate: (value: string) => void; setTime: (value: string) => void; onBack: () => void; onContinue: () => void }) {
  const times = ["09:00", "10:30", "13:00", "14:30", "15:00", "16:00"];
  return <PrototypePage className="schedule-page"><PageBack onClick={onBack} /><h1 className="prototype-title left-title">Escolha um horário</h1><p className="prototype-subtitle left-subtitle">Encontre o melhor momento para cuidar de você.</p><div className="schedule-professional"><span className={`mini-avatar ${professional.color}`}>{professional.initials}</span><div><strong>{professional.name}</strong><small>{professional.services[0].name}</small></div></div><div className="date-label">Data</div><label className="date-input"><CalendarDays size={14} /><input type="text" value={date} onChange={event => setDate(event.target.value)} aria-label="Data do atendimento" /></label><div className="date-label">Horários disponíveis</div><div className="schedule-grid">{times.map(item => <button type="button" className={time === item ? "schedule-slot selected" : "schedule-slot"} key={item} onClick={() => setTime(item)}><Clock3 size={11} /> {item}</button>)}</div><PurpleButton onClick={onContinue}>CONTINUAR <ArrowRight size={15} /></PurpleButton></PrototypePage>;
}

function BookingPage({ professional, date, time, onBack, onConfirm }: { professional: Professional; date: string; time: string; onBack: () => void; onConfirm: () => void }) {
  return <PrototypePage className="booking-page"><PageBack onClick={onBack} /><h1 className="prototype-title left-title">Agendamento</h1><p className="prototype-subtitle left-subtitle">Confira os dados antes de confirmar.</p><div className="booking-summary"><div className="summary-line"><span>Serviço</span><strong>{professional.services[0].name}</strong></div><div className="summary-line"><span>Profissional</span><strong>{professional.name}</strong></div><div className="summary-line"><span>Data e horário</span><strong>{date} · {time}</strong></div><div className="summary-line"><span>Valor</span><strong className="summary-price">{professional.services[0].price}</strong></div></div><div className="payment-note"><Check size={14} /> O pagamento será combinado diretamente com o profissional.</div><PurpleButton onClick={onConfirm}>CONFIRMAR AGENDAMENTO</PurpleButton></PrototypePage>;
}

function ConfirmationPage({ professional, date, time, onViewAppointments }: { professional: Professional; date: string; time: string; onViewAppointments: () => void }) {
  return <PrototypePage className="confirmation-page"><div className="confirmation-check"><Check size={31} /></div><h1 className="prototype-title">Agendamento<br />confirmado!</h1><p className="prototype-subtitle">Seu horário foi reservado com sucesso.</p><div className="confirmed-card"><strong>{professional.services[0].name}</strong><span>{professional.name}</span><span>{date} · {time}</span><b>{professional.services[0].price}</b></div><PurpleButton onClick={onViewAppointments}>VER AGENDAMENTOS</PurpleButton></PrototypePage>;
}

function AppointmentsPage({ onBack, onReview }: { onBack: () => void; onReview: () => void }) {
  return <PrototypePage className="appointments-prototype"><PageBack onClick={onBack} /><h1 className="prototype-title left-title">Meus agendamentos</h1><div className="appointment-heading">Próximos</div><div className="appointment-list"><div className="appointment-item"><div><strong>Escova</strong><span>Ana Bella</span><small>20/08/2026 · 15:00</small></div><em>Confirmado</em></div><div className="appointment-item"><div><strong>Manicure</strong><span>Mônica</span><small>25/08/2026 · 10:30</small></div><em>Confirmado</em></div></div><div className="appointment-heading history-heading">Histórico</div><div className="appointment-item history-item"><div><strong>Corte feminino</strong><span>Ana Bella</span><small>08/08/2026 · 14:00</small></div><button type="button" onClick={onReview}>Avaliar atendimento</button></div><PrototypeNav active="calendar" /></PrototypePage>;
}

function ReviewPage({ professional, onBack, onSubmit }: { professional: Professional; onBack: () => void; onSubmit: () => void }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  return <PrototypePage className="review-page"><PageBack onClick={onBack} /><h1 className="prototype-title left-title">Avaliar atendimento</h1><p className="prototype-subtitle left-subtitle">Como foi sua experiência?</p><div className="review-service"><strong>{professional.services[0].name}</strong><span>{professional.name}</span></div><div className="review-stars">{[1, 2, 3, 4, 5].map(item => <button type="button" key={item} className={item <= rating ? "selected" : ""} onClick={() => setRating(item)} aria-label={`${item} estrelas`}><Star size={22} fill="currentColor" /></button>)}</div><label className="review-label">Comentário<textarea value={comment} onChange={event => setComment(event.target.value)} placeholder="Conte como foi seu atendimento..." /></label><PurpleButton onClick={() => rating ? onSubmit() : toast.error("Escolha uma nota para continuar.")}>ENVIAR AVALIAÇÃO</PurpleButton></PrototypePage>;
}

function ProfilePage({ professional, onBack, onBook }: { professional: Professional; onBack: () => void; onBook: () => void }) {
  return <PrototypePage className="profile-page"><PageBack onClick={onBack} /><div className="profile-hero"><span className={`profile-avatar ${professional.color}`}>{professional.initials}</span><div><h1>{professional.name}</h1><p>{professional.specialty}</p><span className="profile-rating"><Star size={12} fill="currentColor" /> {professional.rating} · 24 avaliações</span></div><Heart className="profile-heart" size={20} /></div><div className="profile-section"><h2>Sobre o profissional</h2><p>Especialista em cuidados de beleza, com atendimento acolhedor e experiência para cuidar de você.</p></div><div className="profile-section"><h2>Serviços</h2>{professional.services.map(service => <div className="service-line" key={service.name}><span>{service.name}</span><strong>{service.price}</strong></div>)}</div><div className="profile-section"><h2>Informações de acessibilidade</h2><div className="accessibility-lines">{professional.accessibility.map(item => <span key={item}><Check size={13} /> {item}</span>)}</div></div><div className="profile-booking"><div><CalendarDays size={16} /><span>Escolha um horário disponível</span></div><p className="booking-hint">Agende em poucos passos e receba a confirmação.</p><PurpleButton onClick={onBook}>AGENDAR <ArrowRight size={16} /></PurpleButton></div></PrototypePage>;
}

function ProfessionalPage({ onBack }: { onBack: () => void }) {
  return <PrototypePage className="professional-prototype"><PageBack onClick={onBack} /><BrandLogo compact /><h1 className="prototype-title">Perfil profissional</h1><div className="pro-profile"><span className="profile-avatar pink">AB</span><div><strong>Ana Bella</strong><small>Cabelo e maquiagem</small><span className="profile-rating"><Star size={12} fill="currentColor" /> 4.9 · 24 avaliações</span></div></div><div className="pro-card"><h2>Sobre o profissional</h2><p>Especialista em cabelo e cuidados de beleza, com atendimento personalizado.</p><h2>Serviços</h2>{professionals[0].services.map(service => <div className="service-line" key={service.name}><span>{service.name}</span><strong>{service.price}</strong></div>)}</div><PurpleButton onClick={() => toast.success("Perfil atualizado.")}>EDITAR PERFIL</PurpleButton></PrototypePage>;
}

function PrototypePage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <main className={`prototype-page ${className}`}><div className="prototype-content">{children}</div><div className="purple-wave" aria-hidden="true" /></main>;
}

function PageBack({ onClick }: { onClick: () => void }) {
  return <button className="page-back" type="button" onClick={onClick}><ArrowLeft size={16} /> Voltar</button>;
}

function PrototypeNav({ active }: { active: "search" | "heart" | "calendar" }) {
  return <nav className="prototype-nav" aria-label="Navegação inferior"><button className={active === "search" ? "active" : ""} type="button"><Search size={17} /><small>Buscar</small></button><button className={active === "heart" ? "active" : ""} type="button"><Heart size={17} /><small>Favoritos</small></button><button className={active === "calendar" ? "active" : ""} type="button"><CalendarDays size={17} /><small>Agenda</small></button><button type="button"><UserRound size={17} /><small>Perfil</small></button></nav>;
}

function HomeNav({ active, onHome, onSearch, onDiscounts }: { active: "home" | "search"; onHome: () => void; onSearch: () => void; onDiscounts: () => void }) {
  return <nav className="prototype-nav home-nav" aria-label="Navegação principal"><button className={active === "home" ? "active" : ""} type="button" onClick={onHome}><span>⌂</span><small>Início</small></button><button className={active === "search" ? "active" : ""} type="button" onClick={onSearch}><Search size={17} /><small>Buscar</small></button><button type="button" onClick={onDiscounts}><span>%</span><small>Descontos</small></button><button type="button" onClick={() => toast.info("Seus favoritos aparecerão aqui.")}><Heart size={17} /><small>Favoritos</small></button></nav>;
}
