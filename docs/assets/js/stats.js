(function(){var el=document.getElementById('stats');if(!el)return;var ar=document.documentElement.lang==='ar';
fetch('https://api.github.com/repos/au7md/thalab/releases').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(rels){if(!Array.isArray(rels))throw 0;return rels;}).then(function(rels){
var total=0,rows='';rels.forEach(function(rel){(rel.assets||[]).forEach(function(a){total+=Number(a.download_count)||0;
rows+='<div class="card"><h3>'+String(a.name||'').replace(/[<>&"']/g,'')+'</h3><div class="stat-n">'+(Number(a.download_count)||0)+'</div><p>'+String(rel.tag_name||'').replace(/[<>&"']/g,'')+'</p></div>';});});
el.innerHTML='<div class="card"><h3>'+(ar?'إجمالي التحميلات':'Total downloads')+'</h3><div class="stat-n">'+total+'</div></div>'+rows;
}).catch(function(){el.innerHTML='<div class="card"><p>'+(ar?'تعذر جلب الأرقام الآن، حاول لاحقًا.':'Could not load numbers right now.')+'</p></div>';});})();
