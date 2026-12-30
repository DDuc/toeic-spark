(async function initToeicSpark(){
const questions = await fetch('./data/questions.json').then(r => { if (!r.ok) throw new Error('Không tải được ngân hàng câu hỏi'); return r.json(); });
const state = {view:'dashboard', filters:{listening:'all',reading:'all'}, indexes:{listening:0,reading:0,vocabulary:0}, sessions:{}, mock:[], mockIndex:0, mockAnswers:{}, mockEnd:null};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const saved = JSON.parse(localStorage.getItem('toeicSparkProgress') || '{"answered":{},"days":[]}');
function persist(){localStorage.setItem('toeicSparkProgress',JSON.stringify(saved));updateStats()}
function updateStats(){
 const vals=Object.values(saved.answered), correct=vals.filter(x=>x).length;
 $('#totalAnswered').textContent=vals.length; $('#accuracy').textContent=vals.length?Math.round(correct/vals.length*100)+'%':'0%';
 $('#daysLearned').textContent=saved.days.length; $('#streak').textContent=saved.days.length;
}
function markStudy(){const d=new Date().toLocaleDateString('en-CA');if(!saved.days.includes(d))saved.days.push(d);persist()}
function showView(view){
 state.view=view; $$('.view').forEach(v=>v.classList.add('hidden')); $('#'+view+'View').classList.remove('hidden');
 $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
 const titles={dashboard:'Chào bạn! 👋',practice:'Khu vực luyện tập',listening:'Luyện nghe TOEIC',reading:'Luyện đọc TOEIC',vocabulary:'Từ vựng TOEIC',mock:'Thi thử nhanh'};
 $('#pageTitle').textContent=titles[view]||'TOEIC Spark'; $('#sidebar').classList.remove('open');
 if(view==='listening')renderQuiz('listening'); if(view==='reading')renderQuiz('reading'); if(view==='vocabulary')renderVocab();
}
function filtered(kind){let list=questions.filter(q=>q.type===kind);const f=state.filters[kind];if(f!=='all')list=list.filter(q=>q.part.startsWith(f));return list}
function speak(q){if(!('speechSynthesis'in window)){alert('Trình duyệt chưa hỗ trợ đọc văn bản.');return}speechSynthesis.cancel();let utter=new SpeechSynthesisUtterance(q.audio||q.passage||'');utter.lang='en-US';utter.rate=.88;let voices=speechSynthesis.getVoices();let voice=voices.find(v=>v.lang==='en-US')||voices.find(v=>v.lang.startsWith('en'));if(voice)utter.voice=voice;speechSynthesis.speak(utter)}
function renderQuiz(kind){
 const list=filtered(kind), idx=state.indexes[kind]||0, q=list[idx], host=$('#'+kind+'Quiz');
 if(!q){host.innerHTML='<div class="empty-state">Chưa có câu hỏi trong phần này.</div>';return}
 const answered=!!saved.answered[q.id] || saved.answered[q.id]===false;
 const selected=state.sessions[q.id];
 host.innerHTML=`<div class="quiz-card"><div class="quiz-top"><span class="part-tag">${q.part}</span><span class="counter">Question ${idx+1} / ${list.length}</span></div>${q.passage?`<div class="passage">${escapeHtml(q.passage)}</div>`:''}${kind==='listening'?`<div class="audio-box"><button class="play-btn" id="playAudio" aria-label="Play audio">▶</button><div class="audio-copy"><b>Listen to the recording</b><small>English · American accent (device voice)</small><div class="audio-hint">Nhấn nút phát để nghe. Bạn có thể nghe lại trước khi chọn.</div></div></div>`:''}<div class="question">${escapeHtml(q.question)}</div><div class="options">${q.options.map((o,i)=>`<button class="option ${selected!==undefined?(i===q.answer?'correct':i===selected?'wrong':''):''}" data-answer="${i}" ${selected!==undefined?'disabled':''}><span class="letter">${String.fromCharCode(65+i)}</span><span>${escapeHtml(o)}</span></button>`).join('')}</div>${selected!==undefined?`<div class="feedback ${selected===q.answer?'good':'bad'}"><b>${selected===q.answer?'✓ Chính xác!':'✕ Chưa chính xác.'}</b>${escapeHtml(q.explanation)}</div>`:''}<div class="quiz-actions"><button class="text-btn" id="restartQuestion">↻ Làm lại câu</button><button class="next-btn" id="nextQuestion" ${selected===undefined?'disabled':''}>${idx===list.length-1?'Hoàn thành':'Câu tiếp theo →'}</button></div></div>`;
 if(kind==='listening')$('#playAudio').onclick=()=>speak(q);
 $$('#'+kind+'Quiz .option').forEach(b=>b.onclick=()=>{const a=Number(b.dataset.answer);state.sessions[q.id]=a; if(!(q.id in saved.answered)){saved.answered[q.id]=a===q.answer;markStudy()}else{saved.answered[q.id]=a===q.answer;persist()}renderQuiz(kind)});
 $('#nextQuestion').onclick=()=>{if(selected===undefined)return;if(idx<list.length-1){state.indexes[kind]=idx+1;renderQuiz(kind)}else{host.innerHTML=`<div class="quiz-card"><h2>🎉 Bạn đã hoàn thành!</h2><p class="muted">Bạn đã luyện xong ${list.length} câu trong phần này.</p><button class="next-btn" id="again">Luyện lại từ đầu →</button></div>`;$('#again').onclick=()=>{state.indexes[kind]=0;renderQuiz(kind)}}};
 $('#restartQuestion').onclick=()=>{delete state.sessions[q.id];delete saved.answered[q.id];persist();renderQuiz(kind)};
}
function renderVocab(){
 const list=questions.filter(q=>q.type==='vocabulary'),idx=state.indexes.vocabulary||0,q=list[idx],host=$('#vocabQuiz'),selected=state.sessions[q.id];
 host.innerHTML=`<div class="quiz-card"><div class="quiz-top"><span class="part-tag">VOCABULARY · BUSINESS ENGLISH</span><span class="counter">${idx+1} / ${list.length}</span></div><div class="question">${escapeHtml(q.question)}</div><div class="options">${q.options.map((o,i)=>`<button class="option ${selected!==undefined?(i===q.answer?'correct':i===selected?'wrong':''):''}" data-answer="${i}" ${selected!==undefined?'disabled':''}><span class="letter">${String.fromCharCode(65+i)}</span><span>${escapeHtml(o)}</span></button>`).join('')}</div>${selected!==undefined?`<div class="feedback ${selected===q.answer?'good':'bad'}"><b>${selected===q.answer?'✓ Chính xác!':'✕ Hãy ghi nhớ nhé!'}</b>${escapeHtml(q.explanation)}</div>`:''}<div class="quiz-actions"><button class="text-btn" id="restartQuestion">↻ Làm lại</button><button class="next-btn" id="nextQuestion" ${selected===undefined?'disabled':''}>${idx===list.length-1?'Hoàn thành':'Từ tiếp theo →'}</button></div></div>`;
 $$('#vocabQuiz .option').forEach(b=>b.onclick=()=>{let a=+b.dataset.answer;state.sessions[q.id]=a;if(!(q.id in saved.answered)){saved.answered[q.id]=a===q.answer;markStudy()}else{saved.answered[q.id]=a===q.answer;persist()}renderVocab()});
 $('#nextQuestion').onclick=()=>{state.indexes.vocabulary=(idx+1)%list.length;renderVocab()};$('#restartQuestion').onclick=()=>{delete state.sessions[q.id];delete saved.answered[q.id];persist();renderVocab()};
}
function escapeHtml(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$$('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$$('.chip').forEach(b=>b.onclick=()=>{const kind=b.dataset.kind;state.filters[kind]=b.dataset.filter;$$(`.chip[data-kind="${kind}"]`).forEach(x=>x.classList.toggle('selected',x===b));state.indexes[kind]=0;renderQuiz(kind)});
$('#menuToggle').onclick=()=>$('#sidebar').classList.toggle('open');
$('#startMock').onclick=startMock;
function startMock(){
 state.mock=[...questions].sort(()=>Math.random()-.5).slice(0,10);state.mockIndex=0;state.mockAnswers={};state.mockEnd=Date.now()+12*60*1000;renderMock();
}
function renderMock(){
 const host=$('#mockArea'),q=state.mock[state.mockIndex];if(!q){finishMock();return}
 let remaining=Math.max(0,Math.ceil((state.mockEnd-Date.now())/1000));if(!remaining){finishMock();return}
 host.innerHTML=`<div class="quiz-card"><div class="quiz-top"><span class="part-tag">${q.part}</span><span class="timer" id="mockTimer">⏱ ${Math.floor(remaining/60)}:${String(remaining%60).padStart(2,'0')}</span></div><div class="counter" style="margin-top:15px">Câu ${state.mockIndex+1} / 10</div>${q.passage?`<div class="passage">${escapeHtml(q.passage)}</div>`:''}${q.type==='listening'?`<div class="audio-box"><button class="play-btn" id="mockPlay">▶</button><div class="audio-copy"><b>Listen to the recording</b><small>Nhấn để nghe câu hỏi</small></div></div>`:''}<div class="question">${escapeHtml(q.question)}</div><div class="options">${q.options.map((o,i)=>`<button class="option ${state.mockAnswers[q.id]===i?'correct':''}" data-answer="${i}"><span class="letter">${String.fromCharCode(65+i)}</span>${escapeHtml(o)}</button>`).join('')}</div><div class="quiz-actions"><button class="text-btn" id="prevMock" ${state.mockIndex===0?'disabled':''}>← Câu trước</button><button class="next-btn" id="nextMock">${state.mockIndex===9?'Nộp bài':'Tiếp theo →'}</button></div></div>`;
 if(q.type==='listening')$('#mockPlay').onclick=()=>speak(q);
 $$('#mockArea .option').forEach(b=>b.onclick=()=>{state.mockAnswers[q.id]=+b.dataset.answer;renderMock()});
 $('#prevMock').onclick=()=>{state.mockIndex--;renderMock()};
 $('#nextMock').onclick=()=>{if(state.mockIndex===9)finishMock();else{state.mockIndex++;renderMock()}};
 clearInterval(window.mockClock);window.mockClock=setInterval(()=>{let left=Math.max(0,Math.ceil((state.mockEnd-Date.now())/1000));let el=$('#mockTimer');if(el)el.textContent=`⏱ ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(!left)finishMock()},1000);
}
function finishMock(){
 clearInterval(window.mockClock);let score=state.mock.filter(q=>state.mockAnswers[q.id]===q.answer).length;
 state.mock.forEach(q=>{if(!(q.id in saved.answered))saved.answered[q.id]=state.mockAnswers[q.id]===q.answer});markStudy();
 $('#mockArea').innerHTML=`<div class="quiz-card"><div class="mock-emoji">🏆</div><h2>Hoàn thành bài thi thử!</h2><p class="muted">Kết quả của bạn</p><div style="font:900 42px Nunito;color:#6d5de9">${score}/10</div><p>Bạn trả lời đúng ${score} trên 10 câu (${score*10}%).</p><div class="options">${state.mock.map((q,i)=>`<div class="feedback ${state.mockAnswers[q.id]===q.answer?'good':'bad'}"><b>Câu ${i+1}: ${state.mockAnswers[q.id]===q.answer?'Đúng':'Sai / Chưa trả lời'}</b>${escapeHtml(q.explanation)}</div>`).join('')}</div><button class="next-btn" id="retryMock" style="margin-top:18px">Làm bài thi thử khác ↻</button></div>`;
 $('#retryMock').onclick=()=>{$('#mockArea').innerHTML='<div class="mock-intro"><div class="mock-emoji">🏁</div><h3>Sẵn sàng thử sức?</h3><p>10 câu hỏi ngẫu nhiên · 12 phút</p><button class="primary-btn" id="startMock">Bắt đầu thi thử →</button></div>';$('#startMock').onclick=startMock};
}
updateStats();showView('dashboard');

})();
