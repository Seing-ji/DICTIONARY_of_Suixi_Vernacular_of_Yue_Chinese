/* 声调 list 渲染器 */
function renderList(group) {
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;
  html += `<div class="lmz-list-scroll"><table class="lmz-list-table"><thead><tr>`;
  group.columns.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rows.forEach(row => {
    html += `<tr>`;
    row.forEach((cell, index) => {
        if (index === 1) {
            // 第2列：調類（如 陰平），保持中文深色
            html += `<td class="lmz-list-chinese">${cell}</td>`;
        } else if (index === 2) {
            // 第3列：調值（如 55），变成蓝色
            html += `<td><span class="lmz-list-latin">${cell}</span></td>`;
        } else if (index === 3) {
            // 第4列：用例（如 a｜啊），调用拆分函数，把字母挑出来变蓝，汉字保持深色
            // 注意：这里需要复用 matrix.js 里的 splitTextAndLatin 函数
            if (typeof splitTextAndLatin === 'function') {
                html += `<td>${splitTextAndLatin(cell)}</td>`;
            } else {
                html += `<td>${cell}</td>`;
            }
        } else {
            // 第1列：序号（如 1）
            html += `<td>${cell}</td>`;
        }
    });
    html += `</tr>`;
  });
  html += `</tbody></table></div></div>`;
  return html;
}
