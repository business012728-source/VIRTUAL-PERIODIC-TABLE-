// ============================================================
// Virtual Periodic Table — Full Logic
// ============================================================

const NAMES = "Hydrogen,Helium,Lithium,Beryllium,Boron,Carbon,Nitrogen,Oxygen,Fluorine,Neon,Sodium,Magnesium,Aluminium,Silicon,Phosphorus,Sulfur,Chlorine,Argon,Potassium,Calcium,Scandium,Titanium,Vanadium,Chromium,Manganese,Iron,Cobalt,Nickel,Copper,Zinc,Gallium,Germanium,Arsenic,Selenium,Bromine,Krypton,Rubidium,Strontium,Yttrium,Zirconium,Niobium,Molybdenum,Technetium,Ruthenium,Rhodium,Palladium,Silver,Cadmium,Indium,Tin,Antimony,Tellurium,Iodine,Xenon,Caesium,Barium,Lanthanum,Cerium,Praseodymium,Neodymium,Promethium,Samarium,Europium,Gadolinium,Terbium,Dysprosium,Holmium,Erbium,Thulium,Ytterbium,Lutetium,Hafnium,Tantalum,Tungsten,Rhenium,Osmium,Iridium,Platinum,Gold,Mercury,Thallium,Lead,Bismuth,Polonium,Astatine,Radon,Francium,Radium,Actinium,Thorium,Protactinium,Uranium,Neptunium,Plutonium,Americium,Curium,Berkelium,Californium,Einsteinium,Fermium,Mendelevium,Nobelium,Lawrencium,Rutherfordium,Dubnium,Seaborgium,Bohrium,Hassium,Meitnerium,Darmstadtium,Roentgenium,Copernicium,Nihonium,Flerovium,Moscovium,Livermorium,Tennessine,Oganesson".split(",");
const SYMBOLS = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const MASSES = "1.008 4.0026 6.94 9.0122 10.81 12.011 14.007 15.999 18.998 20.180 22.990 24.305 26.982 28.085 30.974 32.06 35.45 39.948 39.098 40.078 44.956 47.867 50.942 51.996 54.938 55.845 58.933 58.693 63.546 65.38 69.723 72.630 74.922 78.971 79.904 83.798 85.468 87.62 88.906 91.224 92.906 95.95 98 101.07 102.91 106.42 107.87 112.41 114.82 118.71 121.76 127.60 126.90 131.29 132.91 137.33 138.91 140.12 140.91 144.24 145 150.36 151.96 157.25 158.93 162.50 164.93 167.26 168.93 173.05 174.97 178.49 180.95 183.84 186.21 190.23 192.22 195.08 196.97 200.59 204.38 207.2 208.98 209 210 222 223 226 227 232.04 231.04 238.03 237 244 243 247 247 251 252 257 258 259 266 267 268 269 270 277 278 281 282 285 286 289 289 293 294 294".split(" ");

const CAT = {
  "Alkali Metal": ["#fca5a5", [3,11,19,37,55,87]],
  "Alkaline Earth Metal": ["#fde68a", [4,12,20,38,56,88]],
  "Metalloid": ["#99f6e4", [5,14,32,33,51,52]],
  "Non-metal": ["#bbf7d0", [1,6,7,8,15,16,34]],
  "Halogen": ["#a5f3fc", [9,17,35,53,85,117]],
  "Noble Gas": ["#d8b4fe", [2,10,18,36,54,86,118]],
  "Post-transition Metal": ["#bfdbfe", [13,31,49,50,81,82,83,84,113,114,115,116]],
  "Lanthanide": ["#f9a8d4", range(57,71)],
  "Actinide": ["#fda4af", range(89,103)],
  "Transition Metal": ["#c7d2fe", [...range(21,30),...range(39,48),...range(72,80),...range(104,112)]]
};
const DK = {
  "Alkali Metal":"#9f1239","Alkaline Earth Metal":"#92400e","Metalloid":"#0f766e",
  "Non-metal":"#166534","Halogen":"#0e7490","Noble Gas":"#6b21a8",
  "Post-transition Metal":"#1e40af","Lanthanide":"#9d174d","Actinide":"#be123c","Transition Metal":"#3730a3"
};
function range(a,b){let x=[];for(let i=a;i<=b;i++)x.push(i);return x}
const GAS=[1,2,7,8,9,10,17,18,36,54,86,118], LIQ=[35,80];

const E = NAMES.map((n,i) => {
  const z=i+1;
  let c="", row, col;
  for(const k in CAT) if(CAT[k][1].includes(z)) c=k;
  if(z<3){row=1;col=z==1?1:18}
  else if(z<11){row=2;col=z<5?z-2:z+8}
  else if(z<19){row=3;col=z<13?z-10:z}
  else if(z<37){row=4;col=z-18}
  else if(z<55){row=5;col=z-36}
  else if(z<57||(z>71&&z<87)){row=6;col=z<57?z-54:z-68}
  else if(z<72){row=9;col=z-54}
  else if(z<89||z>103){row=7;col=z<89?z-86:z-100}
  else{row=10;col=z-86}
  return{z,n,s:SYMBOLS[i],m:MASSES[i],c,row,col,st:GAS.includes(z)?"Gas":LIQ.includes(z)?"Liquid":"Solid"};
});

const $ = id => document.getElementById(id);
let sel=null, catFilter="", U=null, quizMode=0, qq={n:0,s:0}, fi=0, flip=false;
let acFailCount=parseInt(localStorage.getItem("vpt_ac_fail")||"0"),acLockUntil=parseInt(localStorage.getItem("vpt_ac_lock")||"0");
let rxn=null;

function cfg(z){
  const o=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1],[6,0],[4,3],[5,2],[6,1],[7,0],[5,3],[6,2],[7,1]];
  const L="spdf";
  let l=z, t="", sh=[];
  for(const[n,k]of o){
    if(l<=0)break;
    const cnt=Math.min(l,2*(2*k+1));
    l-=cnt;
    t+=n+L[k]+sup(cnt)+" ";
    sh[n-1]=(sh[n-1]||0)+cnt;
  }
  return{t:t.trim(), sh:sh.map(x=>x||0)};
}
function sup(n){return String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d])}

// LOGIN SYSTEM
const CODE="010428";
const CLS=["11th Science (FYJC)","12th Science (SYJC)","F.Y.B.Sc","S.Y.B.Sc","T.Y.B.Sc","Other"];
const DIVISIONS="ABCDEFGH".split("");
const COL="Ramanand Arya D.A.V. College (Autonomous), Bhandup East, Mumbai 400042";
const FL=[
  ["Mobile","Your mobile number","Mo","tel","10-digit mobile number",[]],
  ["Name","What's your name?","Nm","text","Full name",[]],
  ["Birth date","Date of birth","Db","date","",[]],
  ["Division","Your division","Dv","select","",DIVISIONS],
  ["Roll","Roll number","Rn","text","Roll number",[]],
  ["College","Your college","Co","select","",[COL,"Other College"]],
  ["Code","Access code","Ac","password","6-digit access code",[]],
  ["Class","Your class","Cl","select","",CLS]
];
const SUB=[
  "Enter your 10-digit mobile number.",
  "Tell us your full name.",
  "Pick your birth date.",
  "Choose your division.",
  "Enter your roll number.",
  "Choose your college.",
  "Enter the access code.",
  "Choose the class you study in."
];
let md="L", stp=0, form={};

