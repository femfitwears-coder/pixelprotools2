// /js/texttools.js  (simple, commented)
// Put this file at: /js/texttools.js
// Make sure each page includes: <script src="/js/texttools.js" defer></script>

document.addEventListener('DOMContentLoaded', function() {
  // helper functions
  function $(id){ return document.getElementById(id); }
  function safe(id){ const e = $(id); return e ? e.value : ''; }
  function show(id, html){ const e=$(id); if(e) e.innerHTML = html; }
  function copyText(text){ 
    if(navigator.clipboard) return navigator.clipboard.writeText(text);
    // fallback:
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
  }

  /* -------- WORD COUNTER (example page: word-tools.html) -------- */
  const countBtn = $('countBtn');
  if(countBtn){
    countBtn.addEventListener('click', function(){
      const text = safe('textInput');
      // simple word count: split on whitespace
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const chars = text.length;
      const minutes = words ? Math.max(1, Math.ceil(words/200)) : 0;
      if($('words')) $('words').textContent = words;
      if($('chars')) $('chars').textContent = chars;
      if($('time')) $('time').textContent = minutes + ' min';
      show('resultAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }
  const clearBtn = $('clearBtn');
  if(clearBtn){
    clearBtn.addEventListener('click', function(){
      if($('textInput')) $('textInput').value = '';
      if($('words')) $('words').textContent = '0';
      if($('chars')) $('chars').textContent = '0';
      if($('time')) $('time').textContent = '0 min';
      show('resultAd','');
    });
  }

  /* -------- CHAR COUNTER (char-counter.html) -------- */
  const charCountBtn = $('charCountBtn');
  if(charCountBtn){
    charCountBtn.addEventListener('click', function(){
      const t = safe('charText');
      show('charsWith', t.length);
      show('charsNo', t.replace(/\s+/g,'').length);
      show('charAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }
  const charClearBtn = $('charClearBtn');
  if(charClearBtn){
    charClearBtn.addEventListener('click', function(){ if($('charText')) $('charText').value=''; show('charAd',''); show('charsWith','0'); show('charsNo','0'); });
  }

  /* -------- CASE CONVERTER (case-convert.html) -------- */
  document.querySelectorAll('.case-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      const action = btn.getAttribute('data-action');
      const el = $('caseText'); if(!el) return;
      let t = el.value || '';
      if(action === 'upper') t = t.toUpperCase();
      if(action === 'lower') t = t.toLowerCase();
      if(action === 'title') t = t.replace(/\w\S*/g, s => s.charAt(0).toUpperCase()+s.substr(1).toLowerCase());
      if(action === 'sentence') t = t.replace(/(^\s*\w|[\.!\?]\s*\w)/g, c => c.toUpperCase());
      el.value = t;
      show('caseAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  });
  const copyCase = $('copyCase');
  if(copyCase) copyCase.addEventListener('click', function(){ const v = safe('caseText'); copyText(v); });

  /* -------- REMOVE DUPLICATES (remove-duplicates.html) -------- */
  const dupBtn = $('dupBtn');
  if(dupBtn){
    dupBtn.addEventListener('click', function(){
      const v = safe('dupText');
      const lines = v.split(/\r?\n/).filter(Boolean);
      const uniq = Array.from(new Set(lines)).join('\n');
      if($('dupText')) $('dupText').value = uniq;
      show('dupAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }
  const dupClear = $('dupClear');
  if(dupClear) dupClear.addEventListener('click', function(){ if($('dupText')) $('dupText').value=''; show('dupAd',''); });

  /* -------- PASSWORD GENERATOR (password-generator.html) -------- */
  const genPw = $('genPw');
  if(genPw){
    genPw.addEventListener('click', function(){
      const len = Math.max(4, Number($('pwLen').value||12));
      const upper = $('pwUpper').checked, lower = $('pwLower').checked, digits = $('pwDigits').checked, symbols = $('pwSymbols').checked;
      let pool = '';
      if(upper) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if(lower) pool += 'abcdefghijklmnopqrstuvwxyz';
      if(digits) pool += '0123456789';
      if(symbols) pool += '!@#$%^&*()_+-=[]{}|;:,.<>?';
      if(!pool){ alert('Select at least one charset'); return; }
      let pw = ''; for(let i=0;i<len;i++) pw += pool[Math.floor(Math.random()*pool.length)];
      if($('pwOutput')) $('pwOutput').value = pw;
      show('pwAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }
  if($('copyPw')) $('copyPw').addEventListener('click', function(){ copyText( $('pwOutput') ? $('pwOutput').value : '' ); });

  /* -------- LOREM (lorem-ipsum.html) -------- */
  const loremPool = ["Lorem ipsum dolor sit amet, consectetur adipiscing elit.","Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.","Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."];
  const genLorem = $('genLorem');
  if(genLorem){
    genLorem.addEventListener('click', function(){
      const n = Math.max(1, Math.min(50, Number($('loremCount').value||3)));
      const out = Array.from({length:n}, (_,i)=> loremPool[i % loremPool.length]).join('\n\n');
      if($('loremOutput')) $('loremOutput').value = out;
      show('loremAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }

  /* -------- SLUGIFY (slugify.html) -------- */
  const slugBtn = $('slugBtn');
  if(slugBtn){
    slugBtn.addEventListener('click', function(){
      const t = (safe('slugText')||'').toLowerCase().trim();
      const slug = t.replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
      if($('slugText')) $('slugText').value = slug;
      show('slugAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }

  /* -------- JSON PRETTY / MINIFY (json-pretty.html) -------- */
  const jsonPretty = $('jsonPretty'), jsonMin = $('jsonMin');
  if(jsonPretty) jsonPretty.addEventListener('click', function(){
    try { const obj = JSON.parse( safe('jsonText') ); $('jsonText').value = JSON.stringify(obj, null, 2); show('jsonAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>'); } catch(e){ alert('Invalid JSON'); }
  });
  if(jsonMin) jsonMin.addEventListener('click', function(){
    try { const obj = JSON.parse( safe('jsonText') ); $('jsonText').value = JSON.stringify(obj); } catch(e){ alert('Invalid JSON'); }
  });

  /* -------- BASE64 (base64-encode.html) -------- */
  if($('b64Enc')) $('b64Enc').addEventListener('click', function(){ try{ $('b64Text').value = btoa(unescape(encodeURIComponent( safe('b64Text') ))); show('b64Ad','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>'); }catch(e){ alert('Unable to encode'); }});
  if($('b64Dec')) $('b64Dec').addEventListener('click', function(){ try{ $('b64Text').value = decodeURIComponent(escape(atob( safe('b64Text') ))); }catch(e){ alert('Invalid Base64'); }});

  /* -------- RANDOM LINE PICKER (random-line-picker.html) -------- */
  const pickBtn = $('pickBtn');
  if(pickBtn){
    pickBtn.addEventListener('click', function(){
      const arr = (safe('linesText')||'').split(/\r?\n/).filter(Boolean);
      if(!arr.length){ alert('Add some lines'); return; }
      const choice = arr[Math.floor(Math.random()*arr.length)];
      if($('picked')) $('picked').textContent = choice;
      show('pickAd','<div style="padding:8px;background:#fff;border-radius:6px;color:#666">Ad spot</div>');
    });
  }

  /* -------- GENERIC: buttons with id ending 'Copy' will copy first textarea on page if present -------- */
  document.querySelectorAll('button[id$="Copy"]').forEach(function(b){
    b.addEventListener('click', function(){
      const ta = document.querySelector('textarea') || document.querySelector('input');
      if(ta) copyText(ta.value || ta.textContent || '');
    });
  });

  // small success log (non-intrusive)
  // console.log('texttools.js loaded');
});
