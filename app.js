const levels = [
  {name:"Baby ARMY",en:"Easy · BTS basics",hi:"आसान · BTS की बुनियादी बातें",questions:[
    q("In which year did BTS officially debut?","BTS ने किस साल आधिकारिक डेब्यू किया?","2013","2012","2014","2015",0),
    q("How many members are in BTS?","BTS में कितने मेंबर्स हैं?","Seven","Six","Five","Eight",0),
    q("What is the name of BTS's official fandom?","BTS के ऑफिशियल फैंडम का नाम क्या है?","ARMY","MOA","BLINK","ENGENE",0)
  ]},
  {name:"New ARMY",en:"Easy · Group knowledge",hi:"आसान · ग्रुप की जानकारी",questions:[
    q("Which member is known by the stage name RM?","RM किस मेंबर का स्टेज नेम है?","Kim Namjoon","Kim Seokjin","Min Yoongi","Jung Hoseok",0),
    q("Which BTS album includes the song 'Dynamite'?","'Dynamite' गाना किस BTS रिलीज़ में शामिल है?","BE","WINGS","LOVE YOURSELF 轉 'Tear'","MAP OF THE SOUL : 7",0),
    q("What does the BTS name stand for in Korean?","कोरियन में BTS का नाम किसका संक्षिप्त रूप है?","Bangtan Sonyeondan","Borahae Sonyeondan","Beyond The Stars","Bulletproof Team Seven",0)
  ]},
  {name:"True ARMY",en:"Intermediate · Music",hi:"मध्यम · म्यूज़िक",questions:[
    q("Which album features the title track 'Spring Day'?","'Spring Day' टाइटल ट्रैक किस एल्बम में है?","You Never Walk Alone","DARK&WILD","Skool Luv Affair","BE",0),
    q("Which member released the solo album 'D-DAY'?","'D-DAY' सोलो एल्बम किस मेंबर ने रिलीज़ किया?","SUGA / Agust D","j-hope","Jimin","Jin",0),
    q("Which BTS song was their first English-language single?","BTS का पहला इंग्लिश-लैंग्वेज सिंगल कौन-सा था?","Dynamite","Butter","Permission to Dance","Life Goes On",0)
  ]},
  {name:"Dedicated ARMY",en:"Intermediate · Era knowledge",hi:"मध्यम · BTS एरा",questions:[
    q("Which member released the solo album 'FACE'?","'FACE' सोलो एल्बम किस मेंबर का है?","Jimin","Jin","RM","V",0),
    q("Which member released the album 'Jack In The Box'?","'Jack In The Box' एल्बम किस मेंबर का है?","j-hope","Jungkook","SUGA","RM",0),
    q("Which member's solo album is titled 'Layover'?","'Layover' किस मेंबर का सोलो एल्बम है?","V","Jin","Jimin","RM",0)
  ]},
  {name:"ARMY Queen",en:"Advanced · Solo releases",hi:"एडवांस्ड · सोलो रिलीज़",questions:[
    q("Which member released the album 'GOLDEN'?","'GOLDEN' एल्बम किस मेंबर ने रिलीज़ किया?","Jung Kook","Jimin","V","Jin",0),
    q("Which member released 'The Astronaut' as a solo single?","'The Astronaut' सोलो सिंगल किस मेंबर का है?","Jin","RM","j-hope","SUGA",0),
    q("Which member's album is titled 'Indigo'?","'Indigo' एल्बम किस मेंबर का है?","RM","V","Jimin","Jung Kook",0)
  ]},
  {name:"BTS Master",en:"Expert · BTS milestones",hi:"एक्सपर्ट · BTS के खास पड़ाव",questions:[
    q("Which BTS album was released in 2020 with 'ON' as its lead single?","2020 में 'ON' को लीड सिंगल रखते हुए कौन-सा BTS एल्बम रिलीज़ हुआ?","MAP OF THE SOUL : 7","BE","LOVE YOURSELF 承 'Her'","WINGS",0),
    q("Which member released the solo album 'MUSE'?","'MUSE' सोलो एल्बम किस मेंबर का है?","Jimin","V","RM","Jin",0),
    q("Which member's solo album is titled 'Right Place, Wrong Person'?","'Right Place, Wrong Person' किस मेंबर का एल्बम है?","RM","SUGA","j-hope","Jin",0)
  ]},
  {name:"Ultimate ARMY Legend",en:"Challenge · Deep fan knowledge",hi:"चैलेंज · गहरी फैन जानकारी",questions:[
    q("Which BTS album includes the track 'Black Swan'?","'Black Swan' ट्रैक किस BTS एल्बम में शामिल है?","MAP OF THE SOUL : 7","BE","DARK&WILD","WINGS",0),
    q("Which member released the album 'HOPE ON THE STREET VOL.1'?","'HOPE ON THE STREET VOL.1' किस मेंबर का एल्बम है?","j-hope","RM","SUGA","Jung Kook",0),
    q("Which member released the album 'Happy' in 2024?","2024 में 'Happy' एल्बम किस मेंबर ने रिलीज़ किया?","Jin","Jimin","V","RM",0)
  ]}
];
function q(en,hi,a,b,c,d,correct){return {en,hi,options:[a,b,c,d],correct};}
const members=["RM","Jin","SUGA","j-hope","Jimin","V","Jung Kook"];
const memberQuestions={
  "RM":[q("What is RM's birth name?","RM का जन्म नाम क्या है?","Kim Namjoon","Kim Seokjin","Min Yoongi","Jung Hoseok",0)],
  "Jin":[q("What is Jin's birth name?","Jin का जन्म नाम क्या है?","Kim Seokjin","Kim Namjoon","Park Jimin","Kim Taehyung",0)],
  "SUGA":[q("What is SUGA's birth name?","SUGA का जन्म नाम क्या है?","Min Yoongi","Jung Hoseok","Kim Namjoon","Jeon Jungkook",0)],
  "j-hope":[q("What is j-hope's birth name?","j-hope का जन्म नाम क्या है?","Jung Hoseok","Min Yoongi","Kim Seokjin","Kim Taehyung",0)],
  "Jimin":[q("What is Jimin's birth name?","Jimin का जन्म नाम क्या है?","Park Jimin","Kim Namjoon","Jeon Jungkook","Kim Seokjin",0)],
  "V":[q("What is V's birth name?","V का जन्म नाम क्या है?","Kim Taehyung","Park Jimin","Jung Hoseok","Min Yoongi",0)],
  "Jung Kook":[q("What is Jung Kook's birth name?","Jung Kook का जन्म नाम क्या है?","Jeon Jungkook","Kim Taehyung","Kim Namjoon","Kim Seokjin",0)]
};
const KEY="borahae_v1";
let state=loadState(), lang="en", activeQuestions=[], questionIndex=0, correctCount=0, activeLevel=0, lastEarnedLevel=0;
function loadState(){try{return JSON.parse(localStorage.getItem(KEY))||{xp:0,passed:[],certificates:[],name:""}}catch{return {xp:0,passed:[],certificates:[],name:""}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function t(en,hi){return lang==="en"?en:hi}
function applyLanguage(){document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[lang]);document.getElementById("languageBtn").textContent=lang==="en"?"हिंदी":"English";render()}
function render(){
 document.getElementById("xpValue").textContent=state.xp;
 document.getElementById("levelValue").textContent=`${Math.min(state.passed.length+1,7)} / 7`;
 document.getElementById("quizValue").textContent=state.passed.length;
 const pct=Math.round(state.passed.length/7*100);document.getElementById("progressFill").style.width=pct+"%";document.getElementById("progressLabel").textContent=pct+"% "+t("complete","पूरा");
 document.getElementById("levelsGrid").innerHTML=levels.map((l,i)=>{let done=state.passed.includes(i),locked=i>0&&!state.passed.includes(i-1);return `<article class="level-card ${locked?"locked":""}"><div><div class="level-top"><span>LEVEL 0${i+1}</span><span>${done?"✓":locked?"🔒":"✦"}</span></div><h3>${l.name}</h3><p>${lang==="en"?l.en:l.hi}</p></div><button data-level="${i}" ${locked||done?"disabled":""}>${done?t("Completed","पूरा हुआ"):locked?t("Locked","लॉक"):t("Play quiz","क्विज़ खेलें")}</button></article>`}).join("");
 document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>startQuiz(Number(b.dataset.level))));
 document.getElementById("memberPills").innerHTML=members.map(m=>`<button data-member="${m}">${m}</button>`).join("");
 document.querySelectorAll("[data-member]").forEach(b=>b.addEventListener("click",()=>startMemberQuiz(b.dataset.member)));
 document.getElementById("playerName").value=state.name||"";
 document.getElementById("avatarText");
 document.getElementById("profileShortcut").textContent=(state.name||"A").charAt(0).toUpperCase();
}
function startQuiz(i){activeLevel=i;activeQuestions=levels[i].questions;begin()}
function startMemberQuiz(member){activeLevel=-1;activeQuestions=memberQuestions[member];begin(member+" Quiz")}
function begin(title){questionIndex=0;correctCount=0;document.getElementById("quizEyebrow").textContent=title||`LEVEL 0${activeLevel+1} · ${levels[activeLevel].name}`;showQuestion();document.getElementById("quizDialog").showModal()}
function showQuestion(){
 const item=activeQuestions[questionIndex];document.getElementById("questionTitle").textContent=lang==="en"?item.en:item.hi;
 document.getElementById("questionCounter").textContent=t(`Question ${questionIndex+1} of ${activeQuestions.length}`,`सवाल ${questionIndex+1} / ${activeQuestions.length}`);
 document.getElementById("quizProgressFill").style.width=((questionIndex)/activeQuestions.length*100)+"%";
 document.getElementById("answerFeedback").textContent="";document.getElementById("nextQuestionBtn").disabled=true;
 document.getElementById("nextQuestionBtn").textContent=questionIndex===activeQuestions.length-1?t("Finish","समाप्त करें"):t("Next","अगला");
 document.getElementById("answerOptions").innerHTML=item.options.map((o,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");
 document.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.answer))));
}
function chooseAnswer(i){if(document.getElementById("nextQuestionBtn").disabled===false)return;const item=activeQuestions[questionIndex];const ok=i===item.correct;if(ok)correctCount++;document.querySelectorAll("[data-answer]").forEach((b,n)=>{b.disabled=true;if(n===item.correct)b.classList.add("correct");else if(n===i)b.classList.add("wrong")});document.getElementById("answerFeedback").textContent=ok?t("Correct! Great job, ARMY 💜","सही जवाब! बहुत बढ़िया, ARMY 💜"):t(`Not quite. Correct answer: ${item.options[item.correct]}`,`सही जवाब है: ${item.options[item.correct]}`);document.getElementById("nextQuestionBtn").disabled=false}
function finishQuiz(){
 document.getElementById("quizDialog").close();
 if(activeLevel<0){document.getElementById("resultTitle").textContent=t("Member quiz complete!","मेंबर क्विज़ पूरा!");document.getElementById("resultText").textContent=t(`You scored ${correctCount}/${activeQuestions.length}. Member quizzes are practice rounds in this starter version.`,`तुम्हारा स्कोर ${correctCount}/${activeQuestions.length} है। इस शुरुआती वर्जन में मेंबर क्विज़ प्रैक्टिस राउंड हैं।`);document.getElementById("resultCertBtn").hidden=true;document.getElementById("resultDialog").showModal();return}
 const passed=correctCount>=2;document.getElementById("resultCertBtn").hidden=!passed;
 if(passed&&!state.passed.includes(activeLevel)){state.passed.push(activeLevel);state.xp+=correctCount*25;state.certificates.push({level:activeLevel,name:levels[activeLevel].name,date:new Date().toLocaleDateString()});save();lastEarnedLevel=activeLevel}
 document.getElementById("resultTitle").textContent=passed?t("Level unlocked! 💜","लेवल अनलॉक हो गया! 💜"):t("Keep going, ARMY!","कोशिश जारी रखो, ARMY!");
 document.getElementById("resultText").textContent=passed?t(`You scored ${correctCount}/${activeQuestions.length}. You earned ${correctCount*25} XP and completed ${levels[activeLevel].name}.`,`तुम्हारा स्कोर ${correctCount}/${activeQuestions.length} है। तुम्हें ${correctCount*25} XP मिले और ${levels[activeLevel].name} पूरा हुआ।`):t(`You scored ${correctCount}/${activeQuestions.length}. Get at least 2 correct answers to pass this level. Try again!`,`तुम्हारा स्कोर ${correctCount}/${activeQuestions.length} है। लेवल पास करने के लिए कम से कम 2 सही जवाब चाहिए। फिर कोशिश करो!`);
 document.getElementById("resultDialog").showModal()
}
function openCertificate(i){const cert=state.certificates[i];if(!cert){alert(t("No certificates yet. Pass a level first!","अभी कोई सर्टिफिकेट नहीं है। पहले कोई लेवल पास करो!"));return}showCertificate(cert)}