function db(){return JSON.parse(localStorage.vpt_users||"{}")}

function mode(m){
  md=m; stp=0; form={};
  const tL=$("tL"), tN=$("tN");
  if(tL) tL.className=m=="L"?"on":"";
  if(tN) tN.className=m=="N"?"on":"";
  draw();
}

function seq(){return md=="L"?[0,6]:[0,1,2,7,3,4,5,6]}

function draw(){
  const i=seq()[stp], f=FL[i];
  $("stn").textContent=stp+1;
  $("sts").textContent=f[2];
  $("stl").textContent=f[0];
  $("pb").style.width=(stp+1)/seq().length*100+"%";
  $("q").textContent=md=="L"&&i==0?"Login with mobile number":f[1];
  $("sub").textContent=SUB[i];
  if(f[3]=="select"){
    const selHTML=i==5?`<select id="v">${f[5].map(o=>`<option ${form[i]==o?"selected":""}>${o}</option>`).join("")}</select><input id="oc" style="display:none;margin-top:6px" placeholder="Your college name">`:`<select id="v">${f[5].map(o=>`<option ${form[i]==o?"selected":""}>${o}</option>`).join("")}</select>`;
    $("fld").innerHTML=selHTML;
    if(i==5)$("v").onchange=e=>{$("oc").style.display=e.target.value=="Other College"?"block":"none"};
  } else {
    $("fld").innerHTML=`<input id="v" type="${f[3]}" placeholder="${f[4]}" value="${form[i]||""}" ${i==0?'maxlength="10"':''}>`;
  }
  if(i==2){$("v").max=new Date().toISOString().slice(0,10);$("v").oninput=ageShow;ageShow();}
  $("err").textContent="";
  $("back").style.visibility=stp?"visible":"hidden";
  $("nx").textContent=stp==seq().length-1?(md=="L"?"Login":"Create & Enter"):"Continue →";
  if($("v"))$("v").focus();
}

function ageShow(){
  const v=$("v").value;
  if(!v)return;
  const b=new Date(v), n=new Date();
  let m=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth();
  if(n.getDate()<b.getDate())m--;
  let ago=$("age");
  if(!ago){ago=document.createElement("div");ago.id="age";ago.className="agebox";$("fld").after(ago);}
  ago.innerHTML=m<0?"Birth date is in the future":`🎂 Your age: <b>${Math.floor(m/12)}</b> years <b>${m%12}</b> months`;
}

function step(d){
  const i=seq()[stp];
  if(d<0){stp--;return draw()}
  let v=$("v").value.trim();
  if(i==5&&v=="Other College")v=$("oc")?$("oc").value.trim():"";
  const bad=!v?"Please fill this field":
    i==0&&!/^\d{10}$/.test(v)?"Enter a valid 10-digit mobile number":
    i==2&&new Date(v)>new Date()?"Birth date cannot be in the future":
    i==6&&acLocked()?"Access code locked — wait 30s!":
    i==6&&v!=CODE?(()=>{acFailCount++;localStorage.setItem("vpt_ac_fail",acFailCount);if(acFailCount>=3){acLockUntil=Date.now()+30000;localStorage.setItem("vpt_ac_lock",acLockUntil);}return"Wrong access code ✕";})():"";
  if(bad){$("err").textContent=bad;return;}
  $("err").textContent="";
  form[i]=v;
  if(stp<seq().length-1){stp++;return draw()}
  const u=db();
  if(md=="N"){
    u[form[0]]={mobile:form[0],name:form[1],dob:form[2],cls:form[7],div:form[3],roll:form[4],college:form[5],joined:Date.now()};
    localStorage.vpt_users=JSON.stringify(u);
rememberMobile(form[0]);enter(u[form[0]]);
  } else {
    if(!u[form[0]]){$("err").textContent="No profile found. Create a New Profile first.";return;}
    enter(u[form[0]]);
  }
}

function guest(){enter({name:"Guest",guest:1})}
function rememberMobile(nb){localStorage.setItem("vpt_last_mobile_v2",nb);}

function enter(u){
  U=u;
  sessionStorage.setItem("vpt_cur", JSON.stringify(u));
  const loginSection=$("login"), appShell=$("app-shell");
  if(loginSection) loginSection.classList.add("hide");
  if(appShell) appShell.classList.remove("hide");
  if(u.name){
    const avatar=$("profile-avatar"), headerAvatar=$("header-avatar"), profileName=$("profile-name");
    if(avatar){
      if(u.avatar){avatar.style.backgroundImage=`url(${u.avatar})`;avatar.style.backgroundSize="cover";avatar.style.backgroundPosition="center";avatar.textContent=""}
      else{avatar.style.backgroundImage="";avatar.textContent=u.name.trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()}
    }
    if(headerAvatar){
      if(u.avatar){headerAvatar.style.backgroundImage=`url(${u.avatar})`;headerAvatar.style.backgroundSize="cover";headerAvatar.style.backgroundPosition="center";headerAvatar.textContent=""}
      else{headerAvatar.style.backgroundImage="";headerAvatar.textContent=u.name.trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()}
    }
    if(profileName) profileName.textContent=u.name;
  }
  buildTable(); initLegend(); showElement(1);
}

