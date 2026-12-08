/* 韵母 matrix 渲染器 */
function renderMatrix(group) {
  const cols = group.colHeaders;
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;

  html += `<div class="lmz-matrix-desktop"><div class="lmz-matrix-scroll"><table class="lmz-matrix-table">`;
  
  // 表头
  html += `<thead><tr>`;
  html += `<th class="lmz-matrix-rowhead" style="width: 15%;">${group.rowHeaderLabel || '主要元音'}</th>`;
  cols.forEach(c => { html += `<th style="width: 12.14%;">${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rowGroups.forEach(rg => {
    const glides = rg.glides || [];
    const totalRows = 1 + glides.length;

    // 1. 主元音本体
    html += `<tr class="lmz-main-row">`;
    html += `<th class="lmz-matrix-rowhead" rowspan="${totalRows}"><span class="lmz-ipa">${rg.main.vowel}</span></th>`;
    
    // 因为现在 JSON 的 cells 刚好是 7 列，直接从 0 遍历到 6
    rg.main.cells.forEach(cell => {
        html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
    });
    html += `</tr>`;

    // 2. 滑音行
    glides.forEach((g) => {
      html += `<tr class="lmz-glide-row">`;
      g.cells.forEach(cell => {
        const showCell = (cell && cell.text === '滑音') ? null : cell;
        html += `<td>${showCell ? formatCellContent(showCell) : '<div class="lmz-empty"></div>'}</td>`;
      });
      html += `</tr>`;
    });
  });
  
  html += `</tbody></table></div></div>`;

  // 移动端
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

function renderMatrixMobileCells(cells, colHeaders) {
  let html = `<div class="lmz-mobile-cells">`;
  cells.forEach((cell, i) => {
    if (!cell || cell.text === '滑音') return;
    html += `<div class="lmz-mobile-cell"><span class="lmz-mobile-tail">${colHeaders[i]}</span>${formatCellContent(cell)}</div>`;
  });
  html += `</div>`;
  return html;
}

/* 完美拆分拉丁字符和中文 */
function splitTextAndLatin(text) {
  if (!text) return '';
  let result = '';
  const regex = /(\p{Script=Han}+)|([^\p{Script=Han}<]+)|(<br>)/gu;
  let match;
  let lastIndex = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) result += text.slice(lastIndex, match.index);
    if (match[1]) result += `<span class="lmz-chinese">${match[1]}</span>`;
    else if (match[2]) result += `<span class="lmz-latin">${match[2]}</span>`;
    else if (match[3]) result += match[3];
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) result += text.slice(lastIndex);
  return result;
}

function formatCellContent(cell) {
    let textHtml = cell.text ? splitTextAndLatin(cell.text) : '';
    let ipaHtml = cell.ipa ? `<span class="lmz-ipa">${cell.ipa}</span>` : '';
    return `<div class="lmz-cell-text">${textHtml}</div>${ipaHtml}`;
}
