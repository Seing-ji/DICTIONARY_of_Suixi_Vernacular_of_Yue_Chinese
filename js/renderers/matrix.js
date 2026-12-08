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
  // 行头（主要元音）我们已经在 CSS 设置了蓝色，这里确保字体包裹
  html += `<th class="lmz-matrix-rowhead">${isGlide ? '<span class="lmz-glide-tag">滑音</span>' : row.vowel}</th>`;
  row.cells.forEach(cell => {
    if (!cell) { html += `<td class="lmz-empty"></td>`; return; }
    // 用 .lmz-cell-text 包裹，确保 CSS 能强制替换字体
    html += `<td><div class="lmz-cell-text">${cell.text}</div><div class="lmz-ipa">${cell.ipa}</div></td>`;
  });
  html += `</tr>`;
  return html;
}

function renderMatrixMobileCells(cells, colHeaders) {
  let html = `<div class="lmz-mobile-cells">`;
  cells.forEach((cell, i) => {
    if (!cell) return;
    html += `<div class="lmz-mobile-cell"><span class="lmz-mobile-tail">${colHeaders[i]}</span><span class="lmz-cell-text">${cell.text}</span><span class="lmz-ipa">${cell.ipa}</span></div>`;
  });
  html += `</div>`;
  return html;
}
