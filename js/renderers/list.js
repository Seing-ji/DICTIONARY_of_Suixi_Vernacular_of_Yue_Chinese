/* 声调 list 渲染器 */
function renderList(group) {
  // 内置精准的中英文拆分函数
  function splitTextAndLatin(text) {
    if (!text) return '';
    let result = '';
    // 匹配汉字、非汉字字符、或者 <br>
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
        // 只要不是汉字和 br，全部包裹进 lmz-latin（包含带声调的国语字）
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
    
    // 第2列：調類（直接输出纯文本，绝不加任何 class，保持系统默认黑色）
    html += `<td>${cls || ''}</td>`;
    
    // 第3列：調値
    html += `<td>${val || ''}</td>`;
    
    // 第4列：用例（调用内置的拆分函数，字母变蓝，汉字变黑）
    html += `<td>${splitTextAndLatin(ex || '')}</td>`;
    
    html += `</tr>`;
  });
  html += `</tbody></table></div></div>`;
  return html;
}
