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
  // 保留滑音的标签，但文字统一变蓝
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

/* 完美拆分拉丁字符和中文，并处理 <br> 和特殊字符 */
function splitTextAndLatin(text) {
  if (!text) return '';
  let result = '';
  let i = 0;
  // 正则表达式：匹配任何拉丁字母、数字、越南语变音字符、特殊符号，或者是中文，或者是 <br>
  const regex = /([a-zA-Z0-9\u00C0-\u024F\u0300-\u036F\*]+)|([\u4e00-\u9fa5]+)|(<br>)/g;
  
  let match;
  let lastIndex = 0;
  while ((match = regex.exec(text)) !== null) {
    // 处理匹配前的非字母符号（如空格、斜杠等）
    if (match.index > lastIndex) {
      result += text.slice(lastIndex, match.index);
    }
    
    if (match[1]) { // 拉丁字母/符号
      result += `<span class="lmz-latin">${match[1]}</span>`;
    } else if (match[2]) { // 中文
      result += `<span class="lmz-chinese">${match[2]}</span>`;
    } else if (match[3]) { // <br>
      result += match[3];
    }
    
    lastIndex = regex.lastIndex;
  }
  // 处理末尾剩余的字符
  if (lastIndex < text.length) {
    result += text.slice(lastIndex);
  }
  return result;
}

/* 格式化单元格内容 */
function formatCellContent(cell) {
    let textHtml = '';
    if (cell.text) {
        textHtml = splitTextAndLatin(cell.text);
    }
    let ipaHtml = cell.ipa ? `<span class="lmz-ipa">${cell.ipa}</span>` : '';
    return `<div class="lmz-cell-text">${textHtml}</div>${ipaHtml}`;
}
