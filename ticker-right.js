(function () {
  const ITEMS = [
    { label:'GOLD', value:'$2,384.20', delta:'+0.42%', cls:'up' },
    { label:'SILVER', value:'$28.14', delta:'+0.31%', cls:'up' },
    { label:'PLATINUM', value:'$982.60', delta:'-0.18%', cls:'down' },
    { label:'ALEXANDRITE', value:'$65K/ct', delta:'+0.20%', cls:'up' },
    { label:'BIXBIT', value:'$2.1M/ct', delta:'+0.00%', cls:'flat' },
    { label:'BENITOITE', value:'$18K/ct', delta:'+0.05%', cls:'up' },
    { label:'PARAIBA', value:'$120K/ct', delta:'+0.35%', cls:'up' },
    { label:'US 10Y', value:'4.28%', delta:'+0.02', cls:'up' },
    { label:'SUKUK', value:'3.85%', delta:'+0.04', cls:'up' },
    { label:'NVDA', value:'$132.45', delta:'+1.82%', cls:'up' },
    { label:'AAPL', value:'$228.10', delta:'+0.64%', cls:'up' },
    { label:'MSFT', value:'$425.30', delta:'+0.52%', cls:'up' },
    { label:'TSLA', value:'$248.90', delta:'-0.74%', cls:'down' }
  ];
  function build(){
    let wrap = document.getElementById('dgr-right-ticker');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'dgr-right-ticker'; document.body.appendChild(wrap); }
    const html = ITEMS.map(i=>`<div class="rt-item"><b>${i.label}</b><span>${i.value}</span><em class="${i.cls}">${i.delta}</em></div>`).join('');
    const track = document.createElement('div');
    track.className = 'rt-track';
    track.innerHTML = html + html;
    wrap.innerHTML = '';
    wrap.appendChild(track);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
