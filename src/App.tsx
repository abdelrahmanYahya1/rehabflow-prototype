import { useState, type ReactNode } from 'react'

type Role = 'patient' | 'doctor' | 'admin'
type IconName =
  | 'activity' | 'alert' | 'arrow' | 'bell' | 'calendar' | 'check' | 'chevron'
  | 'clock' | 'doctor' | 'edit' | 'exercise' | 'heart' | 'home' | 'library'
  | 'lock' | 'logout' | 'mail' | 'menu' | 'note' | 'patient' | 'plus'
  | 'search' | 'settings' | 'shield' | 'trend' | 'users' | 'x'

const paths: Record<IconName, ReactNode> = {
  activity: <><path d="M3 12h4l2-7 4 14 2-7h6" /></>,
  alert: <><path d="M10.3 3.2 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.2a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
  arrow: <><path d="m9 18 6-6-6-6" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  doctor: <><circle cx="12" cy="7" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2M9 14v3h6v-3" /></>,
  edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
  exercise: <><path d="M6.5 6.5h11v11h-11zM3 9v6m18-6v6M6.5 10H3m18 0h-3.5M6.5 14H3m18 0h-3.5" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
  library: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M21 3v18" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  note: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
  patient: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.2a1.7 1.7 0 0 0 1.4-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  trend: <><path d="m3 17 6-6 4 4 8-9" /><path d="M15 6h6v6" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>
}

const patientNav = [
  ['Dashboard', 'home'], ['My Rehabilitation Plan', 'note'], ["Today's Exercises", 'exercise'],
  ['Progress', 'trend'], ['Notifications', 'bell'], ['Doctor', 'doctor'], ['Profile', 'patient'],
] as [string, IconName][]
const doctorNav = [
  ['Dashboard', 'home'], ['Patients', 'users'], ['Rehabilitation Plans', 'note'],
  ['Alerts', 'alert'], ['Follow-ups', 'calendar'], ['Profile', 'doctor'],
] as [string, IconName][]
const adminNav = [['Dashboard', 'home'], ['Doctor Verification', 'shield'], ['Users', 'users'], ['Exercise Library', 'library']] as [string, IconName][]

const exercises = [
  { name: 'Heel Slides', sets: 3, reps: 10, duration: '8 min', difficulty: 'Easy', desc: 'Gently bend and straighten your knee while lying down.', done: true },
  { name: 'Straight Leg Raise', sets: 3, reps: 10, duration: '10 min', difficulty: 'Moderate', desc: 'Strengthen your quadriceps while keeping the knee straight.', done: true },
  { name: 'Seated Knee Extension', sets: 2, reps: 10, duration: '7 min', difficulty: 'Easy', desc: 'Extend the lower leg slowly from a seated position.', done: true },
  { name: 'Mini Squats', sets: 2, reps: 8, duration: '6 min', difficulty: 'Moderate', desc: 'Controlled shallow squats while holding a stable surface.', done: false },
]

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="logo"><span className="logo-mark"><Icon name="activity" size={23} /></span>{!compact && <><span>Rehab</span><b>Flow</b></>}</div>
}

function Badge({ children, tone = 'green' }: { children: ReactNode; tone?: 'green' | 'amber' | 'red' | 'blue' | 'gray' }) {
  return <span className={`badge ${tone}`}>{children}</span>
}

function Button({ children, variant = 'primary', onClick, icon, type = 'button', disabled = false }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; onClick?: () => void; icon?: IconName; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button type={type} className={`btn ${variant}`} onClick={onClick} disabled={disabled}>{icon && <Icon name={icon} size={17} />}{children}</button>
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>
}

function Metric({ icon, label, value, meta, tone = 'blue' }: { icon: IconName; label: string; value: string; meta?: string; tone?: string }) {
  return <Card className="metric"><div className={`metric-icon ${tone}`}><Icon name={icon} /></div><div><p>{label}</p><h3>{value}</h3>{meta && <small>{meta}</small>}</div></Card>
}

function Shell({ role, page, setPage, onLogout, children, alerts = 0 }: { role: Role; page: string; setPage: (p: string) => void; onLogout: () => void; children: ReactNode; alerts?: number }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const nav = role === 'patient' ? patientNav : role === 'doctor' ? doctorNav : adminNav
  const names = { patient: 'Omar Khaled', doctor: 'Dr. Lina Kareem', admin: 'Nadia Salem' }
  const subtitles = { patient: 'Patient · Phase 2', doctor: 'Physiotherapist', admin: 'System Administrator' }
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="side-head"><Logo /><button className="icon-btn mobile-only" onClick={() => setMobileOpen(false)}><Icon name="x" /></button></div>
      <div className="role-label">{role} portal</div>
      <nav>{nav.map(([label, icon]) => <button key={label} className={page === label ? 'active' : ''} onClick={() => { setPage(label); setMobileOpen(false) }}><Icon name={icon} /><span>{label}</span>{label === 'Alerts' && alerts > 0 && <em>{alerts}</em>}</button>)}</nav>
      <div className="side-disclaimer"><Icon name="shield" size={18} /><span>Clinical support platform<br /><b>Privacy protected</b></span></div>
      <button className="logout" onClick={onLogout}><Icon name="logout" /> Sign out</button>
    </aside>
    <main className="main">
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)}><Icon name="menu" /></button>
        <div className="top-spacer" />
        <button className="icon-btn notification" onClick={() => setPage(role === 'doctor' ? 'Alerts' : 'Notifications')}><Icon name="bell" />{alerts > 0 && <i />}</button>
        <div className="avatar">{names[role].split(' ').slice(-1)[0][0]}</div>
        <div className="user-meta"><b>{names[role]}</b><span>{subtitles[role]}</span></div>
        <Icon name="chevron" size={16} />
      </header>
      <div className="content">{children}</div>
    </main>
  </div>
}

function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="page-header"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>
}

function Login({ onLogin, onRegister }: { onLogin: (r: Role) => void; onRegister: (r: 'patient' | 'doctor') => void }) {
  const [role, setRole] = useState<Role>('patient')
  const [showPassword, setShowPassword] = useState(false)
  return <div className="auth-page">
    <div className="auth-brand">
      <Logo />
      <div className="brand-copy">
        <Badge tone="blue"><Icon name="shield" size={14} /> Secure clinical support</Badge>
        <h1>A stronger recovery,<br /><span>guided by your care team.</span></h1>
        <p>One connected space for ACL rehabilitation plans, daily exercise tracking, and supervised progress.</p>
        <div className="trust-row"><div className="trust-avatars"><i>OK</i><i>LK</i><i>AS</i></div><span>Supporting patients and clinicians<br /><b>through every recovery phase</b></span></div>
      </div>
      <div className="medical-note"><Icon name="heart" /><span><b>Clinical support, human decisions.</b><br />RehabFlow never replaces your qualified doctor.</span></div>
    </div>
    <div className="auth-panel">
      <div className="auth-box">
        <div className="mobile-auth-logo"><Logo /></div>
        <span className="eyebrow">Welcome back</span><h2>Sign in to RehabFlow</h2><p>Choose your portal and enter your details.</p>
        <div className="role-switch">
          {(['patient', 'doctor', 'admin'] as Role[]).map(r => <button key={r} className={role === r ? 'active' : ''} onClick={() => setRole(r)}><Icon name={r === 'patient' ? 'patient' : r === 'doctor' ? 'doctor' : 'shield'} />{r === 'doctor' ? 'Doctor' : r[0].toUpperCase() + r.slice(1)}</button>)}
        </div>
        <label>Email address<div className="input-wrap"><Icon name="mail" /><input defaultValue={role === 'patient' ? 'omar@demo.com' : role === 'doctor' ? 'lina@clinic.com' : 'admin@rehabflow.com'} /></div></label>
        <label>Password<div className="input-wrap"><Icon name="lock" /><input type={showPassword ? 'text' : 'password'} defaultValue="demo1234" /><button onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
        <div className="form-row"><label className="check"><input type="checkbox" defaultChecked /> Remember me</label><button className="link">Forgot password?</button></div>
        <Button onClick={() => onLogin(role)}>Sign in to {role === 'doctor' ? 'Doctor' : role[0].toUpperCase() + role.slice(1)} Portal <Icon name="arrow" size={17} /></Button>
        {role !== 'admin' && <p className="auth-foot">New to RehabFlow? <button className="link" onClick={() => onRegister(role)}>Create an account</button></p>}
        {role === 'admin' && <p className="auth-foot muted">Administrator accounts are managed internally.</p>}
        <div className="demo-tip">Demo mode: select any role and sign in with the pre-filled credentials.</div>
      </div>
    </div>
  </div>
}

