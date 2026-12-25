const state = {
  history: [],
  current: null,
  announcements: [
    {tag:"EVENT",title:"Department & Campus Updates",meta:"See the latest notices and events from responsible sections.",poster:"CAMPUS UPDATE"},
    {tag:"NOTICE",title:"Use CampusView for section information",meta:"Check contacts, notices and reporting routes before visiting an office.",poster:"CAMPUSVIEW"},
    {tag:"WORKSHOP",title:"Posters & event notices",meta:"Section administrators can publish posters along with event details.",poster:"EVENT BOARD"}
  ],
  issues: {},
  bots: {
    main: {
      title:"CampusView Assistant",
      intro:"Ask me about a campus service, office, document or process. I answer by topic and keyword.",
      rules:[
        {keys:["study certificate","study certificate","certificate"], answer:"Study certificate: go to the concerned academic/administrative office shown in Campus Services. CampusView will show the section path, office location, contact and the documents normally required. Confirm active hours before visiting."},
        {keys:["bonafide","bonafide certificate"], answer:"Bonafide certificate: use Campus Services → Dean of Academics. Check the listed office, active hours and required documents before visiting."},
        {keys:["exam","remedial","question paper","paper"], answer:"Examination help: Campus Services → Examination Cell. The Examination Bot can guide you on checking papers, remedial-exam payment and related procedures."},
        {keys:["scholarship","fee","fees","tuition","fee payment","fee reimbursement","documents for scholarship"], answer:"Scholarship and fee-related help: Campus Services → Scholarship Section. The Scholarship Bot can explain the documents to carry and where to check your fee/reimbursement information."},
        {keys:["library","book","books"], answer:"Library help: Campus Services → Library. The Library Bot can tell you about book availability, issue/return process and active hours."},
        {keys:["hostel","bh1","bh2","gh1","gh2","room key","keys"], answer:"Hostel help: Explore Campus → Hostels → choose your hostel. Check the warden/caretaker details and use the hostel report box for hostel issues. For room keys, contact the warden/caretaker shown on that hostel page."},
        {keys:["ece","cse","eee","mme","mechanical","civil","chemical"], answer:"Department information: Explore Campus → Engineering Departments → select the department. You will find the HOD profile, contacts, notices and a no-login report box."},
        {keys:["hospital","doctor","emergency"], answer:"Hospital help: Campus Services → Hospital. The page provides location, contact and an issue/report route for emergency service concerns."}
      ]
    }
  }
};

const departments = {
  ECE:{name:"Electronics & Communication Engineering",short:"ECE",head:"HOD — ECE",initials:"ECE",email:"hod.ece@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · ECE Department",adminUser:"eceadmin",adminPass:"ece123"},
  CSE:{name:"Computer Science & Engineering",short:"CSE",head:"HOD — CSE",initials:"CSE",email:"hod.cse@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · CSE Department",adminUser:"cseadmin",adminPass:"cse123"},
  EEE:{name:"Electrical & Electronics Engineering",short:"EEE",head:"HOD — EEE",initials:"EEE",email:"hod.eee@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · EEE Department",adminUser:"eeeadmin",adminPass:"eee123"},
  ME:{name:"Mechanical Engineering",short:"ME",head:"HOD — Mechanical",initials:"ME",email:"hod.me@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · Mechanical Department",adminUser:"meadmin",adminPass:"me123"},
  CE:{name:"Civil Engineering",short:"CE",head:"HOD — Civil",initials:"CE",email:"hod.ce@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · Civil Department",adminUser:"ceadmin",adminPass:"ce123"},
  CHE:{name:"Chemical Engineering",short:"CHE",head:"HOD — Chemical",initials:"CHE",email:"hod.che@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · Chemical Department",adminUser:"cheadmin",adminPass:"che123"},
  MME:{name:"Metallurgical & Materials Engineering",short:"MME",head:"HOD — MME",initials:"MME",email:"hod.mme@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Academic Block · MME Department",adminUser:"mmeadmin",adminPass:"mme123"}
};

