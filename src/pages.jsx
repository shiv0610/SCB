import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppShell, ApplicationTable, AuthBrandPanel, CheckField, FilterButton, FormField,
  Icons, LoanClipboard, LoanTypeCard, PageHeader, PasswordField, PrimaryButton,
  SecondaryButton, SecureShield, SelectField, StatCard, StepProgress, SuccessGraphic,
  SummaryCard, UploadDocumentRow, WizardFrame,
} from './components';
import { applications, documentTypes, loanSteps, loanTypes, personalSteps } from './data';
import { useLoan } from './state';

const { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, CircleDollarSign, CreditCard, FileText, Home, Info, Landmark, Mail, ShieldCheck, SlidersHorizontal, Upload, User, Users, WalletCards, X, Paperclip } = Icons;

function onSectionChange(updateSection, section) {
  return event => updateSection(section, { [event.target.name]: event.target.value });
}

function SocialButtons({ signup = false }) {
  return <><div className="auth-divider"><i /> <span>Or {signup ? 'sign up' : 'login'} with</span> <i /></div><div className="social-row"><button className="social-button google"><b>G</b>Google</button><span className="social-separator"/><button className="social-button facebook"><b>f</b>Facebook</button></div></>;
}

export function AuthPage({ signup = false }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ fullName: '', email: '', mobile: '', dob: '', password: '', confirmPassword: '', accepted: false });
  const update = event => setValues(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = event => { event.preventDefault(); navigate('/dashboard'); };
  return <div className={`auth-page ${signup ? 'signup-page' : 'login-page'}`}>
    <section className="auth-card">
      <AuthBrandPanel signup={signup} />
      <section className="auth-form-panel">
        <div className="auth-switch-tab"><span>{signup ? 'LOGIN' : 'LOGIN'}</span><b>{signup ? 'SIGN IN' : 'SIGN IN'}</b></div>
        <form className={`auth-form ${signup ? 'signup-form' : 'login-form'}`} onSubmit={submit}>
          <span className="auth-user-icon">{signup ? <Users size={41} /> : <User size={43} />}</span>
          <h1>{signup ? 'Create Your Account' : 'Welcome Back'}</h1>
          <p className="auth-subtitle">{signup ? 'Join SCB Loan Origination to manage your loan applications' : 'Login to continue to SCB Loan Origination'}</p>
          {signup ? <>
            <div className="signup-field-grid">
              <FormField label="Full Name" name="fullName" value={values.fullName} onChange={update} placeholder="Enter your full name" icon="user" />
              <FormField label="Email Address" name="email" value={values.email} onChange={update} placeholder="Enter your email address" icon="mail" type="email" />
              <FormField label="Mobile Number" name="mobile" value={values.mobile} onChange={update} placeholder="Enter your mobile number" icon="phone" />
              <FormField label="Date of Birth" name="dob" value={values.dob} onChange={update} placeholder="DD / MM / YYYY" icon="calendar" />
            </div>
            <PasswordField label="Create Password" name="password" value={values.password} onChange={update} placeholder="Create a strong password" />
            <PasswordField label="Confirm Password" name="confirmPassword" value={values.confirmPassword} onChange={update} placeholder="Confirm your password" />
            <CheckField checked={values.accepted} onChange={event => setValues(current => ({ ...current, accepted: event.target.checked }))}>I agree to the <a href="#terms">Terms &amp; Conditions</a> and <a href="#privacy">Privacy Policy</a></CheckField>
            <PrimaryButton type="submit" className="auth-submit auth-signup-submit">SIGN UP</PrimaryButton>
            <SocialButtons signup />
            <p className="auth-bottom">Already have an account? <button type="button" onClick={() => navigate('/login')}>Sign in</button></p>
          </> : <>
            <div className="login-fields">
              <FormField name="email" value={values.email} onChange={update} placeholder="Email" icon="mail" type="email" />
              <PasswordField name="password" value={values.password} onChange={update} placeholder="Password" label="" />
            </div>
            <div className="login-actions"><button type="button" className="forgot-link">Forgot Password?</button><PrimaryButton type="submit" className="auth-submit">LOGIN</PrimaryButton></div>
            <SocialButtons />
            <p className="auth-bottom auth-login-bottom">New to SCB? <button type="button" onClick={() => navigate('/signup')}>Sign up</button></p>
          </>}
        </form>
      </section>
    </section>
  </div>;
}