function Registration({ role, onDone, onBack }: { role: 'patient' | 'doctor'; onDone: () => void; onBack: () => void }) {
  const [step, setStep] = useState(1)
  return <div className="form-page"><div className="form-top"><Logo /><button className="link" onClick={onBack}>Back to sign in</button></div><div className="form-card">
    <span className="eyebrow">{role} registration</span><h1>{step === 1 ? 'Create your account' : role === 'patient' ? 'Tell us about your recovery' : 'Professional verification'}</h1>
    <p>{step === 1 ? 'Start with your contact information.' : role === 'patient' ? 'This helps your care team understand your starting point.' : 'Your account will be reviewed by a system administrator.'}</p>
    <div className="steps"><span className="active">1</span><i /><span className={step === 2 ? 'active' : ''}>2</span></div>
    {step === 1 ? <div className="form-grid"><label>Full name<input placeholder="Enter full name" /></label><label>Email address<input type="email" placeholder="name@email.com" /></label><label>Phone number<input placeholder="+20 000 000 0000" /></label><label>Password<input type="password" placeholder="At least 8 characters" /></label></div> :
      role === 'patient' ? <div className="form-grid"><label>ACL injury date<input type="date" /></label><label>Surgery date <small>(if applicable)</small><input type="date" /></label><label>Current recovery stage<select defaultValue="Post-surgery"><option>Pre-surgery</option><option>Post-surgery</option><option>Returning to activity</option></select></label><label>Current pain level (0–10)<input type="range" min="0" max="10" defaultValue="3" /></label><label className="wide">Previous injuries<textarea placeholder="None, or briefly describe" /></label><label className="wide">Relevant conditions / daily activity difficulty<textarea placeholder="Briefly describe anything your doctor should know" /></label></div> :
      <div className="form-grid"><label>Professional registration number<input placeholder="Registration number" /></label><label>Specialty<select><option>Physiotherapy</option><option>Orthopedic Surgery</option><option>Sports Medicine</option></select></label><label>Clinic / hospital<input placeholder="Organization" /></label><label>Years of experience<input type="number" placeholder="8" /></label></div>}
    {step === 2 && <label className="consent"><input type="checkbox" defaultChecked /><span>I consent to the secure processing of health data for rehabilitation care. This system provides clinical support and does not replace a qualified doctor.</span></label>}
    <div className="form-actions">{step === 2 && <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>}<Button onClick={() => step === 1 ? setStep(2) : onDone()}>{step === 1 ? 'Continue' : role === 'patient' ? 'Complete registration' : 'Submit for review'}</Button></div>
  </div></div>
}

function PainScale({ value, setValue }: { value: number; setValue: (v: number) => void }) {
  return <div className="pain-scale">{Array.from({ length: 11 }, (_, i) => <button key={i} className={`${value === i ? 'active' : ''} ${i >= 7 ? 'high' : ''}`} onClick={() => setValue(i)}>{i}</button>)}<div className="scale-labels"><span>No pain</span><span>Moderate</span><span>Severe pain</span></div></div>
}

function PatientPortal({ onLogout, planSent, completed, setCompleted, highPain, setHighPain }: { onLogout: () => void; planSent: boolean; completed: boolean; setCompleted: (v: boolean) => void; highPain: boolean; setHighPain: (v: boolean) => void }) {
  const [page, setPage] = useState('Dashboard')
  const [session, setSession] = useState<'none' | 'before' | 'active' | 'after' | 'result'>('none')
  const [painBefore, setPainBefore] = useState(3)
  const [painAfter, setPainAfter] = useState(3)
  const count = completed ? 4 : 3
  const openSession = () => { setSession('before'); setPage("Today's Exercises") }
  let body: ReactNode
  if (page === 'Dashboard') body = <PatientDashboard setPage={setPage} count={count} planSent={planSent} />
  else if (page === "Today's Exercises") body = session !== 'none' ? <ExerciseSession state={session} setState={setSession} before={painBefore} setBefore={setPainBefore} after={painAfter} setAfter={setPainAfter} finish={() => { setCompleted(true); if (painAfter >= 7) setHighPain(true); setSession('result') }} /> : <TodayExercises completed={completed} onStart={openSession} />
  else if (page === 'My Rehabilitation Plan') body = <PatientPlan onStart={openSession} planSent={planSent} />
  else if (page === 'Progress') body = <Progress completed={completed} />
  else if (page === 'Notifications') body = <Notifications highPain={highPain} planSent={planSent} />
  else if (page === 'Doctor') body = <DoctorContact />
  else body = <Profile />
  return <Shell role="patient" page={page} setPage={setPage} onLogout={onLogout} alerts={planSent ? 2 : 1}>{body}</Shell>
}

function PatientDashboard({ setPage, count, planSent }: { setPage: (p: string) => void; count: number; planSent: boolean }) {
  return <><PageHeader eyebrow="Monday, 11 December" title="Good morning, Omar" subtitle="Here’s your rehabilitation overview for today." action={<Button variant="secondary" onClick={() => setPage("Today's Exercises")} icon="exercise">Continue exercises</Button>} />
    {planSent && <div className="success-banner"><Icon name="check" /><div><b>Your rehabilitation plan was updated</b><span>Dr. Lina adjusted your Mini Squats to 3 sets × 8 reps.</span></div><button onClick={() => setPage('My Rehabilitation Plan')}>Review plan <Icon name="arrow" size={16} /></button></div>}
    <div className="phase-card"><div><span>Current recovery phase</span><h2>Phase 2 · Strength & control</h2><p>Week 5 of 8 · Your plan is supervised by Dr. Lina Kareem</p></div><div className="phase-ring"><b>62%</b><small>Phase progress</small></div></div>
    <div className="metric-grid four"><Metric icon="exercise" label="Today's exercises" value={`${count} of 4`} meta={count === 4 ? 'All completed' : '1 remaining'} tone="teal" /><Metric icon="trend" label="Weekly adherence" value={count === 4 ? '89%' : '85%'} meta="+5% from last week" tone="blue" /><Metric icon="heart" label="Current pain" value="3 / 10" meta="Mild · last reported" tone="rose" /><Metric icon="calendar" label="Next follow-up" value="15 Dec" meta="In 4 days · 10:30 AM" tone="amber" /></div>
    <div className="dashboard-grid"><Card><div className="card-head"><div><h3>Today's plan</h3><p>{count} of 4 exercises completed</p></div><button className="link" onClick={() => setPage("Today's Exercises")}>View all</button></div><div className="mini-plan">{exercises.map((e, i) => <div key={e.name} className={i < count ? 'done' : ''}><span>{i < count ? <Icon name="check" size={15} /> : i + 1}</span><div><b>{e.name}</b><small>{e.sets} sets × {e.reps} reps · {e.duration}</small></div>{i === 3 && count < 4 && <Button onClick={() => setPage("Today's Exercises")}>Start</Button>}</div>)}</div></Card>
      <div className="stack"><Card><div className="card-head"><h3>Latest doctor note</h3><Badge tone="blue">New</Badge></div><p className="quote">“Great consistency this week. Keep movements slow and controlled. Stop if pain rises above 6.”</p><div className="doctor-sign"><div className="avatar">L</div><span><b>Dr. Lina Kareem</b><small>Yesterday · 4:35 PM</small></span></div></Card><Card className="followup"><Icon name="calendar" /><div><small>Upcoming appointment</small><b>Friday, 15 December</b><span>10:30 AM · Nile Care Clinic</span></div><Icon name="arrow" /></Card></div></div>
  </>
}

