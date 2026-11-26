(() => {
  const section = document.querySelector('#technical-standard');
  if (!section) return;

  const standard = 'https://dbba.sacinfo.org.cn/portal/download/aa8aec4dae8abcdee080d7be855fd70102d62d244d5c09eafffde735cb196b05';
  const sizes = [
    ['琴身总长', '1750±5', '1050±5', '1110±5', '950±5'],
    ['琴箱长度', '860±5', '320±5', '340±5', '300±5'],
    ['琴箱上宽', '340±5', '180±5', '200±5', '160±5'],
    ['琴箱下宽', '600±5', '270±5', '290±5', '255±5'],
    ['侧板高度（面板至背板）', '185', '90', '110', '70'],
    ['侧板厚度', '3', '5', '5', '5'],
    ['面板、背板中央厚处', '6', '5', '5', '4'],
    ['面板、背板边缘厚度', '3', '2.5', '2.5', '2.5'],
    ['指板长度', '800±5', '490±5', '530±5', '450±5'],
    ['指板上宽（琴头结合处）', '35±5', '30', '30', '28'],
    ['指板中宽（最窄处）', '—', '24', '24', '23'],
    ['指板下宽（琴箱结合处）', '50±5', '28', '28', '27']
  ];

  const materials = [
    ['琴头、琴杆', '虎皮枫木、云杉木，纹理顺直均匀', '枫木、松木等或性能相似的木材'],
    ['指板', '红木或乌木等，纹理顺直均匀', '与高级品要求相同'],
    ['面板', '白松或桐木，取树干中段，纹理顺直均匀、无朽裂及其他缺陷', '云杉、梧桐木等或性能相似的材料'],
    ['背板', '虎皮枫木、云杉木或性能相近的木材，木材须纹理顺直均匀、无朽裂及其他缺陷', '枫木、松木或性能相似的木材'],
    ['琴弓', '苏木、紫檀或红木', '红木或竹子'],
    ['弓毛', '150～200 根（7～8 g）顺畅、有光泽的优质白马尾', '150～200 根（7～8 g）顺畅的马尾']
  ];

  function table(caption, headings, rows) {
    return `<div class="standard-table"><table>
      <caption>${caption}</caption>
      <thead><tr>${headings.map(heading => `<th scope="col">${heading}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }

  section.className = 'technical-standard';
  section.setAttribute('aria-labelledby', 'technical-standard-title');
  section.innerHTML = `
    <header>
      <p class="standard-number">DB15/T 1023—2025 · 内蒙古自治区地方标准</p>
      <h2 id="technical-standard-title">马头琴技术条件</h2>
      <p>2025 年 7 月 6 日实施，代替 2016 版。琴样档案中的尺寸与用材以实物测量、展签或制作者说明为依据。</p>
      <a class="standard-source" href="${standard}" target="_blank" rel="noopener">查阅官方标准全文 ↗</a>
    </header>

    <details open>
      <summary>琴体尺寸 <small>资料性附录 B</small></summary>
      ${table('表 B.1 · 部位尺寸（mm）', ['测量部位', '低音', '中音', '次中音', '高音'], sizes)}
      <p class="standard-note">「—」表示表中未列数值。十二项尺寸与 2016 版表 1 一致。</p>
    </details>

    <details>
      <summary>部件名称 <small>资料性附录 A</small></summary>
      <dl class="standard-facts">
        <dt>琴头与琴杆</dt><dd>琴头、弦轴、上弦马、弦、琴杆</dd>
        <dt>琴箱</dt><dd>共鸣体、下弦马、拉弦板、音孔、弦枕、背板、面板</dd>
        <dt>琴弓</dt><dd>琴弓、调节螺丝、弓尾座、弓毛</dd>
      </dl>
      <p><a class="standard-source" href="${standard}#page=8" target="_blank" rel="noopener">对照标准结构图 A.1 ↗</a></p>
    </details>

    <details>
      <summary>音律、琴弦与琴弓 <small>第 5.1–5.5、5.7、5.10 条</small></summary>
      <dl class="standard-facts">
        <dt>律制</dt><dd>十二平均律、五度相生律。可按演奏要求使用其他律制。</dd>
        <dt>标准音</dt><dd>小字一组 a＝440 Hz。</dd>
        <dt>定弦与音域</dt><dd>基本定弦由内向外为 C¹、g（沿用标准记法），也可按演奏要求调整。基本音域为 g～g³。</dd>
        <dt>琴弦</dt><dd>尼龙丝直径 0.13～0.15 mm，高音弦至少 120 根，低音弦至少 160 根。</dd>
        <dt>琴弓</dt><dd>弓长不小于 840 mm。弓毛用料见「主要材料」。</dd>
      </dl>
      <p class="standard-note">传统形制资料中的马尾弦属于具体制琴传统。现行标准中的尼龙丝数适用于产品琴弦，白马尾要求见高级品的弓毛用材。</p>
    </details>

    <details>
      <summary>主要材料 <small>第 5.11 条及表 1</small></summary>
      ${table('按产品等级整理的主要用材', ['部位', '高级品', '普及品'], materials)}
    </details>

    <details>
      <summary>2016 版与 2025 版对照</summary>
      <dl class="standard-facts">
        <dt>产品等级</dt><dd>2016 版按用途、制造工艺、主要材料和装饰分三级。2025 版按音质、演奏方式和主要材料分高级品、普及品两级。</dd>
        <dt>尺寸</dt><dd>2016 版将尺寸列为第 5.7 条的要求。2025 版保留数值，移入资料性附录 B。</dd>
        <dt>律制</dt><dd>两版均允许按演奏要求选用其他律制，2025 版另明确列出五度相生律。</dd>
        <dt>用材</dt><dd>2016 版高级品琴头、琴杆列有红木、色木、花梨木等，背板与侧板合列。2025 版更新琴头、琴杆与背板用材，表 1 单列背板。</dd>
      </dl>
      <p>新版还调整了音准和有害物质限量，增加废弃产品回收利用，并删去胶合板胶合强度、试验方法、检验规则以及标志、包装、运输、贮存条款。新版引用 QB/T 1207.1—2021、GB 28489 等标准。</p>
      <p class="standard-note">发布单位为内蒙古自治区市场监督管理局，归口单位为内蒙古自治区文化和旅游厅，起草单位为内蒙古自治区质量和标准化研究院。备案号为 124233-2025。</p>
      <p><a class="standard-source" href="https://dbba.sacinfo.org.cn/portal/download/fc6a3a0c5916632a4e21523a2f302296" target="_blank" rel="noopener">2016 版官方全文 ↗</a></p>
    </details>`;
})();
