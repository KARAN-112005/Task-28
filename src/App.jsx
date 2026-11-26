import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesColumn, Compass,
  Feather, Home as HomeIcon, LayoutDashboard, LogIn, Menu, X, UserPlus
} from 'lucide-react';
import {
  Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate
} from 'react-router-dom';

const posts = [
  {
    category: 'NATURE · 8 MIN READ',
    title: 'The quiet beauty of finding your way back',
    excerpt: 'A little distance from the everyday can make the familiar feel extraordinary again. A field note on slowing down, looking closer, and letting the outdoors reset your perspective.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1500&q=85',
    date: 'October 18, 2026'
  },
  {
    category: 'CREATIVITY · 5 MIN READ',
    title: 'Make room for small beginnings',
    excerpt: 'Good ideas rarely arrive fully formed. They grow when we give curiosity a place to land.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead?auto=format&fit=crop&w=900&q=80',
    date: 'October 12, 2026'
  }
];

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark"><Feather size={18} /></span>
          <span>fieldnotes<span className="brand-dot">.</span></span>
        </Link>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/dashboard" onClick={closeMenu}>Dashboard</NavLink>
          <span className="nav-divider" />
          <NavLink className="nav-login" to="/login" onClick={closeMenu}>Login</NavLink>
          <NavLink className="nav-signup" to="/signup" onClick={closeMenu}>Sign up <ArrowUpRight size={14} /></NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="footer">
        <Link className="footer-brand" to="/">fieldnotes.</Link>
        <span>Stories for a curious life.</span>
        <span>© 2026 Fieldnotes Studio</span>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <main className="page-wrap">
      <div className="home-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> A JOURNAL FOR THE CURIOUS</p>
          <h1>Stories worth<br /><em>staying for.</em></h1>
        </div>
        <p className="intro-copy">Thoughtful notes on nature, creativity, and the little things that make a life feel full.</p>
      </div>

      <div className="home-grid">
        <article className="featured-post">
          <Link to="/dashboard" className="hero-image-link" aria-label="Explore featured story">
            <img className="hero-image" src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=85" alt="Sunlight filtering through a quiet forest" />
            <span className="image-label">THE WEEKEND EDITION</span>
          </Link>
          <div className="post-meta"><span>NATURE & OUTDOORS</span><span>8 MIN READ</span><span>OCT 18, 2026</span></div>
          <h2>The quiet beauty of finding your way back</h2>
          <p className="post-excerpt">A little distance from the everyday can make the familiar feel extraordinary again. Take a breath, look closer, and let the outdoors reset your perspective.</p>
          <Link className="text-link" to="/dashboard">Read the story <ArrowRight size={16} /></Link>
        </article>

        <aside className="sidebar">
          <section className="author-card">
            <div className="author-photo">
              <img src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=700&q=80" alt="Minimal notebook and pen on a desk" />
            </div>
            <div className="author-content">
              <span className="small-kicker">A NOTE FROM THE EDITOR</span>
              <h3>Hello, I'm Alex.</h3>
              <p>Writer, wanderer, and collector of little moments. This is a place to pause and notice more.</p>
              <Link to="/signup" className="text-link">Get the letters <ArrowRight size={15} /></Link>
            </div>
          </section>

          <section className="popular-card">
            <div className="section-title"><h3>Popular reads</h3><span>THIS MONTH</span></div>
            {[
              ['01', 'Learning to look closer', 'Nature · 6 min'],
              ['02', 'A desk with a view', 'Creativity · 4 min'],
              ['03', 'The art of doing less', 'Lifestyle · 7 min']
            ].map(([num, title, meta]) => (
              <Link className="popular-item" to="/dashboard" key={num}>
                <span className="popular-number">{num}</span>
                <span><strong>{title}</strong><small>{meta}</small></span>
                <ArrowUpRight size={15} />
              </Link>
            ))}
          </section>

          <section className="tags-card">
            <h3>Explore topics</h3>
            <div className="tag-list">
              {['Nature', 'Slow living', 'Creativity', 'Travel', 'Photography', 'Ideas'].map(tag => <Link to="/dashboard" key={tag}>{tag}</Link>)}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  return (
    <main className="page-wrap dashboard-page">
      <div className="dashboard-top">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR SPACE</p>
          <h1>Your dashboard<span className="brand-dot">.</span></h1>
          <p className="dashboard-subtitle">A little overview of what's happening at Fieldnotes.</p>
        </div>
        <button className="dark-button" onClick={() => navigate('/signup')}>Join the journal <ArrowUpRight size={16} /></button>
      </div>
      <div className="stats-grid">
        <Stat icon={<BookOpen />} label="Stories published" value="24" note="+3 this month" />
        <Stat icon={<ChartNoAxesColumn />} label="Monthly readers" value="8.4k" note="+12% from last month" />
        <Stat icon={<Compass />} label="Topics explored" value="06" note="Curiosity looks good on you" />
      </div>
      <section className="dashboard-content">
        <div className="dashboard-section-head"><div><span className="small-kicker">FRESH FROM THE JOURNAL</span><h2>Latest stories</h2></div><Link className="text-link" to="/">Back to home <ArrowRight size={15} /></Link></div>
        <div className="story-list">
          <StoryRow number="01" title="The quiet beauty of finding your way back" category="Nature & outdoors" date="Oct 18, 2026" />
          <StoryRow number="02" title="Make room for small beginnings" category="Creativity" date="Oct 12, 2026" />
          <StoryRow number="03" title="A slower kind of Sunday" category="Slow living" date="Oct 04, 2026" />
        </div>
      </section>
      <section className="welcome-banner">
        <div><span className="small-kicker">GOOD THINGS START HERE</span><h2>Make this space yours.</h2><p>Create an account to keep up with new stories and notes from the editor.</p></div>
        <Link to="/signup" className="light-button">Create your account <ArrowRight size={16} /></Link>
      </section>
    </main>
  );
}