function TodayExercises({ completed, onStart }: { completed: boolean; onStart: () => void }) {
  const done = completed ? 4 : 3
  return <><PageHeader title="Today's exercises" subtitle="Monday, 11 December · Phase 2 program" action={<div className="day-progress"><b>{done}/4</b><span>completed</span></div>} />
    <div className="daily-summary"><div><Icon name="clock" /><span><b>{completed ? '31' : '25'} minutes</b> total activity</span></div><div className="bar"><i style={{ width: `${done * 25}%` }} /></div><span>{done * 25}%</span></div>
    <div className="exercise-list">{exercises.map((e, i) => { const isDone = i < done; return <Card className={`exercise-row ${isDone ? 'completed' : ''}`} key={e.name}><div className="exercise-thumb"><div className="body-figure"><Icon name="activity" size={32} /></div>{isDone && <span><Icon name="check" /></span>}</div><div className="exercise-copy"><div><Badge tone={e.difficulty === 'Easy' ? 'green' : 'blue'}>{e.difficulty}</Badge>{i === 3 && <Badge tone="gray">Strength</Badge>}</div><h3>{e.name}</h3><p>{e.desc}</p><div className="exercise-meta"><span><b>{e.sets}</b> sets</span><i /><span><b>{e.reps}</b> reps</span><i /><span><Icon name="clock" size={15} /> {e.duration}</span></div></div><div className="exercise-action">{isDone ? <><Badge tone="green"><Icon name="check" size={13} /> Completed</Badge><small>{i === 0 ? '9:10 AM' : i === 1 ? '9:24 AM' : i === 2 ? '5:10 PM' : 'Just now'}</small></> : <Button onClick={onStart}>Start exercise <Icon name="arrow" size={16} /></Button>}</div></Card>})}</div>
    <div className="safety-tip"><Icon name="shield" /><div><b>Exercise safely</b><p>Move slowly, follow your doctor’s instructions, and stop immediately if you feel sharp or severe pain.</p></div></div>
  </>
}

function ExerciseSession({ state, setState, before, setBefore, after, setAfter, finish }: { state: string; setState: (s: 'none' | 'before' | 'active' | 'after' | 'result') => void; before: number; setBefore: (v: number) => void; after: number; setAfter: (v: number) => void; finish: () => void }) {
  if (state === 'result') return <div className="session-result"><div className="result-check"><Icon name="check" size={38} /></div><span className="eyebrow">Session recorded</span><h1>Well done, Omar!</h1><p>You completed Mini Squats and your progress has been updated.</p><Card><div><span>Exercise</span><b>Mini Squats</b></div><div><span>Completed</span><b>2 sets × 8 reps</b></div><div><span>Pain change</span><b>{before} → {after} / 10</b></div><div><span>Duration</span><b>6 minutes</b></div></Card>{after >= 7 && <div className="danger-banner"><Icon name="alert" /><div><b>Please stop exercising and contact your doctor.</b><span>Dr. Lina has been notified about your high pain report.</span></div></div>}<div className="result-actions"><Button onClick={() => setState('none')}>Back to today's plan</Button><Button variant="secondary">View progress</Button></div></div>
  if (state === 'active') return <div className="active-session"><div className="session-top"><button onClick={() => setState('none')}><Icon name="x" /></button><span>Exercise 4 of 4</span><Badge tone="green">In progress</Badge></div><div className="video-panel"><div className="video-figure"><Icon name="activity" size={64} /><span>Guided exercise video</span></div><div className="video-timer">00:42</div></div><div className="session-info"><span>Mini Squats</span><h1>Set 2 of 2</h1><div className="rep-count"><b>6</b><span>of 8 reps</span></div><div className="rep-dots">{Array.from({ length: 8 }, (_, i) => <i key={i} className={i < 6 ? 'done' : ''} />)}</div><p>Keep your knees aligned with your toes and move slowly.</p><Button onClick={() => setState('after')}>Finish set</Button></div></div>
  return <><PageHeader title="Mini Squats" subtitle="Phase 2 · Strength and control" action={<button className="icon-btn" onClick={() => setState('none')}><Icon name="x" /></button>} />
    <div className="session-layout"><Card className="session-video"><div className="video-figure"><Icon name="activity" size={56} /><span>Exercise demonstration</span><button><span>▶</span></button></div><h3>How to perform</h3><ol><li>Stand holding a stable support.</li><li>Bend your knees slightly, keeping your back straight.</li><li>Hold for 2 seconds, then return slowly.</li></ol></Card>
      <Card className="pain-card">{state === 'before' ? <><span className="step-label">Step 1 of 2 · Before exercise</span><h2>How is your knee pain right now?</h2><p>Select the number that best describes your current pain.</p><PainScale value={before} setValue={setBefore} /><div className="prescription"><span><b>2 sets</b><small>Prescription</small></span><span><b>8 reps</b><small>Per set</small></span><span><b>60 sec</b><small>Rest</small></span></div><Button onClick={() => before >= 7 ? setState('after') : setState('active')}>Start exercise</Button></> :
        <><span className="step-label">Session complete · Final check-in</span><h2>How is your knee pain after the exercise?</h2><p>Your report helps your doctor monitor your recovery safely.</p><PainScale value={after} setValue={setAfter} />{after >= 7 && <div className="danger-banner"><Icon name="alert" /><div><b>Please stop and contact your doctor.</b><span>Submitting will send a high-pain alert to Dr. Lina.</span></div></div>}<label>How did the exercise feel?<select defaultValue="Manageable"><option>Easy</option><option>Manageable</option><option>Difficult</option><option>Could not complete</option></select></label><label>Optional note<textarea placeholder="Tell your doctor anything you noticed..." /></label><Button onClick={finish}>Submit session</Button></>}</Card></div>
  </>
}

function PatientPlan({ onStart, planSent }: { onStart: () => void; planSent: boolean }) {
  return <><PageHeader title="My rehabilitation plan" subtitle="Created and supervised by Dr. Lina Kareem" action={<Badge tone="green"><Icon name="check" size={14} /> Active plan</Badge>} />
    <div className="plan-hero"><div><span>Current phase</span><h2>Phase 2 · Strength & control</h2><p>Build knee strength, improve control, and maintain full extension.</p></div><div><small>Started</small><b>20 November</b><small>Review date</small><b>15 December</b></div></div>
    <div className="instruction"><Icon name="note" /><div><b>Doctor instructions</b><p>Complete these exercises 5 days per week. Keep all movements controlled and do not push through sharp pain. Use a stable support for squats.</p></div></div>
    <div className="section-head"><div><h2>Exercise program</h2><p>{planSent ? '4 exercises · Updated today' : '4 exercises · Last updated 6 December'}</p></div></div>
    <div className="plan-grid">{exercises.map((e, i) => <Card key={e.name} className="plan-exercise"><div className="plan-thumb"><Icon name="activity" size={36} /><button>▶</button></div><Badge tone={e.difficulty === 'Easy' ? 'green' : 'blue'}>{e.difficulty}</Badge><h3>{e.name}</h3><p>{e.desc}</p><div className="plan-prescription"><span><small>Sets</small><b>{i === 3 && planSent ? 3 : e.sets}</b></span><span><small>Reps</small><b>{e.reps}</b></span><span><small>Frequency</small><b>5× / week</b></span></div><Button variant="secondary" onClick={i === 3 ? onStart : undefined}>View exercise</Button></Card>)}</div>
  </>
}

