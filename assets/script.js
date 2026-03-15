// Try to preview PDFs in a modal using an iframe. If preview fails (local file / browser restrictions / placeholder files), show fallback instructions.
document.addEventListener('click', function(e){
  const el = e.target.closest('.enroll');
  if(!el) return;
  e.preventDefault();
  const href = el.getAttribute('href');
  startDownload(href, el);
});

function openPreviewModal(href){
  // remove existing modal if present
  const existing = document.querySelector('.site-modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'site-modal-overlay';

  overlay.innerHTML = `
    <div class="site-modal">
      <button class="site-modal-close" aria-label="Close">×</button>
      <div class="site-modal-body">
        <h3>Preview: PDF</h3>
        <div class="preview-area">
          <div class="preview-loading">Loading preview…</div>
          <iframe class="preview-iframe" src="${href}" aria-label="PDF preview"></iframe>
          <div class="preview-fallback" style="display:none">
            <p>Preview is not available. This can happen when opening the page from the local filesystem or if the file is missing/invalid.</p>
            <p>Try downloading the file directly or place the correct PDF inside <code>assets/pdfs/</code>.</p>
            <p><a class="btn outline" href="${href}" target="_blank" rel="noopener">Open / Download PDF</a></p>
            <pre class="cmd">Copy-Item -Path '.\\How to make money online.pdf' -Destination '.\\assets\\pdfs\\'
Copy-Item -Path '.\\Social media content growth-1.pdf' -Destination '.\\assets\\pdfs\\'
Copy-Item -Path '.\\BOOKS.YOSSR.COM-Dropshipping And Affiliate Marketing (1).pdf' -Destination '.\\assets\\pdfs\\'</pre>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const iframe = overlay.querySelector('.preview-iframe');
  const loading = overlay.querySelector('.preview-loading');
  const fallback = overlay.querySelector('.preview-fallback');

  // Close handlers
  overlay.querySelector('.site-modal-close').addEventListener('click', ()=> overlay.remove());
  overlay.addEventListener('click', (ev)=>{ if(ev.target === overlay) overlay.remove(); });

  // Try to detect successful load. For PDFs and some browsers, onload fires when content is ready.
  let loaded = false;
  const onLoad = () => {
    loaded = true;
    loading.style.display = 'none';
    iframe.style.display = 'block';
    fallback.style.display = 'none';
  };

  iframe.addEventListener('load', onLoad);

  // Set a timeout — if not loaded within a few seconds, show fallback guidance.
  setTimeout(()=>{
    if(!loaded){
      loading.style.display = 'none';
      iframe.style.display = 'none';
      fallback.style.display = 'block';
    }
  }, 3000);
}

function showToast(message){
  const t = document.createElement('div');
  t.className = 'site-toast';
  t.innerHTML = message;
  Object.assign(t.style,{position:'fixed',left:'50%',transform:'translateX(-50%)',bottom:'20px',background:'#000',color:'#D4AF37',padding:'8px 14px',borderRadius:'8px',boxShadow:'0 6px 24px rgba(0,0,0,0.6)',zIndex:9999,fontWeight:600});
  document.body.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity 260ms';},1800);
  setTimeout(()=>t.remove(),2200);
}

async function startDownload(href, anchor){
  showToast('Preparing download...');
  try{
    // Try fetch first (works when served over http://). We also set cache: 'no-store' to ensure fresh fetch.
    const res = await fetch(href, { method: 'GET', cache: 'no-store' });
    if(!res.ok) throw new Error('Network response was not ok');
    const blob = await res.blob();
    // Create an object URL and force download
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    // derive filename from href
    try { a.download = decodeURIComponent(href.split('/').pop()); } catch(e){ a.download = 'download.pdf' }
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Download started — check your Downloads folder');
    return;
  }catch(err){
    // fetch failed (likely local file or CORS). Fallback: open in new tab/window which will often trigger download or let user save.
    try{ window.open(href, '_blank'); } catch(e){}
    showToast('Could not fetch via JavaScript; opened the file in a new tab. If that fails, replace placeholders in assets/pdfs/ with real PDFs.');
  }
}
