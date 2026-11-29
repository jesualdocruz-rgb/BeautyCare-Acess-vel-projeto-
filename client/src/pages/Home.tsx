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

type Screen = "login" | "welcome" | "signup" | "search" | "filters" | "profile" | "pro";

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
};

const professionals: Professional[] = [
  { id: 1, name: "Ana Bella", initials: "AB", specialty: "Cabelo e maquiagem", location: "Pedro II - PI", category: "Cabelo", price: "R$ 40,00", rating: 4.9, color: "pink", services: [{ name: "Escova", price: "R$ 40,00" }, { name: "Corte feminino", price: "R$ 50,00" }, { name: "Hidratação", price: "R$ 65,00" }], accessibility: ["Atendimento em domicílio", "Profissional capacitada"] },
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

function Field({ label, placeholder, icon, type = "text" }: { label: string; placeholder: string; icon?: React.ReactNode; type?: string }) {
  return <label className="prototype-field"><span>{label}</span><div>{icon}{<input type={type} placeholder={placeholder} />}</div></label>;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("login");
  const [selectedProfessional, setSelectedProfessional] = useState(professionals[0]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas as categorias");
  const [bookingDone, setBookingDone] = useState(false);

  const filteredProfessionals = professionals.filter(item => {
    const text = `${item.name} ${item.specialty} ${item.location}`.toLocaleLowerCase("pt-BR");
    return (!query || text.includes(query.toLocaleLowerCase("pt-BR"))) && (category === "Todas as categorias" || item.category === category);
  });

  const openProfile = (professional: Professional) => {
    setSelectedProfessional(professional);
    setScreen("profile");
  };

  const book = () => {
    setBookingDone(true);
    toast.success("Agendamento enviado", { description: `Solicitação para ${selectedProfessional.name}.` });
  };

  return <div className="prototype-shell"><div className="prototype-phone">
    {screen === "login" && <LoginPage onLogin={() => setScreen("welcome")} onSignup={() => setScreen("signup")} />}
    {screen === "welcome" && <WelcomePage onBack={() => setScreen("login")} onSignup={() => setScreen("signup")} onLogin={() => setScreen("search")} />}
    {screen === "signup" && <SignupPage onBack={() => setScreen("welcome")} onComplete={() => setScreen("search")} />}
    {screen === "search" && <SearchPage query={query} setQuery={setQuery} professionals={filteredProfessionals} onFilter={() => setScreen("filters")} onOpen={openProfile} onPro={() => setScreen("pro")} />}
    {screen === "filters" && <FiltersPage category={category} setCategory={setCategory} onBack={() => setScreen("search")} onApply={() => setScreen("search")} />}
    {screen === "profile" && <ProfilePage professional={selectedProfessional} bookingDone={bookingDone} onBack={() => { setBookingDone(false); setScreen("search"); }} onBook={book} />}
    {screen === "pro" && <ProfessionalPage onBack={() => setScreen("search")} />}
  </div></div>;
}

function LoginPage({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  return <PrototypePage className="login-page"><BrandLogo /><BeautyArt /><p className="login-caption">Seu momento, sua beleza.</p><div className="login-actions"><PurpleButton onClick={onLogin}>ENTRAR</PurpleButton><PurpleButton variant="outline" onClick={onSignup}>CRIAR CONTA</PurpleButton></div></PrototypePage>;
}

function WelcomePage({ onBack, onSignup, onLogin }: { onBack: () => void; onSignup: () => void; onLogin: () => void }) {
  return <PrototypePage><PageBack onClick={onBack} /><BrandLogo compact /><h1 className="prototype-title">Bem-vindo de volta!</h1><p className="prototype-subtitle">Entre para encontrar profissionais perto de você.</p><form className="prototype-form" onSubmit={event => { event.preventDefault(); onLogin(); }}><Field label="E-mail" placeholder="Digite seu e-mail" icon={<Mail size={13} />} type="email" /><Field label="Senha" placeholder="Digite sua senha" icon={<LockKeyhole size={13} />} type="password" /><button className="forgot-link" type="button">Esqueci minha senha</button><PurpleButton type="submit">ENTRAR</PurpleButton></form><p className="bottom-prompt">Ainda não possui uma conta?</p><button className="text-link" type="button" onClick={onSignup}>Criar conta</button></PrototypePage>;
}

function SignupPage({ onBack, onComplete }: { onBack: () => void; onComplete: () => void }) {
  return <PrototypePage><PageBack onClick={onBack} /><BrandLogo compact /><h1 className="prototype-title">Crie sua conta</h1><p className="prototype-subtitle">Preencha os dados abaixo para começar.</p><form className="prototype-form signup-form" onSubmit={event => { event.preventDefault(); onComplete(); }}><Field label="Nome completo" placeholder="Digite seu nome" icon={<UserRound size={13} />} /><Field label="E-mail" placeholder="Digite seu e-mail" icon={<Mail size={13} />} type="email" /><Field label="Telefone" placeholder="(00) 00000-0000" icon={<Phone size={13} />} /><Field label="Senha" placeholder="Crie uma senha" icon={<LockKeyhole size={13} />} type="password" /><Field label="Confirme sua senha" placeholder="Digite novamente" icon={<LockKeyhole size={13} />} type="password" /><PurpleButton type="submit">CRIAR CONTA</PurpleButton></form><p className="terms-copy">Ao criar sua conta, você concorda com nossos termos de uso.</p></PrototypePage>;
}

function SearchPage({ query, setQuery, professionals: results, onFilter, onOpen, onPro }: { query: string; setQuery: (value: string) => void; professionals: Professional[]; onFilter: () => void; onOpen: (professional: Professional) => void; onPro: () => void }) {
  return <PrototypePage className="search-page"><div className="search-top"><BrandLogo compact /><button className="prototype-icon-button" type="button" onClick={() => toast.info("Menu do usuário em breve.")}><Menu size={18} /></button></div><h1 className="prototype-title left-title">Encontre seu profissional</h1><p className="prototype-subtitle left-subtitle">Escolha quem combina com você.</p><div className="prototype-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar serviço" /></div><div className="mini-label">Categoria</div><button className="select-prototype" type="button" onClick={onFilter}>{"Todas as categorias"}<ChevronDown size={15} /></button><div className="mini-label location-label">Localização</div><button className="select-prototype" type="button"><MapPin size={14} /> Pedro II - PI <ChevronDown size={15} /></button><div className="list-heading"><strong>Profissionais disponíveis</strong><button type="button" onClick={onFilter}><SlidersHorizontal size={14} /> Filtrar</button></div><div className="professional-list">{results.map(professional => <button className="mini-professional" type="button" key={professional.id} onClick={() => onOpen(professional)}><span className={`mini-avatar ${professional.color}`}>{professional.initials}</span><span className="mini-professional-copy"><strong>{professional.name}</strong><small>{professional.specialty}</small><span><Star size={10} fill="currentColor" /> {professional.rating}</span></span><span className="category-badge">{professional.category}</span></button>)}{!results.length && <p className="empty-prototype">Nenhum profissional encontrado.</p>}</div><button className="pro-entry" type="button" onClick={onPro}><UsersRound size={14} /> Sou profissional? Acesse sua área</button><PrototypeNav active="search" /> </PrototypePage>;
}

function FiltersPage({ category, setCategory, onBack, onApply }: { category: string; setCategory: (value: string) => void; onBack: () => void; onApply: () => void }) {
  return <PrototypePage className="filters-page"><PageBack onClick={onBack} /><div className="filter-logo"><BrandLogo compact /></div><h1 className="prototype-title left-title">Encontre seu profissional</h1><p className="prototype-subtitle left-subtitle">Refine sua busca para encontrar o melhor atendimento.</p><div className="mini-label">Categoria</div><div className="filter-fields"><button className="select-prototype" type="button" onClick={() => setCategory(category === "Cabelo" ? "Todas as categorias" : "Cabelo")}>{category}<ChevronDown size={15} /></button><button className="select-prototype" type="button" onClick={() => setCategory(category === "Unhas" ? "Todas as categorias" : "Unhas")}>{category === "Cabelo" ? "Unhas" : "Tipo de atendimento"}<ChevronDown size={15} /></button><button className="select-prototype" type="button"><MapPin size={14} /> Pedro II - PI <ChevronDown size={15} /></button></div><div className="mini-label distance-label">Distância</div><input className="distance-range" type="range" min="1" max="20" defaultValue="8" /><div className="range-labels"><span>Até 5 km</span><span>Até 20 km</span></div><PurpleButton onClick={onApply}>CONFIRMAR</PurpleButton></PrototypePage>;
}

function ProfilePage({ professional, bookingDone, onBack, onBook }: { professional: Professional; bookingDone: boolean; onBack: () => void; onBook: () => void }) {
  return <PrototypePage className="profile-page"><PageBack onClick={onBack} /><div className="profile-hero"><span className={`profile-avatar ${professional.color}`}>{professional.initials}</span><div><h1>{professional.name}</h1><p>{professional.specialty}</p><span className="profile-rating"><Star size={12} fill="currentColor" /> {professional.rating} · 24 avaliações</span></div><Heart className="profile-heart" size={20} /></div><div className="profile-section"><h2>Sobre o profissional</h2><p>Especialista em cuidados de beleza, com atendimento acolhedor e experiência para cuidar de você.</p></div><div className="profile-section"><h2>Serviços</h2>{professional.services.map(service => <div className="service-line" key={service.name}><span>{service.name}</span><strong>{service.price}</strong></div>)}</div><div className="profile-section"><h2>Informações de acessibilidade</h2><div className="accessibility-lines">{professional.accessibility.map(item => <span key={item}><Check size={13} /> {item}</span>)}</div></div><div className="profile-booking"><div><CalendarDays size={16} /><span>Escolha um horário disponível</span></div><div className="booking-options"><button type="button" className="booking-option selected">Hoje<br /><b>14:30</b></button><button type="button" className="booking-option">Amanhã<br /><b>09:00</b></button></div>{bookingDone ? <div className="booking-success"><Check size={16} /> Solicitação enviada!</div> : <PurpleButton onClick={onBook}>AGENDAR <ArrowRight size={16} /></PurpleButton>}</div></PrototypePage>;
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