function uploadAvatar(input){
  if(input.files&&input.files[0]){
    const reader=new FileReader();
    reader.onload=function(e){
      const dataUrl=e.target.result;
      if(U){U.avatar=dataUrl;saveU();}
      const avatar=$("profile-avatar"), hAv=$("header-avatar");
      if(avatar){avatar.style.backgroundImage=`url(${dataUrl})`;avatar.style.backgroundSize="cover";avatar.style.backgroundPosition="center";avatar.textContent=""}
      if(hAv){hAv.style.backgroundImage=`url(${dataUrl})`;hAv.style.backgroundSize="cover";hAv.style.backgroundPosition="center";hAv.textContent=""}
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function removeAvatar(e){
  e.stopPropagation(); U.avatar=""; saveU();
  const avatar=$("profile-avatar"), hAv=$("header-avatar");
  if(avatar){avatar.style.backgroundImage="";avatar.style.backgroundPosition="center";avatar.textContent=U.name.trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()}
  if(hAv){hAv.style.backgroundImage="";hAv.style.backgroundPosition="center";hAv.textContent=U.name.trim().split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()}
}
function guestToRegister(){
  sessionStorage.removeItem("vpt_cur");
  U=null;
  var loginSection=document.getElementById("login");
  var appShell=document.getElementById("app-shell");
  if(loginSection) loginSection.classList.remove("hide");
  if(appShell) appShell.classList.add("hide");
  md="N"; stp=0; form={};
  const tL=document.getElementById("tL"), tN=document.getElementById("tN");
  if(tL) tL.className="on";
  if(tN) tN.className="";
  draw();
}
function logout(){sessionStorage.removeItem("vpt_cur");localStorage.removeItem("vpt_last_mobile_v2");location.reload();}

// PERIODIC TABLE
function buildTable(){
  const pt=$("periodic-table"); pt.innerHTML="";
  E.forEach(e=>{
    const d=document.createElement("div");
    d.className="element-cell";
    d.id="e"+e.z;
    d.style.cssText=`grid-column:${e.col};grid-row:${e.row>8?e.row+1:e.row};--cell-color:${CAT[e.c][0]};--cell-text:${DK[e.c]}`;
    d.innerHTML=`<span class="atomic-number">${e.z}</span><span class="symbol">${e.s}</span><span class="name">${e.n}</span>`;
    d.onclick=()=>showElement(e.z);
    pt.appendChild(d);
  });
}
function initLegend(){
  const lc=$("legend-container");
  lc.innerHTML=Object.keys(CAT).map(k=>`<button class="legend-chip" data-k="${k}" onclick="toggleCat('${k}')"><i style="background:${CAT[k][0]}"></i>${k}</button>`).join("");
}
function toggleCat(k){catFilter=catFilter==k?"":k;document.querySelectorAll(".legend-chip").forEach(c=>c.classList.toggle("active",c.dataset.k==catFilter));filterTable();}
function filterTable(){
  const q=$("search-input")?$("search-input").value.toLowerCase():"";
  const st=$("filter-state")?$("filter-state").value:"";
  E.forEach(e=>{
    const ok=(!q||e.n.toLowerCase().includes(q)||e.s.toLowerCase()==q||String(e.z)==q)&&(!catFilter||e.c==catFilter)&&(!st||e.st==st);
    const el=$("e"+e.z);
    if(el){el.classList.toggle("dimmed",!ok);el.classList.remove("selected");}
  });
}
function resetFilters(){
  $("search-input").value=""; $("filter-state").value=""; catFilter="";
  document.querySelectorAll(".legend-chip").forEach(c=>c.classList.remove("active"));
  filterTable();
}

function showElement(z){
  const e=E[z-1]; sel=z;
  document.querySelectorAll(".element-cell").forEach(x=>x.classList.remove("selected"));
  const el=$("e"+z); if(el)el.classList.add("selected");
  $("panel-symbol").textContent=e.s; $("panel-name").textContent=e.n;
  const catEl=$("panel-category"); catEl.textContent=e.c; catEl.style.background=CAT[e.c][0]; catEl.style.color=DK[e.c];
  const per=e.row>8?e.row-3:e.row; const c=cfg(z);
  $("panel-props").innerHTML=[
    ["Atomic number",`${z} Z`],["Atomic mass",`${e.m} u`],["Group / Period",`${per}/${e.col}`],
    ["Natural state",e.st],["Protons · Electrons · Neutrons",`${z} · ${z} · ${Math.round(e.m)-z}`],
    ["Electronic config",c.t],["Shells (K, L, M…)!",c.sh.join(", ")],["Category",e.c]
  ].map(a=>`<div class="property-row"><span class="property-label">${a[0]}</span><span class="property-value">${a[1]}</span></div>`).join("");
  drawAtomAnimation(e,c);
  const savedNote=localStorage["vpt_n"+z]||"";
  $("panel-notes").value=savedNote;
  $("panel-notes").addEventListener("input",function(){localStorage["vpt_n"+z]=this.value;},true);
  loadElementNoteLabel();
  $("selected-panel").classList.add("visible");
}

function drawAtomAnimation(e,cfgData){
  const svg=$("atom-svg");
  let h=`<circle r="16" fill="#ef4444" opacity="0.9"><animate attributeName="r" values="14;18;14" dur="2s" repeatCount="indefinite"/></circle>`;
  h+=`<text y="5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${e.s}</text>`;
  cfgData.sh.forEach((n,i)=>{
    if(!n)return;
    const R=34+i*16, dur=5+i*3, dir=i%2?-1:1;
    h+=`<circle r="${R}" fill="none" stroke="#6d83ff35" stroke-dasharray="2 4"/>`;
    h+=`<g><animateTransform attributeName="transform" type="rotate" from="0" to="${360*dir}" dur="${dur}s" repeatCount="indefinite"/>`;
    for(let k=0;k<n;k++){const a=2*Math.PI*k/n;h+=`<circle cx="${(R*Math.cos(a)).toFixed(1)}" cy="${(R*Math.sin(a)).toFixed(1)}" r="3.5" fill="#3b82f6"><animate attributeName="opacity" values="0.6;1;0.6" dur="${1+i*0.5}s" repeatCount="indefinite"/></circle>`;}
    h+=`</g><text x="${R+4}" y="-4" font-size="8" fill="#9db0ff">${"KLMNOPQ"[i]}</text>`;
  });
  const Rm=32+cfgData.sh.length*16+10;
  svg.setAttribute("viewBox",`-${Rm} -${Rm} ${2*Rm} ${2*Rm}`);
  svg.innerHTML=h;
}
$("panel-close").addEventListener("click",()=>{$("selected-panel").classList.remove("visible");});

// NAVIGATION
function switchMainTab(i){
  const navLinkMap=[0,1,2,4,5,6,7], navLinkIdx=navLinkMap[i]??0;
  document.querySelectorAll(".nav-link").forEach((l,idx)=>l.classList.toggle("active",idx===navLinkIdx));
  document.querySelectorAll(".tab-btn").forEach((l,idx)=>l.classList.toggle("active",idx===i));
  ["panel-reactions","panel-quiz","panel-profile","panel-settings","panel-notes","panel-help"].forEach(id=>$(id)?.classList.add("hide"));
  const tableSec=$("table-section"), heroSec=$("hero-section");
  if(i===0){tableSec?.classList.remove("hide");heroSec?.classList.remove("hide");}else{tableSec?.classList.add("hide");heroSec?.classList.add("hide");}
  if(i===1){$("panel-reactions")?.classList.remove("hide");if(!rxn)pickRx(0);}
  if(i===2)$("panel-quiz")?.classList.remove("hide");
  if(i===3){$("panel-profile")?.classList.remove("hide");openProf();}
  if(i===4){$("panel-settings")?.classList.remove("hide");loadSettings();}
  if(i===5){$("panel-notes")?.classList.remove("hide");loadNotesList();}
  if(i===6){$("panel-help")?.classList.remove("hide");}
}
function openStudyModal(){$("study-modal").style.display="grid";}
function closeModal(id){$(id).style.display="none";}
function saveElementNote(){
  // IMMEDIATE DEBUG - check what's happening
  try{
    var _debugNe=document.getElementById("panel-notes");
    console.log("[DEBUG] Panel-notes exists?", !!_debugNe);
    console.log("[DEBUG] Current page:", document.title);
    console.log("[DEBUG] User guest?", U&&U.guest);
    console.log("[DEBUG] Ne type:", typeof _debugNe, "tag:", _debugNe?_debugNe.tagName:"null");
    console.log("[DEBUG] Ne value length:", _debugNe?_debugNe.value.length:-1);
    console.log("[DEBUG] Ne innerHTML:", _debugNe?JSON.stringify(_debugNe.innerHTML):"null");
  }catch(e){console.error("[DEBUG ERROR]",e.message);}
  
  if(U&&U.guest){alert("Only registered profiles can save notes!\nGo to Settings -> Logout -> Create Profile.");return;}
  // SAFEST POSSIBLE reading method
  var ne=document.getElementById("panel-notes");
  var fe=document.getElementById("panel-folder-select");
  if(!ne){alert("ERROR: Note textarea element NOT FOUND on page!");return;}
  var nt=ne.value;
  if(typeof nt!=="string")nt="";
  nt=nt.trim();
  var fn=fe?fe.value:"";
  var en="Element";if(E&&E[sel-1])en=E[sel-1].n||"Element";
  if(!nt)return alert("Please write something in the note box first!");
  if(!fn)return alert("Please select a folder from the dropdown above!");
  var notes=loadNotes();
  var folders=loadFolders();
  var ex=notes.find(function(n){return n.elementId===sel&&n.folder===fn;});
  if(ex){ex.content=nt;ex.updated=Date.now();}else{notes.push({elementId:sel,name:en+" Note",content:nt,folder:fn,created:Date.now(),updated:Date.now()});}
  saveNotes(notes);
  folders.forEach(function(f){if(f.name===fn){if(!f.notes)f.notes=[];var ix=f.notes.findIndex(function(n){return n.elementId===sel;});if(ix>=0)f.notes[ix]={...f.notes[ix],content:nt,updated:Date.now()};else f.notes.push({elementId:sel,name:en,folder:fn,created:Date.now(),updated:Date.now()});}});
  saveFolders(folders);
  localStorage["vpt_n"+sel]=nt;
  ne.value="";
  if(fe)fe.value="";
  var wp=document.getElementById("folder-select-wrap");if(wp)wp.style.display="none";
  alert("Note saved for "+en+" | Folder: "+fn);
}
function showFolderSelector(){
  var sel=document.getElementById("panel-folder-select");
  var wrap=document.getElementById("folder-select-wrap");
  if(!sel||!wrap)return;
  // Check if a folder is already selected - if yes, save now
  if(sel.value){
    saveElementNote();
    return;
  }
  // Show folder picker
  var folders=loadFolders();
  if(!folders||folders.length===0){
    alert("No folders yet! Please create a folder first in the Notes tab.");
    return;
  }
  // Rebuild options using standard DOM API
  sel.options.length=0;
  sel.add(new Option("-- Select a Folder --",""));
  for(var i=0;i<folders.length;i++){
    sel.add(new Option(folders[i].name,folders[i].name));
  }
  sel.selectedIndex=0;
  // Bind onchange to trigger save on selection
  sel.onchange=function(){
    if(this.value){
      console.log("[FOLDER SELECTED]", this.value);
      saveElementNote();
    }
  };
  // Show the wrapper
  wrap.style.display="block";
}
function hideFolderSelector(){
  $("folder-select-wrap").style.display="none";
}
function createFolderFromPanel(){
  const name=prompt("Enter folder name:");
  if(!name||!name.trim())return;
  const folders=loadFolders();
  if(folders.some(f=>f.name===name.trim()))return alert("Folder '"+name+"' already exists!");
  folders.push({name:name.trim(),created:Date.now(),notes:[]});
  saveFolders(folders);
  alert("Folder '"+name+"' created! Now select it and save your note.");
  showFolderSelector();
}
function loadElementNoteLabel(){
  const elemName=E[sel-1]?.n||"";
  const lbl=$("element-note-label");
  if(lbl)lbl.textContent="📝 My Note for "+(elemName||"Element");
}
function openNotes(){switchMainTab(5);}
function openHelp(){if(U&&U.guest){alert("🔒 Help & Support is only available for registered profiles.\nCreate a profile to unlock all features!");return;}switchMainTab(6);}

// PRACTICE MODAL
const practiceQs=[
  {q:"What element does the symbol C have?",opts:["Football","Carbon","Copper","Calcium"],ans:1},
  {q:"Which element has atomic number 6?",opts:["Nitrogen","Oxygen","Carbon","Boron"],ans:2},
  {q:"What is the symbol for Gold?",opts:["Go","Au","Ag","Gd"],ans:1},
  {q:"Which element is a liquid at room temperature?",opts:["Iron","Mercury","Lead","Zinc"],ans:1},
  {q:"What is the most abundant gas in Earth's atmosphere?",opts:["Oxygen","Helium","Nitrogen","Carbon Dioxide"],ans:2},
  {q:"Which element has the symbol 'Fe'?",opts:["Fluorine","Fermium","Iron","Francium"],ans:2},
  {q:"Which noble gas has the symbol 'Ne'?",opts:["Nitrogen","Neon","Nickel","Sodium"],ans:1},
  {q:"What is the chemical symbol for Silver?",opts:["Si","Ag","Al","Au"],ans:1},
  {q:"Which element has atomic number 1?",opts:["Helium","Hydrogen","Lithium","Carbon"],ans:1},
  {q:"Which element is used in light bulbs?",opts:["Argon","Sodium","Chlorine","Xenon"],ans:0}
];
let pmIdx=0, pmScore=0;
function openQuizFromNav(){if(U&&U.guest){alert("🔒 Quiz & Practice is only for registered profiles!\nGo to Settings → Logout → Create your profile.");return;}pmIdx=0;pmScore=0;loadPracticeQuestion();$("practice-modal").style.display="grid";}
function loadPracticeQuestion(){
  const q=practiceQs[pmIdx];
  $("pm-step").textContent=`QUESTION ${pmIdx+1} OF ${practiceQs.length}`;
  $("pm-question").textContent=q.q;
  $("pm-feedback").textContent="";
  $("pm-options").innerHTML=q.opts.map(o=>`<button class="option-btn" data-i="${q.opts.indexOf(o)}">${o}</button>`).join("");
  // Use event delegation for Edge compatibility
  $("pm-options").querySelectorAll(".option-btn").forEach(btn=>{
    btn.onclick=function(){handlePracticeClick(this,q.ans)};
  });
  // Store correct answer index on the options div
  $("pm-options").dataset.correct=q.ans;
}
function handlePracticeClick(btn,qAns){
  if(U&&U.guest){alert("🔒 Quiz is only for registered profiles! Create a profile first.");return;}
  const i=parseInt(btn.dataset.i);
  const isCorrect=i===parseInt(qAns);
  const feedback=$("pm-feedback");
  const buttons=$("pm-options").querySelectorAll(".option-btn");
  buttons.forEach(b=>b.onclick=null); // prevent double-click
  buttons.forEach((b,idx)=>{
    b.style.pointerEvents="none";
    if(idx===parseInt(qAns)){b.style.background=isCorrect?"#6b8e23":"#4ade80";b.style.color="#fff";}
  });
  if(isCorrect){btn.style.background="#6b8e23";feedback.textContent="✅ Correct! Great job!";feedback.style.color="#6b8e23";pmScore++;}
  else{btn.style.background="#b03a2e";btn.style.color="#fff";feedback.textContent="❌ Try again!";feedback.style.color="#b03a2e";}
  setTimeout(()=>{pmIdx++;if(pmIdx>=practiceQs.length){savePracticeScore();feedback.textContent="🎉 Practice complete! Score: "+pmScore+"/"+practiceQs.length;setTimeout(()=>closeModal("practice-modal"),2000);}else{loadPracticeQuestion();}},1200);
}
function savePracticeScore(){
  if(U&&U.mobile&&!U.guest){
    let pr=localStorage.getItem("vpt_practice")||"[]";
    const arr=JSON.parse(pr);
    arr.push({name:U.name,mobile:U.mobile,score:pmScore,date:Date.now()});
    arr.sort((a,b)=>b.score-a.score);
    localStorage.setItem("vpt_practice",JSON.stringify(arr.slice(0,10)));
    U.bestPractice=pmScore>=(U.bestPractice||0)?pmScore:U.bestPractice;
    saveU();
  }
}

// REACTION SIMULATOR
const RX=[
  {n:"2H₂ + O₂ → 2H₂O",a:["H₂","O₂"],p:"H₂O",c:["#38bdf8","#ef4444","#60a5fa"],t:"Combination (explosive)",o:"Hydrogen burns in oxygen with a pop, forming water vapour.",g:0},
  {n:"2Na + Cl₂ → 2NaCl",a:["Na","Cl₂"],p:"NaCl",c:["#fbbf24","#4ade80","#e5e7eb"],t:"Combination",o:"Bright yellow flame; white crystals of table salt form.",g:0},
  {n:"Mg + 2HCl → MgCl₂ + H₂↑",a:["Mg","HCl"],p:"MgCl₂ + H₂↑",c:["#d1d5db","#facc15","#a78bfa"],t:"Single displacement",o:"Magnesium dissolves with brisk bubbles of hydrogen gas.",g:1},
  {n:"NaOH + HCl → NaCl + H₂O",a:["NaOH","HCl"],p:"NaCl + H₂O",c:["#818cf8","#f87171","#34d399"],t:"Neutralisation",o:"Acid and base neutralise; solution heats up and becomes neutral.",g:0},
  {n:"AgNO₃ + NaCl → AgCl↓ + NaNO₃",a:["AgNO₃","NaCl"],p:"AgCl↓ (white ppt)",c:["#94a3b8","#4ade80","#f1f5f9"],t:"Precipitation",o:"A curdy white precipitate of silver chloride forms.",g:0},
  {n:"CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑",a:["CaCO₃","HCl"],p:"CO₂↑ + CaCl₂",c:["#e5e7eb","#facc15","#22d3ee"],t:"Decomposition / gas evolution",o:"Effervescence of CO₂ — turns lime water milky.",g:1},
  {n:"2Fe + 3Cl₂ → 2FeCl₃",a:["Fe","Cl₂"],p:"FeCl₃",c:["#9ca3af","#4ade80","#b45309"],t:"Combination",o:"Hot iron glows in chlorine, brown fumes of FeCl₃.",g:0},
  {n:"2H₂O₂ → 2H₂O + O₂↑",a:["H₂O₂","MnO₂"],p:"H₂O + O₂↑",c:["#67e8f9","#334155","#bae6fd"],t:"Decomposition (catalysed)",o:"Rapid frothing as oxygen is released; MnO₂ is unchanged.",g:1}
];
const AC_COLORS={O:"#ff6b6b",H:"#e5e7eb",N:"#93c5fd",C:"#9ca3af"};
function atomsOf(formula){
  let a=[];
  formula.replace(/([A-Z][a-z]?)([₀-₉]*)/g,(_,t,n)=>{const subMap={'₀':0,'₁':1,'₂':2,'₃':3,'₄':4,'₅':5,'₆':6,'₇':7,'₈':8,'₉':9};let c=0;if(n){for(const ch of n)c=c*10+(subMap[ch]||0);}else{c=1;}for(let k=0;k<c;k++)a.push(t);});
  return a;
}
function createMolEl(formula,color1,color2){
  const w=document.createElement("div");w.className="mol";
  atomsOf(formula).forEach((t,k)=>{
    if(k){const b=document.createElement("div");b.className="bond";w.appendChild(b);}
    const e=document.createElement("div");e.className="at";e.textContent=t;
    e.style.background=AC_COLORS[t]||"#e2e8f0";w.appendChild(e);
  });return w;
}
$("replay-btn").addEventListener("click",playReaction);
function pickRx(i){rxn=RX[i];$("rxb").innerHTML=RX.map((x,k)=>`<button class="reaction-btn${k===i?' active':''}" onclick="pickRx(${k})">${x.n.split("→")[0]}</button>`).join("");setTimeout(playReaction,100);}
async function playReaction(){
  const s=$("reaction-stage"), x=rxn, ok=()=>rxn===x;
  s.querySelectorAll(".mol,.bubble,.grp,.flash,.spark").forEach(n=>n.remove());
  $("rxi").innerHTML=`<h3>${x.n}</h3><p class="reaction-meta"><b>Type:</b> ${x.t}<br><b>Observation:</b> ${x.o}</p>`;
  const F=s.querySelector(".flash")||document.createElement("div");
  if(!F.classList.contains("flash")){F.className="flash";s.appendChild(F);}
  F.style.background=x.c[2];F.style.color=x.c[2];F.classList.remove("go");
  const A=createMolEl(x.a[0],x.c[0],x.c[1]), B=createMolEl(x.a[1],x.c[1],x.c[0]);
  const d=s.clientWidth*.35, T=p=>`translate(calc(-50% + ${p}px),-50%)`;
  A.style.cssText=`position:absolute;top:50%;margin:0;left:${d*.08}px;will-change:transform,opacity;opacity:0;`;
  B.style.cssText=`position:absolute;top:50%;margin:0;right:${d*.08}px;will-change:transform,opacity;opacity:0;`;
  s.appendChild(A);s.appendChild(B);
  const an=(m,kf,o)=>m.animate(kf,{fill:"forwards",...o}).finished;
  A.style.opacity="1";B.style.opacity="1";
  await Promise.all([an(A,[{opacity:0,transform:T(-d*1.0)},{opacity:1,transform:T(0)}],{duration:600,easing:"ease-out"}),an(B,[{opacity:0,transform:T(d*1.0)},{opacity:1,transform:T(0)}],{duration:600,easing:"ease-out"})]);
  if(!ok())return;
  await Promise.all([an(A,[{transform:T(0)},{transform:T(d*.40)}],{duration:1400,easing:"cubic-bezier(.25,.46,.45,.94)"}),an(B,[{transform:T(0)},{transform:T(-d*.40)}],{duration:1400,easing:"cubic-bezier(.25,.46,.45,.94)"})]);
  if(!ok())return;
  await new Promise(r=>setTimeout(r,280));if(!ok())return;
  void F.offsetWidth;F.classList.add("go");
  await Promise.all([an(A,[{transform:T(d*.40)+" scale(1)",opacity:1},{transform:T(d*.40)+" scale(0)",opacity:0}],{duration:350,easing:"cubic-bezier(.55,.06,.68,.19)"}),an(B,[{transform:T(-d*.40)+" scale(1)",opacity:1},{transform:T(-d*.40)+" scale(0)",opacity:0}],{duration:350,easing:"cubic-bezier(.55,.06,.68,.19)"})]);
  spawnSparks(s,x.c,16);await new Promise(r=>setTimeout(r,250));if(!ok())return;
  const P=document.createElement("div");P.className="grp";
  x.p.split(" + ").forEach(t=>P.appendChild(createMolEl(t.replace(/\(.*\)/,"").replace(/[↑↓\s]/g,""),x.c[2],x.c[1])));
  P.style.opacity="1";s.appendChild(P);
  Array.from(P.children).forEach((prod,idx)=>{setTimeout(()=>{if(!ok())return;prod.animate([{transform:"scale(0)",opacity:0},{transform:"scale(1.1)",opacity:1,offset:.4},{transform:"scale(1)",opacity:1}],{duration:500,easing:"cubic-bezier(.34,1.56,.64,1)",fill:"forwards"});},idx*120);});
  setTimeout(()=>{if(!ok())return;P.animate([{transform:"translate(-50%,-50%) translateY(0)"},{transform:"translate(-50%,-50%) translateY(-4px)"},{transform:"translate(-50%,-50%) translateY(0)"}],{duration:2500,easing:"ease-in-out",iterations:Infinity});},500);
  if(x.g){for(let i=0;i<16;i++){setTimeout(()=>{if(!ok())return;const b=document.createElement("div");b.className="bubble";const sz=8+Math.random()*10;b.style.cssText=`left:${20+Math.random()*60}%;bottom:16px;width:${sz}px;height:${sz}px;background:hsl(${200+Math.random()*40},70%,68%,0.6)`;b.style.animation="rxnUp 2.2s ease-out forwards";s.appendChild(b);setTimeout(()=>b.remove(),2500);},600+i*110);}}
  if(!$("rxb").innerHTML)pickRx(0);
}
function spawnSparks(container,corners,count){
  for(let i=0;i<count;i++){const sp=document.createElement("div");sp.className="spark";const angle=Math.random()*Math.PI*2, dist=25+Math.random()*50, sz=3+Math.random()*3;sp.style.cssText=`position:absolute;left:50%;top:50%;width:${sz}px;height:${sz}px;border-radius:50%;background:${corners[Math.floor(Math.random()*corners.length)]};pointer-events:none;z-index:10;`;container.appendChild(sp);sp.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(angle)*dist}px),calc(-50% + ${Math.sin(angle)*dist}px)) scale(0)`,opacity:0}],{duration:500+Math.random()*250,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"}).onfinish=()=>sp.remove();}
}

// Dragging for selected panel
let isDragging = false, dragX = 0, dragY = 0;
(function initDrag(){
  const panel = $("selected-panel");
  const header = panel?.querySelector(".panel-header");
  if(header && panel){
    header.style.cursor = "move";
    header.addEventListener("mousedown", e => {
      isDragging = true;
      dragX = e.clientX - panel.offsetLeft;
      dragY = e.clientY - panel.offsetTop;
      panel.style.transition = "none";
    });
  }
  document.addEventListener("mousemove", e => {
    if(!isDragging) return;
    panel.style.left = (e.clientX - dragX) + "px";
    panel.style.top = (e.clientY - dragY) + "px";
    panel.style.right = "auto";
  });
  document.addEventListener("mouseup", () => { isDragging = false; });
})();

// QUIZ - FIXED
let quizAnswered=false;
function setQuizMode(m){
  quizMode=m; quizAnswered=false;
  $("quiz-mode-btn").classList.toggle("active",m===0);
  $("flash-mode-btn").classList.toggle("active",m===1);
  if(m===0){quiz(true);}else{flashcard();}
}

function quiz(reset){
  if(reset){qq={n:0,s:0,c:0};quizAnswered=false;}
  if(quizAnswered)return;
  if(qq.n>=10){
    lbSave();
    const won=qq.s>=8, good=qq.s>=5, emoji=won?"🏆":good?"👍":"💪", msg=won?"Excellent!":good?"Good attempt!":"Keep practicing!";
    $("quiz-question").innerHTML=`<div class="quiz-question">${emoji} Your Score: ${qq.s}/10</div><div style="text-align:center;color:var(--muted);font-size:14px;margin-bottom:16px">${msg}</div><button class="btn-primary" style="width:fit-content;margin:0 auto;padding:10px 24px" onclick="quiz(true)">Play Again</button>`;
    $("quiz-score").innerHTML=`<div class="quiz-score" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="badge-success">✅ Correct: ${qq.s}</span><span class="badge-danger">❌ Wrong: ${10-qq.s}</span></div>`;
    $("quiz-options").innerHTML="";lb();return;
  }
  const e=E[Math.floor(Math.random()*118)], t=Math.floor(Math.random()*4);
  let q,a,o;
  if(t==0){q=`Symbol of ${e.n}?`;a=e.s;o=()=>E[Math.floor(Math.random()*118)].s;}
  else if(t==1){q=`Which element has symbol "${e.s}"?`;a=e.n;o=()=>E[Math.floor(Math.random()*118)].n;}
  else if(t==2){q=`Atomic number of ${e.n}?`;a=String(e.z);o=()=>String(1+Math.floor(Math.random()*118));}
  else{q=`Category of ${e.n}?`;a=e.c;o=()=>Object.keys(CAT)[Math.floor(Math.random()*Object.keys(CAT).length)];}
  let op=[a];while(op.length<4){const x=o();if(!op.includes(x))op.push(x);}op.sort(()=>Math.random()-0.5);
  $("quiz-question").innerHTML=`<small>Question ${qq.n+1}/10</small><div class="quiz-question">${q}</div>`;
  $("quiz-options").innerHTML=op.map(x=>`<button class="quiz-option" data-a="${x==a?1:0}">${x}</button>`).join("");
  $("quiz-options").querySelectorAll(".quiz-option").forEach(btn=>{
    btn.disabled=false;
    btn.onclick=function(){
      if(quizAnswered)return;
      quizAnswered=true;
      const isCorrect=this.dataset.a=="1";
      document.querySelectorAll(".quiz-option").forEach(x=>{x.style.pointerEvents="none";if(x.dataset.a=="1")x.classList.add("correct");});
      if(isCorrect){this.classList.add("correct");qq.s++;qq.c=(qq.c||0)+1;if(!U.guest&&qq.c>(U.best||0)){U.best=qq.c;saveU();}}
      else{this.classList.add("wrong");qq.c=0;}
      const scoreEl=$("quiz-score");
      if(scoreEl&&qq.n<=10)scoreEl.innerHTML=`<span class="badge-success">✅ Correct: ${qq.s}</span><span class="badge-danger">❌ Wrong: ${qq.n-qq.s}</span>`;
      qq.n++;
      setTimeout(()=>{quizAnswered=false;quiz(false);},1000);
    };
  });
}

function flashcard(){
  const e=E[fi], area=$("flashcard-area");
  area.style.display="grid";
  area.innerHTML=`<div class="flashcard-area" onclick="flip=!flip;flashcard()">${flip?`<div><b style="font-size:28px">${e.n}</b><br>Z=${e.z} · ${e.m}u · ${e.c}</div>`:`<div><b class="symbol-big">${e.s}</b>Tap to flip</div>`}</div><br><button class="btn-primary" style="width:fit-content;margin:0 auto;display:block" onclick="fi=Math.floor(Math.random()*118);flip=false;flashcard()">Next Card →</button>`;
  $("quiz-question").innerHTML="";$("quiz-options").innerHTML="";
}

function lbSave(){if(U.guest)return;const l=JSON.parse(localStorage.vpt_lb||"[]");l.push({n:U.name,d:U.div,r:U.roll,s:qq.s});l.sort((a,b)=>b.s-a.s);localStorage.vpt_lb=JSON.stringify(l.slice(0,10));}
function lb(){const l=JSON.parse(localStorage.vpt_lb||"[]");$("leaderboard").innerHTML=l.length?l.map((x,i)=>`${i+1}. ${x.n} · ${x.d} · Roll ${x.r} — 🔥 ${x.s}/10`).join("<br>"):"No scores yet.";}

// PROFILE
const RK=[["Atom Rookie","⚛️",0],["Electron","⚡",3],["Proton","➕",6],["Neutron","🔘",10],["Nucleus","🌟",15],["Element Master","👑",25]];
function saveU(){if(U.guest)return;const u=db();u[U.mobile]=U;localStorage.vpt_users=JSON.stringify(u);sessionStorage.vpt_cur=JSON.stringify(U)}
function delProf(){if(!confirm("Delete this profile from this device?"))return;const u=db();delete u[U.mobile];localStorage.vpt_users=JSON.stringify(u);logout()}
function openProf(){
  const u=U, P=$("profile-stats"), pf=$("profile-fields");
  if(u.guest){P.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:10px"><p style="color:var(--muted);margin-bottom:12px;font-size:13px">⚠️ You are browsing as <b style="color:var(--text)">Guest</b>. Some features are restricted.</p><button class="btn-primary" style="width:100%;padding:12px;background:#e65100" onclick="guestToRegister()">📝 Create My Profile to Unlock All Features</button><p style="font-size:11px;color:var(--muted);margin-top:8px">Unlock: Save Notes · Take Quizzes · Use Help & Support</p></div>`;pf.innerHTML="";return;}
  if(!u.joined){u.joined=Date.now();saveU();}
  const best=u.best||0, ri=RK.reduce((a,r,i)=>best>=r[2]?i:a,0);
  const day=Math.min(118,Math.max(1,+(u.dob||"").slice(8,10)||1)), pos=Object.values(db()).sort((a,b)=>(b.best||0)-(a.best||0)).findIndex(x=>x.mobile==u.mobile)+1;
  const age=Math.floor((Date.now()-new Date(u.dob))/31557600000), dob=(u.dob||"").split("-").reverse().join("-");
  const bestPractice=u.bestPractice||0;
  P.innerHTML=`<div class="stat-card"><span class="stat-value">🔥 ${best}</span><span class="stat-label">Quiz Streak</span></div><div class="stat-card"><span class="stat-value">⭐ ${bestPractice}/10</span><span class="stat-label">Practice Best</span></div><div class="stat-card"><span class="stat-value">#${pos||1}</span><span class="stat-label">On this device</span></div>`;
  pf.innerHTML=`<div class="profile-field"><div class="profile-icon">📱</div><div><div class="profile-field-label">MOBILE (+91)</div><div class="profile-field-value">••••••${u.mobile.slice(-4)}</div></div></div><div class="profile-field"><div class="profile-icon">🎂</div><div><div class="profile-field-label">BIRTH DATE</div><div class="profile-field-value">${dob}</div></div></div><div class="profile-field"><div class="profile-icon">🔢</div><div><div class="profile-field-label">ROLL NO.</div><div class="profile-field-value">${u.roll}</div></div></div><div class="profile-field"><div class="profile-icon">🔤</div><div><div class="profile-field-label">DIVISION</div><div class="profile-field-value">${u.div}</div></div></div><div class="profile-field"><div class="profile-icon">🏫</div><div><div class="profile-field-label">COLLEGE</div><div class="profile-field-value">${u.college}</div></div></div><p style="text-align:center;margin:8px"><a href="#" style="color:var(--muted);font-size:13px" onclick="delProf();return false">Delete profile</a></p><p style="text-align:center;color:var(--muted);font-size:12px;margin:12px 0 0">Member since ${new Date(u.joined).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</p>`;
}