function showCertificate(cert){
 document.getElementById("certName").textContent=state.name||"ARMY";
 document.getElementById("certLevel").textContent=levels[cert.level]?.name||cert.level;
 document.getElementById("certDate").textContent=cert.date;
 document.getElementById("certDialog").showModal();}
document.getElementById("nextQuestionBtn").addEventListener("click",()=>{if(questionIndex<activeQuestions.length-1){questionIndex++;showQuestion()}else finishQuiz()});
document.getElementById("startBtn").addEventListener("click",()=>{const next=levels.findIndex((_,i)=>!state.passed.includes(i));startQuiz(next<0?6:next)});
document.getElementById("dailyBtn").addEventListener("click",()=>startMemberQuiz("V"));
document.getElementById("languageBtn").addEventListener("click",()=>{lang=lang==="en"?"hi":"en";applyLanguage()});
document.getElementById("profileShortcut").addEventListener("click",()=>document.getElementById("profilePanel").scrollIntoView({behavior:"smooth"}));
document.getElementById("profileForm").addEventListener("submit",e=>{e.preventDefault();state.name=document.getElementById("playerName").value.trim().slice(0,24);save();alert(t("Profile saved on this device!","प्रोफाइल इस डिवाइस पर सेव हो गई!"))});
document.getElementById("certificatesBtn").addEventListener("click",()=>{if(!state.certificates.length){alert(t("Pass a level to earn your first certificate.","पहला सर्टिफिकेट पाने के लिए एक लेवल पास करो।"));return}const list=state.certificates.map((c,i)=>`${i+1}. ${c.level} — ${c.date}`).join("\n");const pick=prompt(t("Your certificates:\n","तुम्हारे सर्टिफिकेट:\n")+list+t("\nEnter certificate number to open:","\nखोलने के लिए नंबर डालो:"));const idx=Number(pick)-1;if(Number.isInteger(idx)&&idx>=0&&idx<state.certificates.length)openCertificate(idx)});
document.getElementById("resultCertBtn").addEventListener("click",()=>{document.getElementById("resultDialog").close();const cert=state.certificates.find(c=>c.level===levels[lastEarnedLevel].name);if(cert)showCertificate(cert)});
document.getElementById("printCertBtn").addEventListener("click",()=>window.print());
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.close).closíe()));
applyLanguage();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
