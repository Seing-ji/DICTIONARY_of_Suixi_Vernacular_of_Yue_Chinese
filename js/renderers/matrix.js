/* 韵母 matrix 渲染器 */
function renderMatrix(group) {
  const cols = group.colHeaders;
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;

  // 桌面表格
  html += `<div class="lmz-matrix-desktop"><div class="lmz-matrix-scroll"><table class="lmz-matrix-table">`;
  html += `<thead><tr><th class="lmz-matrix-rowhead">${group.rowHeaderLabel || ''}</th><th>滑音</th>`;
  cols.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rowGroups.forEach(rg => {
    const glides = rg.glides || [];
    const glideCount = glides.length;
    // 总行数 = 1行主元音本体 + n行滑音
    const totalRows = 1 + glideCount;

    // 1. 渲染主元音本体行
    // 第一列主元音：跨 totalRows 行
    // 第二列滑音标志：留空，不跨行（占1行）
    html += `<tr class="lmz-main-row">`;
    html += `<th class="lmz-matrix-rowhead" rowspan="${totalRows}">${rg.main.vowel}</th>`;
    html += `<td class="lmz-glide-tag-cell"></td>`;
    rg.main.cells.forEach(cell => {
      html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
    });
    html += `</tr>`;

    // 2. 渲染滑音行
    glides.forEach((g, idx) => {
      html += `<tr class="lmz-glide-row">`;
      // 第一列主元音：已经被上方跨行占用了，这里不能再写 <td>，直接跳过！
      
      // 第二列滑音标志：如果是第一条滑音，则跨 glideCount 行；如果是后续滑音，直接跳过！
      if (idx === 0) {
        html += `<td class="lmz-glide-tag-cell" rowspan="${glideCount}">滑音</td>`;
      }
      
      // 后面的韵尾格子
      g.cells.forEach(cell => {
        html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
      });
      html += `</tr>`;
    });
  });
  
  html += `</tbody></table></div></div>`;

  // 移动卡片 (移动端不需要行合并，保持堆叠)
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
    if (!cell) return;
    html += `<div class="lmz-mobile-cell"><span class="lmz-mobile-tail">${colHeaders[i]}</span>${formatCellContent(cell)}</div>`;
  });
  html += `</div>`;
  return html;
}

/* 完美拆分拉丁字符和中文（修复上标错位） */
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
