export const STUDENT_NAME = 'Raymund Stephen L. Pamor';
export const STUDENT_LRN = '112660120043';
export const STAFF_NAME = 'Dr. Julian Vance';
export const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
export const TEACHER_QUESTIONS = [
  'The teacher explains concepts clearly and uses helpful examples.',
  'The teacher uses varied activities and learning materials.',
  'The teacher checks understanding and offers useful feedback.',
  'The teacher encourages questions and class discussion.',
  'The teacher communicates instructions respectfully and clearly.',
  'The teacher starts and ends classes on time.',
  'The teacher is consistently present and prepared for lessons.',
];
export const FACILITY_QUESTIONS = [
  'The facility is clean and well maintained.',
  'Equipment is available, functional, and safe to use.',
  'The facility is accessible and easy to navigate.',
  'Staff treat students with courtesy and respect.',
  'Staff respond promptly to requests and concerns.',
  'Staff provide useful technical help and guidance.',
];
export const TEACHER_STEPS = [
  {label:'Teaching approach', items:[0,1,2]},
  {label:'Communication', items:[3,4]},
  {label:'Punctuality', items:[5,6]},
  {label:'Comments', items:[]},
];
export const FACILITY_STEPS = [
  {label:'Facility', items:[0,1,2]},
  {label:'Staff', items:[3,4,5]},
  {label:'Comments', items:[]},
];
export const TEACHERS = [
  {id:'dizon', name:'Mr. Dizon', subtitle:'Associate Professor', subject:'Mathematics', due:'30 Nov 2026'},
  {id:'chen', name:'Prof. Daniel Chen', subtitle:'Senior Lecturer', subject:'Filipino', due:'30 Nov 2026'},
  {id:'williams', name:'Dr. Sofia Williams', subtitle:'Assistant Professor', subject:'Araling Panlipunan', due:'30 Nov 2026'},
  {id:'patel', name:'Prof. Ravi Patel', subtitle:'Lecturer', subject:'English', due:'30 Nov 2026'},
];
export const FACILITIES = [
  {id:'library', name:'Library', subtitle:'School facility', subject:'Learning resources', due:'30 Nov 2026'},
  {id:'gym', name:'Gymnasium', subtitle:'School facility', subject:'Sports and recreation', due:'30 Nov 2026'},
  {id:'cafeteria', name:'Cafeteria', subtitle:'School facility', subject:'Food and dining', due:'30 Nov 2026'},
  {id:'laboratory', name:'Science Laboratory', subtitle:'School facility', subject:'Laboratory spaces', due:'30 Nov 2026'},
  {id:'classrooms', name:'Classrooms', subtitle:'School facility', subject:'Teaching spaces', due:'30 Nov 2026'},
  {id:'restrooms', name:'Restrooms', subtitle:'School facility', subject:'Health and sanitation', due:'30 Nov 2026'},
];
export const SURVEYS = [
  {id:'teachers', title:'Subject teachers', subtitle:'Teaching and classroom experience', responses:168, invited:200},
  {id:'facilities', title:'Facilities and staff', subtitle:'School spaces and support services', responses:135, invited:150},
  {id:'advisers', title:'Class advisers', subtitle:'Advisory guidance and student support', responses:0, invited:120},
  {id:'general', title:'General staff', subtitle:'Administrative and non-teaching support', responses:0, invited:100},
];
export const questionsFor = type => type === 'teacher' ? TEACHER_QUESTIONS : type === 'facility' ? FACILITY_QUESTIONS : type === 'adviser' ? ADVISER_QUESTIONS : GENERAL_QUESTIONS;
export const stepsFor = type => type === 'teacher' ? TEACHER_STEPS : type === 'facility' ? FACILITY_STEPS : SINGLE_STEP;
export const itemsFor = type => type === 'teacher' ? TEACHERS : type === 'facility' ? FACILITIES : type === 'adviser' ? ADVISERS : GENERAL_STAFF;
export const itemKey = (type,id) => `${type}:${id}`;
export const countAnswers = item => (item?.ratings ?? []).filter(n => Number.isInteger(n) && n >= 1 && n <= 5).length;