function Stat({ icon, label, value, note }) {
  return <article className="stat-card"><div className="stat-icon">{icon}</div><p>{label}</p><strong>{value}</strong><small>{note}</small></article>;
}

function StoryRow({ number, title, category, date }) {
  return <article className="story-row"><span className="story-number">{number}</span><div className="story-main"><h3>{title}</h3><span>{category}</span></div><time>{date}</time><Link to="/" aria-label={`Read ${title}`}><ArrowUpRight size={18} /></Link></article>;
}

function AuthPage({ mode }) {
  const isSignup = mode === 'signup';
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const submit = (event) => {
    event.preventDefault();
    setNotice(isSignup ? 'Your demo account is ready. Welcome to Fieldnotes!' : 'You are signed in for this demo.');
    window.setTimeout(() => navigate('/dashboard'), 650);
  };

  return (
    <main className="auth-page">
      <div className="auth-art">
        <div className="auth-art-overlay" />
        <div className="auth-art-copy"><span>FIELDNOTES JOURNAL</span><h2>Find a little<br /><em>more wonder.</em></h2><p>For the curious minds and the everyday explorers.</p></div>
      </div>
      <section className="auth-panel">
        <div className="auth-box">
          <Link to="/" className="back-home">← Back to home</Link>
          <span className="small-kicker">{isSignup ? 'START YOUR STORY' : 'WELCOME BACK'}</span>
          <h1>{isSignup ? 'Create an account' : 'Good to see you.'}</h1>
          <p className="auth-description">{isSignup ? 'Join a thoughtful community of curious readers.' : 'Sign in to continue exploring your space.'}</p>
          <form className="auth-form" onSubmit={submit}>
            {isSignup && <><label htmlFor="name">Your name</label><input id="name" type="text" placeholder="Alex Morgan" value={name} onChange={e => setName(e.target.value)} required /></>}
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            <div className="password-label"><label htmlFor="password">Password</label>{!isSignup && <a href="#forgot" onClick={e => {e.preventDefault(); setNotice('Password reset is not connected in this demo.');}}>Forgot password?</a>}</div>
            <input id="password" type="password" placeholder="At least 6 characters" minLength="6" value={password} onChange={e => setPassword(e.target.value)} required />
            {notice && <p className="notice" role="status">{notice}</p>}
            <button className="auth-submit" type="submit">{isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
          </form>
          <p className="auth-switch">{isSignup ? 'Already have an account?' : 'New to Fieldnotes?'} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create an account'}</Link></p>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return <Layout />;
}