export function DashboardPage() {
  const navigate = useNavigate();
  return <AppShell active="dashboard" className="dashboard-content">
    <section className="dashboard-greeting"><h1>Good Morning, Priya <span>👋</span></h1><p>Welcome to SCB Loan Origination</p></section>
    <article className="dashboard-hero"><div><h2>Apply for a new loan</h2><strong>Fast&nbsp; • &nbsp;Simple&nbsp; • &nbsp;Secure</strong><p>Get started with your loan application in just a few minutes.</p><PrimaryButton onClick={() => navigate('/apply')}>Apply Now</PrimaryButton></div><LoanClipboard /></article>
    <section className="stats-grid"><StatCard icon={FileText} label="Applications" number="2" tint="blue" /><StatCard icon={Users} label="In Progress" number="1" tint="orange" /><StatCard icon={ShieldCheck} label="Approved" number="1" tint="green" /><StatCard icon={X} label="Rejected" number="0" tint="red" /></section>
    <section className="recent-section"><div className="section-topline"><h2>Recent Applications</h2><button onClick={() => navigate('/applications')}>View All</button></div><ApplicationTable rows={applications.slice(0, 2)} dashboard /></section>
  </AppShell>;
}

export function LoanTypePage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  const selected = loanTypes.find(type => type.name === draft.loan.loanType)?.id || 'personal';
  const selectLoan = type => updateSection('loan', { loanType: type.name });
  return <AppShell active="apply" className="loan-type-page">
    <PageHeader title="Apply for Loan" subtitle="Choose the loan type that best suits your needs" />
    <StepProgress steps={['Loan Type', 'Personal Details', 'Employment Details', 'Loan Details', 'Documents', 'Review & Submit']} active={0} />
    <div className="loan-types-grid">{loanTypes.map(type => <LoanTypeCard key={type.id} type={type} selected={type.id === selected} onClick={() => selectLoan(type)} />)}</div>
    <PrimaryButton className="continue-loan-button" onClick={() => navigate('/apply/eligibility')}>Continue</PrimaryButton>
  </AppShell>;
}

export function EligibilityPage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  const change = onSectionChange(updateSection, 'eligibility');
  const e = draft.eligibility;
  return <AppShell active="apply" className="eligibility-page"><PageHeader title="Eligibility Check" subtitle="Let's check your eligibility for Personal Loan" back="/apply" />
    <section className="eligibility-layout"><div className="eligibility-form"><div className="form-grid two"><FormField label="Full Name (as per PAN)" name="fullName" value={e.fullName} onChange={change}/><FormField label="PAN Number" name="pan" value={e.pan} onChange={change}/><FormField label="Date of Birth" name="dob" value={e.dob} onChange={change} suffix={<CalendarDays size={15} />}/><FormField label="Mobile Number" name="mobile" value={e.mobile} onChange={change}/><FormField label="Email Address" name="email" value={e.email} onChange={change}/></div><CheckField checked={e.authorised} onChange={event => updateSection('eligibility', { authorised: event.target.checked })}>I authorise Standard Chartered to check my eligibility.</CheckField></div>
      <aside className="eligibility-safe"><SecureShield /><b>100% Secure</b><p>Your data is safe with us. We<br/>use bank-grade security.</p><PrimaryButton onClick={() => navigate('/apply/personal')}>Check Eligibility</PrimaryButton></aside></section>
  </AppShell>;
}

function WizardHeader({ title, subtitle, active, complete, back }) {
  const navigate = useNavigate();
  return <><button className="wizard-back" onClick={() => navigate(back)}><ArrowLeft size={15} /> Back</button><StepProgress steps={personalSteps} active={active} completed={complete} /><PageHeader title={title} subtitle={subtitle} /></>;
}