// New screens in the November 30 Figma revision (HCI demo data only).
export const ADVISER_QUESTIONS = [
  'My adviser listens to concerns and offers helpful guidance.',
  'My adviser treats students fairly and respectfully.',
  'My adviser communicates class information clearly and on time.',
];
export const GENERAL_QUESTIONS = [
  'The staff provide courteous and respectful assistance.',
  'School services are handled efficiently and reliably.',
  'Staff explain procedures clearly and respond to concerns.',
];
export const ADVISERS = TEACHERS.map(t=>({...t,subject:'Class advisory'}));
export const GENERAL_STAFF = [{id:'office',name:'General staff',subtitle:'School support team',subject:'Administrative services',due:'30 Nov 2026'}];
export const SINGLE_STEP = [{label:'Evaluation',items:[0,1,2]}];
export const GRADE_LEVELS = [7,8,9,10,11,12];
export const STRANDS = ['TVL–ICT','ABM','STEM','HUMSS','GAS'];
export const JUNIOR_SUBJECTS = ['Mathematics','English','Science','MAPEH','Filipino','Araling Panlipunan'];
export const SH_SUBJECTS = [
  {id:'oral',name:'Oral Communication',grades:[11,12],strand:'All strands',shared:true,available:true},
  {id:'personal',name:'Personal Development',grades:[11,12],strand:'All strands',shared:true,available:true},
  {id:'research',name:'Practical Research 1',grades:[11],strand:'All strands',shared:true,available:true},
  {id:'css',name:'Computer System Servicing',grades:[11,12],strand:'TVL–ICT',shared:false,available:true},
  {id:'business',name:'Business Mathematics',grades:[11],strand:'ABM',shared:false,available:true},
  {id:'economics',name:'Applied Economics',grades:[12],strand:'ABM',shared:false,available:true},
  {id:'biology',name:'General Biology 1',grades:[11],strand:'STEM',shared:false,available:true},
  {id:'writing',name:'Creative Writing',grades:[11,12],strand:'HUMSS',shared:false,available:false},
];
export const SUBJECT_RANKINGS = [
  {id:'dizon',name:'Mr. Dizon',rank:1,responses:48,score:4.8,assignment:'Mathematics 10 + 2 subjects',advisory:'Grade 12 · ABM – A',adviserScore:4.8,adviserResponses:32,subjects:[['Mathematics 10','Grade 10 · All sections',20,4.9],['Business Mathematics','Grade 11 · ABM',16,4.8],['Applied Economics','Grade 12 · ABM',12,4.6]],criteria:[4.9,4.8,4.7,4.8]},
  {id:'chen',name:'Prof. Daniel Chen',rank:2,responses:45,score:4.5,assignment:'Filipino 9 + 1 subject',advisory:'Grade 11 · ABM – A',adviserScore:4.6,adviserResponses:28,subjects:[['Filipino 9','Grade 9 · All sections',25,4.6],['Filipino 10','Grade 10 · All sections',20,4.4]],criteria:[4.6,4.5,4.4,4.5]},
  {id:'williams',name:'Dr. Sofia Williams',rank:3,responses:40,score:4.2,assignment:'Araling Panlipunan 8',advisory:'Grade 9 · Rizal',adviserScore:4.4,adviserResponses:30,subjects:[['Araling Panlipunan 8','Grade 8 · All sections',40,4.2]],criteria:[4.3,4.2,4.1,4.2]},
  {id:'patel',name:'Prof. Ravi Patel',rank:4,responses:35,score:4.0,assignment:'English 9 + 1 subject',advisory:'Grade 10 · Bonifacio',adviserScore:4.1,adviserResponses:30,subjects:[['English 9','Grade 9 · All sections',20,4.1],['English 10','Grade 10 · All sections',15,3.9]],criteria:[4.1,4.0,3.9,4.0]},
];
export const DEFAULT_SURVEY_DRAFTS = [{id:'subject-v2',title:'Subject teacher evaluation · 2nd quarter',type:'teachers',audience:'Grades 7–12',deadline:'30 November 2026',questions:[
  {id:'q1',section:'Teaching approach',text:'The teacher explains lessons clearly.'},
  {id:'q2',section:'Communication',text:'The teacher welcomes questions and explains feedback.'},
  {id:'q3',section:'Punctuality',text:'The teacher starts and ends classes on time.'},
],state:'live',version:1}];
// Preserve previous exports while adding the new evaluation categories.
export const questionsForLatest = type => type==='teacher'?TEACHER_QUESTIONS:type==='facility'?FACILITY_QUESTIONS:type==='adviser'?ADVISER_QUESTIONS:GENERAL_QUESTIONS;
export const stepsForLatest = type => type==='teacher'?TEACHER_STEPS:type==='facility'?FACILITY_STEPS:SINGLE_STEP;
export const itemsForLatest = type => type==='teacher'?TEACHERS:type==='facility'?FACILITIES:type==='adviser'?ADVISERS:GENERAL_STAFF;
