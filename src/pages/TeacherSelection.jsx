import {useMemo,useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {Dialog,StudentShell} from '../components/UI';
import {GRADE_LEVELS,JUNIOR_SUBJECTS,STRANDS,TEACHERS} from '../data/mockData';
import {useDemo} from '../context/DemoContext';

export default function TeacherSelection(){
  const navigate=useNavigate();const {data}=useDemo();
  const [grade,setGrade]=useState(10),[strand,setStrand]=useState('ABM');
  const [subject,setSubject]=useState(''),[teacher,setTeacher]=useState(''),[adviser,setAdviser]=useState('chen'),[missing,setMissing]=useState(false);
  const subjects=useMemo(()=>grade<=10?JUNIOR_SUBJECTS.map(name=>`${name} ${grade}`):
    (data.catalog||[]).filter(s=>s.available&&s.grades.includes(grade)&&(s.shared||s.strand===strand)).map(s=>s.name),[grade,strand,data.catalog]);
  const picked=TEACHERS.find(t=>t.id===teacher);const pickedAdviser=TEACHERS.find(t=>t.id===adviser);
  function pickGrade(g){setGrade(g);setSubject('');setTeacher('')}
  function open(){if(!subject||!teacher){setMissing(true);return};try{sessionStorage.setItem('edutrack-teacher-selection',JSON.stringify({grade,strand,subject,teacher,adviser}))}catch{}navigate(`/student/evaluation/teacher/${teacher}/1`)}
  if(!data.surveyLive.teachers)return <StudentShell><Link className="back-link" to="/student/dashboard">← Back to dashboard</Link><section className="panel module-launch"><h1>Teacher evaluation is locked</h1><p>Staff must release this evaluation before students can start.</p></section></StudentShell>;
  return <StudentShell><div className="breadcrumb"><Link to="/student/dashboard">Dashboard</Link><span>/</span> Teacher evaluations</div>
    <div className="page-heading with-action"><div><h1>Teacher evaluations</h1><p>Select your class, subject and assigned teacher. Your questionnaire opens after you confirm.</p></div><Link className="btn btn-primary" to="/student/teachers/history">Evaluation history</Link></div>
    <div className="teacher-selection-grid"><section className="panel select-form"><h2>1. Choose your grade level</h2><div className="grade-options" role="group" aria-label="Grade level">{GRADE_LEVELS.map(g=><button type="button" key={g} className={`grade-pill ${grade===g?'active':''}`} aria-pressed={grade===g} onClick={()=>pickGrade(g)}>Grade {g}</button>)}</div>
    {grade>=11&&<div className="form-group"><label htmlFor="strand">Senior high strand</label><select id="strand" className="text-field" value={strand} onChange={e=>{setStrand(e.target.value);setSubject('');setTeacher('')}}>{STRANDS.map(x=><option key={x}>{x}</option>)}</select></div>}
    <div className="form-group"><label htmlFor="selected-subject">2. Select a subject</label><select id="selected-subject" className="text-field" value={subject} onChange={e=>{setSubject(e.target.value);setTeacher('')}}><option value="">Choose a subject</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></div>
    <div className="form-group"><label htmlFor="selected-teacher">3. Select the assigned subject teacher</label><select id="selected-teacher" className="text-field" value={teacher} onChange={e=>setTeacher(e.target.value)}><option value="">Choose an assigned teacher</option>{TEACHERS.map(t=><option value={t.id} key={t.id}>{t.name}</option>)}</select></div>
    <div className="form-group"><label htmlFor="selected-adviser">Class adviser</label><select id="selected-adviser" className="text-field" value={adviser} onChange={e=>setAdviser(e.target.value)}>{TEACHERS.map(t=><option value={t.id} key={t.id}>{t.name}</option>)}</select></div>
    </section><aside className="panel review-selection"><h2>Review your selection</h2><div><small>GRADE LEVEL</small><strong>Grade {grade}{grade>=11?` · ${strand}`:''}</strong></div><div><small>SUBJECT</small><strong>{subject||'Choose a subject'}</strong></div><div><small>SUBJECT TEACHER</small><strong>{picked?.name||'Choose an assigned teacher'}</strong></div><div><small>CLASS ADVISER</small><strong>{pickedAdviser?.name}</strong></div><p>The questionnaire stays hidden until you have selected a subject and teacher.</p></aside></div>
    <div className="selection-footer"><Link className="btn btn-outline" to="/student/dashboard">Back to dashboard</Link><p>Your answers are anonymous. Your identity is never shared with the teacher.</p><button className="btn btn-primary" onClick={open}>Open questionnaire</button></div>
    {missing&&<Dialog title="Complete your selections" confirmLabel="Got it" onClose={()=>setMissing(false)} onConfirm={()=>setMissing(false)} success><p>Choose a subject and an assigned teacher before opening the questionnaire.</p></Dialog>}
  </StudentShell>;
}