function Progress({ completed }: { completed: boolean }) {
  const points = '0,72 48,60 96,65 144,44 192,50 240,32 288,38 336,22'
  return <><PageHeader title="Your progress" subtitle="A simple view of your recovery activity and trends." action={<select className="period"><option>Last 4 weeks</option><option>Last 8 weeks</option></select>} />
    <div className="metric-grid four"><Metric icon="trend" label="Adherence" value={completed ? '89%' : '85%'} meta="+5% this week" tone="teal" /><Metric icon="heart" label="Average pain" value="3.2 / 10" meta="-1.1 since last week" tone="rose" /><Metric icon="exercise" label="Sessions done" value={completed ? '18' : '17'} meta="of 20 prescribed" tone="blue" /><Metric icon="activity" label="Knee flexion" value="112°" meta="+8° since assessment" tone="amber" /></div>
    <div className="chart-grid"><Card><div className="card-head"><div><h3>Pain trend</h3><p>Daily pain reports · lower is better</p></div><Badge tone="green">Improving</Badge></div><div className="line-chart"><div className="y-labels"><span>10</span><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span></div><svg viewBox="0 0 336 90" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2b7a78" stopOpacity=".22" /><stop offset="1" stopColor="#2b7a78" stopOpacity="0" /></linearGradient></defs><path d={`M${points} L336,90 L0,90Z`} fill="url(#fill)" /><polyline points={points} fill="none" stroke="#287d78" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="x-labels"><span>Nov 20</span><span>Nov 27</span><span>Dec 4</span><span>Today</span></div></div></Card><Card><div className="card-head"><div><h3>Weekly adherence</h3><p>Completed exercise sessions</p></div></div><div className="bar-chart">{[68, 76, 82, completed ? 89 : 85].map((n, i) => <div key={n}><span>{n}%</span><i style={{ height: `${n}%` }} /><small>Week {i + 1}</small></div>)}</div></Card></div>
    <Card><div className="card-head"><div><h3>Recent exercise history</h3><p>Your latest recorded sessions</p></div></div><div className="history-table"><div className="table-head"><span>Date</span><span>Exercise</span><span>Completion</span><span>Pain</span><span>Status</span></div>{[['11 Dec', 'Seated Knee Extension', '2 × 10 reps', '3 → 3'], ['11 Dec', 'Straight Leg Raise', '3 × 10 reps', '3 → 3'], ['10 Dec', 'Mini Squats', '2 × 8 reps', '3 → 4'], ['9 Dec', 'Heel Slides', '3 × 10 reps', '4 → 3']].map(r => <div key={r.join()}>{r.map(x => <span key={x}>{x}</span>)}<span><Badge tone="green">Completed</Badge></span></div>)}</div></Card>
  </>
}

function Notifications({ highPain, planSent }: { highPain: boolean; planSent: boolean }) {
  const items = [
    ...(highPain ? [{ icon: 'alert' as IconName, title: 'Your doctor has been notified', text: 'You reported high pain during Mini Squats. Please stop and wait for guidance.', time: 'Just now', tone: 'red' }] : []),
    ...(planSent ? [{ icon: 'note' as IconName, title: 'Your plan has been updated', text: 'Dr. Lina modified your Mini Squats prescription.', time: '10 min ago', tone: 'blue' }] : []),
    { icon: 'exercise' as IconName, title: 'Time for your exercises', text: 'You have 4 exercises scheduled for today.', time: '8:00 AM', tone: 'teal' },
    { icon: 'calendar' as IconName, title: 'Follow-up reminder', text: 'Your appointment with Dr. Lina is on 15 December at 10:30 AM.', time: 'Yesterday', tone: 'amber' },
    { icon: 'note' as IconName, title: 'New note from Dr. Lina', text: 'Great consistency this week. Keep movements slow and controlled.', time: 'Yesterday', tone: 'blue' },
  ]
  return <><PageHeader title="Notifications" subtitle="Updates from your care team and rehabilitation plan." action={<button className="link">Mark all as read</button>} /><Card className="notification-list">{items.map((n, i) => <div key={n.title} className={i < 2 ? 'unread' : ''}><span className={`notif-icon ${n.tone}`}><Icon name={n.icon} /></span><div><h3>{n.title}</h3><p>{n.text}</p><small>{n.time}</small></div>{i < 2 && <i />}</div>)}</Card></>
}

function DoctorContact() {
  return <><PageHeader title="Your doctor" subtitle="Contact your care team or view upcoming follow-ups." /><div className="contact-grid"><Card className="doctor-profile"><div className="big-avatar">LK</div><Badge tone="green">Available</Badge><h2>Dr. Lina Kareem</h2><p>Senior Physiotherapist · ACL Rehabilitation</p><div className="profile-facts"><span><b>12 years</b><small>Experience</small></span><span><b>240+</b><small>Patients</small></span></div><Button icon="mail">Send a message</Button></Card><Card><h3>Next follow-up</h3><div className="appointment-date"><b>15</b><span>December<br /><small>Friday · 10:30 AM</small></span></div><div className="clinic"><Icon name="home" /><span><b>Nile Care Clinic</b><small>Orthopedic Rehabilitation, Room 204</small></span></div><div className="safety-tip"><Icon name="alert" /><div><b>Need urgent help?</b><p>For severe pain or a medical emergency, contact your local emergency service.</p></div></div></Card></div></>
}

function Profile() {
  return <><PageHeader title="Profile & medical history" subtitle="Your personal and recovery information." action={<Button variant="secondary" icon="edit">Edit information</Button>} /><Card><div className="profile-header"><div className="big-avatar">OK</div><div><h2>Omar Khaled</h2><p>Patient since 18 November 2023</p></div><Badge tone="green">Active</Badge></div><div className="details-grid"><div><small>ACL injury date</small><b>2 October 2023</b></div><div><small>Surgery date</small><b>30 October 2023</b></div><div><small>Current stage</small><b>Post-surgery · Phase 2</b></div><div><small>Assigned doctor</small><b>Dr. Lina Kareem</b></div><div><small>Previous injuries</small><b>No previous knee injuries</b></div><div><small>Relevant conditions</small><b>None reported</b></div></div></Card><div className="privacy-box"><Icon name="lock" /><div><b>Your medical data is private</b><p>Only you and your assigned clinical team can access this information.</p></div></div></>
}

function DoctorPortal({ onLogout, planSent, setPlanSent, highPain }: { onLogout: () => void; planSent: boolean; setPlanSent: (v: boolean) => void; highPain: boolean }) {
  const [page, setPage] = useState('Dashboard')
  const [patientTab, setPatientTab] = useState('Overview')
  const [editingPlan, setEditingPlan] = useState(false)
  const [noteAdded, setNoteAdded] = useState(false)
  const openPatient = (tab = 'Overview') => { setPatientTab(tab); setPage('Patient Profile') }
  let body: ReactNode
  if (page === 'Dashboard') body = <DoctorDashboard openPatient={openPatient} setPage={setPage} highPain={highPain} />
  else if (page === 'Patients') body = <PatientList openPatient={openPatient} highPain={highPain} />
  else if (page === 'Patient Profile') body = <ClinicalProfile tab={patientTab} setTab={setPatientTab} editPlan={() => setEditingPlan(true)} noteAdded={noteAdded} setNoteAdded={setNoteAdded} highPain={highPain} />
  else if (page === 'Rehabilitation Plans') body = <Plans openPatient={() => openPatient('Plan')} editPlan={() => setEditingPlan(true)} />
  else if (page === 'Alerts') body = <AlertCenter highPain={highPain} openPatient={openPatient} editPlan={() => setEditingPlan(true)} />
  else if (page === 'Follow-ups') body = <Followups />
  else body = <Profile />
  return <Shell role="doctor" page={page === 'Patient Profile' ? 'Patients' : page} setPage={setPage} onLogout={onLogout} alerts={highPain ? 3 : 2}>{body}{editingPlan && <PlanModal close={() => setEditingPlan(false)} send={() => { setPlanSent(true); setEditingPlan(false) }} sent={planSent} />}</Shell>
}

