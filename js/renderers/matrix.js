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

/* 万能中英文字符拆分函数 */
function splitTextAndLatin(text) {
  if (!text) return '';
  let result = '';
  // 正则解释：
  // \p{Script=Han} 匹配所有汉字
  // \p{L} 匹配所有语言的所有字母（包括带声调符号的拉丁字母、越南国语字）
  // <br> 单独处理
  const regex = /(\p{Script=Han}+)|(\p{L}+)|(<br>)/gu;
  
  let match;
  let lastIndex = 0;
  while ((match = regex.exec(text)) !== null) {
    // 处理匹配前的标点符号（空格、斜杠、竖线等）
    if (match.index > lastIndex) {
      result += text.slice(lastIndex, match.index);
    }
    
    if (match[1]) { // 匹配到汉字
      result += `<span class="lmz-chinese">${match[1]}</span>`;
    } else if (match[2]) { // 匹配到拉丁/国语字
      result += `<span class="lmz-latin">${match[2]}</span>`;
    } else if (match[3]) { // 匹配到 <br>
      result += match[3];
    }
    
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    result += text.slice(lastIndex);
  }
  return result;
}

function formatCellContent(cell) {
    let textHtml = '';
    if (cell.text) {
        textHtml = splitTextAndLatin(cell.text);
    }
    let ipaHtml = cell.ipa ? `<span class="lmz-ipa">${cell.ipa}</span>` : '';
    return `<div class="lmz-cell-text">${textHtml}</div>${ipaHtml}`;
}
