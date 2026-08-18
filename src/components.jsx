import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BadgeCheck, Bell, CalendarDays, Car, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardList, CreditCard,
  FileCheck2, FileText, Filter, FolderOpen, Home, Info, Landmark, LayoutDashboard,
  LockKeyhole, LogOut, Mail, Menu, MessageSquare, MoreHorizontal, Paperclip,
  Phone, Plus, ShieldCheck, SlidersHorizontal, Upload, User, UserRound, Users,
  WalletCards, X, Eye, EyeOff, CircleDollarSign, Headphones, House, BriefcaseBusiness,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { to: '/apply', label: 'Apply for Loan', icon: ClipboardList, id: 'apply' },
  { to: '/applications', label: 'My Applications', icon: FileCheck2, id: 'applications' },
  { to: '/apply/review', label: 'My Tasks', icon: CheckCircle2, id: 'tasks' },
  { to: '/apply/documents', label: 'Documents', icon: FileText, id: 'documents' },
  { to: '/dashboard', label: 'Notifications', icon: Bell, id: 'notifications', className: 'desktop-wide-only' },
  { to: '/dashboard', label: 'Profile', icon: UserRound, id: 'profile' },
  { to: '/dashboard', label: 'Help & Support', icon: CircleHelp, id: 'support' },
];

export function ScbLogo({ dark = false, compact = false }) {
  return (
    <div className={`scb-logo ${dark ? 'scb-logo-dark' : ''} ${compact ? 'scb-logo-compact' : ''}`} aria-label="Standard Chartered">
      <svg className="scb-mark" viewBox="0 0 56 64" aria-hidden="true">
        <defs>
          <linearGradient id="markBlue" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#0b8dff"/><stop offset="1" stopColor="#0452d8"/></linearGradient>
          <linearGradient id="markGreen" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a2e800"/><stop offset="1" stopColor="#35bb24"/></linearGradient>
        </defs>
        <path fill="url(#markBlue)" d="M12 5c3.4-2.3 7.8-1.4 10 2l4.2 6.2-12.2 8.1c-2.6 1.8-3.2 5.3-1.4 7.8 1.8 2.6 5.3 3.2 7.9 1.5l7.9-5.3 5.9 8.7-8 5.4C16.2 46.1 2.8 43.5-4 33.5-10.8 23.4-8.2 10 1.8 3.2L12 5Z"/>
        <path fill="url(#markGreen)" d="M39.1 13.3 50.9 21c3.1 2 3.9 6.1 1.9 9.2-2 3.1-6.1 3.9-9.2 1.9l-12.1-8.1c-2.8-1.9-6.5-1.1-8.4 1.7-1.9 2.8-1.1 6.6 1.7 8.5l19.5 13c3 2 3.8 6.1 1.8 9.1-2 3-6.1 3.8-9.1 1.8l-19.5-13C8.3 39.2 5.7 26.7 11.7 17.6c6-9.1 18.5-11.7 27.4-5.7Z"/>
        <path fill="url(#markBlue)" d="M4.8 45.7c2.1-3.2 6.4-4 9.5-1.9l8.7 5.9-7.7 11.5c-2.1 3.1-6.3 4-9.5 1.8-3.2-2.1-4-6.4-1.9-9.5l.9-1.4-1.4-.9c-3.1-2.1-3.9-6.4-1.8-9.5 1-1.6 2.1-2.8 3.2-3.6Z"/>
      </svg>
      {!compact && <span className="scb-wordmark"><b>standard</b><b>chartered</b></span>}
    </div>
  );
}