function DoctorDashboard({ openPatient, setPage, highPain }: { openPatient: (t?: string) => void; setPage: (p: string) => void; highPain: boolean }) {
  return <><PageHeader eyebrow="Monday, 11 December" title="Good morning, Dr. Lina" subtitle="Here’s what needs your attention today." action={<Button icon="plus">Invite patient</Button>} />
    <div className="metric-grid three"><Metric icon="users" label="Assigned patients" value="12" meta="10 active plans" tone="blue" /><Metric icon="alert" label="Require attention" value={highPain ? '3' : '2'} meta={highPain ? '1 new high-pain alert' : '2 low-adherence patients'} tone="rose" /><Metric icon="calendar" label="Upcoming follow-ups" value="4" meta="Next: today at 2:00 PM" tone="amber" /></div>
    <div className="dashboard-grid doctor-dash"><Card><div className="card-head"><div><h3>Patients requiring attention</h3><p>Prioritized by alerts and recent activity</p></div><button className="link" onClick={() => setPage('Alerts')}>View alerts</button></div><div className="attention-list">{highPain && <div><div className="avatar">O</div><div><b>Omar Khaled</b><span>Phase 2 · Reported pain 8/10</span></div><Badge tone="red">High pain</Badge><button onClick={() => openPatient('Progress')}><Icon name="arrow" /></button></div>}<div><div className="avatar purple">M</div><div><b>Mariam Adel</b><span>Phase 1 · 3 missed sessions</span></div><Badge tone="amber">Low adherence</Badge><button><Icon name="arrow" /></button></div><div><div className="avatar green">Y</div><div><b>Youssef Tarek</b><span>Phase 3 · Follow-up overdue</span></div><Badge tone="amber">Follow-up</Badge><button><Icon name="arrow" /></button></div></div></Card>
      <Card><div className="card-head"><div><h3>Today’s follow-ups</h3><p>4 appointments</p></div><Icon name="calendar" /></div><div className="appointments">{[['10:30', 'Omar Khaled', 'Progress review'], ['12:00', 'Salma Fathy', 'Initial assessment'], ['2:00', 'Karim Nabil', 'Phase review'], ['4:30', 'Mariam Adel', 'Pain follow-up']].map((a, i) => <div key={a[0]}><time>{a[0]}<small>{i < 2 ? 'AM' : 'PM'}</small></time><i /><span><b>{a[1]}</b><small>{a[2]}</small></span></div>)}</div></Card></div>
    <Card><div className="card-head"><div><h3>Recent patient activity</h3><p>Latest updates across your caseload</p></div><button className="link" onClick={() => setPage('Patients')}>View all patients</button></div><div className="activity-list">{[['check', 'Omar Khaled', 'completed 3 of 4 exercises', '18 min ago'], ['heart', 'Mariam Adel', 'reported pain level 6/10', '42 min ago'], ['activity', 'Karim Nabil', 'ROM updated to 118°', '1 hr ago'], ['note', 'Salma Fathy', 'completed medical history', '2 hrs ago']].map(a => <div key={a[1]}><span><Icon name={a[0] as IconName} /></span><p><b>{a[1]}</b> {a[2]}</p><small>{a[3]}</small></div>)}</div></Card>
  </>
}

function PatientList({ openPatient, highPain }: { openPatient: () => void; highPain: boolean }) {
  const rows = [
    ['Omar Khaled', 'Phase 2', highPain ? '8 / 10' : '3 / 10', '85%', '18 min ago', highPain ? 'High pain' : 'None', '15 Dec'],
    ['Mariam Adel', 'Phase 1', '6 / 10', '52%', '42 min ago', 'Low adherence', '11 Dec'],
    ['Karim Nabil', 'Phase 3', '2 / 10', '92%', '1 hr ago', 'None', '14 Dec'],
    ['Salma Fathy', 'Assessment', '4 / 10', '—', '2 hrs ago', 'New patient', '12 Dec'],
    ['Youssef Tarek', 'Phase 3', '3 / 10', '78%', 'Yesterday', 'Follow-up due', 'Overdue'],
  ]
  return <><PageHeader title="Patients" subtitle="Monitor and manage your assigned patients." action={<Button icon="plus">Invite patient</Button>} /><div className="toolbar"><div className="search"><Icon name="search" /><input placeholder="Search patients..." /></div><select><option>All phases</option><option>Phase 1</option><option>Phase 2</option></select><select><option>All statuses</option><option>Requires attention</option><option>On track</option></select></div><Card className="data-card"><div className="patient-table"><div className="table-head"><span>Patient</span><span>Recovery phase</span><span>Pain</span><span>Adherence</span><span>Last activity</span><span>Alerts</span><span>Next follow-up</span><span /></div>{rows.map((r, ri) => <div key={r[0]} onClick={ri === 0 ? openPatient : undefined}><span className="patient-cell"><i>{r[0].split(' ').map(x => x[0]).join('')}</i><b>{r[0]}</b></span>{r.slice(1).map((x, i) => <span key={x + i}>{i === 4 ? <Badge tone={x === 'None' ? 'green' : x === 'High pain' ? 'red' : 'amber'}>{x}</Badge> : x}</span>)}<span><Icon name="arrow" /></span></div>)}</div></Card></>
}

const clinicalTabs = ['Overview', 'Medical History', 'Assessment', 'Plan', 'Progress', 'Notes']
function ClinicalProfile({ tab, setTab, editPlan, noteAdded, setNoteAdded, highPain }: { tab: string; setTab: (t: string) => void; editPlan: () => void; noteAdded: boolean; setNoteAdded: (v: boolean) => void; highPain: boolean }) {
  return <><button className="back-link" onClick={() => history.back()}><Icon name="arrow" /> Back to patients</button><div className="patient-banner"><div className="big-avatar">OK</div><div><div><h1>Omar Khaled</h1><Badge tone="green">Active</Badge></div><p>29 years · Left ACL reconstruction · 6 weeks post-op</p></div><div className="patient-quick"><span><small>Current phase</small><b>Phase 2</b></span><span><small>Adherence</small><b>85%</b></span><span><small>Latest pain</small><b className={highPain ? 'text-red' : ''}>{highPain ? '8 / 10' : '3 / 10'}</b></span><Button variant="secondary" icon="calendar">Follow-up</Button></div></div>
    <div className="tabs">{clinicalTabs.map(t => <button className={tab === t ? 'active' : ''} onClick={() => setTab(t)} key={t}>{t}</button>)}</div>
    {tab === 'Overview' && <ClinicalOverview highPain={highPain} setTab={setTab} />}
    {tab === 'Medical History' && <MedicalHistory />}
    {tab === 'Assessment' && <Assessment />}
    {tab === 'Plan' && <PlanOverview editPlan={editPlan} />}
    {tab === 'Progress' && <DoctorProgress highPain={highPain} />}
    {tab === 'Notes' && <DoctorNotes added={noteAdded} setAdded={setNoteAdded} />}
  </>
}

function ClinicalOverview({ highPain, setTab }: { highPain: boolean; setTab: (t: string) => void }) {
  return <div className="clinical-grid"><div className="stack"><Card><div className="card-head"><h3>Clinical summary</h3><button className="link" onClick={() => setTab('Assessment')}>View assessment</button></div><div className="clinical-summary"><div><small>Surgery</small><b>ACL reconstruction (hamstring graft)</b></div><div><small>Range of motion</small><b>0–112° flexion</b></div><div><small>Stability</small><b>Stable · Lachman negative</b></div><div><small>Restrictions</small><b>No impact or pivoting activities</b></div></div></Card><Card><div className="card-head"><h3>Recovery overview</h3><Badge tone="green">On track</Badge></div><div className="metric-grid mini"><div><span>Pain average</span><b>3.2</b><small>/ 10</small></div><div><span>Adherence</span><b>85</b><small>%</small></div><div><span>ROM gain</span><b>+18</b><small>degrees</small></div></div><div className="micro-chart">{[40, 55, 48, 65, 72, 78, 85].map((n, i) => <i key={i} style={{ height: `${n}%` }} />)}</div></Card></div><div className="stack">{highPain && <div className="danger-banner"><Icon name="alert" /><div><b>High pain alert · Today</b><span>Patient reported pain 8/10 after Mini Squats.</span><button className="link" onClick={() => setTab('Progress')}>Review session</button></div></div>}<Card><div className="card-head"><h3>Current plan</h3><button className="link" onClick={() => setTab('Plan')}>Open plan</button></div><div className="current-plan"><span>Phase 2 · Strength & control</span><b>4 exercises · 5 days/week</b><small>Last modified 6 December</small><div className="bar"><i style={{ width: '62%' }} /></div></div></Card><Card><div className="card-head"><h3>Next follow-up</h3><Badge tone="blue">4 days</Badge></div><div className="appointment-date"><b>15</b><span>December 2023<br /><small>Friday · 10:30 AM</small></span></div><Button variant="secondary" icon="edit">Edit appointment</Button></Card></div></div>
}

