/* 声调 list 渲染器 */
function renderList(group) {
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;
  html += `<div class="lmz-list-scroll"><table class="lmz-list-table"><thead><tr>`;
  group.columns.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  group.rows.forEach(row => {
    html += `<tr>`;
    row.forEach((cell, index) => {
        if (index === 1 || index === 2) {
            // 将調類、調值包裹起来，方便上色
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