export function BrandRibbon() {
  return (
    <svg className="brand-ribbon" viewBox="0 0 560 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ribbonBlue" x1=".2" y1="0" x2=".8" y2="1"><stop stopColor="#037aff"/><stop offset="1" stopColor="#0048cc"/></linearGradient>
        <linearGradient id="ribbonGreen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8ce800"/><stop offset="1" stopColor="#3aba1c"/></linearGradient>
      </defs>
      <path d="M-35 385C112 275 149 221 271 177c81-29 146-21 263 59l-61 93c-73-53-110-64-155-48-58 21-86 58-207 143-64 46-108 66-161 67Z" fill="url(#ribbonBlue)"/>
      <path d="M-25 443C109 336 166 290 282 249c74-27 143-21 270 63l-58 93c-80-55-123-66-167-50-54 20-86 57-209 151-50 38-99 61-147 64Z" fill="#002d92" opacity=".64"/>
      <path d="M-51 537c130-85 190-123 289-158 87-31 150-6 324 120l-58 91c-149-109-194-117-237-101-66 23-123 67-261 158Z" fill="url(#ribbonGreen)"/>
      <path d="M166 654c48-29 86-48 142-66l104 77c-70 16-116 34-160 60Z" fill="#0057db"/>
    </svg>
  );
}

export function AuthBrandPanel({ signup = false }) {
  return (
    <aside className="auth-brand-panel">
      <ScbLogo />
      <div className="brand-copy">
        <span>Here for</span>
        <span className="lime">good</span>
        <span>here for</span>
        <span className="electric">generations</span>
        {signup && <i />}
        {signup && <p>Secure, simple and<br />seamless banking<br />experience with SCB.</p>}
      </div>
      <BrandRibbon />
      <span className="brand-domain">sc.com</span>
    </aside>
  );
}

export function PrimaryButton({ children, className = '', icon: Icon, iconRight = false, ...props }) {
  return <button className={`button button-primary ${className}`} {...props}>{!iconRight && Icon && <Icon size={17} />}{children}{iconRight && Icon && <Icon size={17} />}</button>;
}

export function SecondaryButton({ children, className = '', icon: Icon, ...props }) {
  return <button className={`button button-secondary ${className}`} {...props}>{Icon && <Icon size={16} />}{children}</button>;
}

export function PageHeader({ title, subtitle, back, children, className = '' }) {
  const navigate = useNavigate();
  return <div className={`page-header ${className}`}>
    {back && <button className="back-link" onClick={() => navigate(back)}><ArrowLeft size={15} /> Back</button>}
    <div className="page-heading-row"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{children}</div>
  </div>;
}

export function TopHeader({ title, menu = false, showMessages = false }) {
  return <header className="top-header">
    <div className="top-heading">{menu && <Menu size={24} strokeWidth={1.8} />}{title && <strong>{title}</strong>}</div>
    <div className="top-actions">
      <button className="header-icon has-badge" aria-label="Notifications"><Bell size={21} /><i>3</i></button>
      {showMessages && <button className="header-icon has-badge" aria-label="Messages"><Mail size={22} /><i>2</i></button>}
      <div className="header-avatar">PS</div>
      <span className="header-name"><small>{showMessages ? 'Welcome,' : ''}</small>Priya Sharma</span>
      <ChevronDown size={15} />
    </div>
  </header>;
}

export function HelpSupportCard({ wide = false }) {
  return <section className={`help-card ${wide ? 'help-card-wide' : ''}`}>
    <span className="help-icon"><Headphones size={23} /></span>
    <div><strong>Need Help?</strong><p>{wide ? "We're here to assist you with your loan needs." : 'Contact our support team for any assistance.'}</p></div>
    <button>Contact Support <ArrowRight size={15} /></button>
  </section>;
}

export function AppSidebar({ active = 'dashboard', wide = false }) {
  const navigate = useNavigate();
  return <aside className={`app-sidebar ${wide ? 'app-sidebar-wide' : ''}`}>
    <ScbLogo />
    <nav className="sidebar-nav">
      {navItems.map(({ to, label, icon: Icon, id, className }) => <NavLink key={label} to={to} className={`sidebar-link ${active === id ? 'active' : ''} ${className || ''}`}>
        <Icon size={19} strokeWidth={1.8} /><span>{label === 'Notifications' && wide ? 'Alerts & Messages' : label}</span>
        {label === 'Notifications' && wide && <em />}
      </NavLink>)}
      <button className="sidebar-link logout" onClick={() => navigate('/login')}><LogOut size={19} strokeWidth={1.8} /><span>Logout</span></button>
    </nav>
    <HelpSupportCard wide={wide} />
  </aside>;
}