function MedicalHistory() {
  return <><div className="source-label patient-source"><Icon name="patient" /><div><b>Patient-reported information</b><span>Submitted by Omar on 18 November 2023</span></div></div><Card><div className="details-grid medical"><div><small>ACL injury date</small><b>2 October 2023</b></div><div><small>Surgery date</small><b>30 October 2023</b></div><div><small>Current recovery stage</small><b>Post-surgery rehabilitation</b></div><div><small>Initial pain level</small><b>6 / 10</b></div><div><small>Previous injuries</small><b>No previous knee injuries</b></div><div><small>Relevant medical conditions</small><b>None reported</b></div><div className="wide"><small>Difficulty with daily activities</small><b>Stairs, prolonged standing, and getting in/out of a car.</b></div></div></Card></>
}

function Assessment() {
  const [saved, setSaved] = useState(false)
  return <><div className="source-label doctor-source"><Icon name="doctor" /><div><b>Doctor clinical assessment</b><span>Clinical observations entered by the assigned practitioner</span></div><Badge tone={saved ? 'green' : 'gray'}>{saved ? 'Saved' : 'Draft'}</Badge></div><Card className="assessment-form"><div className="form-grid"><label>Range of motion (ROM)<div className="input-suffix"><input defaultValue="112" /><span>degrees</span></div></label><label>Swelling<select defaultValue="Mild"><option>None</option><option>Mild</option><option>Moderate</option><option>Severe</option></select></label><label>Stability<select defaultValue="Stable"><option>Stable</option><option>Mild laxity</option><option>Unstable</option></select></label><label>Surgery type<input defaultValue="ACL reconstruction – hamstring graft" /></label><label>Surgery date<input type="date" defaultValue="2023-10-30" /></label><label>Weight-bearing status<select><option>Full weight-bearing</option><option>Partial weight-bearing</option></select></label><label className="wide">Patient restrictions<textarea defaultValue="No running, jumping, pivoting, or deep squats. Avoid movements that cause pain above 6/10." /></label><label className="wide">Clinical notes<textarea defaultValue="Good quadriceps activation. Mild swelling remains. Extension is full; flexion improving as expected. Continue Phase 2 strengthening." /></label></div><div className="form-actions"><Button variant="secondary">Save draft</Button><Button onClick={() => setSaved(true)} icon="check">Save assessment</Button></div></Card></>
}

function PlanOverview({ editPlan }: { editPlan: () => void }) {
  return <><div className="plan-status"><div><Badge tone="green">Active plan</Badge><h2>Phase 2 · Strength & control</h2><p>Started 20 November · Review 15 December</p></div><Button onClick={editPlan} icon="edit">Modify plan</Button></div><Card><div className="card-head"><div><h3>Prescribed exercises</h3><p>4 exercises · 5 days per week</p></div></div><div className="plan-table"><div className="table-head"><span>Exercise</span><span>Difficulty</span><span>Sets × reps</span><span>Duration</span><span>Frequency</span></div>{exercises.map(e => <div key={e.name}><span><i><Icon name="exercise" /></i><b>{e.name}</b></span><span><Badge tone={e.difficulty === 'Easy' ? 'green' : 'blue'}>{e.difficulty}</Badge></span><span>{e.sets} × {e.reps}</span><span>{e.duration}</span><span>5× / week</span></div>)}</div></Card><Card className="history-card"><h3>Modification history</h3><div><i /><span><b>Dr. Lina changed Mini Squats from 2×8 to 3×8</b><small>Today · 9:45 AM</small></span></div><div><i /><span><b>Heel Slides frequency changed to 5× / week</b><small>6 December · 3:20 PM</small></span></div><div><i /><span><b>Phase 2 plan created and sent to patient</b><small>20 November · 11:10 AM</small></span></div></Card></>
}

function DoctorProgress({ highPain }: { highPain: boolean }) {
  return <><div className="metric-grid four"><Metric icon="trend" label="Adherence" value="85%" meta="+5% this week" tone="teal" /><Metric icon="heart" label="Latest pain" value={highPain ? '8 / 10' : '3 / 10'} meta={highPain ? 'Requires review' : 'Stable'} tone="rose" /><Metric icon="exercise" label="Sessions" value="17 / 20" meta="Last 4 weeks" tone="blue" /><Metric icon="activity" label="Current ROM" value="112°" meta="Previous: 104°" tone="amber" /></div><div className="chart-grid"><Card><div className="card-head"><h3>Pain history</h3><Badge tone={highPain ? 'red' : 'green'}>{highPain ? 'New spike' : 'Improving'}</Badge></div><div className="line-chart compact"><svg viewBox="0 0 336 90" preserveAspectRatio="none"><polyline points={highPain ? '0,60 48,58 96,65 144,48 192,52 240,45 288,50 336,12' : '0,45 48,52 96,48 144,60 192,55 240,68 288,65 336,72'} fill="none" stroke={highPain ? '#dc4c4c' : '#287d78'} strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg></div></Card><Card><div className="card-head"><h3>ROM progression</h3><Badge tone="blue">+8°</Badge></div><div className="rom-compare"><div><span>20 Nov</span><b>94°</b></div><Icon name="arrow" /><div><span>4 Dec</span><b>104°</b></div><Icon name="arrow" /><div className="current"><span>Today</span><b>112°</b></div></div></Card></div><Card><div className="card-head"><h3>Exercise history</h3><button className="link">Export list</button></div><div className="history-table"><div className="table-head"><span>Date</span><span>Exercise</span><span>Completion</span><span>Pain before → after</span><span>Status</span></div>{[['Today', 'Mini Squats', '2 × 8 reps', highPain ? '3 → 8' : '3 → 4'], ['Today', 'Heel Slides', '3 × 10 reps', '3 → 3'], ['10 Dec', 'Straight Leg Raise', '3 × 10 reps', '4 → 3']].map((r, i) => <div key={r.join()}>{r.map((x, j) => <span className={i === 0 && highPain && j === 3 ? 'text-red' : ''} key={x}>{x}</span>)}<span><Badge tone={i === 0 && highPain ? 'red' : 'green'}>{i === 0 && highPain ? 'High pain' : 'Completed'}</Badge></span></div>)}</div></Card></>
}

function DoctorNotes({ added, setAdded }: { added: boolean; setAdded: (v: boolean) => void }) {
  const [text, setText] = useState('')
  return <div className="notes-layout"><Card><h3>Add clinical note</h3><p>Notes are visible to the patient unless marked private.</p><textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write your clinical note..." /><label className="check"><input type="checkbox" /> Private clinical note</label><Button onClick={() => { if (text) { setAdded(true); setText('') } }} icon="plus">Add note</Button></Card><Card><h3>Note history</h3>{added && <div className="note-item new"><Badge tone="blue">Just added</Badge><p>Patient advised to pause Mini Squats for 48 hours and monitor pain.</p><small>Dr. Lina Kareem · Just now</small></div>}<div className="note-item"><p>Great consistency this week. Keep movements slow and controlled. Stop if pain rises above 6.</p><small>Dr. Lina Kareem · 10 December</small></div><div className="note-item"><p>ROM improving as expected. Progressed to Phase 2 strengthening plan.</p><small>Dr. Lina Kareem · 6 December</small></div></Card></div>
}

function Plans({ openPatient, editPlan }: { openPatient: () => void; editPlan: () => void }) {
  return <><PageHeader title="Rehabilitation plans" subtitle="Create and manage patient rehabilitation programs." action={<Button icon="plus" onClick={editPlan}>Create plan</Button>} /><Card><div className="plan-list"><div className="table-head"><span>Patient</span><span>Current phase</span><span>Exercises</span><span>Last modified</span><span>Status</span><span /></div>{[['Omar Khaled', 'Phase 2', '4 exercises', 'Today', 'Active'], ['Mariam Adel', 'Phase 1', '3 exercises', '8 Dec', 'Active'], ['Karim Nabil', 'Phase 3', '6 exercises', '7 Dec', 'Active'], ['Salma Fathy', 'Not started', '—', '—', 'Draft']].map((r, i) => <div key={r[0]}>{r.map((x, j) => <span key={x}>{j === 0 ? <b>{x}</b> : j === 4 ? <Badge tone={x === 'Active' ? 'green' : 'gray'}>{x}</Badge> : x}</span>)}<span><Button variant="ghost" onClick={i === 0 ? openPatient : undefined}>{i === 3 ? 'Continue' : 'Open'}</Button></span></div>)}</div></Card></>
}

