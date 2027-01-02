(function () {
  const DOMAIN = 'https://metrobanktoken.github.io/beni';
  const CONTRACT = '8Z95uwuWtUpENTq5VbSAduDunbze9CE6hPQDynAP45Gh';

  const PAGE_META = {
    'index.html': { title:'Benitoite Reserve ($BENI) — Depleted Gems RWA', description:'$BENI fixed-supply RWA token backed by certified benitoite from the closed San Benito mine in California. Ethereum ↔ BSC ↔ Solana.', image:'beni_og_1200x630.png', type:'website', jsonld:'WebSite' },
    'tokens.html': { title:'All Tokens — Depleted Gems RWA', description:'Fixed-supply RWA tokens: $BENI, $ALEX, $BIX, $LARI, $PARA, $TANZ, $DEPO, $CREDIT, $AJR.', image:'tokens_og_1200x630.png', type:'website', jsonld:'ItemList' },
    'token-beni.html': { title:'$BENI — Benitoite Reserve RWA Passport', description:'$BENI RWA passport, certificate, pools. Mint: ' + CONTRACT, image:'beni_og_1200x630.png', type:'product', jsonld:'FinancialProduct' },
    'energy.html': { title:'Green Energy Marketplace — Depleted Gems RWA', description:'Equipment, technologies and global green energy bank.', image:'energy_og_1200x630.png', type:'website', jsonld:'CollectionPage' },
    'carbon.html': { title:'Carbon Credits Marketplace — Depleted Gems RWA', description:'Voluntary, compliance and removal carbon credits.', image:'carbon_og_1200x630.png', type:'website', jsonld:'CollectionPage' },
    'gems.html': { title:'Rare Gems Marketplace — Depleted Gems RWA', description:'Certified rare gemstones, graders, storage, logistics and auctions.', image:'gems_og_1200x630.png', type:'website', jsonld:'CollectionPage' },
    'ai.html': { title:'AI Marketplace — Depleted Gems RWA', description:'AI programs, robots, stocks, bonds, art.', image:'ai_og_1200x630.png', type:'website', jsonld:'CollectionPage' },
    'invest.html': { title:'Islamic Finance & Investments — Depleted Gems RWA', description:'Islamic finance, fintech and halal investments.', image:'invest_og_1200x630.png', type:'website', jsonld:'CollectionPage' },
    'buy.html': { title:'200+ Ways to Buy $BENI — Depleted Gems RWA', description:'Buy $BENI via SWIFT, SEPA, Visa, Mastercard, crypto, P2P, wallets and more.', image:'buy_og_1200x630.png', type:'website', jsonld:'HowTo' },
    'whitepaper.html': { title:'Whitepaper — Depleted Gems RWA', description:'Full whitepaper of Depleted Gems RWA ecosystem.', image:'whitepaper_og_1200x630.png', type:'article', jsonld:'Article' }
  };
  function currentPage(){const p=location.pathname.split('/').pop();return p&&p.length?p:'index.html';}
  function setMeta(name,content,attr){if(!content)return;const key=attr||'name';let el=document.head.querySelector(`meta[${key}="${name}"]`);if(!el){el=document.createElement('meta');el.setAttribute(key,name);document.head.appendChild(el);}el.setAttribute('content',content);}
  function setLink(rel,href){let el=document.head.querySelector(`link[rel="${rel}"]`);if(!el){el=document.createElement('link');el.setAttribute('rel',rel);document.head.appendChild(el);}el.setAttribute('href',href);}
  function injectJsonLd(obj){const s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(obj);document.head.appendChild(s);}
  function run(){
    const page=currentPage();const meta=PAGE_META[page]||PAGE_META['index.html'];
    const url=`${DOMAIN}/${page==='index.html'?'':page}`;const img=`${DOMAIN}/${meta.image}`;
    document.title=meta.title;
    setMeta('description',meta.description);setMeta('robots','index,follow,max-image-preview:large');
    setMeta('theme-color','#1E5AA8');setMeta('viewport','width=device-width, initial-scale=1.0');
    setMeta('og:title',meta.title,'property');setMeta('og:description',meta.description,'property');setMeta('og:type',meta.type,'property');setMeta('og:url',url,'property');setMeta('og:image',img,'property');setMeta('og:site_name','Depleted Gems RWA','property');
    setMeta('twitter:card','summary_large_image');setMeta('twitter:title',meta.title);setMeta('twitter:description',meta.description);setMeta('twitter:image',img);
    setLink('canonical',url);setLink('manifest',`${DOMAIN}/site.webmanifest`);setLink('icon',`${DOMAIN}/beni_favicon_64.png`);
    injectJsonLd({'@context':'https://schema.org','@type':'Organization',name:'Depleted Gems RWA',url:DOMAIN,email:'blackrocktokens@gmail.com',logo:`${DOMAIN}/beni_logo_512.png`,sameAs:['https://www.geckoterminal.com/solana/pools/C5ho8HH7tfC9ECLr3itLzf86eEqeRLLXhXD69ob8yqCo','https://www.geckoterminal.com/solana/pools/EioUkQ6h1o7e52A22pjKNEfzUwPYRXHwECDevZReFQB','https://opensea.io/token/solana/'+CONTRACT]});
    injectJsonLd({'@context':'https://schema.org','@type':'WebSite',name:'Depleted Gems RWA',url:DOMAIN,potentialAction:{'@type':'SearchAction',target:`${DOMAIN}/index.html?q={search_term_string}`,'query-input':'required name=search_term_string'}});
    injectJsonLd({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Terminal',item:`${DOMAIN}/`},{'@type':'ListItem',position:2,name:meta.title,item:url}]});
    if(meta.jsonld==='FinancialProduct'){injectJsonLd({'@context':'https://schema.org','@type':'FinancialProduct',name:'Benitoite Reserve ($BENI)',description:meta.description,image:img,url:`${DOMAIN}/token-beni.html`,category:'Cryptocurrency',provider:{'@type':'Organization',name:'Depleted Gems RWA',url:DOMAIN},tickerSymbol:'BENI',identifier:CONTRACT,offers:{'@type':'Offer',priceCurrency:'USD',price:'0.0101',availability:'https://schema.org/InStock',url:`${DOMAIN}/token-beni.html`},sameAs:['https://www.geckoterminal.com/solana/pools/C5ho8HH7tfC9ECLr3itLzf86eEqeRLLXhXD69ob8yqCo','https://www.geckoterminal.com/solana/pools/EioUkQ6h1o7e52A22pjKNEfzUwPYRXHwECDevZReFQB','https://opensea.io/token/solana/'+CONTRACT]});}
    if(meta.jsonld==='ItemList'){injectJsonLd({'@context':'https://schema.org','@type':'ItemList',itemListElement:[{'@type':'ListItem',position:1,name:'Benitoite Reserve ($BENI)',url:'https://metrobanktoken.github.io/beni/'},{'@type':'ListItem',position:2,name:'Alexandrite Ural ($ALEX)',url:'https://metrobanktoken.github.io/alex/'},{'@type':'ListItem',position:3,name:'Bixbite Legacy ($BIX)',url:'https://metrobanktoken.github.io/bix/'},{'@type':'ListItem',position:4,name:'Larimar Depleted ($LARI)',url:'https://metrobanktoken.github.io/lari/'},{'@type':'ListItem',position:5,name:'Paraiba Legacy ($PARA)',url:'https://metrobanktoken.github.io/para/'},{'@type':'ListItem',position:6,name:'Tanzanite Limit ($TANZ)',url:'https://metrobanktoken.github.io/tanz/'},{'@type':'ListItem',position:7,name:'Depo ($DEPO)',url:'https://metrobanktoken.github.io/depo/'},{'@type':'ListItem',position:8,name:'Credit ($CREDIT)',url:'https://metrobanktoken.github.io/credit/'},{'@type':'ListItem',position:9,name:'Ajr ($AJR)',url:'https://metrobanktoken.github.io/ajr/'}]});}
    if(meta.jsonld==='HowTo'){injectJsonLd({'@context':'https://schema.org','@type':'HowTo',name:'How to buy $BENI',step:[{'@type':'HowToStep',name:'Buy $BENI',text:'Acquire $BENI via DEX or a payment service.'},{'@type':'HowToStep',name:'Pay',text:'Choose a payment rail: SWIFT, SEPA, Visa, Mastercard, crypto, P2P.'},{'@type':'HowToStep',name:'Settle',text:'Settlement via the chosen company; funds credited in $BENI.'}]});}
    if(meta.jsonld==='Article'){injectJsonLd({'@context':'https://schema.org','@type':'Article',headline:meta.title,description:meta.description,image:img,author:{'@type':'Organization',name:'Depleted Gems RWA'},publisher:{'@type':'Organization',name:'Depleted Gems RWA',logo:{'@type':'ImageObject',url:`${DOMAIN}/beni_logo_512.png`}},datePublished:new Date().toISOString()});}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