export function AppShell({ children, active, headerTitle, detailed = false, className = '' }) {
  return <div className={`app-shell ${detailed ? 'app-shell-detailed' : ''}`}>
    <AppSidebar active={active} wide={detailed} />
    <main className={`app-main ${className}`}>
      <TopHeader title={headerTitle} menu={detailed} showMessages={detailed} />
      <div className="main-content">{children}</div>
    </main>
  </div>;
}

export function WizardFrame({ children }) {
  return <div className="wizard-outer"><main className="wizard-frame">{children}</main></div>;
}

export function StepProgress({ steps, active = 0, completed = 0, compact = false }) {
  return <div className={`step-progress ${compact ? 'step-progress-compact' : ''}`}>
    {steps.map((step, index) => {
      const done = index < completed;
      const current = index === active;
      return <div className={`step ${done ? 'done' : ''} ${current ? 'current' : ''}`} key={step}>
        <div className="step-top"><span className="step-bubble">{done ? <Check size={13} strokeWidth={3} /> : index + 1}</span>{index < steps.length - 1 && <i />}</div>
        <span className="step-label">{step}</span>
      </div>;
    })}
  </div>;
}

const controlIcons = { user: User, calendar: CalendarDays, lock: LockKeyhole, mail: Mail, phone: Phone, home: House, briefcase: BriefcaseBusiness, wallet: WalletCards };

export function FormField({ label, value, onChange, name, type = 'text', placeholder, icon, className = '', textarea = false, suffix, help, ...props }) {
  const Icon = typeof icon === 'string' ? controlIcons[icon] : icon;
  const Control = textarea ? 'textarea' : 'input';
  return <label className={`field ${className}`}>
    {label && <span className="field-label">{label}</span>}
    <span className={`field-control ${Icon ? 'has-field-icon' : ''}`}>
      {Icon && <Icon size={18} />}
      <Control name={name} type={type} value={value ?? ''} onChange={onChange} placeholder={placeholder} {...props} />
      {suffix}
    </span>
    {help && <small className="field-help">{help}</small>}
  </label>;
}

export function SelectField({ label, value, onChange, name, options = [], icon, className = '', help }) {
  const Icon = typeof icon === 'string' ? controlIcons[icon] : icon;
  return <label className={`field ${className}`}>
    {label && <span className="field-label">{label}</span>}
    <span className={`field-control select-control ${Icon ? 'has-field-icon' : ''}`}>
      {Icon && <Icon size={18} />}
      <select name={name} value={value ?? ''} onChange={onChange}>
        {options.map(option => <option key={option || 'empty'} value={option}>{option || 'Select an option'}</option>)}
      </select>
      <ChevronDown size={16} />
    </span>
    {help && <small className="field-help">{help}</small>}
  </label>;
}

export function PasswordField({ label, value, onChange, name, placeholder }) {
  const [visible, setVisible] = useState(false);
  return <label className="field"><span className="field-label">{label}</span><span className="field-control has-field-icon"><LockKeyhole size={19} /><input type={visible ? 'text' : 'password'} name={name} value={value ?? ''} onChange={onChange} placeholder={placeholder} /><button type="button" className="eye-button" onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={20} /> : <Eye size={20} />}</button></span></label>;
}

export function CheckField({ checked, onChange, children, className = '' }) {
  return <label className={`check-field ${className}`}><input type="checkbox" checked={checked} onChange={onChange} /><span><Check size={12} strokeWidth={3} /></span><em>{children}</em></label>;
}

