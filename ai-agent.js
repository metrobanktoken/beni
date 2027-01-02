(function () {
  const KB = [
    { q:['what is beni','about beni','что такое beni','beni','benitoite'],
      a:'Benitoite Reserve ($BENI) is a fixed-supply RWA token backed by certified benitoite from the closed San Benito mine in California, USA. Mint: 8Z95uwuWtUpENTq5VbSAduDunbze9CE6hPQDynAP45Gh.' },
    { q:['contract','mint','адрес','контракт'],
      a:'Solana mint (contract): 8Z95uwuWtUpENTq5VbSAduDunbze9CE6hPQDynAP45Gh. Network: Solana (SPL, Token-2022). Cross-chain: Ethereum ↔ BSC ↔ Solana.' },
    { q:['pool','pools','пул','пулы','buy','купить','где купить'],
      a:'Pools: BENI/USDC on Meteora (C5ho8HH7tfC9ECLr3itLzf86eEqeRLLXhXD69ob8yqCo), BENI/USDT on Meteora (EioUkQ6h1o7e52A22pjKNEfzUwPYRXHwECDevZReFQB). Also OpenSea. Open Buy page for 200+ methods.' },
    { q:['supply','эмиссия','предложение'],
      a:'Total supply of $BENI is 10T (fixed), decimals 9 on Solana, 18 on EVM. No further minting possible.' },
    { q:['gem','stone','камень','бенитоит'],
      a:'Benitoite is a rare blue gemstone found only at San Benito, California. The mine is closed and mining is discontinued.' },
    { q:['depleted','ecosystem','экосистема'],
      a:'Depleted Gems RWA is an ecosystem of fixed-supply RWA tokens: $BENI, $ALEX, $BIX, $LARI, $PARA, $TANZ, plus green energy, carbon credits, AI and Islamic finance modules.' },
    { q:['how to buy','buy beni','как купить','покупка'],
      a:'Go to Buy page: Step 1 buy $BENI on DEX or via service, Step 2 pay via SWIFT/SEPA/Visa/Mastercard/crypto, Step 3 settle. Every method links to a real company.' },
    { q:['certificate','сертификат','passport','паспорт'],
      a:'Open the $BENI Passport page and use the Certificate Generator: enter your wallet address and download a PNG RWA certificate.' },
    { q:['contact','email','контакт'],
      a:'Contact: blackrocktokens@gmail.com' }
  ];
  function askAI(text){
    const t = text.toLowerCase();
    for (const item of KB) if (item.q.some(k=>t.includes(k))) return item.a;
    return 'I can answer about $BENI: contract, pools, supply, gemstone, how to buy, certificate, ecosystem, contact. Try: "contract", "pools", "how to buy".';
  }
  function injectStyles(){
    if (document.getElementById('ai-agent-style')) return;
    const style = document.createElement('style');
    style.id = 'ai-agent-style';
    style.textContent = `
      #ai-agent-btn{position:fixed;bottom:22px;left:22px;z-index:10000;width:58px;height:58px;border-radius:50%;border:1px solid rgba(30,90,168,.8);background:radial-gradient(circle at 30% 30%,#1E5AA8,#0A0E14 70%);color:#D4AF37;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 0 26px rgba(30,90,168,.65), inset 0 0 10px rgba(212,175,55,.25);transition:transform .2s, box-shadow .2s}
      #ai-agent-btn:hover{transform:scale(1.08);box-shadow:0 0 36px rgba(30,90,168,.9), inset 0 0 14px rgba(212,175,55,.35)}
      #ai-agent-btn svg{width:30px;height:30px;display:block}
      #ai-agent-panel{position:fixed;bottom:90px;left:22px;z-index:10001;width:min(360px,calc(100vw - 44px));max-height:70vh;background:#101820;border:1px solid rgba(30,90,168,.5);border-radius:14px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 14px 44px rgba(0,0,0,.6)}
      #ai-agent-panel.open{display:flex}
      #ai-agent-panel .ai-head{padding:12px 14px;border-bottom:1px solid rgba(30,90,168,.4);font-weight:700;color:#D4AF37;display:flex;justify-content:space-between;align-items:center;font-family:'Inter',system-ui,sans-serif}
      #ai-agent-panel .ai-body{padding:12px 14px;overflow-y:auto;font-size:13px;flex:1;color:#F5F7FA}
      #ai-agent-panel .ai-body .msg{margin-bottom:10px;padding:8px 10px;border-radius:10px;background:#152230;border:1px solid rgba(30,90,168,.3);line-height:1.45}
      #ai-agent-panel .ai-body .msg.user{background:rgba(30,90,168,.25);border-color:#1E5AA8}
      #ai-agent-panel .ai-foot{display:flex;gap:8px;padding:10px 14px;border-top:1px solid rgba(30,90,168,.4)}
      #ai-agent-panel input{flex:1;background:#152230;border:1px solid rgba(30,90,168,.4);color:#F5F7FA;border-radius:8px;padding:8px 10px;font-size:13px;outline:none}
      #ai-agent-panel input:focus{border-color:#D4AF37}
      #ai-agent-panel button{background:#D4AF37;color:#0A0E14;border:none;border-radius:8px;padding:8px 12px;cursor:pointer;font-weight:700}
      @media(max-width:600px){#ai-agent-btn{width:48px;height:48px;bottom:16px;left:16px}#ai-agent-btn svg{width:24px;height:24px}#ai-agent-panel{bottom:74px;left:8px;right:8px;width:auto}}
    `;
    document.head.appendChild(style);
  }
  function inject(){
    injectStyles();
    const btn = document.createElement('button');
    btn.id = 'ai-agent-btn';
    btn.title = 'AI Agent';
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="3.2" stroke="#D4AF37" stroke-width="1.6"/><circle cx="4" cy="6" r="1.6" fill="#D4AF37"/><circle cx="20" cy="6" r="1.6" fill="#D4AF37"/><circle cx="4" cy="18" r="1.6" fill="#D4AF37"/><circle cx="20" cy="18" r="1.6" fill="#D4AF37"/><path d="M5.2 6.8L9.5 10M18.8 6.8L14.5 10M5.2 17.2L9.5 14M18.8 17.2L14.5 14" stroke="#D4AF37" stroke-width="1.2"/></svg>`;
    document.body.appendChild(btn);
    const panel = document.createElement('div');
    panel.id = 'ai-agent-panel';
    panel.innerHTML = `<div class="ai-head"><span>$BENI AI Agent</span><span id="ai-close" style="cursor:pointer">✕</span></div><div class="ai-body" id="ai-body"><div class="msg">Hi! Ask me about $BENI: contract, pools, supply, gemstone, how to buy, certificate.</div></div><div class="ai-foot"><input id="ai-input" placeholder="Ask about $BENI..."><button id="ai-send">Send</button></div>`;
    document.body.appendChild(panel);
    const body = panel.querySelector('#ai-body');
    const input = panel.querySelector('#ai-input');
    function push(text, cls){ const d = document.createElement('div'); d.className = 'msg ' + (cls||''); d.textContent = text; body.appendChild(d); body.scrollTop = body.scrollHeight; }
    function send(){ const v = input.value.trim(); if (!v) return; push(v,'user'); input.value = ''; setTimeout(()=>push(askAI(v)), 200); }
    btn.addEventListener('click', ()=>panel.classList.toggle('open'));
    panel.querySelector('#ai-close').addEventListener('click', ()=>panel.classList.remove('open'));
    panel.querySelector('#ai-send').addEventListener('click', send);
    input.addEventListener('keydown', e=>{ if (e.key==='Enter') send(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
