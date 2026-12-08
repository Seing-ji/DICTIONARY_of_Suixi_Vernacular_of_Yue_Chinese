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
            // 第2列：調類（如 陰平）
            html += `<td>${cell}</td>`;
        } else if (index === 3) {
            // 第4列：用例，使用拆分函数，带声调的字母也会变蓝
            if (typeof splitTextAndLatin === 'function') {
                html += `<td>${splitTextAndLatin(cell)}</td>`;
            } else {
                html += `<td>${cell}</td>`;
            }
        } else {
            // 第1列：序号，第3列：调值（不变蓝）
            html += `<td>${cell}</td>`;
        }
    });
    html += `</tr>`;
  });
  html += `</tbody></table></div></div>`;
  return html;
}