function AlertCenter({ highPain, openPatient, editPlan }: { highPain: boolean; openPatient: (t: string) => void; editPlan: () => void }) {
  return <><PageHeader title="Alert center" subtitle="Review patient-reported concerns and follow-up needs." action={<select className="period"><option>All alerts</option><option>High pain</option><option>Low adherence</option></select>} /><div className="alert-tabs"><button className="active">Open ({highPain ? 3 : 2})</button><button>Resolved</button></div><div className="alerts-list">{highPain && <Card className="alert-card critical"><div className="alert-symbol"><Icon name="alert" /></div><div className="alert-main"><div><Badge tone="red">High pain</Badge><small>Today · 10:18 AM</small></div><h2>Omar Khaled reported pain 8 / 10</h2><p>Reported after completing <b>Mini Squats</b> · Phase 2 plan</p><div className="alert-details"><span><small>Pain before</small><b>3 / 10</b></span><Icon name="arrow" /><span><small>Pain after</small><b className="text-red">8 / 10</b></span><span><small>Session status</small><b>Completed</b></span></div><div className="alert-actions"><Button onClick={() => openPatient('Progress')}>Open patient</Button><Button variant="secondary" onClick={() => openPatient('Notes')}>Add note</Button><Button variant="secondary" onClick={editPlan}>Review plan</Button></div></div></Card>}<Card className="alert-card warning"><div className="alert-symbol"><Icon name="trend" /></div><div className="alert-main"><div><Badge tone="amber">Low adherence</Badge><small>Today · 8:00 AM</small></div><h2>Mariam Adel has missed 3 sessions</h2><p>Weekly adherence has fallen to <b>52%</b>.</p><div className="alert-actions"><Button variant="secondary">Open patient</Button><Button variant="secondary">Add note</Button></div></div></Card><Card className="alert-card warning"><div className="alert-symbol"><Icon name="calendar" /></div><div className="alert-main"><div><Badge tone="amber">Follow-up due</Badge><small>Yesterday</small></div><h2>Youssef Tarek’s follow-up is overdue</h2><p>Last clinical review was 5 weeks ago.</p><div className="alert-actions"><Button variant="secondary">Schedule follow-up</Button></div></div></Card></div></>
}

function Followups() {
  const [saved, setSaved] = useState(false)
  return <><PageHeader title="Follow-ups" subtitle="Manage upcoming patient appointments." action={<Button icon="plus">Schedule follow-up</Button>} /><div className="followup-layout"><Card><h3>Upcoming appointments</h3><div className="appointments large">{[['11 Dec · 2:00 PM', 'Karim Nabil', 'Phase 3 review'], ['12 Dec · 11:00 AM', 'Salma Fathy', 'Initial assessment'], ['15 Dec · 10:30 AM', 'Omar Khaled', 'Progress review'], ['15 Dec · 4:30 PM', 'Mariam Adel', 'Pain follow-up']].map(a => <div key={a[0]}><Icon name="calendar" /><span><b>{a[1]}</b><small>{a[0]} · {a[2]}</small></span><button><Icon name="arrow" /></button></div>)}</div></Card><Card><h3>Appointment details</h3><label>Patient<select><option>Omar Khaled</option></select></label><label>Follow-up date<input type="date" defaultValue="2023-12-15" /></label><label>Time<input type="time" defaultValue="10:30" /></label><label>Follow-up note<textarea defaultValue="Review Phase 2 progress, ROM, pain trend, and readiness for progression." /></label><Button onClick={() => setSaved(true)} icon="check">{saved ? 'Appointment saved' : 'Save appointment'}</Button>{saved && <div className="mini-success">Patient notification sent.</div>}</Card></div></>
}

function PlanModal({ close, send, sent }: { close: () => void; send: () => void; sent: boolean }) {
  const [paused, setPaused] = useState(false)
  return <div className="modal-backdrop"><div className="modal plan-modal"><div className="modal-head"><div><span className="eyebrow">Rehabilitation plan</span><h2>Modify Omar’s plan</h2><p>The doctor controls and approves all clinical changes.</p></div><button className="icon-btn" onClick={close}><Icon name="x" /></button></div><div className="modal-body"><div className="form-row plan-fields"><label>Current phase<select><option>Phase 2 · Strength & control</option></select></label><label>Plan status<select value={paused ? 'Paused' : 'Active'} onChange={e => setPaused(e.target.value === 'Paused')}><option>Active</option><option>Paused</option></select></label></div><div className="modal-section-head"><div><h3>Exercise list</h3><p>Set the patient’s prescription manually.</p></div><Button variant="secondary" icon="plus">Add exercise</Button></div><div className="editable-exercises">{exercises.map((e, i) => <div key={e.name}><span className="drag">⋮⋮</span><div><b>{e.name}</b><small>{e.difficulty}</small></div><label>Sets<input defaultValue={i === 3 ? 3 : e.sets} /></label><label>Reps<input defaultValue={e.reps} /></label><label>Duration<input defaultValue={e.duration} /></label><label>Frequency<select><option>5× / week</option><option>3× / week</option></select></label><button className="icon-btn"><Icon name="x" size={17} /></button></div>)}</div><div className="form-grid"><label className="wide">Doctor instructions<textarea defaultValue="Complete exercises 5 days per week. Keep movements slow and controlled. Stop if pain rises above 6/10." /></label><label className="wide">Restrictions<textarea defaultValue="No running, jumping, pivoting, or deep squats." /></label></div></div><div className="modal-footer"><button className="pause-link" onClick={() => setPaused(!paused)}>{paused ? 'Resume plan' : 'Pause plan'}</button><div><Button variant="secondary" onClick={close}>Save draft</Button><Button onClick={send} icon="mail">{sent ? 'Send updated plan' : 'Save & send to patient'}</Button></div></div></div></div>
}

function AdminPortal({ onLogout, approved, setApproved }: { onLogout: () => void; approved: boolean; setApproved: (v: boolean) => void }) {
  const [page, setPage] = useState('Dashboard')
  let body: ReactNode
  if (page === 'Dashboard') body = <AdminDashboard setPage={setPage} approved={approved} />
  else if (page === 'Doctor Verification') body = <Verification approved={approved} setApproved={setApproved} />
  else if (page === 'Users') body = <UserManagement />
  else body = <ExerciseLibrary />
  return <Shell role="admin" page={page} setPage={setPage} onLogout={onLogout}>{body}</Shell>
}

function AdminDashboard({ setPage, approved }: { setPage: (p: string) => void; approved: boolean }) {
  return <><PageHeader eyebrow="System overview" title="Administrator dashboard" subtitle="Manage accounts, verifications, and rehabilitation content." /><div className="privacy-admin"><Icon name="lock" /><div><b>Clinical data is restricted</b><span>Admins manage accounts and system content but cannot access patient medical data.</span></div></div><div className="metric-grid three admin-metrics"><Metric icon="doctor" label="Verified doctors" value={approved ? '25' : '24'} meta="+3 this month" tone="blue" /><Metric icon="users" label="Total patients" value="186" meta="164 active" tone="teal" /><Metric icon="shield" label="Pending verification" value={approved ? '2' : '3'} meta="Requires review" tone="amber" /><Metric icon="activity" label="Active users" value="189" meta="91% of all accounts" tone="green" /><Metric icon="alert" label="Suspended users" value="4" meta="2 doctors · 2 patients" tone="rose" /><Metric icon="library" label="Exercise library" value="32" meta="29 active" tone="purple" /></div><div className="admin-grid"><Card><div className="card-head"><div><h3>Pending doctor registrations</h3><p>{approved ? 2 : 3} registrations awaiting review</p></div><button className="link" onClick={() => setPage('Doctor Verification')}>View all</button></div><div className="pending-mini">{!approved && <div><div className="avatar">L</div><span><b>Dr. Lina Kareem</b><small>Physiotherapist · Applied today</small></span><Badge tone="amber">Pending</Badge></div>}<div><div className="avatar purple">H</div><span><b>Dr. Hany Said</b><small>Orthopedic Surgeon · Applied yesterday</small></span><Badge tone="amber">Pending</Badge></div><div><div className="avatar green">R</div><span><b>Dr. Rania Adel</b><small>Sports Medicine · Applied 2 days ago</small></span><Badge tone="amber">Pending</Badge></div></div></Card><Card><div className="card-head"><h3>System health</h3><Badge tone="green">All systems operational</Badge></div><div className="system-health"><div><span>Account services</span><Badge tone="green">Operational</Badge></div><div><span>Notifications</span><Badge tone="green">Operational</Badge></div><div><span>Exercise media</span><Badge tone="green">Operational</Badge></div><div><span>Last backup</span><b>Today, 4:00 AM</b></div></div></Card></div></>
}

