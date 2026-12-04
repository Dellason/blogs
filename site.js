(function(){
  var B=document.body.dataset.base||"", S=SITE, P=POSTS.slice().sort(function(a,b){return b.date>a.date?1:-1});
  var cur=document.body.dataset.slug||"", yr=new Date().getFullYear();
  var fmt=function(d){return new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};
  var cat=function(c){return B+"reflections.html?category="+encodeURIComponent(c)};
  var link=function(p){return B+"posts/"+p.slug+".html"};
  var nav=[["Home","index.html"],["Reflections","reflections.html"],["About","about.html"],["Contact","contact.html"]];
  var page=location.pathname.split("/").pop()||"index.html";
  var h='<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap bar"><a class="brand" href="'+B+'index.html">'+S.name+'</a><nav aria-label="Main">'+
    nav.map(function(n){return '<a href="'+B+n[1]+'"'+(page===n[1]&&!cur?' aria-current="page"':'')+'>'+n[0]+'</a>'}).join("")+'</nav></div></header>';
  document.body.insertAdjacentHTML("afterbegin",h);
  document.body.insertAdjacentHTML("beforeend",'<footer class="site-footer"><div class="wrap"><div><p class="brand">'+S.name+'</p><p class="muted">'+S.tagline+'</p></div><nav aria-label="Footer">'+
    nav.map(function(n){return '<a href="'+B+n[1]+'">'+n[0]+'</a>'}).join("")+'</nav><p class="muted small">© '+yr+' '+S.name+'</p></div></footer>');
  var card=function(p){return '<article class="card"><p class="meta"><a href="'+cat(p.category)+'">'+p.category+'</a></p><h3><a href="'+link(p)+'">'+p.title+'</a></h3><p>'+p.excerpt+'</p><p class="meta muted">'+fmt(p.date)+' · '+p.minutes+' min read</p><a class="more" href="'+link(p)+'">Read article →</a></article>'};
  var $=function(id){return document.getElementById(id)};
  if($("featured")&&P[0]){var f=P[0];$("featured").innerHTML='<p class="eyebrow">Featured · '+f.category+'</p><h2><a href="'+link(f)+'">'+f.title+'</a></h2><p>'+f.excerpt+'</p><p class="meta muted">'+fmt(f.date)+' · '+f.minutes+' min read</p><a class="btn" href="'+link(f)+'">Read article</a>'}
  if($("latest"))$("latest").innerHTML=P.slice(0,6).map(card).join("");
  if($("cats"))$("cats").innerHTML=CATEGORIES.map(function(c){var n=P.filter(function(p){return p.category===c}).length;return '<li><a href="'+cat(c)+'">'+c+'<span class="muted"> '+n+'</span></a></li>'}).join("");
  if($("all")){
    var q=new URLSearchParams(location.search).get("category")||"";
    var f2=$("filters");f2.innerHTML=["All"].concat(CATEGORIES).map(function(c){var on=(c==="All"&&!q)||c===q;return '<a href="'+(c==="All"?B+"reflections.html":cat(c))+'"'+(on?' aria-current="true"':'')+'>'+c+'</a>'}).join("");
    var l=P.filter(function(p){return !q||p.category===q});
    $("all").innerHTML=l.length?l.map(card).join(""):'<p class="muted">No articles in this category yet.</p>';
  }
  if(cur){
    var i=P.findIndex(function(p){return p.slug===cur}),n=$("pager"),rel=$("related");
    if(n){n.innerHTML=(P[i+1]?'<a href="'+link(P[i+1])+'"><span class="muted small">← Previous</span><br>'+P[i+1].title+'</a>':'<span></span>')+(P[i-1]?'<a class="r" href="'+link(P[i-1])+'"><span class="muted small">Next →</span><br>'+P[i-1].title+'</a>':'')}
    if(rel){var r=P.filter(function(p){return p.slug!==cur&&p.category===P[i].category}).slice(0,2);if(r.length)rel.innerHTML='<h2>Related reflections</h2><div class="grid">'+r.map(card).join("")+'</div>'}
  }
  if(S.email){document.querySelectorAll("[data-mail]").forEach(function(a){a.href="mailto:"+S.email;a.textContent=S.email})}
})();