export function PersonalPage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  const p = draft.personal; const change = onSectionChange(updateSection, 'personal');
  return <WizardFrame><div className="wizard-content personal-wizard"><WizardHeader title="Personal Information" subtitle="Please provide your basic personal details" active={0} complete={0} back="/apply/eligibility" />
    <div className="form-grid two wizard-form"><FormField label="Full Name" name="fullName" value={p.fullName} onChange={change}/><FormField label="Date of Birth" name="dob" value="15 / 08 / 1990" onChange={change} suffix={<CalendarDays size={16} />}/><FormField label="Mobile Number" name="mobile" value={p.mobile} onChange={change}/><FormField label="Email Address" name="email" value={p.email} onChange={change}/><FormField label="PAN Number" name="pan" value={p.pan} onChange={change}/><FormField label="Aadhaar Number" name="aadhaar" value={p.aadhaar} onChange={change}/><FormField label="Residential Address" name="address" value={p.address} onChange={change} textarea className="field-full" /><div className="form-grid three field-full"><FormField label="City" name="city" value={p.city} onChange={change}/><FormField label="State" name="state" value={p.state} onChange={change}/><FormField label="PIN Code" name="pin" value={p.pin} onChange={change}/></div></div>
    <div className="wizard-actions align-right"><PrimaryButton onClick={() => navigate('/apply/employment')}>Save &amp; Continue</PrimaryButton></div></div></WizardFrame>;
}

export function EmploymentPage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  const e = draft.employment; const change = onSectionChange(updateSection, 'employment');
  return <WizardFrame><div className="wizard-content employment-wizard"><WizardHeader title="Employment Information" subtitle="Tell us about your employment details" active={1} complete={1} back="/apply/personal" />
    <div className="form-grid two wizard-form"><SelectField label="Employment Type" name="type" value={e.type} onChange={change} options={['Salaried', 'Self Employed', 'Business Owner']}/><FormField label="Company Name" name="company" value={e.company} onChange={change}/><FormField label="Designation" name="designation" value={e.designation} onChange={change}/><SelectField label="Work Experience" name="experience" value={e.experience} onChange={change} options={['1 Year', '2 Years', '3 Years', '4 Years+']}/><FormField label="Monthly Income (In Hand)" name="monthlyIncome" value={e.monthlyIncome} onChange={change}/><FormField label="Annual Income (In Hand)" name="annualIncome" value={e.annualIncome} onChange={change}/><FormField label="Office Address" name="officeAddress" value={e.officeAddress} onChange={change}/><FormField label="Work Email ID" name="workEmail" value={e.workEmail} onChange={change}/></div>
    <div className="wizard-actions"><PrimaryButton onClick={() => navigate('/apply/loan-details')}>Save &amp; Continue</PrimaryButton></div></div></WizardFrame>;
}

export function LoanDetailsPage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  const l = draft.loan; const change = onSectionChange(updateSection, 'loan');
  return <AppShell active="apply" headerTitle="Apply for Loan" detailed className="loan-details-page"><PageHeader title="Loan Application" subtitle="Apply for a new loan in just a few simple steps" />
    <StepProgress steps={loanSteps} active={0}/><section className="loan-details-layout"><article className="loan-detail-card"><h2>Tell us about your loan requirement</h2><div className="form-grid two"><SelectField label="Loan Type" name="loanType" value={l.loanType} onChange={change} icon="wallet" options={loanTypes.map(item => item.name)}/><FormField label="Loan Amount" name="amount" value={l.amount} onChange={change} icon={CircleDollarSign} help="Min: ₹50,000                                                    Max: ₹25,00,000"/><SelectField label="Loan Purpose" name="purpose" value={l.purpose} onChange={change} icon="home" options={['Home Renovation', 'Travel', 'Medical Emergency', 'Wedding']}/><SelectField label="Preferred Tenure" name="tenure" value={l.tenure} onChange={change} icon="calendar" options={['12 Months', '24 Months', '36 Months', '48 Months']}/><SelectField label="How did you hear about us?" name="source" value={l.source} onChange={change} options={['', 'Social media', 'Friend or family', 'Search engine']} /></div><div className="loan-detail-footer"><aside className="important-note"><Info size={20}/><div><b>Important Note</b><p>Your selected loan details will help us tailor the application process for you.</p></div></aside><PrimaryButton icon={ArrowRight} iconRight onClick={() => navigate('/apply/documents')}>Save &amp; Continue</PrimaryButton></div></article>
      <aside className="application-summary"><h2>Application Summary</h2><dl><dt>Loan Type</dt><dd>{l.loanType}</dd><dt>Loan Amount</dt><dd>{l.amount}</dd><dt>Loan Purpose</dt><dd>{l.purpose}</dd><dt>Tenure</dt><dd>{l.tenure}</dd></dl><hr/><p className="emi-label">Estimated EMI</p><p className="emi"><strong>₹ 15,753</strong> / month <Info size={18}/></p><small>*Interest rate starting from 11.25% p.a.</small><aside className="safe-summary"><ShieldCheck size={27}/><div><b>Safe &amp; Secure</b><p>Your information is encrypted and safe with us.</p></div></aside></aside></section>
    <section className="benefits-card"><h2>Why choose Standard Chartered?</h2><div><Benefit icon={SlidersHorizontal} title="Quick Approval" text="Get approval in just 24-48 hours"/><Benefit icon={WalletCards} title="Competitive Rates" text="Lowest interest rates in the market"/><Benefit icon={CalendarDays} title="Flexible Tenure" text="Choose tenure that suits you"/><Benefit icon={FileText} title="Minimal Documentation" text="Simple process with minimal paperwork"/></div></section>
  </AppShell>;
}

