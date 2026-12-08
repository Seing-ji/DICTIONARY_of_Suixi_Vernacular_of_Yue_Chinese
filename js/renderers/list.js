/* 声调 list 渲染器 */
function renderList(group) {
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;
  html += `<div class="lmz-list-scroll"><table class="lmz-list-table"><thead><tr>`;
  
  // 自动读取 group.columns 并渲染表头
  group.columns.forEach(c => { html += `<th>${c}</th>`; });
  html += `</tr></thead><tbody>`;
  
  group.rows.forEach(row => {
    html += `<tr>`;
    const [idx, cls, val, ex] = row;
    
    // 第1列：調號
    html += `<td>${idx || ''}</td>`;
    
    // 第2列：調類（保持深色）
    html += `<td>${cls || ''}</td>`;
    
    // 第3列：調値
    html += `<td>${val || ''}</td>`;
    
    // 第4列：用例（自动剥离字母并上色）
    if (typeof splitTextAndLatin === 'function') {
        html += `<td>${splitTextAndLatin(ex || '')}</td>`;
    } else {
        html += `<td>${ex || ''}</td>`;
    }
    
    html += `</tr>`;
  });
  html += `</tbody></table></div></div>`;
  return html;
}
