/* 阅读区渲染：pdf / txt / csv */
async function renderReadingList(container, list) {
  if (!list.length) {
    container.innerHTML = `<div class="no-results"><p>暫無閱讀內容</p></div>`;
    return;
  }
  let html = `<div class="reading-list">`;
  list.forEach((item, idx) => {
    html += `<div class="reading-item">
      <div class="reading-item-header">
        <span class="reading-title">${item.title}</span>
        <span class="reading-type-tag">${item.type.toUpperCase()}</span>
      </div>
      ${item.desc ? `<div class="reading-desc">${item.desc}</div>` : ''}
      <div class="reading-content" id="reading-content-${idx}"></div>
    </div>`;
  });
  html += `</div>`;
  container.innerHTML = html;

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const el = document.getElementById(`reading-content-${i}`);
    try {
      if (item.type === 'txt') {
        const res = await fetch(item.path);
        const text = await res.text();
        el.innerHTML = `<pre class="reading-txt">${escapeHtml(text)}</pre>`;
      } else if (item.type === 'csv') {
        const res = await fetch(item.path);
        const text = await res.text();
        el.innerHTML = renderCsvTable(parseCsv(text));
      } else if (item.type === 'pdf') {
        el.innerHTML = `<iframe class="reading-pdf" src="${item.path}" title="${item.title}"></iframe>`;
      }
    } catch (e) {
      el.innerHTML = `<div class="error-message">加載失敗：${e.message}</div>`;
    }
  }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* 轻量 CSV 解析（支持引号转义） */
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
      else if (ch === '\r') { /* skip */ }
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