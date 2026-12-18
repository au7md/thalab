(function(){var el=document.getElementById('statsBody');if(!el)return;
function fmt(n){return n.toLocaleString('ar-EG');}
fetch('https://api.github.com/repos/au7md/thalab/releases?per_page=100')
.then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
.then(function(rels){var total=0,rows='',latest=null;
rels.forEach(function(rel){if(rel.draft)return;var sum=0;
(rel.assets||[]).forEach(function(a){sum+=a.download_count||0;});
total+=sum;if(!latest)latest={tag:rel.tag_name,sum:sum};
rows+='<tr><td>'+rel.tag_name+'</td><td class="num2">'+fmt(sum)+'</td></tr>';});
document.getElementById('totalDl').textContent=fmt(total);
if(latest){document.getElementById('latestDl').textContent=fmt(latest.sum);
document.getElementById('latestTag').textContent=latest.tag;}
el.innerHTML=rows||'<tr><td colspan="2">—</td></tr>';})
.catch(function(){el.innerHTML='<tr><td colspan="2">تعذّر جلب الأرقام الآن، حدّث الصفحة بعد قليل.</td></tr>';});
})();
