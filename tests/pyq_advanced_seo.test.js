// node --test tests/pyq_advanced_seo.test.js
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {generate} = require('../scripts/build_pyq_styles');
const root = path.join(__dirname, '../frontend');
const read = f => fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n');
const origin = 'https://iisersmartprep.space';
const library = '/pyqs/pyq';
const guide = '/news/iiser-iat-pyq';
const archive = read(library+'.html');
const article = read(guide+'.html');
const clean = s => s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const matches = (s,pattern) => [...s.matchAll(pattern)].map(m=>m[1]);
const single = xs => { assert.equal(xs.length,1); return xs[0]; };
const meta = (s,key) => single(matches(s,new RegExp('<meta\\s+(?:property|name)="'+key+'"\\s+content="([^"]+)"','gi')));
const data = s => JSON.parse(single(matches(s,/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/g)));
const url = origin + library;
const title = single(matches(archive,/<title>(.*?)<\/title>/g));
const years = require('../frontend/src/components/dashboard/paperCatalogue.json').years.map(x=>x.year);
const sitemap = read('sitemap.xml');

for(const [route,html] of [[library,archive],[guide,article]]) {
  test(route+' has a single static identity, consistent heading levels and real links',()=>{
    const head = html.split('</head>')[0];
    assert.match(head,/<html[^>]* lang="en"/);
    assert.match(meta(head,'viewport'),/^width=device-width,\s*initial-scale=1(?:\.0)?$/);
    assert.deepEqual(matches(html,/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/g),[origin+route]);
    assert.ok(single(matches(html,/<title>([^<]+)<\/title>/g)).includes('IAT'));
    assert.match(meta(head,'description'),/IAT/);
    assert.doesNotMatch(head,/localhost|127\.0\.0\.1|\.pages\.dev|noindex|nosnippet|nofollow|<base\b/i);
    assert.doesNotMatch(html,/document\.title\s*=|\/pyqs\/pyq-download|href="(?:#|)"|href="javascript:/i);
    const h1=clean(single(matches(html,/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)));
    assert.ok(route===library ? h1===title : h1.startsWith('How to revise'));
    const levels=matches(html,/<h([1-6])\b/g).map(Number);
    assert.equal(levels[0],1);
    levels.slice(1).forEach((level,i)=>assert.ok(level<=levels[i]+1));
    const ids=matches(html,/\sid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length);
    const targets=matches(html,/<a\b[^>]*href="([^"]*)"/g);
    for (const href of new Set(targets)) {
      const u=new URL(href.replaceAll('&amp;','&'), origin+route);
      if (u.origin!==origin) {
        assert.ok(['https://www.iiseradmission.in','https://iiseradmission.in'].includes(u.origin), href);
        continue;
      }
      assert.ok(!['/iiser-iat-pyq','/iiser-iat-pyq.html','/pyqs/pyq.html'].includes(u.pathname),href);
      const dest=read(u.pathname+(u.pathname.endsWith('/')?'index.html':path.extname(u.pathname)?'':'.html'));
      if (u.hash) assert.ok(dest.includes('id="'+u.hash.slice(1)+'"'),href);
    }
    const crumb=route===library?data(html)['@graph'][1]:data(html);
    assert.equal(crumb['@type'],'BreadcrumbList');
    const visible=single(matches(html,/<nav[^>]*aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/g));
    assert.deepEqual(crumb.itemListElement,[
      {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
      {'@type':'ListItem',position:2,name:route===library?'Previous Year Papers':'PYQ practice guide',item:origin+route}
    ]);
    for (const item of crumb.itemListElement) assert.ok(visible.includes(item.name));
  });
}

test('only the public collection, its breadcrumb and real year rows are described',()=>{
  const doc=data(archive);
  assert.equal(doc['@context'],'https://schema.org');
  const graph=doc['@graph'];
  assert.deepEqual(graph.map(x=>x['@type']),['CollectionPage','BreadcrumbList','ItemList']);
  const [page,trail,list]=graph;
  assert.deepEqual(graph.map(x=>x['@id']),['#webpage','#breadcrumb','#paper-library'].map(k=>url+k));
  assert.deepEqual(page,{'@type':'CollectionPage','@id':url+'#webpage',name:title,url,inLanguage:'en',
    description:meta(archive,'description'),publisher:{'@id':origin+'/#organization'},isPartOf:{'@id':origin+'/#website'},
    breadcrumb:{'@id':trail['@id']}, mainEntity:{'@id':list['@id']}});
  for(const ref of [page.publisher,page.isPartOf]) assert.ok(read('index.html').includes(ref['@id']));
  const visible=matches(archive,/<li class="paper-row"[^>]*>\s*<h3>(.*?)<\/h3>/g).map(clean);
  assert.deepEqual(visible,years.map(y=>'IAT '+y+' Question Paper'));
  assert.equal(list.numberOfItems,years.length);
  assert.equal(list.name,clean(single(matches(archive,/<h2 id="library-title">(.*?)<\/h2>/g))));
  assert.deepEqual(list.itemListElement,years.map((year,i)=>({
    '@type':'ListItem',position:i+1,name:visible[i],url:url+'#iat-'+year
  })));
  for(const y of years) assert.ok(archive.includes('id="iat-'+y+'"') && article.includes('href="/pyqs/pyq#iat-'+y+'"'));
  assert.doesNotMatch(JSON.stringify([doc,data(article)]),/offer|rating|review|answerKey|acceptedAnswer|FAQPage|Product|questionId|isAccessibleForFree|Course|localhost/i);
});

test('share cards point to the deployable JPEG at its true dimensions',()=>{
  const src=meta(archive,'og:image');
  assert.equal(src,origin+'/assets/images/iat-pyq-papers.jpg');
  assert.equal(meta(archive,'og:url'),url);
  assert.equal(meta(archive,'og:type'),'website');
  assert.equal(meta(archive,'twitter:card'),'summary_large_image');
  assert.equal(meta(archive,'og:image:type'),'image/jpeg');
  for (const key of ['image','image:alt','title','description']) assert.equal(meta(archive,'og:'+key),meta(archive,'twitter:'+key));
  assert.equal(meta(archive,'og:title'),title);
  assert.match(meta(archive,'og:image:alt'),/SmartPrep.*420/);
  const img=fs.readFileSync(path.join(root,new URL(src).pathname));
  assert.equal(img.readUInt16BE(0),0xffd8);
  let offset=2;
  while(offset+9<img.length && ![0xffc0,0xffc1,0xffc2].includes(img.readUInt16BE(offset))) offset+=2+img.readUInt16BE(offset+2);
  const size=[img.readUInt16BE(offset+7),img.readUInt16BE(offset+5)];
  assert.deepEqual(size,[1200,630]);
  assert.deepEqual(size,['width','height'].map(k=>Number(meta(archive,'og:image:'+k))));
});

test('public resources survive without scripts and no private runtime or duplicate CSS ships',()=>{
  const raw=archive.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  for(const id of ['paper-library','interactive-practice','subject-explorer','sample-paper','historical-analysis',
    'preparation-strategy','product-experience','related-resources','faqs','start-practice']) assert.ok(raw.includes('id="'+id+'"'));
  for(const [pattern,n] of [[/<caption\b/g,4],[/class="mini-item"/g,12],[/class="study-options"/g,4],
    [/class="faq-item"/g,11],[/class="step-panel"/g,5]]) assert.equal(raw.match(pattern)?.length,n,String(pattern));
  assert.match(raw,/IAT 2017 is free with a SmartPrep account/);
  assert.match(raw,/Explore 420 questions across 7 papers[^<]*<br>Only 109 questions/);
  assert.match(raw,/<header\b[\s\S]*?<main\b[\s\S]*?<footer class="sp-footer">/);
  assert.match(article,/<details class="faq-item">/);
  assert.doesNotMatch(article,/100% verified|verified papers|₹|appear every year|toggleFaq|difficulty trend|pending verified import/i);
  const scripts=matches(archive,/<script[^>]*src="([^"]+)"/g).map(read).join('\n');
  assert.doesNotMatch(archive+scripts,/document\.title\s*=|service_role|sk_live_|rzp_live_|api[_-]?key\s*[:=]|pyqQuestions|\/dashboard-react\/assets\/|fetch\(|XMLHttpRequest|\/api\/|MathJax|katex/i);
  assert.equal(read('assets/css/pyq-page.css'),generate());
  assert.deepEqual(matches(archive,/<link rel="stylesheet" href="([^"]+)"/g),['/assets/css/pyq-page.css','/assets/css/pyq-print.css']);
});

test('production sitemap contains both canonical paths once and the public document stays crawlable',()=>{
  const locs=matches(sitemap,/<loc>([^<]*)<\/loc>/g);
  assert.equal(new Set(locs).size,locs.length);
  for (const p of [library,guide]) assert.deepEqual(locs.filter(x=>x.startsWith(origin+p)),[origin+p]);
  for (const loc of locs) assert.doesNotMatch(loc,/\.html$|\.pages\.dev|pyq-download|[#?]/);
  assert.equal(read('sitemap.xml'),read('../sitemap.xml'));
  assert.doesNotMatch(read('robots.txt'),/^Disallow:\s*\/(?:pyqs|assets|news|$)/mi);
  const headers=read('_headers');
  assert.match(headers,/https:\/\/:version\.:project\.pages\.dev\/\*\n\s+X-Robots-Tag: noindex/);
  assert.doesNotMatch(headers,/^\/(?:\*|pyqs[^\n]*)\n(?:[ \t]+.*\n)*?[ \t]+X-Robots-Tag:.*noindex/im);
});