export function StatusBadge({ status }) {
  const style = status.toLowerCase().replaceAll(' ', '-');
  return <span className={`status-badge ${style}`}>{status}</span>;
}

export function StatCard({ icon: Icon, label, number, tint }) {
  return <article className="stat-card"><span className={`stat-icon ${tint}`}><Icon size={18} /></span><div><strong>{label}</strong><b>{number}</b><small>{label === 'Applications' ? 'Total Applications' : 'Applications'}</small></div></article>;
}

export function ApplicationTable({ rows, dashboard = false }) {
  return <div className={`application-table ${dashboard ? 'dashboard-table' : ''}`}>
    <table><thead><tr>{dashboard ? <><th>Application ID</th><th>Loan Type</th><th>Amount</th><th>Status</th><th>Last Updated</th><th /></> : <><th>Application ID</th><th>Loan Type</th><th>Loan Amount</th><th>Status</th><th>Applied On</th><th>Action</th></>}</tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}><td>{dashboard ? row.shortId : row.id}</td><td>{row.type}</td><td>{row.amount}</td><td><StatusBadge status={dashboard ? row.dashboardStatus : row.status} /></td><td>{row.appliedOn}</td><td>{dashboard ? <ChevronRight size={19} /> : <button className="table-view">View</button>}</td></tr>)}</tbody>
    </table>
  </div>;
}

export function LoanTypeCard({ type, selected, onClick }) {
  const Icon = type.icon === 'home' ? Home : type.icon === 'car' ? Car : UserRound;
  return <article className={`loan-type-card ${selected ? 'selected' : ''}`} onClick={onClick}>
    <span className="loan-card-icon"><Icon size={50} strokeWidth={1.75} /></span><h3>{type.name}</h3><p>{type.description}</p><div className="rate"><small>Interest rate starting from</small><b>{type.rate}</b></div><button aria-label={`Select ${type.name}`}><ArrowRight size={22} /></button>
  </article>;
}

export function UploadDocumentRow({ document, uploaded, onUpload }) {
  const inputId = `upload-${document.id}`;
  return <div className="upload-row"><span className="upload-doc-icon"><FileText size={19} /></span><div><strong>{document.title}</strong><p>{document.subtitle}</p></div>{uploaded ? <span className="uploaded-state">Uploaded <Check size={15} /></span> : <><input id={inputId} className="file-input" type="file" onChange={onUpload} /><label htmlFor={inputId} className="upload-button">Upload</label></>}</div>;
}

export function SummaryCard({ title, children, onEdit }) {
  return <article className="summary-card"><div className="summary-card-header"><h3>{title}</h3>{onEdit && <button onClick={onEdit}>Edit</button>}</div>{children}</article>;
}

export function SecureShield() {
  return <div className="secure-illustration"><span className="shield-main"><ShieldCheck size={72} /></span><i><Check size={13} /></i><i><Check size={11} /></i></div>;
}

export function LoanClipboard() {
  return <div className="clipboard-illustration"><div className="clip" /><div className="paper"><b>LOAN APPLICATION</b><span><Check size={16} /> <i /></span><span><Check size={16} /> <i /></span><span><Check size={16} /> <i /></span><span><Check size={16} /> <i /></span></div><div className="big-check"><Check size={33} strokeWidth={3} /></div></div>;
}

export function SuccessGraphic() {
  return <div className="success-graphic"><i className="confetti one"/><i className="confetti two"/><i className="confetti three"/><i className="confetti four"/><div className="success-folder"><span /><div><Check size={39} strokeWidth={2.8} /></div></div></div>;
}

export function FilterButton() { return <SecondaryButton icon={Filter} className="filter-button">Filter</SecondaryButton>; }

export const Icons = { ArrowLeft, ArrowRight, BadgeCheck, Bell, CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleDollarSign, CreditCard, FileText, Home, Info, Landmark, Mail, ShieldCheck, SlidersHorizontal, Upload, User, Users, WalletCards, X, Paperclip };
