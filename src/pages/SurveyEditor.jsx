import {useMemo,useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import {Badge,Notice,StaffShell} from '../components/UI';
import {DEFAULT_SURVEY_DRAFTS,GRADE_LEVELS,SH_SUBJECTS,STRANDS} from '../data/mockData';
import {useDemo} from '../context/DemoContext';

const EVALUATION_TYPES=[
  {value:'teachers',label:'Subject teachers'},
  {value:'advisers',label:'Class advisers'},
  {value:'facilities',label:'Facilities and staff'},
  {value:'general',label:'General staff'},
];
const QUESTION_TYPES=[
  {value:'rating',label:'Rating scale (1–5)'},
  {value:'choice',label:'Multiple choice'},
  {value:'text',label:'Short answer'},
];
const CATEGORY_SUGGESTIONS=['Teaching approach','Communication','Punctuality','Student engagement','Feedback and support','Facility','Staff'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const uniqueId=()=>`q-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
const newQuestion=()=>({id:uniqueId(),section:'',text:'',type:'rating',required:true,options:['Option 1','Option 2']});
function parseDate(value){
  if(/^\d{4}-\d{2}-\d{2}$/.test(value||''))return value;
  const matched=String(value||'').match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if(!matched)return '';
  const month=MONTHS.findIndex(name=>name.toLowerCase()===matched[2].toLowerCase());
  return month<0?'':`${matched[3]}-${String(month+1).padStart(2,'0')}-${matched[1].padStart(2,'0')}`;
}
function parseGrades(orig){
  if(Array.isArray(orig?.grades))return orig.grades.map(Number).filter(n=>GRADE_LEVELS.includes(n));
  const audience=orig?.audience||'';
  const span=audience.match(/Grades?\s*(\d+)\s*[–-]\s*(\d+)/i);
  if(span){const min=Number(span[1]),max=Number(span[2]);return GRADE_LEVELS.filter(n=>n>=min&&n<=max);}
  const solo=audience.match(/Grade\s*(\d+)/i);
  if(solo)return [Number(solo[1])];
  return [...GRADE_LEVELS];
}
function gradeLabel(grades){
  const sorted=[...grades].sort((a,b)=>a-b);
  if(!sorted.length)return 'No grades selected';
  return sorted.length>1&&sorted.every((g,i)=>i===0||g===sorted[i-1]+1)
    ?`Grades ${sorted[0]}–${sorted[sorted.length-1]}`
    :`${sorted.length===1?'Grade':'Grades'} ${sorted.join(', ')}`;
}
function normalizeQuestion(q){
  return {
    ...newQuestion(),...q,
    type:QUESTION_TYPES.some(x=>x.value===q.type)?q.type:'rating',
    required:q.required!==false,
    options:Array.isArray(q.options)?q.options:['Option 1','Option 2'],
  };
}
function initialSurvey(original){
  if(!original)return {title:'',description:'',type:'teachers',grades:[...GRADE_LEVELS],deadline:'',questions:[newQuestion()]};
  return {
    ...original,
    title:original.title||'',
    description:original.description||'',
    type:original.type||'teachers',
    grades:parseGrades(original),
    deadline:parseDate(original.deadline),
    questions:(original.questions?.length?original.questions:[newQuestion()]).map(normalizeQuestion),
  };
}
function Field({id,label,value,onChange,options,type='text',placeholder,helper,required=false,maxLength}){
  return <div className="form-group">
    <label htmlFor={id}>{label}{required&&<span className="required-mark" aria-hidden="true"> *</span>}</label>
    {options?<select className="text-field" id={id} value={value} onChange={e=>onChange(e.target.value)} required={required}>{options.map(x=><option key={x.value??x} value={x.value??x}>{x.label??x}</option>)}</select>
      :<input className="text-field" id={id} value={value} onChange={e=>onChange(e.target.value)} type={type} placeholder={placeholder} required={required} maxLength={maxLength}/>}
    {helper&&<small className="field-helper">{helper}</small>}
  </div>;
}
function TextAreaField({id,label,value,onChange,placeholder,rows=3,required=false,maxLength}){
  return <div className="form-group"><label htmlFor={id}>{label}{required&&<span className="required-mark" aria-hidden="true"> *</span>}</label>
    <textarea id={id} className="text-field editor-textarea" rows={rows} value={value} placeholder={placeholder} required={required} maxLength={maxLength} onChange={e=>onChange(e.target.value)}/>
  </div>;
}
function SurveyPreview({survey,onClose}){
  const [answers,setAnswers]=useState({});
  const setAnswer=(id,value)=>setAnswers(p=>({...p,[id]:value}));
  return <section className="panel editor-panel survey-preview" aria-label="Survey preview">
    <div className="panel-heading split"><div><h2>Student preview</h2><p>This is how your custom questions would appear. Preview answers are not saved.</p></div><button type="button" className="btn btn-outline" onClick={onClose}>Close preview</button></div>
    <div className="survey-preview-header"><h3>{survey.title.trim()||'Untitled survey'}</h3><p>{survey.description||'No additional instructions.'}</p><small>{gradeLabel(survey.grades)} · {EVALUATION_TYPES.find(x=>x.value===survey.type)?.label}</small></div>
    {survey.questions.map((q,i)=><div className="preview-question" key={q.id}>
      <div><span>{String(i+1).padStart(2,'0')} · {q.section||'General'}</span><strong>{q.text.trim()||'Your question goes here'}</strong>{q.required&&<small>Required</small>}</div>
      {q.type==='rating'?<div className="preview-rating" role="group" aria-label={`Rating for question ${i+1}`}>
        {[1,2,3,4,5].map(n=><button type="button" key={n} className={`preview-rating-btn ${answers[q.id]===n?'selected':''}`} aria-pressed={answers[q.id]===n} onClick={()=>setAnswer(q.id,n)}>{n}</button>)}
      </div>:q.type==='choice'?<div className="preview-choices">{(q.options||[]).map((choice,j)=><label key={`${j}-${choice}`}><input type="radio" name={`preview-${q.id}`} checked={answers[q.id]===j} onChange={()=>setAnswer(q.id,j)}/>{choice||`Option ${j+1}`}</label>)}</div>
        :<textarea className="text-field editor-textarea" rows={2} aria-label={`Answer to question ${i+1}`} placeholder="Type your answer" value={answers[q.id]||''} onChange={e=>setAnswer(q.id,e.target.value)}/>}
    </div>)}
  </section>;
}
export function SurveyEditor(){
  const {id}=useParams();
  const edit=Boolean(id);
  const navigate=useNavigate();
  const {data,saveSurvey,notify}=useDemo();
  const original=(data.surveyDrafts||DEFAULT_SURVEY_DRAFTS).find(x=>x.id===id);
  const [survey,setSurvey]=useState(()=>initialSurvey(original));
  const [error,setError]=useState('');
  const [showPreview,setShowPreview]=useState(false);
  const update=(key,value)=>{setError('');setSurvey(s=>({...s,[key]:value}));};
  const updateQuestion=(questionId,key,value)=>{setError('');setSurvey(s=>({...s,questions:s.questions.map(q=>q.id===questionId?{...q,[key]:value}:q)}));};
  const addQuestion=()=>{setError('');setSurvey(s=>({...s,questions:[...s.questions,newQuestion()]}));};
  const removeQuestion=questionId=>{setError('');setSurvey(s=>({...s,questions:s.questions.filter(q=>q.id!==questionId)}));};
  const toggleGrade=grade=>update('grades',survey.grades.includes(grade)?survey.grades.filter(n=>n!==grade):[...survey.grades,grade].sort((a,b)=>a-b));
  const updateOption=(questionId,index,value)=>setSurvey(s=>({...s,questions:s.questions.map(q=>q.id===questionId?{...q,options:q.options.map((o,i)=>i===index?value:o)}:q)}));
  const validate=()=>{
    if(!survey.title.trim())return 'Enter a survey title.';
    if(!survey.grades.length)return 'Select at least one grade level.';
    if(!survey.deadline)return 'Choose a response deadline.';
    if(!survey.questions.length)return 'Add at least one question.';
    for(let i=0;i<survey.questions.length;i++){
      const q=survey.questions[i];
      if(!q.text.trim())return `Enter the text for question ${i+1}.`;
      if(q.type==='choice'&&(q.options.length<2||q.options.some(choice=>!choice.trim())))return `Provide at least two non-empty choices for question ${i+1}.`;
    }
    return '';
  };
  function save(event){
    event.preventDefault();
    const issue=validate();
    if(issue){setError(issue);return;}
    const next={
      ...survey,
      title:survey.title.trim(),
      description:survey.description.trim(),
      audience:gradeLabel(survey.grades),
      questions:survey.questions.map(q=>({...q,section:q.section.trim()||'General',text:q.text.trim(),options:q.type==='choice'?q.options.map(x=>x.trim()):[]})),
      id:edit?(original?.state==='draft'?id:`${id}-draft`):`new-${Date.now()}`,
      state:'draft',
      version:edit?(original?.state==='draft'?(original.version||1):(original?.version||1)+1):1,
    };
    saveSurvey(next);
    notify('Custom survey draft saved in this browser.');
    navigate('/staff/surveys');
  }
  if(edit&&!original)return <StaffShell active="surveys"><div className="panel editor-panel"><h1>Survey not found</h1><p>The selected survey is not available in this browser.</p><Link className="btn btn-primary" to="/staff/surveys">Back to survey manager</Link></div></StaffShell>;
  return <StaffShell active="surveys">
    <form className="survey-builder" onSubmit={save} noValidate>
      <div className="page-heading staff-form-heading with-action"><div><span className="subtle-breadcrumb"><Link to="/staff/surveys">Survey manager</Link> / {edit?'Edit':'New survey'}</span><h1>{edit?'Edit survey':'Create a survey'}</h1><p className="editor-heading-help">Build a custom survey. Fields and questions are editable, not limited to presets.</p></div><div className="heading-actions"><Link className="btn btn-outline" to="/staff/surveys">Cancel</Link><button type="button" className="btn btn-outline" onClick={()=>setShowPreview(x=>!x)} aria-expanded={showPreview}>{showPreview?'Hide preview':'Preview'}</button><button type="submit" className="btn btn-primary">{edit?'Save changes':'Save draft'}</button></div></div>
      {edit&&original?.state==='live'&&<Notice orange><strong>Editing a live survey</strong><p>Saving creates a new draft version. The live version and existing responses remain unchanged.</p></Notice>}
      <section className="panel editor-panel" aria-labelledby="survey-details-heading">
        <div className="panel-heading split"><div><h2 id="survey-details-heading">Survey details</h2><p>Enter information specific to this survey.</p></div><span>SY 2026–2027</span></div>
        <div className="editor-fields">
          <Field id="survey-title" label="Survey title" value={survey.title} onChange={value=>update('title',value)} required placeholder="e.g., Library services feedback — 1st quarter" maxLength={120}/>
          <Field id="survey-type" label="Evaluation type" value={survey.type} onChange={value=>update('type',value)} options={EVALUATION_TYPES} required helper="This determines which evaluation category the draft belongs to."/>
          <div className="editor-wide"><TextAreaField id="survey-description" label="Description / instructions (optional)" value={survey.description} onChange={value=>update('description',value)} placeholder="Describe the purpose of this evaluation for students…" rows={3} maxLength={500}/></div>
          <div className="form-group grade-audience-field"><label id="audience-label">Grade audience <span className="required-mark" aria-hidden="true">*</span></label><div className="grade-checks" role="group" aria-labelledby="audience-label">{GRADE_LEVELS.map(grade=><label className={`grade-check ${survey.grades.includes(grade)?'grade-check-selected':''}`} key={grade}><input type="checkbox" checked={survey.grades.includes(grade)} onChange={()=>toggleGrade(grade)}/><span>Grade {grade}</span></label>)}</div><small className="field-helper">{gradeLabel(survey.grades)} — choose one or more grades.</small></div>
          <Field id="response-deadline" label="Response deadline" type="date" value={survey.deadline} onChange={value=>update('deadline',value)} required helper="Set a custom date for this survey."/>
        </div>
      </section>
      <section className="panel editor-panel" aria-labelledby="survey-questions-heading">
        <div className="panel-heading split"><div><h2 id="survey-questions-heading">Survey questions</h2><p>Write your own questions and choose how students will answer them.</p></div><button type="button" className="btn btn-outline" onClick={addQuestion}>+ Add question</button></div>
        <div className="editor-question-list">{survey.questions.map((q,i)=><section className="editor-question" key={q.id} aria-labelledby={`question-heading-${q.id}`}>
          <div className="editor-question-top"><strong id={`question-heading-${q.id}`}>Question {String(i+1).padStart(2,'0')}</strong><button type="button" className="btn btn-outline btn-sm" disabled={survey.questions.length===1} onClick={()=>removeQuestion(q.id)}>Remove question</button></div>
          <div className="editor-question-fields editor-question-fields-flex">
            <div className="form-group"><label htmlFor={`category-${q.id}`}>Category (optional)</label><input className="text-field" id={`category-${q.id}`} list="survey-category-suggestions" value={q.section} placeholder="e.g., Teaching approach" onChange={e=>updateQuestion(q.id,'section',e.target.value)} maxLength={80}/></div>
            <Field id={`kind-${q.id}`} label="Answer format" value={q.type} onChange={value=>updateQuestion(q.id,'type',value)} options={QUESTION_TYPES}/>
          </div>
          <TextAreaField id={`question-${q.id}`} label="Question / statement" value={q.text} onChange={value=>updateQuestion(q.id,'text',value)} required placeholder="Write the question students should answer…" rows={2} maxLength={500}/>
          {q.type==='choice'&&<div className="question-choice-editor"><div className="panel-heading split"><strong>Answer choices</strong><button type="button" className="btn btn-outline btn-sm" onClick={()=>updateQuestion(q.id,'options',[...q.options,`Option ${q.options.length+1}`])}>+ Add option</button></div>{q.options.map((value,index)=><div className="choice-edit-row" key={`${q.id}-${index}`}><label className="sr-only" htmlFor={`option-${q.id}-${index}`}>Option {index+1} for question {i+1}</label><input id={`option-${q.id}-${index}`} className="text-field" value={value} onChange={e=>updateOption(q.id,index,e.target.value)} placeholder={`Option ${index+1}`}/><button type="button" className="btn btn-outline btn-sm" disabled={q.options.length<=2} onClick={()=>updateQuestion(q.id,'options',q.options.filter((_,j)=>j!==index))}>Remove</button></div>)}</div>}
          <label className="question-required-toggle"><input type="checkbox" checked={q.required} onChange={e=>updateQuestion(q.id,'required',e.target.checked)}/><span>Required question</span></label>
          <small>{q.type==='rating'?'Rating from 1 (Poor) to 5 (Excellent)':q.type==='choice'?'Students select one answer.':'Students type their own response.'}</small>
        </section>)}</div>
      </section>
      <datalist id="survey-category-suggestions">{CATEGORY_SUGGESTIONS.map(category=><option value={category} key={category}/>)}</datalist>
      {error&&<p role="alert" className="error-inline" id="survey-form-error">{error}</p>}
      <Notice><strong>Drafts are visible only in this demonstration.</strong><p>Your custom title, audience, deadline and questions are saved locally in this browser. The existing student evaluation forms still use their demonstration question sets.</p></Notice>
      <div className="editor-bottom-actions"><Link to="/staff/surveys" className="btn btn-outline">Cancel</Link><button className="btn btn-primary" type="submit">{edit?'Save changes':'Save draft'}</button></div>
    </form>
    {showPreview&&<SurveyPreview survey={survey} onClose={()=>setShowPreview(false)}/>}
  </StaffShell>;
}

export function SubjectCatalog(){const {data,setCatalog,notify}=useDemo();const [grade,setGrade]=useState('all'),[strand,setStrand]=useState('All strands'),[search,setSearch]=useState(''),[addOpen,setAddOpen]=useState(false);
 const catalog=data.catalog||SH_SUBJECTS;const filtered=useMemo(()=>catalog.filter(s=>(grade==='all'||s.grades.includes(Number(grade)))&&(strand==='All strands'||s.shared||s.strand===strand)&&s.name.toLowerCase().includes(search.toLowerCase())),[catalog,grade,strand,search]);
 const toggle=id=>{setCatalog(catalog.map(s=>s.id===id?{...s,available:!s.available}:s));notify('Subject availability updated in this browser.')};
 function add(){if(catalog.some(s=>s.id==='entrepreneurship')){setCatalog(catalog.map(s=>s.id==='entrepreneurship'?{...s,available:true}:s))}else setCatalog([...catalog,{id:'entrepreneurship',name:'Entrepreneurship',grades:[11,12],strand:'All strands',shared:true,available:true}]);setAddOpen(false);notify('Subject added to the demo catalog.')}
 return <StaffShell active="surveys"><div className="page-heading staff-form-heading with-action"><div><span className="subtle-breadcrumb"><Link to="/staff/surveys">Survey manager</Link> / Subject availability</span><h1>Senior high subjects</h1></div><button className="btn btn-primary" onClick={()=>setAddOpen(!addOpen)}>Add subject</button></div>
 {addOpen&&<section className="panel catalog-add"><h2>Add a subject preset</h2><p>Entrepreneurship · Grades 11 and 12 · Shared across strands</p><div className="heading-actions"><button className="btn btn-outline" onClick={()=>setAddOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={add}>Add Entrepreneurship</button></div></section>}
 <section className="panel catalog-filters"><Field id="catalog-grade" label="Grade level" value={grade} onChange={setGrade} options={[{value:'all',label:'Grades 11 and 12'},{value:'11',label:'Grade 11'},{value:'12',label:'Grade 12'}]}/><Field id="catalog-strand" label="Strand" value={strand} onChange={setStrand} options={['All strands',...STRANDS]}/><Field id="catalog-search" label="Search subjects" value={search} onChange={setSearch} placeholder="Search by subject name"/></section>
 <section className="panel table-panel"><div className="table-scroll"><table className="data-table staff-table"><thead><tr><th>SUBJECT</th><th>GRADE</th><th>STRAND / SCOPE</th><th>AVAILABILITY</th><th>ACTION</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><strong>{s.name}</strong></td><td>{s.grades.join(', ')}</td><td>{s.strand} · {s.shared?'Shared':'Specialization'}</td><td><Badge tone={s.available?'success':'muted'}>{s.available?'Available':'Hidden'}</Badge></td><td><button className="btn btn-outline btn-sm" onClick={()=>toggle(s.id)}>{s.available?'Hide':'Make available'}</button></td></tr>)}{!filtered.length&&<tr><td colSpan={5}>No subjects found for these filters.</td></tr>}</tbody></table></div></section>
 <Notice><strong>Shared subjects appear for every strand in the selected grade.</strong><p>Specialization subjects appear only for their assigned strand. Hiding a subject prevents new selections; saved responses stay intact.</p></Notice></StaffShell>
}