function Benefit({ icon: Icon, title, text }) { return <article className="benefit"><span><Icon size={28}/></span><div><b>{title}</b><p>{text}</p></div></article>; }

export function DocumentsPage() {
  const navigate = useNavigate();
  const { draft, updateSection } = useLoan();
  return <WizardFrame><div className="wizard-content documents-wizard"><WizardHeader title="Document Upload" subtitle="Please upload the required documents" active={3} complete={3} back="/apply/loan-details" />
    <section className="upload-list">{documentTypes.map(document => <UploadDocumentRow key={document.id} document={document} uploaded={draft.documents[document.id]} onUpload={() => updateSection('documents', { [document.id]: true })}/>)}</section>
    <div className="wizard-actions split-actions"><SecondaryButton onClick={() => navigate('/apply/loan-details')}>Back</SecondaryButton><PrimaryButton onClick={() => navigate('/apply/review')}>Save &amp; Continue</PrimaryButton></div></div></WizardFrame>;
}

export function ReviewPage() {
  const navigate = useNavigate();
  const { draft } = useLoan(); const [confirmed, setConfirmed] = useState(true);
  const p = draft.personal, e = draft.employment, l = draft.loan;
  return <WizardFrame><div className="wizard-content review-wizard"><WizardHeader title="Review Application" subtitle="Please review your details before submitting" active={4} complete={4} back="/apply/documents" />
    <section className="review-cards"><SummaryCard title="Personal Information" onEdit={() => navigate('/apply/personal')}><p>{p.fullName}</p><p>{p.dob.replaceAll('-', ' / ')}</p><p>{p.mobile}</p><p>{p.email}</p><p>{p.pan}</p><p>{p.aadhaar}</p><p>{p.address}</p><p>{p.city} - {p.pin}</p><p>{p.state}</p></SummaryCard><SummaryCard title="Employment Information" onEdit={() => navigate('/apply/employment')}><p>{e.type}</p><p>{e.company}</p><p>{e.designation}</p><p>{e.experience}</p><p>{e.monthlyIncome} (Monthly)</p><p>{e.annualIncome} (Annual)</p><p>{e.officeAddress}</p><p>{e.workEmail}</p></SummaryCard><SummaryCard title="Loan Details" onEdit={() => navigate('/apply/loan-details')}><p>{l.loanType}</p><p>{l.amount}</p><p>{l.tenure}</p><p>{l.purpose}</p></SummaryCard></section>
    <CheckField checked={confirmed} onChange={event => setConfirmed(event.target.checked)} className="review-check">I confirm that the above details are correct and accurate.</CheckField><div className="wizard-actions review-actions"><SecondaryButton onClick={() => navigate('/apply/documents')}>Back</SecondaryButton><PrimaryButton className="submit-application" disabled={!confirmed} onClick={() => navigate('/apply/success')}>Submit Application</PrimaryButton></div></div></WizardFrame>;
}

export function SuccessPage() {
  const navigate = useNavigate();
  return <WizardFrame><section className="success-page"><SuccessGraphic/><h1>Application Submitted Successfully!</h1><p>Your application has been submitted successfully.</p><p>Your Application Reference Number is</p><b className="reference-number">SCBPLN20240517001</b><p>We will review your application and get back to you soon.</p><PrimaryButton onClick={() => navigate('/dashboard')}>Go to Dashboard</PrimaryButton></section></WizardFrame>;
}

export function ApplicationsPage() {
  return <AppShell active="applications" className="applications-page"><PageHeader title="My Applications" subtitle="Track the status of your loan applications"><FilterButton /></PageHeader><ApplicationTable rows={applications}/><div className="table-footer"><span>Showing 1 to 4 of 4 applications</span><div><button><ChevronLeft size={16}/></button><b>1</b><button><ChevronRight size={16}/></button></div></div></AppShell>;
}
