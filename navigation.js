(() => {
  const groups = [
    { key: 'form', title: '观其形', label: 'FORM', chapters: [
      ['anatomy', '马头琴结构与器型'], ['instrument-types', '马头琴器型'], ['patterns', '装饰纹样']
    ] },
    { key: 'history', title: '寻其源', label: 'ORIGINS', chapters: [
      ['history', '历史脉络'], ['culture', '文化与故事']
    ] },
    { key: 'craft', title: '识其艺', label: 'CRAFT', chapters: [
      ['craftsmanship', '制作工艺']
    ], resources: [['制琴工艺实拍', 'craft-photos.html']] },
    { key: 'sound', title: '听其声', label: 'SOUND', chapters: [
      ['music-classification', '音乐类别'], ['performance', '演奏']
    ] },
    { key: 'heritage', title: '续其传', label: 'HERITAGE', chapters: [
      ['heritage', '传承与发展'], ['application', '应用场景']
    ] }
  ];
  const order = [...groups.flatMap(group => group.chapters.map(([id]) => id)), 'epilogue'];
  const chapterUrl = id => 'chapters/' + id + '.html';

  const browseUrl = id => 'browse.html?topic=' + id;

  function sidebarGroups(active) {
    return groups.map((group, index) => `
      <div class="navgroup">
        <div class="navcaption">${String(index + 1).padStart(2, '0')} / ${group.title}</div>
        ${group.chapters.map(([id, name]) => `
          <a${active === id ? ' class="selected" aria-current="page"' : ''} href="${browseUrl(id)}">${name}<span>↗</span></a>
        `).join('')}
        ${(group.resources || []).map(([name, path]) => `<a href="${path}">${name}<span>↗</span></a>`).join('')}
      </div>
    `).join('');
  }

  const navigation = { groups, order, chapterUrl, browseUrl, sidebarGroups };
  if (typeof module !== 'undefined' && module.exports) module.exports = navigation;
  if (typeof window !== 'undefined') {
    window.MORIN_NAV = navigation;
    for (const marker of document.querySelectorAll('[data-chapter-groups]')) {
      marker.outerHTML = sidebarGroups(marker.dataset.chapterGroups);
    }
  }
})();
