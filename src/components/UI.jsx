import {Link,useNavigate,useLocation} from 'react-router-dom';
import {useState,useEffect,useRef} from 'react';
import {Menu,X} from 'lucide-react';
import {STAFF_NAME,STUDENT_NAME,STUDENT_LRN} from '../data/mockData';
import {useDemo} from '../context/DemoContext';

const ASSET_ROOT=import.meta.env.BASE_URL;
export function SchoolIdentity({compact=false}) {
  return <div className={`school-identity ${compact?'school-identity-compact':''}`}>
    <img src={`${ASSET_ROOT}assets/lagonoy-logo.png`} alt="Lagonoy High School Inc. seal" />
    <span>Lagonoy High School Inc</span>
  </div>;
}
export function Brand({large=false}) {
  if (large) return <img className="edutrack-wordmark" src={`${ASSET_ROOT}assets/edutrack-wordmark.png`} alt="EduTrack" />;
  return <div className="brand"><img src={`${ASSET_ROOT}assets/lagonoy-logo.png`} alt="Lagonoy High School seal"/><div><strong>EduTrack</strong><small>LAGONOY HIGH SCHOOL · EVALUATION SYSTEM</small></div></div>;
}

export function Badge({children,tone='muted'}){return <span className={`badge badge-${tone}`}>{children}</span>}
export function Notice({children,orange=false}){return <div className={`info-strip ${orange?'info-orange':'info-blue'}`}>{children}</div>}
export function Progress({value}){return <div className="progress-track" role="progressbar" aria-label="Completion progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}><div className="progress-fill" style={{width:`${Math.max(0,Math.min(100,value))}%`}}/></div>}
// Keep responsive table-card labels in sync with their real table headings.
// A table remains a semantic <table> on desktop and for assistive technology.
function useResponsiveTableLabels(){
  useEffect(()=>{
    document.querySelectorAll('#main-content table.data-table').forEach(table=>{
      const headings=Array.from(table.querySelectorAll('thead th')).map(th=>th.textContent.trim());
      table.classList.add('mobile-card-table');
      table.querySelectorAll('tbody tr').forEach(row=>{
        Array.from(row.children).forEach((cell,index)=>{
          if(cell.tagName==='TD' && !cell.hasAttribute('colspan')) {
            cell.setAttribute('data-label',headings[index]||'Details');
          }
        });
      });
    });
  });
}
export function StudentShell({children,footer=true}){
  const navigate=useNavigate();
  const {pathname}=useLocation();
  useResponsiveTableLabels();
  return <div className="student-app route-enter">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className="student-header"><div className="header-inner">
      <Link className="student-brand-link" to="/student/dashboard" aria-label="EduTrack student dashboard"><Brand/></Link>
      <div className="header-profile"><div className="profile-label"><strong>{STUDENT_NAME}</strong><small>Student ID {STUDENT_LRN}</small></div><button type="button" className="btn btn-white" onClick={()=>navigate('/login/student')}>Log out</button></div>
    </div></header>
    <main id="main-content" tabIndex="-1" className="student-main" key={pathname}>{children}{footer&&<footer className="student-footer">Lagonoy High School · Student evaluation system</footer>}</main>
  </div>;
}
export function PrivacyNotice(){return <Notice>Your answers are anonymous. Your name is never shared with the people you evaluate.</Notice>}
export function StaffHeading({title,description,breadcrumb=false}){return <header className="staff-heading">{breadcrumb&&<Link className="staff-crumb" to="/staff/results">Results</Link>}<h1>{title}</h1><p>{description}</p></header>}
export function Metric({label,value,description}){return <article className="panel metric-card"><p>{label}</p><strong>{value}</strong><small>{description}</small></article>}
export function StaffShell({children,active}){
  const [open,setOpen]=useState(false);
  const navigate=useNavigate();
  const {pathname}=useLocation();
  const sidebarRef=useRef(null);
  const menuButtonRef=useRef(null);
  useResponsiveTableLabels();
  useEffect(()=>{setOpen(false)},[pathname]);
  useEffect(()=>{
    if(!open)return;
    const originalOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const nodes=Array.from(sidebarRef.current?.querySelectorAll('a,button')||[]).filter(node=>node.getClientRects().length);
    (nodes.find(node=>node.classList.contains('sidebar-close'))||nodes[0])?.focus();
    function onKey(e){
      if(e.key==='Escape'){e.preventDefault();closeMenu();return;}
      if(e.key!=='Tab'||!nodes.length)return;
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
    const media=window.matchMedia('(min-width: 1025px)');
    const closeAtDesktop=()=>{if(media.matches)setOpen(false)};
    document.addEventListener('keydown',onKey);
    media.addEventListener('change',closeAtDesktop);
    return()=>{document.body.style.overflow=originalOverflow;document.removeEventListener('keydown',onKey);media.removeEventListener('change',closeAtDesktop);};
  },[open]);
  function closeMenu(){setOpen(false);menuButtonRef.current?.focus();}
  return <div className="staff-app route-enter">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {open&&<div className="staff-drawer-backdrop" aria-hidden="true" onClick={closeMenu}/>}
    <aside id="staff-navigation" ref={sidebarRef} className={`staff-sidebar ${open?'sidebar-open':''}`} aria-label="Staff menu">
      <div className="sidebar-topline"><Link className="sidebar-brand" onClick={()=>setOpen(false)} to="/staff/dashboard"><img src={`${import.meta.env.BASE_URL}assets/lagonoy-logo.png`} alt=""/><span>EduTrack</span></Link><button type="button" className="sidebar-close" onClick={closeMenu} aria-label="Close navigation"><X size={22}/></button></div>
      <nav className="side-nav" aria-label="Staff navigation">{[['dashboard','Dashboard'],['surveys','Survey manager'],['results','Results']].map(([key,label])=><Link key={key} onClick={()=>setOpen(false)} aria-current={active===key?'page':undefined} className={`side-nav-link ${active===key?'current':''}`} to={`/staff/${key}`}>{label}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-account"><strong>{STAFF_NAME}</strong><span>Head of Faculty</span></div><button type="button" onClick={()=>navigate('/login/staff')} className="btn btn-white btn-block">Sign out</button></div>
    </aside>
    <div className="staff-content"><header className="staff-mobile-top"><button type="button" ref={menuButtonRef} className="menu-toggle" aria-label="Open staff navigation" aria-controls="staff-navigation" aria-expanded={open} onClick={()=>setOpen(true)}><Menu size={24}/></button><Link to="/staff/dashboard" className="staff-mobile-brand">EduTrack</Link><button type="button" className="small-signout" onClick={()=>navigate('/login/staff')}>Sign out</button></header>
      <main id="main-content" tabIndex="-1" className="staff-main" key={pathname}>{children}</main>
    </div>
  </div>;
}
export function Dialog({title,children,confirmLabel='Confirm',onConfirm,onClose,success=false}){
 const dialogRef=useRef(null);
 useEffect(()=>{const previous=document.activeElement;const priorOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialogRef.current?.focus();
  const onKey=e=>{if(e.key==='Escape'){e.preventDefault();onClose();}if(e.key==='Tab'){const nodes=Array.from(dialogRef.current?.querySelectorAll('button,[href],input,select,textarea')||[]).filter(n=>!n.disabled);if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};
  document.addEventListener('keydown',onKey);return()=>{document.body.style.overflow=priorOverflow;document.removeEventListener('keydown',onKey);previous?.focus?.()};
 },[onClose]);
 return <div className="modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div ref={dialogRef} tabIndex="-1" className={`modal-card ${success?'success-modal':'confirm-modal'}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">{success&&<span className="success-check" aria-hidden="true">✓</span>}<h2 id="dialog-title">{title}</h2><div>{children}</div>{success?<button className="btn btn-primary btn-block" onClick={onConfirm}>{confirmLabel}</button>:<div className="modal-actions"><button className="btn btn-outline" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={onConfirm}>{confirmLabel}</button></div>}</div></div>;
}
export function Toast(){const {toast}=useDemo();return toast?<div id="toast-region" aria-live="polite"><div className="toast" role="status"><span className="toast-tick">✓</span>{toast}</div></div>:<div id="toast-region" aria-live="polite"/>}
