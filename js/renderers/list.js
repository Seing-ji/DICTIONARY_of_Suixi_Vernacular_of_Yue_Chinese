/* 声调 list 渲染器 */
function renderList(group) {
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;
  html += `<div class="lmz-list-scroll"><table class="lmz-list-table"><thead><tr>`;
  group.columns.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  group.rows.forEach(row => {
    html += `<tr>`;
    row.forEach((cell, index) => {
        // 第2列（調類）和第3列（調值）加上特定类名
        if (index === 1 || index === 2) {
            html += `<td><span class="lmz-list-latin">${cell}</span></td>`;
        } else {
            html += `<td>${cell}</td>`;
        }
    });
    html += `</tr>`;
  });
  html += `</tbody></table></div></div>`;
  return html;
}