function Verification({ approved, setApproved }: { approved: boolean; setApproved: (v: boolean) => void }) {
  const [viewing, setViewing] = useState(false)
  return <><PageHeader title="Doctor verification" subtitle="Review professional details before activating clinician accounts." /><div className="toolbar"><div className="search"><Icon name="search" /><input placeholder="Search registrations..." /></div><select><option>Pending</option><option>Approved</option><option>Rejected</option></select></div><Card className="data-card"><div className="verification-table"><div className="table-head"><span>Doctor</span><span>Specialty</span><span>Registration date</span><span>License no.</span><span>Status</span><span>Actions</span></div>{!approved && <div><span className="patient-cell"><i>LK</i><span><b>Dr. Lina Kareem</b><small>lina@clinic.com</small></span></span><span>Physiotherapy</span><span>11 Dec 2023</span><span>PT-28491</span><span><Badge tone="amber">Pending</Badge></span><span className="actions"><Button variant="ghost" onClick={() => setViewing(true)}>View</Button><Button onClick={() => setApproved(true)}>Approve</Button><Button variant="danger">Reject</Button></span></div>}<div><span className="patient-cell"><i>HS</i><span><b>Dr. Hany Said</b><small>hany@ortho.com</small></span></span><span>Orthopedic Surgery</span><span>10 Dec 2023</span><span>MD-19382</span><span><Badge tone="amber">Pending</Badge></span><span className="actions"><Button variant="ghost">View</Button><Button>Approve</Button><Button variant="danger">Reject</Button></span></div><div><span className="patient-cell"><i>RA</i><span><b>Dr. Rania Adel</b><small>rania@sportsmed.com</small></span></span><span>Sports Medicine</span><span>9 Dec 2023</span><span>MD-22714</span><span><Badge tone="amber">Pending</Badge></span><span className="actions"><Button variant="ghost">View</Button><Button>Approve</Button><Button variant="danger">Reject</Button></span></div></div></Card>{viewing && <div className="modal-backdrop"><div className="modal verify-modal"><div className="modal-head"><div><span className="eyebrow">Registration review</span><h2>Dr. Lina Kareem</h2></div><button className="icon-btn" onClick={() => setViewing(false)}><Icon name="x" /></button></div><div className="verification-profile"><div className="big-avatar">LK</div><div><h3>Senior Physiotherapist</h3><p>Nile Care Clinic · 12 years experience</p></div></div><div className="details-grid"><div><small>Email address</small><b>lina@clinic.com</b></div><div><small>Phone</small><b>+20 100 555 0198</b></div><div><small>License number</small><b>PT-28491</b></div><div><small>Issuing authority</small><b>Egyptian Health Council</b></div></div><div className="document-row"><Icon name="note" /><span><b>Professional license.pdf</b><small>Verified document · 1.2 MB</small></span><Button variant="secondary">View document</Button></div><div className="modal-footer"><Button variant="danger" onClick={() => setViewing(false)}>Reject application</Button><Button onClick={() => { setApproved(true); setViewing(false) }} icon="check">Approve & activate</Button></div></div></div>}</>
}

function UserManagement() {
  const [suspended, setSuspended] = useState(false)
  return <><PageHeader title="User management" subtitle="Manage basic account access without viewing clinical records." /><div className="privacy-admin"><Icon name="lock" /><div><b>Privacy rule</b><span>Medical histories, assessments, progress, and clinical notes are never available to administrators.</span></div></div><div className="tabs simple"><button className="active">Patients (186)</button><button>Doctors (25)</button></div><div className="toolbar"><div className="search"><Icon name="search" /><input placeholder="Search by name or email..." /></div><select><option>All account statuses</option><option>Active</option><option>Suspended</option></select></div><Card className="data-card"><div className="users-table"><div className="table-head"><span>User</span><span>Account ID</span><span>Joined</span><span>Last active</span><span>Status</span><span>Actions</span></div>{[['Omar Khaled', 'PT-10482', '18 Nov 2023', '18 min ago'], ['Mariam Adel', 'PT-10464', '12 Nov 2023', '42 min ago'], ['Karim Nabil', 'PT-10391', '3 Nov 2023', '1 hr ago'], ['Youssef Tarek', 'PT-10122', '8 Oct 2023', 'Yesterday']].map((r, i) => <div key={r[0]}>{r.map((x, j) => <span key={x}>{j === 0 ? <b>{x}</b> : x}</span>)}<span><Badge tone={i === 0 && suspended ? 'red' : 'green'}>{i === 0 && suspended ? 'Suspended' : 'Active'}</Badge></span><span><Button variant="ghost">View account</Button>{i === 0 && <Button variant={suspended ? 'secondary' : 'danger'} onClick={() => setSuspended(!suspended)}>{suspended ? 'Reactivate' : 'Suspend'}</Button>}</span></div>)}</div></Card></>
}

function ExerciseLibrary() {
  const [archived, setArchived] = useState(false)
  return <><PageHeader title="Exercise library" subtitle="Manage the approved exercise content available to clinicians." action={<Button icon="plus">Add exercise</Button>} /><div className="toolbar"><div className="search"><Icon name="search" /><input placeholder="Search exercises..." /></div><select><option>All phases</option><option>Phase 1</option><option>Phase 2</option><option>Phase 3</option></select><select><option>Active</option><option>Archived</option></select></div><div className="library-grid">{exercises.map((e, i) => <Card className={`library-card ${i === 3 && archived ? 'archived' : ''}`} key={e.name}><div className="library-thumb"><Icon name="activity" size={42} /><span>▶</span></div><div className="library-head"><Badge tone="blue">Phase {i < 2 ? '1–2' : '2'}</Badge><Badge tone={i === 3 && archived ? 'gray' : 'green'}>{i === 3 && archived ? 'Archived' : 'Active'}</Badge></div><h3>{e.name}</h3><p>{e.desc}</p><div className="library-foot"><span>{e.difficulty}</span><div><button><Icon name="edit" size={17} /></button><button onClick={() => i === 3 && setArchived(!archived)}><Icon name={i === 3 && archived ? 'check' : 'x'} size={17} /></button></div></div></Card>)}</div></>
}

export default function App() {
  const [role, setRole] = useState<Role | null>(null)
  const [register, setRegister] = useState<'patient' | 'doctor' | null>(null)
  const [approved, setApproved] = useState(false)
  const [planSent, setPlanSent] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [highPain, setHighPain] = useState(false)
  if (register) return <Registration role={register} onBack={() => setRegister(null)} onDone={() => { setRegister(null); setRole(register === 'patient' ? 'patient' : null) }} />
  if (!role) return <Login onLogin={setRole} onRegister={setRegister} />
  if (role === 'patient') return <PatientPortal onLogout={() => setRole(null)} planSent={planSent} completed={completed} setCompleted={setCompleted} highPain={highPain} setHighPain={setHighPain} />
  if (role === 'doctor') return <DoctorPortal onLogout={() => setRole(null)} planSent={planSent} setPlanSent={setPlanSent} highPain={highPain} />
  return <AdminPortal onLogout={() => setRole(null)} approved={approved} setApproved={setApproved} />
}
