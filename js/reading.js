/* 阅读区渲染：pdf / txt / csv（折叠+置顶版） */
async function renderReadingList(container, list) {
  if (!list.length) {
    container.innerHTML = `<div class="no-results"><p>暫無閱讀內容</p></div>`;
    return;
  }

  // 根据 pinned 排序：置顶的在前，保持原有相对顺序
  const sortedList = [...list].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  let html = `<div class="reading-list">`;
  sortedList.forEach((item, idx) => {
    const pinTag = item.pinned ? `<span class="pin-tag">🎯 置頂</span>` : '';
    html += `<details class="reading-item">
      <summary class="reading-item-header">
        <div style="display:flex; align-items:center; gap:10px;">
          ${pinTag}
          <span class="reading-title">${item.title}</span>
          <span class="reading-type-tag">${item.type.toUpperCase()}</span>
        </div>
        <span class="reading-arrow">▼</span>
      </summary>
      <div class="reading-content-body">
        ${item.desc ? `<div class="reading-desc">${item.desc}</div>` : ''}
        <div class="reading-content" id="reading-content-${idx}">
          <div class="loading" style="padding:20px;"><div class="spinner" style="width:30px;height:30px;"></div></div>
        </div>
      </div>
    </details>`;
  });
  html += `</div>`;
  container.innerHTML = html;

  for (let i = 0; i < sortedList.length; i++) {
    const item = sortedList[i];
    const el = document.getElementById(`reading-content-${i}`);
    try {
      if (item.type === 'txt') {
        const res = await fetch(item.path);
        if (!res.ok) throw new Error('文件不存在');
        const text = await res.text();
        el.innerHTML = `<pre class="reading-txt">${escapeHtml(text)}</pre>`;
      } else if (item.type === 'csv') {
        const res = await fetch(item.path);
        if (!res.ok) throw new Error('文件不存在');
        const text = await res.text();
        el.innerHTML = renderCsvTable(parseCsv(text));
      } else if (item.type === 'pdf') {
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (isMobile) {
        el.innerHTML = `
            <div class="pdf-mobile-card">
                <div class="pdf-mobile-icon">📄</div>
                <div class="pdf-mobile-text">點擊進入閱讀</div>
                <a class="pdf-mobile-btn" href="${item.path}" target="_blank" rel="noopener">打開 PDF 文檔</a>
            </div>
        `;
    } else {
        el.innerHTML = `<iframe class="reading-pdf" src="${item.path}" title="${item.title}" loading="lazy"></iframe>`;
    }
}
    } catch (e) {
      el.innerHTML = `<div class="error-message">加載失敗：${e.message}</div>`;
    }
  }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i+1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { field += '"'; i++; }
      else if (ch === '"') { inQuotes = false; }
      else { field += ch; }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(field); field = ''; }
      else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
      else if (ch === '\r') {}
      else field += ch;
    }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function renderCsvTable(rows) {
  if (!rows.length) return '';
  let html = `<div class="reading-csv-scroll"><table class="reading-csv-table">`;
  rows.forEach((r, i) => {
    const tag = i === 0 ? 'th' : 'td';
    html += `<tr>` + r.map(c => `<${tag}>${escapeHtml(c)}</${tag}>`).join('') + `</tr>`;
  });
  html += `</table></div>`;
  return html;
}
