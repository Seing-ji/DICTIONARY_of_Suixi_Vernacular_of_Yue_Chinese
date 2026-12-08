/* 韵母 matrix 渲染器 */
function renderMatrix(group) {
  const cols = group.colHeaders; // 7个韵尾列
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;

  // 桌面表格
  html += `<div class="lmz-matrix-desktop"><div class="lmz-matrix-scroll"><table class="lmz-matrix-table">`;
  
  // 表头：一共 1 + 7 = 8 列
  html += `<thead><tr>`;
  html += `<th class="lmz-matrix-rowhead">${group.rowHeaderLabel || '主要元音'}</th>`;
  cols.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rowGroups.forEach(rg => {
    const glides = rg.glides || [];
    const glideCount = glides.length;
    const totalRows = 1 + glideCount;

    // 1. 渲染主元音本体行
    html += `<tr class="lmz-main-row">`;
    // 第一列：主元音（跨行合并）
    html += `<th class="lmz-matrix-rowhead" rowspan="${totalRows}"><span class="lmz-ipa">${rg.main.vowel}</span></th>`;
    
    // 第2到8列：7个韵尾（强制循环7次，为空也输出空td，杜绝错位）
    for (let i = 0; i < cols.length; i++) {
        const cell = rg.main.cells[i];
        html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
    }
    html += `</tr>`;

    // 2. 渲染滑音行
    glides.forEach((g) => {
      html += `<tr class="lmz-glide-row">`;
      // 注意：这里千万不要输出第一列的主元音了！因为上面用了 rowspan 已经霸占了！
      
      // 直接循环 7 次输出 7 个韵尾
      for (let i = 0; i < cols.length; i++) {
        const cell = g.cells[i];
        html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
      }
      html += `</tr>`;
    });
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

function renderMatrixMobileCells(cells, colHeaders) {
  let html = `<div class="lmz-mobile-cells">`;
  colHeaders.forEach((col, i) => {
    const cell = cells[i];
    if (!cell) return;
    html += `<div class="lmz-mobile-cell"><span class="lmz-mobile-tail">${col}</span>${formatCellContent(cell)}</div>`;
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
    if (match.index > lastIndex) {
      result += text.slice(lastIndex, match.index);
    }
    if (match[1]) {
      result += `<span class="lmz-chinese">${match[1]}</span>`;
    } else if (match[2]) {
      result += `<span class="lmz-latin">${match[2]}</span>`;
    } else if (match[3]) {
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
