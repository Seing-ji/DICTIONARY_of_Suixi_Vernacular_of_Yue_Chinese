/* 韵母 matrix 渲染器 */
function renderMatrix(group) {
  const cols = group.colHeaders;
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;

  // 桌面表格（表头只有：主要元音 + 7个韵尾，去掉了独立的滑音列）
  html += `<div class="lmz-matrix-desktop"><div class="lmz-matrix-scroll"><table class="lmz-matrix-table">`;
  html += `<thead><tr><th class="lmz-matrix-rowhead">${group.rowHeaderLabel || ''}</th>`;
  cols.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rowGroups.forEach(rg => {
    const glides = rg.glides || [];
    const glideCount = glides.length;
    // 计算当前主元音组的总行数（本体 1 行 + 滑音 n 行）
    const totalRows = 1 + glideCount;

    // 1. 渲染主元音本体行
    html += `<tr class="lmz-main-row">`;
    // 主元音格：如果有滑音，使用 rowspan 合并行，且用 .lmz-latin 包裹以显示蓝色字体
    html += `<th class="lmz-matrix-rowhead" rowspan="${totalRows}"><span class="lmz-latin">${rg.main.vowel}</span></th>`;
    
    // 韵尾部分
    rg.main.cells.forEach(cell => {
      html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
    });
    html += `</tr>`;

    // 2. 渲染滑音行
    glides.forEach((g, idx) => {
      html += `<tr class="lmz-glide-row">`;
      // 第一个 td 被主元音 rowspan 占用了，所以这里直接从韵尾开始渲染
      
      g.cells.forEach(cell => {
        // 如果格子有内容，正常渲染；如果是第一个格（Ø列）且为空，也可以正常渲染空白
        // 这里为了区分滑音，可以稍微给个不一样的处理，但结构上不用动
        html += `<td>${cell ? formatCellContent(cell) : '<div class="lmz-empty"></div>'}</td>`;
      });
      html += `</tr>`;
    });
  });
  
  html += `</tbody></table></div></div>`;

  // 移动卡片 (移动端)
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
