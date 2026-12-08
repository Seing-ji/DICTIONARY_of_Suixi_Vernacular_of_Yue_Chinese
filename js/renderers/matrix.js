/* 韵母 matrix 渲染器 */
function renderMatrix(group) {
  const cols = group.colHeaders;
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;

  // 桌面表格
  html += `<div class="lmz-matrix-desktop"><div class="lmz-matrix-scroll"><table class="lmz-matrix-table">`;
  html += `<thead><tr><th class="lmz-matrix-rowhead">${group.rowHeaderLabel || ''}</th>`;
  cols.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  group.rowGroups.forEach(rg => {
    html += renderMatrixRow(rg.main, false);
    (rg.glides || []).forEach(g => { html += renderMatrixRow(g, true); });
  });
  html += `</tbody></table></div></div>`;

  // 移动卡片
  html += `<div class="lmz-matrix-mobile">`;
  group.rowGroups.forEach(rg => {
    html += `<div class="lmz-mobile-card"><div class="lmz-mobile-card-title">${rg.main.vowel}</div>`;
    html += renderMatrixMobileCells(rg.main.cells, cols);
    (rg.glides || []).forEach(g => {
      html += `<div class="lmz-mobile-glide"><span class="lmz-glide-tag">滑音</span>`;
      html += renderMatrixMobileCells(g.cells, cols);
      html += `</div>`;
    });
    html += `</div>`;
  });
  html += `</div></div>`;
  return html;
}

function renderMatrixRow(row, isGlide) {
  let html = `<tr class="${isGlide ? 'lmz-glide-row' : 'lmz-main-row'}">`;
  html += `<th class="lmz-matrix-rowhead">${isGlide ? '<span class="lmz-glide-tag">滑音</span>' : row.vowel}</th>`;
  row.cells.forEach(cell => {
    if (!cell) { html += `<td class="lmz-empty"></td>`; return; }
    html += `<td>${formatCellContent(cell)}</td>`;
  });
  html += `</tr>`;
  return html;
}

function renderMatrixMobileCells(cells, colHeaders) {
  let html = `<div class="lmz-mobile-cells">`;
  cells.forEach((cell, i) => {
    if (!cell) return;
    html += `<div class="lmz-mobile-cell"><span class="lmz-mobile-tail">${colHeaders[i]}</span>${formatCellContent(cell)}</div>`;
  });
  html += `</div>`;
  return html;
}

/* 核心拆分函数：把 "a家" 拆成字母和汉字，把 "/aː/" 独立出来 */
function formatCellContent(cell) {
    let textHtml = '';
    if (cell.text) {
        // 正则：匹配中文字符、或者拉丁字母/数字/符号
        textHtml = cell.text.replace(/([a-zA-Z0-9\*]+)|([\u4e00-\u9fa5]+)/g, (match, latin, chinese) => {
            if (latin) return `<span class="lmz-latin">${latin}</span>`;
            if (chinese) return `<span class="lmz-chinese">${chinese}</span>`;
            return match;
        });
    }
    let ipaHtml = cell.ipa ? `<span class="lmz-ipa">${cell.ipa}</span>` : '';
    return `<div class="lmz-cell-text">${textHtml}</div>${ipaHtml}`;
}