const hostels = {
  BH1:{name:"Boys Hostel 1",short:"BH1",head:"Warden — BH1",initials:"W1",email:"warden.bh1@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Boys Hostel 1",adminUser:"bh1admin",adminPass:"bh1123"},
  BH2:{name:"Boys Hostel 2",short:"BH2",head:"Warden — BH2",initials:"W2",email:"guidelearner7@gmail.com",phone:"+91 XXXXX XXXXX",location:"Boys Hostel 2",adminUser:"bh2admin",adminPass:"bh2123"},
  GH1:{name:"Girls Hostel 1",short:"GH1",head:"Warden — GH1",initials:"W1",email:"warden.gh1@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Girls Hostel 1",adminUser:"gh1admin",adminPass:"gh1123"},
  GH2:{name:"Girls Hostel 2",short:"GH2",head:"Warden — GH2",initials:"W2",email:"warden.gh2@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"Girls Hostel 2",adminUser:"gh2admin",adminPass:"gh2123"}
};

const academic = {
  AB1:{name:"Academic Block 1",short:"AB1",head:"Block Administrator — AB1",initials:"AB1",email:"ab1@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"AB1",adminUser:"ab1admin",adminPass:"ab1123"},
  AB2:{name:"Academic Block 2",short:"AB2",head:"Block Administrator — AB2",initials:"AB2",email:"ab2@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",location:"AB2",adminUser:"ab2admin",adminPass:"ab2123"}
};

const services = {
  library:{title:"Library",address:"AB1 · Library Block",head:"Library Administrator",initials:"LIB",email:"library@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:true,report:true,adminUser:"libraryadmin",adminPass:"lib123",desc:"Books, issue/return, availability and library timings."},
  examination:{title:"Examination Cell",address:"AB1 · S2",head:"Examination Cell Administrator",initials:"EX",email:"exams@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:true,report:false,adminUser:"examadmin",adminPass:"exam123",desc:"Examination procedures, papers, remedial examinations and payment guidance."},
  scholarship:{title:"Scholarship Section",address:"AB1 · S3",head:"Scholarship Administrator",initials:"SCH",email:"scholarship@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:true,report:false,adminUser:"scholaradmin",adminPass:"sch123",desc:"Scholarship and fee-related information, documents and reimbursement guidance."},
  higheredu:{title:"Higher Education & Competitive Examinations Cell",address:"AB2 · S1",head:"Cell Administrator",initials:"HE",email:"higheredu@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:false,report:true,adminUser:"highereduadmin",adminPass:"he123",desc:"Higher education opportunities and competitive examination guidance."},
  career:{title:"Career Development & Placement Cell",address:"AB2 · S2",head:"Placement Cell Administrator",initials:"CDP",email:"placements@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:false,report:true,adminUser:"careeradmin",adminPass:"career123",desc:"Placements, career development, recruitment and training information."},
  dean:{title:"Dean of Academics",address:"Administrative Block · Dean Office",head:"Dr. S. Mahaboob Jilani",initials:"DA",email:"da@rguktrkv.ac.in",phone:"08588-283683",bot:false,report:true,adminUser:"deanadmin",adminPass:"dean123",desc:"Academic coordination and Dean of Academics information."},
  hospital:{title:"Hospital / Health Centre",address:"Campus Hospital · Main Campus",head:"Hospital Administrator",initials:"HC",email:"hospital@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:false,report:true,adminUser:"hospitaladmin",adminPass:"hosp123",desc:"Health centre information, availability and emergency service contact."},
  scst:{title:"SC / ST Cell",address:"AB2 · Student Support Wing",head:"SC/ST Cell Administrator",initials:"SC",email:"scst@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:false,report:true,adminUser:"scstadmin",adminPass:"scst123",desc:"Support and information for SC/ST cell matters."},
  laptop:{title:"Laptop Repair Service",address:"AB1 · S5",head:"Laptop Service Administrator",initials:"LR",email:"laptopservice@rguktrkv.ac.in",phone:"+91 XXXXX XXXXX",bot:false,report:true,adminUser:"laptopadmin",adminPass:"lap123",desc:"Laptop repair, service intake and collection information."}
};

const botKnowledge = {
  library:[
    ["available","Availability: search the library catalogue or ask the Library desk for the book title/author. The administrator can publish a current availability list here."],
    ["book","For a book: identify the title, check availability, then approach the issue desk with your student ID/library credentials."],
    ["return","Return: use the library issue/return desk within the due date shown on your issue record."],
    ["hour","Library active hours are published by the Library Administrator on this page. Check the current notice before visiting."]
  ],
  examination:[
    ["paper","To check examination papers: use the Examination Cell's published notice/portal route and follow the paper-access instructions."],
    ["remedial","Remedial exam: check the Examination Cell notice for eligibility, schedule and the payment process before paying."],
    ["pay","Payment: follow the current remedial/examination fee payment instructions published by the Examination Cell."],
    ["exam","For examination procedures, check the latest Examination Cell notice because dates and procedures can change."]
  ],
  scholarship:[
    ["document","Scholarship documents: carry your student ID and the documents specified in the latest scholarship notice. The administrator can publish the exact checklist here."],
    ["documents","Scholarship documents: carry your student ID and the documents specified in the latest scholarship notice. The administrator can publish the exact checklist here."],
    ["fee","For fee/reimbursement checking, use the Scholarship Section route and carry the relevant fee/payment proof if requested."],
    ["scholarship","The Scholarship Section handles scholarship document and fee/reimbursement guidance. Check the latest notice for the current process."]
  ]
};

function init(){
  window.addEventListener("scroll",updateNav,{passive:true});
  window.addEventListener("resize",updateNav);
  new MutationObserver(updateNav).observe(document.getElementById("detailView"),{attributes:true,attributeFilter:["class"]});
  document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
  // a click anywhere on an admin card runs that card's own button
  document.querySelectorAll(".admin-card").forEach(c=>c.addEventListener("click",e=>{if(!e.target.closest("a,button"))c.querySelector("button").click()}));
  renderAnnouncements();
  showBot("main");
}
function renderAnnouncements(){
  document.getElementById("announcementGrid").innerHTML = state.announcements.map(a=>`
    <article class="announcement">
      <div class="poster">${a.poster}</div>
      <div class="announcement-body"><span class="tag">${a.tag}</span><h3>${a.title}</h3><small>${a.meta}</small></div>
    </article>`).join("");
}
// Exactly one top-bar item is highlighted: the section the user has reached
function updateNav(){
  let current=0; // Home
  if(document.getElementById("detailView").classList.contains("active")) current=3; // section pages belong to Explore
  else{
    const line=Math.min(window.innerHeight*0.35,260);
    [["administration",1],["announcements",2],["explore",3]].forEach(([id,i])=>{
      if(document.getElementById(id).getBoundingClientRect().top<=line) current=i;
    });
    // on very tall screens the last section cannot reach the line
    if(window.scrollY>0 && window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2) current=3;
  }
  document.querySelectorAll(".nav-btn").forEach((button,i)=>button.classList.toggle("active",i===current));
}
// short highlight so a tap is visible before the section opens
function pickPath(node,category){
  node.classList.add("picked");
  setTimeout(()=>{node.classList.remove("picked");openCategory(category)},180);
}
function goHome(){
  state.history=[]; state.current=null;
  document.getElementById("homeView").classList.add("active");
  document.getElementById("detailView").classList.remove("active");
  window.scrollTo({top:0,behavior:"smooth"});
  showBot("main");
}
function scrollToId(id){
  document.getElementById("homeView").classList.add("active");
  document.getElementById("detailView").classList.remove("active");
  setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}),20);
}
function openCategory(category){
  state.history.push({type:"home"});
  const title = category==="departments"?"Engineering Departments":category==="hostels"?"Hostels":category==="academic"?"Academic Blocks":"Campus Services";
  let cards="";
  if(category==="departments") cards=Object.keys(departments).map(k=>directoryCard(k,departments[k].name,departments[k].location,()=>openUnit("department",k))).join("");
  if(category==="hostels") cards=Object.keys(hostels).map(k=>directoryCard(k,hostels[k].name,hostels[k].location,()=>openUnit("hostel",k))).join("");
  if(category==="academic") cards=Object.keys(academic).map(k=>directoryCard(k,academic[k].name,academic[k].location,()=>openUnit("academic",k))).join("");
  if(category==="services") cards=Object.keys(services).map(k=>directoryCard(k,services[k].title,services[k].address,()=>openService(k))).join("");
  renderDetail(`<div class="detail-wrap"><span class="eyebrow">CAMPUS DIRECTORY</span><h1>${title}</h1><p>Choose a section to view its responsible contact, notices and student route.</p><div class="category-grid">${cards}</div></div>`,title);
}
// Original line icons drawn for CampusView (24x24, one stroke style)
const ICONS={
  CSE:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  ECE:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  EEE:'<path d="M13 3 5 13h6l-1 8 8-11h-6z"/>',
  ME:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  CE:'<path d="M3 17h18M5 17V9M19 17V9M3 9h18M5 9c2 7 12 7 14 0"/>',
  CHE:'<path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2L14 9V3M8 15h8"/>',
  MME:'<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
  hostel:'<path d="M3 19V5M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
  block:'<path d="M4 21V5l8-2v18M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2"/>',
  library:'<path d="M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>',
  examination:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 13l2.5 2.5 4.5-5"/>',
  scholarship:'<circle cx="12" cy="9" r="6"/><path d="m9 14-1 7 4-2 4 2-1-7"/>',
  higheredu:'<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
  career:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18"/>',
  dean:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  hospital:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  scst:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 14c3 0 5 2 5 5"/>',
  laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="5"/><path d="M12 8V4M2 13v3M22 13v3M9.5 17h5"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>'
};
function icon(name){
  const key=ICONS[name]?name:/^(BH|GH)/.test(name)?"hostel":/^AB/.test(name)?"block":"dean";
  return `<svg class="cv-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[key]}</svg>`;
}
function directoryCard(code,title,loc,fn){
  const id="dc_"+Math.random().toString(36).slice(2,8);
  setTimeout(()=>{const el=document.getElementById(id); if(el) el.onclick=fn;},0);
  return `<button id="${id}" class="directory-card"><span class="dir-icon">${icon(code)}</span><span class="tag">${code}</span><h3>${title}</h3><p>${loc}</p><span class="arrow">Open section →</span></button>`;
}
// Safer event binding for directory cards:
function renderDirectoryCards(items, handlerName){ return items; }

function openUnit(type,key){
  const data = type==="department"?departments[key]:type==="hostel"?hostels[key]:academic[key];
  state.history.push({type:"category", category:type==="department"?"departments":type==="hostel"?"hostels":"academic"});
  const isHostel=type==="hostel", isAcademic=type==="academic";
  const profileExtra = isHostel ? `<div class="contact-line"><b>Caretaker</b><span>Campus Caretaker · ${data.location}</span></div>` : "";
  const reportTitle = isAcademic ? "Report an Academic Block Issue" : isHostel ? "Report a Hostel Issue" : `Report to ${data.short} HOD`;
  const notices = isHostel ? ["Hostel notice board — current updates are published by the warden.","Maintenance updates can be posted by the hostel administrator."] : isAcademic ? ["Academic block notices — room/lab updates can be published here.","Students can check the block before visiting."] : [`${data.short} department notices and event posters appear here.`,`Department administrators can publish notices, meetings and event posters.`];
  renderDetail(`
    <div class="detail-wrap">
      <div class="profile-hero">
        <div class="profile-photo">${data.initials}</div>
        <div class="profile-meta"><span class="eyebrow">${data.short}</span><h1>${data.name}</h1><p>${data.head}</p><p>${data.email} · ${data.phone}</p><p>${data.location}</p><span class="status-pill">● Responsible contact</span></div>
        <div class="profile-actions"><button class="small-btn" onclick="openAdminLogin('${type}','${key}')">Section Admin Login</button><button class="small-btn" onclick="openContact('${data.head}','${data.email}','${data.phone}')">Contact</button></div>
      </div>
      <div class="detail-grid">
        <div class="panel"><h2>Notices & Updates</h2>${notices.map(n=>`<div class="notice"><b>${n}</b><small>Posted by section administrator · Demo content</small></div>`).join("")}<div class="notice"><b>Event / meeting posters can be published here.</b><small>Poster uploads are represented in the prototype.</small></div></div>
        <div class="panel"><h2>Section Information</h2><div class="contact-line"><b>Location</b><span>${data.location}</span></div><div class="contact-line"><b>Contact</b><span>${data.phone}</span></div><div class="contact-line"><b>Email</b><span>${data.email}</span></div>${profileExtra}</div>
      </div>
      ${reportSection(key,reportTitle,data.email,data.name)}
    </div>`, `${data.short} · ${data.name}`);
  showBot(null);
}
function openService(key){
  const data=services[key];
  state.history.push({type:"category",category:"services"});
  const report = data.report ? reportSection(key,key==="hospital"?"Report an Emergency":`Report to ${data.title}`,data.email,data.title) : `<div class="detail-grid"><div class="panel"><h2>How this section helps</h2><div class="notice"><b>Use the assistant for common questions.</b><small>The section administrator can update notices when procedures change.</small></div></div><div class="panel"><h2>Current Information</h2><p>${data.desc}</p></div></div>`;
  renderDetail(`
    <div class="detail-wrap">
      <div class="profile-hero">
        <div class="profile-photo">${data.initials}</div>
        <div class="profile-meta"><span class="eyebrow">CAMPUS SERVICE</span><h1>${data.title}</h1><p>${data.head}</p><p>${data.email} · ${data.phone}</p><p>${data.address}</p><span class="status-pill">● Section contact</span></div>
        <div class="profile-actions"><button class="small-btn" onclick="openAdminLogin('service','${key}')">Section Admin Login</button><button class="small-btn" onclick="openContact('${data.head}','${data.email}','${data.phone}')">Contact</button></div>
      </div>
      <div class="detail-grid">
        <div class="panel"><h2>Notices & Updates</h2><div class="notice"><b>${data.title} notices appear here.</b><small>Administrators can publish text notices, meeting details and poster announcements.</small></div><div class="notice"><b>Address: ${data.address}</b><small>Use this location when visiting the section.</small></div></div>
        <div class="panel"><h2>Section Contact</h2><div class="contact-line"><b>Responsible person</b><span>${data.head}</span></div><div class="contact-line"><b>Email</b><span>${data.email}</span></div><div class="contact-line"><b>Phone</b><span>${data.phone}</span></div></div>
      </div>
      ${report}
    </div>`,data.title);
  if(data.bot) showBot(key); else showBot(null);
}
function reportSection(key,title,email,name){
  return `<div class="detail-grid">
        <div class="panel report-box"><h2>${title}</h2><p>No login is required. Your message is routed to the responsible section contact.</p><label>Your message</label><textarea id="reportText" rows="5" placeholder="Describe the issue or request..."></textarea><button class="primary-btn" onclick="sendReport('${email}','${name}','${key}')">Send Message</button></div>
        <div class="panel issue-list"><h2>Reported Issues</h2><div id="issueList">${renderIssues(key)}</div></div>
      </div>`;
}
function renderIssues(key){
  const arr=state.issues[key]||[];
  return arr.length ? arr.map(i=>`<div class="issue"><b>${i.text.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</b><small>${i.time}</small></div>`).join("") : `<p>No issues have been submitted in this demo section.</p>`;
}
function sendReport(email,section,key){
  const text=document.getElementById("reportText")?.value.trim();
  if(!text){alert("Please enter a message.");return}
  state.issues[key]=state.issues[key]||[];
  state.issues[key].unshift({text,time:"Just now"});
  const list=document.getElementById("issueList"); if(list) list.innerHTML=renderIssues(key);
  document.getElementById("reportText").value="";
}
function renderDetail(content,breadcrumb){
  document.getElementById("homeView").classList.remove("active");
  document.getElementById("detailView").classList.add("active");
  document.getElementById("breadcrumb").textContent=breadcrumb;
  document.getElementById("detailContent").innerHTML=content;
  window.scrollTo({top:0,behavior:"smooth"});
}
function goBack(){
  const previous=state.history.pop();
  if(!previous){goHome();return}
  if(previous.type==="home"){goHome();return}
  if(previous.type==="category"){openCategory(previous.category); state.history.pop(); return}
}
function openContact(title,email="+91 XXXXX XXXXX",phone=""){
  showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">CONTACT</span><h2>${title}</h2><div class="contact-line"><b>Email</b><span>${email}</span></div><div class="contact-line"><b>Phone</b><span>${phone||"+91 XXXXX XXXXX"}</span></div>`);
}
const adminContacts = {
  director:{role:"Director",name:"Prof. G. Vijaya Prakash",email:"director@rguktrkv.ac.in",phone:"08588-283603"},
  ao:{role:"Administrative Officer (I/c)",name:"Dr. Ratna Kumari Challa",email:"ao@rguktrkv.ac.in",phone:"08588-283687"}
};
function openMainReport(who){
  const c=adminContacts[who];
  showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">ADMINISTRATION</span><h2>${c.role}</h2><p>${c.name}<br>${c.email} · ${c.phone}</p><div class="report-box"><label>Your message</label><textarea id="mainReport" rows="5" placeholder="Describe your concern..."></textarea><button class="primary-btn" onclick="sendMainReport('${who}')">Send Message</button></div><div class="issue-list"><h3>Reported Issues</h3><div id="mainIssueList">${renderIssues("admin_"+who)}</div></div>`);
}
function sendMainReport(who){
  const box=document.getElementById("mainReport"), t=box.value.trim(); if(!t){alert("Please enter a message.");return}
  const key="admin_"+who;
  state.issues[key]=state.issues[key]||[];
  state.issues[key].unshift({text:t,time:"Just now"});
  document.getElementById("mainIssueList").innerHTML=renderIssues(key);
  box.value="";
}
function openAdminDirectory(){scrollToId("administration")}
function openMainAdmin(){openMainAdminModal()}
function openMainAdminModal(){
  showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">ADMINISTRATION LOGIN</span><h2>Director / AO</h2><p>Campus-level administrators can review section data and publish main-campus announcements.</p><div class="login-form"><input id="mainUser" placeholder="Username"><input id="mainPass" type="password" placeholder="Password"><button class="primary-btn" onclick="mainLogin()">Login</button></div>`);
}
function mainLogin(){
  const u=document.getElementById("mainUser").value,p=document.getElementById("mainPass").value;
  if((u==="director"&&p==="director123")||(u==="ao"&&p==="ao123")){
    showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">ADMIN PANEL</span><h2>${u==="director"?"Director":"AO"} Dashboard</h2><p>Review campus-wide reports, review section information and update the main announcement board.</p><div class="panel"><b>Campus reports</b><p>Section-specific reports are visible to authorized administration.</p><label>New announcement</label><input id="newAnnouncement" placeholder="Announcement title"><button class="primary-btn" onclick="addAnnouncement()">Publish Announcement</button></div>`);
  } else alert("Invalid demo credentials.");
}
function addAnnouncement(){
  const t=document.getElementById("newAnnouncement").value.trim(); if(!t)return;
  state.announcements.unshift({tag:"NOTICE",title:t,meta:"Published by campus administration.",poster:"NEW NOTICE"});
  renderAnnouncements(); closeModal(); scrollToId("announcements");
}
function openAdminLogin(type,key){
  const data=type==="department"?departments[key]:type==="hostel"?hostels[key]:type==="academic"?academic[key]:services[key];
  showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">SECTION ADMINISTRATOR</span><h2>${data.head}</h2><p>Only the responsible administrator can update this section.</p><div class="login-form"><input id="secUser" placeholder="Username"><input id="secPass" type="password" placeholder="Password"><button class="primary-btn" onclick="sectionLogin('${type}','${key}')">Login</button></div>`);
}
function sectionLogin(type,key){
  const data=type==="department"?departments[key]:type==="hostel"?hostels[key]:type==="academic"?academic[key]:services[key];
  if(document.getElementById("secUser").value===data.adminUser && document.getElementById("secPass").value===data.adminPass){
    showModal(`<button class="modal-close" onclick="closeModal()">×</button><span class="eyebrow">SECTION ADMIN PANEL</span><h2>${data.name||data.title}</h2><p>Update notices, publish posters and review reports for this section.</p><div class="panel"><b>Reports</b><p>Review messages submitted by students from this section.</p><label>New notice</label><input placeholder="Notice title"><label>Poster / event</label><input type="file" accept="image/*"><button class="primary-btn" onclick="alert('Demo update saved. In the real system this will update the shared database.');closeModal()">Save Update</button></div>`);
  } else alert("Invalid demo credentials.");
}
function showBot(key){
  const root=document.getElementById("botRoot"); root.innerHTML="";
  if(key===null)return;
  const info=key==="main"?state.bots.main:{
    library:{title:"Library Bot",intro:"Ask about books, availability, issue/return and active hours."},
    examination:{title:"Examination Bot",intro:"Ask about papers, remedial exams and payment procedures."},
    scholarship:{title:"Scholarship Bot",intro:"Ask about scholarship documents and fee/reimbursement checks."}
  }[key];
  if(!info)return;
  root.innerHTML=`<button class="bot-orb" aria-label="Open campus assistant" onclick="openBotWindow('${key}')">${icon("bot")}</button>`;
}
const botUI={
  main:{topics:"Scholarship, library, exams, hostels, certificates, hospital and departments",chips:[["Scholarship","scholarship"],["Library","library"],["Exams","exam"],["Hostel","hostel"],["Certificate","certificate"],["Hospital","hospital"]]},
  library:{topics:"Book availability, issue/return and active hours",chips:[["Availability","available"],["Get a book","book"],["Return","return"],["Active hours","hour"]]},
  examination:{topics:"Exam papers, remedial exams and payment",chips:[["Papers","paper"],["Remedial exam","remedial"],["Payment","pay"],["Procedure","exam"]]},
  scholarship:{topics:"Scholarship documents and fee/reimbursement checks",chips:[["Documents","document"],["Fee check","fee"],["Scholarship","scholarship"]]}
};
function botInfo(key){
  return key==="main"?state.bots.main:{library:{title:"Library Bot",intro:"Ask about books, availability, issue/return and active hours."},examination:{title:"Examination Bot",intro:"Ask about papers, remedial exams and payment procedures."},scholarship:{title:"Scholarship Bot",intro:"Ask about scholarship documents and fee/reimbursement checks."}}[key];
}
function openBotWindow(key){
  const info=botInfo(key), ui=botUI[key];
  document.getElementById("botRoot").innerHTML=`<div class="bot-window" role="dialog" aria-label="${info.title}">
    <div class="bot-head"><span class="bot-avatar">${icon("bot")}</span><div><b>${info.title}</b><small>Topic-based assistant</small></div><button class="bot-close" aria-label="Close" onclick="closeBot('${key}')">×</button></div>
    <div class="bot-topics"><b>I can help with:</b> ${ui.topics}</div>
    <div class="bot-body" id="botBody" aria-live="polite"><div class="bot-msg">${info.intro}</div></div>
    <div class="bot-chips">${ui.chips.map(c=>`<button onclick="askBot('${key}','${c[1]}','${c[0]}')">${c[0]}</button>`).join("")}</div>
    <div class="bot-input-row"><input class="bot-input" id="botInput" placeholder="Type a keyword..." onkeydown="if(event.key==='Enter')askBot('${key}')"><button class="bot-send" onclick="askBot('${key}')">Send</button></div></div>`;
}
function closeBot(key){
  const win=document.querySelector(".bot-window"); if(!win)return;
  win.classList.add("closing");
  setTimeout(()=>{if(win.isConnected)showBot(key)},180);
}
function addBotMsg(body,cls,text){
  const m=document.createElement("div"); m.className=cls; m.textContent=text;
  body.appendChild(m); body.scrollTop=body.scrollHeight; return m;
}
function askBot(key,chip,label){
  const input=document.getElementById("botInput"),q=chip||input.value.trim();if(!q)return;
  const body=document.getElementById("botBody");
  addBotMsg(body,"bot-msg user",label||q);
  if(!chip)input.value="";
  let answer="I couldn't identify that topic yet. Try a keyword such as fee, certificate, library, book, return, exam, remedial or scholarship.";
  if(key==="main"){
    const rule=state.bots.main.rules.find(r=>r.keys.some(k=>q.toLowerCase().includes(k)));
    if(rule)answer=rule.answer;
  }else{
    const rule=(botKnowledge[key]||[]).find(r=>q.toLowerCase().includes(r[0]));
    if(rule)answer=rule[1];
  }
  const typing=addBotMsg(body,"bot-msg typing","");
  typing.innerHTML="<i></i><i></i><i></i>"; typing.setAttribute("aria-label","Typing");
  setTimeout(()=>{typing.className="bot-msg";typing.removeAttribute("aria-label");typing.textContent=answer;body.scrollTop=body.scrollHeight},650);
}
function showModal(html){document.getElementById("modalCard").innerHTML=html;document.getElementById("modal").classList.add("open")}
function closeModal(){document.getElementById("modal").classList.remove("open")}
window.addEventListener("DOMContentLoaded",init);
