import React, { useState } from 'react';
import { Activity, ArrowRight, Atom, BookOpen, CheckCircle2, ChevronRight, CircleHelp, Clock3, Command, Cpu, Expand, FlaskConical, GraduationCap, Home, Layers3, Lightbulb, Menu, Monitor, Palette, Search, Settings2, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { modules } from './data/modules';

function Brand() {
  return <div className="brand"><div className="brand-mark"><Atom size={25}/><span/></div><div><div className="brand-name">PARS <b>ELECTRONICS</b></div><div className="brand-sub">INTERACTIVE LEARNING LAB</div></div></div>;
}

function App() {
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [smartboard, setSmartboard] = useState(false);
  const selected = modules.find(m => m.id === active);
  const filtered = modules.filter(m => `${m.title} ${m.subtitle}`.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')));
  const go = (id) => { setActive(id); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const toggleFullscreen = async () => {
    try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen(); else await document.exitFullscreen(); setSmartboard(!document.fullscreenElement); } catch { setSmartboard(!smartboard); }
  };

  return <div className={`app-shell ${smartboard ? 'smartboard' : ''}`}>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <Brand />
      <div className="side-label">ÖĞRENME ALANI</div>
      <button className={`nav-link ${active==='home'?'active':''}`} onClick={()=>go('home')}><Home size={18}/><span>Genel Bakış</span></button>
      <div className="side-label modules-label">EĞİTİM MODÜLLERİ <span>08</span></div>
      <nav className="module-nav">{modules.map(m => <button key={m.id} className={`nav-link ${active===m.id?'active':''}`} onClick={()=>go(m.id)}><m.icon size={18}/><span>{m.title}</span><small>{m.number}</small></button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><b>Öğrenmeye hazır mısın?</b><p>Adım adım ilerle, deneyerek keşfet.</p><button onClick={()=>go('quiz')}>Kendini dene <ArrowRight size={14}/></button></div><div className="sidebar-foot"><span className="status-dot"/> Eğitim modu aktif <span className="version">v0.1.1</span></div></div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="mobile-menu icon-button" onClick={()=>setMobileOpen(!mobileOpen)}><Menu size={20}/></button><div className="breadcrumb">PARS LAB <ChevronRight size={14}/> <span>{selected?.title || 'Genel Bakış'}</span></div></div><div className="top-actions"><div className="top-status"><span className="status-dot"/> Öğrenme ortamı hazır</div><button className="smartboard-btn" onClick={toggleFullscreen}><Monitor size={16}/><span>{smartboard?'Normal Görünüm':'Akıllı Tahta Modu'}</span><Expand size={14}/></button></div></header>

      {active==='home' ? <div className="page-content">
        <section className="hero"><div className="hero-grid"/><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> ELEKTRONİĞİ KEŞFETMEYE BAŞLA</div><h1>Merhaba, <span>Elektronik!</span></h1><p>Temel elektronik kavramlarını keşfet. Hesapla, dene ve kendi devrelerini tasarlamaya hazırlan.</p><div className="hero-actions"><button className="primary-btn" onClick={()=>go('resistance')}>Öğrenmeye başla <ArrowRight size={17}/></button><button className="ghost-btn" onClick={()=>go('color-code')}><Palette size={16}/> Renk kodu okuyucu</button></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="chip"><Cpu size={70}/><span className="chip-pin p1"/><span className="chip-pin p2"/><span className="chip-pin p3"/><span className="chip-pin p4"/></div><div className="float-tag tag-v"><Activity size={15}/> VOLT</div><div className="float-tag tag-r"><Zap size={15}/> OHM</div><div className="float-tag tag-led"><Lightbulb size={15}/> LED</div></div><div className="hero-glow"/></section>

        <section className="stats-row"><div className="stat-card"><div className="stat-icon blue"><Layers3 size={19}/></div><div><strong>08</strong><span>Eğitim modülü</span></div></div><div className="stat-card"><div className="stat-icon cyan"><FlaskConical size={19}/></div><div><strong>Uygulamalı</strong><span>Deneyerek öğren</span></div></div><div className="stat-card"><div className="stat-icon green"><GraduationCap size={19}/></div><div><strong>2 seviye</strong><span>Ortaokul ve lise</span></div></div><div className="stat-card"><div className="stat-icon amber"><Monitor size={19}/></div><div><strong>Her ekranda</strong><span>Akıllı tahta uyumlu</span></div></div></section>

        <section className="section-block"><div className="section-heading"><div><div className="section-kicker">EĞİTİM YOLCULUĞUN</div><h2>Öğrenme modülleri</h2><p>Temelden başlayarak elektronik becerilerini adım adım geliştir.</p></div><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Modül ara..."/></div></div><div className="module-grid">{filtered.map(m=><button key={m.id} className="module-card" onClick={()=>go(m.id)}><div className="module-card-top"><div className={`module-icon ${m.color}`}><m.icon size={21}/></div><span className="module-number">{m.number}</span></div><h3>{m.title}</h3><div className="module-subtitle">{m.subtitle}</div><p>{m.description}</p><div className="module-card-bottom"><span>Modülü keşfet</span><span className="round-arrow"><ArrowRight size={15}/></span></div></button>)}</div>{filtered.length===0&&<div className="empty-state">Aradığın modül bulunamadı.</div>}</section>

        <section className="bottom-panels"><div className="learning-panel"><div className="panel-icon"><Lightbulb size={19}/></div><div><div className="section-kicker">BUGÜNÜN ÖĞRENME HEDEFİ</div><h3>Elektroniğin temelini sağlam at.</h3><p>Bir direncin üzerindeki renk bantları sana hangi bilgileri verir? İlk modülde birlikte keşfet.</p><button onClick={()=>go('resistance')}>İlk derse git <ArrowRight size={15}/></button></div></div><div className="class-panel"><div className="class-panel-icon"><Monitor size={20}/></div><div><h3>Sınıfta birlikte öğren</h3><p>Akıllı tahta moduyla içerikleri sınıfın tamamının rahatça görebileceği şekilde kullan.</p><button onClick={toggleFullscreen}>Akıllı tahta modunu aç <Expand size={14}/></button></div></div></section>
        <footer className="footer"><span>© 2026 PARS ELECTRONICS LAB</span><span>Keşfet · Öğren · Üret</span><span>v0.1.1</span></footer>
      </div> : <div className="page-content module-page"><div className="module-hero"><div className={`module-icon large ${selected.color}`}><selected.icon size={28}/></div><div><div className="section-kicker">MODÜL {selected.number} · EĞİTİM ALANI</div><h1>{selected.title}</h1><p>{selected.description}</p></div></div><div className="coming-card"><div className="coming-visual"><div className="coming-orbit"><selected.icon size={48}/></div><span className="coming-spark spark-a">✦</span><span className="coming-spark spark-b">✧</span></div><div className="coming-copy"><div className="coming-badge"><Clock3 size={14}/> GELİŞTİRME PLANI</div><h2>Bu öğrenme alanı hazırlanıyor.</h2><p>Bu modül, PARS ELECTRONICS LAB'ın sonraki geliştirme adımlarında interaktif anlatım, görsel deneyler ve uygulamalarla zenginleştirilecek.</p><div className="lesson-list">{selected.lessons.map((l,i)=><div key={l}><span>{String(i+1).padStart(2,'0')}</span>{l}<CheckCircle2 size={16}/></div>)}</div><button className="primary-btn" onClick={()=>go('home')}>Modül merkezine dön <ArrowRight size={16}/></button></div></div><div className="module-note"><ShieldCheck size={17}/><span>İçerikler öğretmen anlatımı ve bireysel öğrenci çalışması için birlikte tasarlanacaktır.</span></div><footer className="footer"><span>© 2026 PARS ELECTRONICS LAB</span><span>Keşfet · Öğren · Üret</span><span>v0.1.1</span></footer></div>}
    </main>
  </div>;
}

export default App;
