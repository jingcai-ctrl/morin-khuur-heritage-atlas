(() => {
  const params = new URLSearchParams(location.search);
  if ((params.get('topic') || 'instrument-types') !== 'instrument-types') return;

  const article = document.querySelector('.detail-article');
  const photo = document.querySelector('.detail-image img');
  const name = article?.querySelector('h1')?.textContent;
  if (!article || !photo || !name) return;

  const sample = (window.CONTENT?.samples || []).find(item => item.title === name);
  const sampleId = sample?.attrs?.['data-instrument'] || photo.getAttribute('src');
  const key = 'morin-khuur.annotation.v1:' + sampleId;
  const methods = [
    { symbol: '型', label: '形制', instruction: '记录轮廓、形体和部件组合。比例应注明是目测还是实测。', example: '琴箱轮廓呈梯形' },
    { symbol: '材', label: '材料', instruction: '写明哪个部件用了什么材料。木种、皮种等据展签、制作者口述或实物鉴定填写。', example: '琴箱面板为皮膜' },
    { symbol: '色', label: '色彩', instruction: '写清颜色所在部位，注明取自照片还是实物观察。', example: '从照片看，纹样呈蓝色' },
    { symbol: '饰', label: '纹饰', instruction: '记录纹样形态、位置和排列方式。名称有出处时可补录。', example: '卷曲线条在面板四角重复' },
    { symbol: '意', label: '文化含义', instruction: '注明谁解释了哪个特征，附访谈编号、页码或展签出处。', example: '据制作者访谈，记录他对琴首造型的解释' }
  ];
  const parts = ['整琴', '琴首', '琴杆', '指板', '弦轴', '上弦马', '琴弦', '琴箱', '面板', '面板四角', '背板', '侧板', '琴码', '音孔', '拉弦板', '琴弓', '弓毛'];

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'instrument-annotation-trigger';
  trigger.textContent = '马头琴标注方法';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'instrument-annotation');
  article.append(trigger);

  const dialog = document.createElement('dialog');
  dialog.id = 'instrument-annotation';
  dialog.className = 'instrument-annotation';
  dialog.setAttribute('aria-labelledby', 'instrument-annotation-title');
  dialog.innerHTML = `
    <div class="annotation-heading">
      <div><p data-sample-name></p><h2 id="instrument-annotation-title">马头琴标注方法</h2></div>
      <form method="dialog"><button type="submit" aria-label="关闭标注方法" autofocus>×</button></form>
    </div>
    <div class="annotation-body">
      <figure><img data-photo alt=""><figcaption>当前琴样 · 站内档案照片</figcaption></figure>
      <section class="annotation-work" aria-label="标注步骤">
        <p class="annotation-intro">先选部位，再按「型、材、色、饰、意」写一项特征，并记录依据。制作、演奏与口述资料可在来源中注明对应的人物、活动和时间点。</p>
        <p class="annotation-local"><a href="chapters/anatomy.html#technical-standard" target="_blank" rel="noopener">查阅琴体技术标准 ↗</a></p>
        <div class="annotation-types" role="group" aria-label="标注类别"></div>
        <p class="annotation-method" aria-live="polite"></p>
        <form class="annotation-form">
          <label>部位<select name="part" required></select></label>
          <label>观察或记录<textarea name="feature" rows="2" maxlength="1200" required></textarea></label>
          <label>依据<input name="source" maxlength="300" required placeholder="照片、展签、访谈编号或文献页码"></label>
          <div class="annotation-actions">
            <button type="submit" class="annotation-save">保存标注</button>
            <output role="status"></output>
          </div>
        </form>
        <div class="annotation-records">
          <div><h3>已录标注</h3><button type="button" data-export disabled>导出 JSON</button></div>
          <p class="annotation-local">录入内容保存在当前浏览器。</p>
          <ul></ul>
        </div>
      </section>
    </div>`;
  document.body.append(dialog);

  const form = dialog.querySelector('.annotation-form');
  const status = form.querySelector('output');
  const exportButton = dialog.querySelector('[data-export]');
  const photoPreview = dialog.querySelector('[data-photo]');
  const feature = form.elements.namedItem('feature');
  const source = form.elements.namedItem('source');
  const part = form.elements.namedItem('part');

  dialog.querySelector('[data-sample-name]').textContent = name;
  photoPreview.src = photo.currentSrc || photo.src;
  photoPreview.alt = name;
  part.append(new Option('选择部位', ''), ...parts.map(value => new Option(value, value)));

  let active = methods[0];
  const typeButtons = methods.map(method => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = method.symbol;
    button.setAttribute('aria-label', method.symbol + ' · ' + method.label);
    button.addEventListener('click', () => selectMethod(method));
    return button;
  });
  dialog.querySelector('.annotation-types').append(...typeButtons);

  function selectMethod(method) {
    active = method;
    typeButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(methods[index] === method)));
    dialog.querySelector('.annotation-method').textContent = method.label + ' · ' + method.instruction;
    feature.placeholder = '填表示例　' + method.example;
  }

  function loadRecords() {
    const records = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(records) ? records : [];
  }

  function showRecords() {
    const list = dialog.querySelector('.annotation-records ul');
    list.replaceChildren();
    exportButton.disabled = true;
    try {
      const records = loadRecords();
      for (const record of records.toReversed()) {
        const row = document.createElement('li');
        const title = document.createElement('strong');
        const note = document.createElement('p');
        const citation = document.createElement('small');
        title.textContent = record.category + ' · ' + record.part;
        note.textContent = record.feature;
        citation.textContent = '依据　' + record.source;
        row.append(title, note, citation);
        list.append(row);
      }
      exportButton.disabled = !records.length;
    } catch {
      status.textContent = '当前浏览器中的标注读取失败。';
    }
  }

  trigger.addEventListener('click', () => {
    status.textContent = '';
    showRecords();
    dialog.showModal();
  });
  dialog.addEventListener('close', () => trigger.focus());

  form.addEventListener('submit', event => {
    event.preventDefault();
    const record = {category: active.symbol, part: part.value, feature: feature.value.trim(), source: source.value.trim()};
    if (!record.feature || !record.source) {
      status.textContent = '请填写观察结果和依据。';
      return;
    }
    try {
      const records = loadRecords();
      records.push(record);
      localStorage.setItem(key, JSON.stringify(records));
      feature.value = '';
      source.value = '';
      showRecords();
      status.textContent = '已保存。';
    } catch {
      status.textContent = '保存失败，已保留本次输入。';
    }
  });

  exportButton.addEventListener('click', () => {
    try {
      const json = JSON.stringify({sampleId, name, annotations: loadRecords()}, null, 2);
      const url = URL.createObjectURL(new Blob([json], {type: 'application/json'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = name + '-标注.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    } catch {
      status.textContent = '导出失败，请重试。';
    }
  });
  selectMethod(active);
})();