// SETTINGS
const FONT_STYLES=[{name:"Inter (Default)",font:"'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"},{name:"Manrope",font:"'Manrope', sans-serif"},{name:"Poppins",font:"'Poppins', sans-serif"},{name:"Roboto",font:"'Roboto', sans-serif"},{name:"System UI",font:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"}];
function loadSettings(){
  const savedFont=localStorage.getItem("vpt_font")||"Inter (Default)", savedTheme=localStorage.getItem("vpt_theme")||"light", savedEmail=U&&!U.guest?(U.email||""):"";
  document.documentElement.setAttribute("data-theme",savedTheme);
  $("theme-toggle").checked=savedTheme==="dark";
  const container=$("font-options");
  if(container){container.innerHTML=FONT_STYLES.map(f=>`<button class="font-option${f.name===savedFont?" active":""}" onclick="setFont('${f.name.replace(/'/g,"\\'")}')"><span style="font-family:${f.font};font-weight:500">${f.name}</span><span class="font-preview" style="font-family:${f.font}">AaBbCc</span></button>`).join("");}
  if($("settings-email")){$("settings-email").value=savedEmail;$("settings-email").oninput=function(){saveEmail(this.value);};}
}
function setFont(name){const font=FONT_STYLES.find(f=>f.name===name);if(!font)return;localStorage.setItem("vpt_font",name);document.body.style.fontFamily=font.font;document.querySelectorAll(".font-option").forEach(btn=>{btn.classList.toggle("active",btn.querySelector("span").textContent===name);});}
function saveEmail(email){if(U&&!U.guest){U.email=email.trim();saveU();}}
function toggleTheme(){const isDark=$("theme-toggle").checked, theme=isDark?"dark":"light";document.documentElement.setAttribute("data-theme",theme);localStorage.setItem("vpt_theme",theme);const topBar=document.querySelector(".top-bar");if(topBar)topBar.style.background=isDark?"var(--card)":"#ffffff";}
(function(){const savedTheme=localStorage.getItem("vpt_theme")||"light";document.documentElement.setAttribute("data-theme",savedTheme);const savedFont=localStorage.getItem("vpt_font")||"Inter (Default)";const font=FONT_STYLES.find(f=>f.name===savedFont);if(font)document.body.style.fontFamily=font.font;})();

// NOTES
const NOTES_KEY="vpt_notes", FOLDER_KEY="vpt_note_folders";
function loadNotes(){const saved=localStorage.getItem(NOTES_KEY);return saved?JSON.parse(saved):[];}
function saveNotes(notes){localStorage.setItem(NOTES_KEY,JSON.stringify(notes));}
function loadFolders(){const saved=localStorage.getItem(FOLDER_KEY);return saved?JSON.parse(saved):[];}
function saveFolders(folders){localStorage.setItem(FOLDER_KEY,JSON.stringify(folders));}
function createFolder(){
  const name=$("note-folder-name")?.value.trim();
  if(!name)return alert("Enter folder name");
  const folders=loadFolders();
  if(folders.some(f=>f.name===name))return alert("Folder already exists");
  folders.push({name,created:Date.now(),notes:[]});saveFolders(folders);alert("Folder created successfully");
}
function handleCreateNote(){
  const content=$("note-content")?.value.trim();
  if(!content)return alert("Please write some note content");
  const folders=loadFolders();
  if(folders.length===0)return alert("First create a folder to save your notes");
  const folderSelect=$("note-folder-select"), selectedFolder=folderSelect?folderSelect.value:"";
  if(!selectedFolder)return alert("Please select a folder");
  const noteName="Note "+(loadNotes().length+1), note={name:noteName,content,folder:selectedFolder,created:Date.now()};
  folders.forEach(f=>{if(f.name===selectedFolder){if(!f.notes)f.notes=[];f.notes.push(note);}});
  saveFolders(folders);saveNotes([...loadNotes(),note]);$("note-content").value="";loadNotesList();alert("Note created successfully");
}
function loadNotesList(){
  const notes=loadNotes(), folders=loadFolders(), notesList=$("notes-list"), folderSelect=$("note-folder-select");
  if(folderSelect)folderSelect.innerHTML='<option value="">Select Folder</option>'+folders.map(f=>`<option value="${f.name}">${f.name}</option>`).join("");
  if(!notesList)return;
  notesList.innerHTML="";
  if(folders.length===0){notesList.innerHTML=`<div style="padding:16px;text-align:center;color:var(--muted)">First create a folder to save your notes</div>`;return;}
  folders.forEach(folder=>{
    const folderDiv=document.createElement("div");
    folderDiv.style.cssText="margin-bottom:16px;border:1px solid var(--border);border-radius:10px;padding:12px;background:var(--bg)";
    folderDiv.innerHTML=`<h5 style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:8px;border-bottom:1px solid var(--border);padding-bottom:4px">📁 ${folder.name}</h5>`;
    const folderNotes=notes.filter(n=>n.folder===folder.name);
    if(folderNotes.length===0){folderDiv.innerHTML+=`<div style="font-size:12px;color:var(--muted);padding:4px 0">No notes in this folder</div>`;}
    else{folderNotes.forEach(note=>{const item=document.createElement("div");item.className="note-item";item.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0;padding:6px;border-bottom:1px solid var(--border);width:100%"><div><strong>${note.name}</strong></div><div><button class="btn-primary" style="padding:4px 8px;font-size:11px;" onclick="viewNote('${note.name}','${folder.name}')">View</button> <button class="btn-primary" style="padding:4px 8px;font-size:11px;" onclick="editNote('${note.name}','${folder.name}')">Edit</button> <button class="btn-primary" style="padding:4px 8px;font-size:11px;background:var(--danger)" onclick="deleteNote('${note.name}','${folder.name}')">Delete</button></div></div>`;folderDiv.appendChild(item);});}
    notesList.appendChild(folderDiv);
  });
}
function editNote(noteName,folderName){const notes=loadNotes(), note=notes.find(n=>n.name===noteName&&n.folder===folderName);if(!note)return;const nc=prompt("Edit note content:",note.content);if(nc!==null){note.content=nc;saveNotes(notes);loadNotesList();}}
function viewNote(noteName,folderName){const notes=loadNotes(), note=notes.find(n=>n.name===noteName&&n.folder===folderName);if(!note)return;$("nv-title").textContent=note.name;$("nv-folder").textContent="📁 "+folderName+" · Created: "+new Date(note.created).toLocaleDateString();$("nv-content").textContent=note.content||"(No content)";$("note-view-modal").style.display="grid";}
function deleteNote(noteName,folderName){const notes=loadNotes(), filtered=notes.filter(n=>!(n.name===noteName&&n.folder===folderName));if(notes.length!==filtered.length){saveNotes(filtered);loadNotesList();}alert("Note deleted");}

function acLocked(){const now=Date.now();if(acLockUntil>now&&acLockUntil>0){const rem=Math.ceil((acLockUntil-now)/1000);if($("q"))$("q").textContent="Locked! Try in "+rem+"s";return true;}if(now>acLockUntil){acFailCount=0;acLockUntil=0;localStorage.removeItem("vpt_ac_fail");localStorage.removeItem("vpt_ac_lock");}return false;}
function restoreLastMobile(){const lm=localStorage.getItem("vpt_last_mobile_v2");if(lm)setTimeout(()=>{const el=$("v");if(el&&!el.value)el.value=lm;},50);}
// INIT
try{
  restoreLastMobile();
  draw();
  const savedCur=sessionStorage.getItem("vpt_cur");
  if(savedCur&&savedCur!=="undefined"&&savedCur!=="null"){try{const curUser=JSON.parse(savedCur);if(curUser&&(curUser.mobile||curUser.guest))enter(curUser);}catch(e){sessionStorage.removeItem("vpt_cur");}}
}catch(e){try{draw();restoreLastMobile();}catch(e2){}}