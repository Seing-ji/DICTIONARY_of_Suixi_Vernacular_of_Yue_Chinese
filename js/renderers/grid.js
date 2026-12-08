/* 聲母 grid 渲染器 */
function renderGrid(group) {
  const cols = group.columns || 4;
  let html = `<div class="lmz-group"><h3 class="lmz-group-title">${group.title}</h3>`;
  html += `<div class="lmz-grid" style="--grid-cols:${cols}">`;
  group.cells.forEach(cell => {
    if (!cell) {
      html += `<div class="lmz-grid-cell lmz-grid-empty"></div>`;
      return;
    }
    html += `<div class="lmz-grid-cell">
      <div class="lmz-grid-symbol">${cell.symbol} <span class="lmz-ipa">${cell.ipa}</span></div>
      <div class="lmz-grid-example">${cell.example || ''}</div>
    </div>`;
  });
  html += `</div></div>`;
  return html;
}