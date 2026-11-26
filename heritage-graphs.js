(() => {
  const container = document.querySelector('#heritage-graphs');
  if (!container) return;

  const graphs = window.MORIN_HERITAGE_GRAPHS;
  const types = {
    teacher: '明载师承',
    group: '群体承继或教学',
    institutional: '制度性转换',
    collaboration: '改良与制作协作',
    documented: '原图所示关联',
    transition: '传承机制变化'
  };
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const nodeWidth = 244;
  const nodeHeight = 66;
  const width = 1080;

  container.className = 'heritage-graphs';
  container.setAttribute('aria-labelledby', 'heritage-graphs-title');
  container.innerHTML = `
    <h2 id="heritage-graphs-title">马头琴传承人图谱</h2>
    <div class="heritage-entries" role="group" aria-label="选择图谱">
      <button type="button" data-track="performance">演奏传承人图谱<span>五个时期 ↗</span></button>
      <button type="button" data-track="craft">制作传承人图谱<span>师承与传承机制 ↗</span></button>
    </div>
    <div class="heritage-subviews" role="group" aria-label="制作传承人图谱视图" hidden>
      <button type="button" data-view="craft">可考师承</button>
      <button type="button" data-view="mechanisms">四次转换</button>
    </div>
    <div class="heritage-panel">
      <div class="heritage-panel-head">
        <div><h3></h3><p></p></div>
        <div class="heritage-tools" role="group" aria-label="图谱缩放">
          <button type="button" data-size="fit" aria-pressed="true">全图</button>
          <button type="button" data-size="actual" aria-pressed="false">原尺寸</button>
        </div>
      </div>
      <ul class="heritage-legend" aria-label="连线图例"></ul>
      <div class="heritage-viewport" tabindex="0" aria-label="传承图谱，可横向滚动"></div>
      <div class="heritage-node-info" aria-live="polite"></div>
      <details class="heritage-sources">
        <summary>分期说明与图源</summary>
        <div></div>
      </details>
    </div>`;

  const panel = container.querySelector('.heritage-panel');
  const viewport = container.querySelector('.heritage-viewport');
  const inspector = container.querySelector('.heritage-node-info');
  const trackButtons = [...container.querySelectorAll('[data-track]')];
  const modeButtons = [...container.querySelectorAll('[data-view]')];
  const zoomButtons = [...container.querySelectorAll('[data-size]')];

  function svgElement(tag, attributes, text) {
    const element = document.createElementNS(svgNamespace, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text) element.textContent = text;
    return element;
  }

  function appendText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
  }

  function route(from, to, routing) {
    const x = from.x + nodeWidth / 2;
    const targetX = to.x + nodeWidth / 2;
    if (routing === 'under') {
      const bottom = from.y + nodeHeight;
      return `M ${x} ${bottom} C ${x} ${bottom+43}, ${targetX} ${bottom+43}, ${targetX} ${bottom}`;
    }
    if (from.y === to.y) {
      return `M ${from.x+nodeWidth} ${from.y+nodeHeight/2} H ${to.x-7}`;
    }
    const start = from.y + nodeHeight;
    const end = to.y - 7;
    const mid = (start + end) / 2;
    return `M ${x} ${start} C ${x} ${mid}, ${targetX} ${mid}, ${targetX} ${end}`;
  }

  function render(key) {
    const graph = graphs[key];
    const track = key === 'performance' ? 'performance' : 'craft';
    for (const button of trackButtons) button.setAttribute('aria-pressed', String(button.dataset.track === track));
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.view === key));
    container.querySelector('.heritage-subviews').hidden = track === 'performance';
    panel.querySelector('h3').textContent = graph.title;
    panel.querySelector('.heritage-panel-head p').textContent = graph.description;
    inspector.textContent = '选择图中节点，查看分期说明与相关连线。';

    const graphHeight = graph.timeline ? 218 : 88 + graph.rows.length * 132;
    const diagram = svgElement('svg', {viewBox: `0 0 ${width} ${graphHeight}`, class: 'heritage-diagram', 'aria-label': graph.title});
    const defs = svgElement('defs', {});
    const marker = svgElement('marker', {id: 'heritage-edge-tip', viewBox: '0 0 9 9', refX: 7, refY: 4.5, markerWidth: 6, markerHeight: 6, orient: 'auto'});
    marker.append(svgElement('path', {d: 'M1 1 L7 4.5 L1 8', fill: 'none', stroke: 'context-stroke'}));
    defs.append(marker);
    diagram.append(defs);

    const positions = new Map();
    if (graph.timeline) {
      const step = 264;
      for (const [index, [id, name, date, note]] of graph.timeline.entries()) {
        positions.set(id, {id, name, subtitle: date, note, kind: 'institution', x: 20 + index * step, y: 72});
      }
    } else {
      for (const [index,row] of graph.rows.entries()) {
        const y = 36 + index * 132;
        diagram.append(svgElement('rect', {x: 12, y, width: width-24, height: 116, rx: 8, class: 'heritage-band'}));
        diagram.append(svgElement('text', {x: 34, y: y+42, class: 'heritage-era'}, row.title));
        diagram.append(svgElement('text', {x: 34, y: y+63, class: 'heritage-era-date'}, row.date));
        if (row.boundary) {
          diagram.append(svgElement('text', {x: 190, y: y+17, class: 'heritage-boundary'}, row.boundary));
        }
        row.nodes.forEach(([id,name,subtitle,kind='person'], column) => {
          positions.set(id, {id,name,subtitle,kind,x: 188+column*285,y:y+(row.boundary?34:24),note:[row.note,row.boundary].filter(Boolean).join(' ')});
        });
      }
    }

    const drawnEdges = graph.edges.map(([from,to,type,routing]) => {
      const path = svgElement('path', {d: route(positions.get(from), positions.get(to), routing), class: `heritage-edge edge-${type}`, 'aria-hidden': 'true'});
      if (!['collaboration','documented'].includes(type)) path.setAttribute('marker-end', 'url(#heritage-edge-tip)');
      diagram.append(path);
      return {from,to,type,path};
    });

    const nodes = new Map();
    function select(node) {
      const connected = drawnEdges.filter(edge => edge.from===node.id || edge.to===node.id);
      for (const edge of drawnEdges) edge.path.classList.toggle('edge-active', connected.includes(edge));
      for (const [id,group] of nodes) group.setAttribute('aria-pressed', String(id===node.id));
      inspector.replaceChildren();
      appendText(inspector, 'strong', node.name);
      appendText(inspector, 'p', node.subtitle);
      if (node.note) appendText(inspector, 'p', node.note);
      if (connected.length) {
        const list = document.createElement('ul');
        for (const edge of connected) {
          const from = positions.get(edge.from).name;
          const to = positions.get(edge.to).name;
          const symbol = ['collaboration','documented'].includes(edge.type) ? '—' : '→';
          appendText(list, 'li', `${from} ${symbol} ${to} · ${types[edge.type]}`);
        }
        inspector.append(list);
      }
    }

    for (const node of positions.values()) {
      const group = svgElement('g', {transform: `translate(${node.x} ${node.y})`, class: `heritage-node node-${node.kind}`, tabindex: 0, role: 'button', 'aria-pressed': 'false','aria-label': node.name});
      group.append(
        svgElement('rect',{width:nodeWidth,height:nodeHeight,rx:3,class:'node-frame'}),
        svgElement('rect',{x:5,y:5,width:nodeWidth-10,height:nodeHeight-10,rx:2,class:'node-inset'}),
        svgElement('path',{d:`M 11 23 V 16 Q 11 11 16 11 H 36 M ${nodeWidth-11} 43 V 50 Q ${nodeWidth-11} 55 ${nodeWidth-16} 55 H ${nodeWidth-36}`,class:'node-corners'}),
        svgElement('text',{x:nodeWidth/2,y:29,class:'node-name'},node.name),
        svgElement('text',{x:nodeWidth/2,y:49,class:'node-subtitle'},node.subtitle)
      );
      group.addEventListener('click',()=>select(node));
      group.addEventListener('keydown',event=>{
        if (event.key==='Enter' || event.key===' ') {
          event.preventDefault();
          select(node);
        }
      });
      nodes.set(node.id,group);
      diagram.append(group);
    }
    viewport.replaceChildren(diagram);
    viewport.scrollLeft = 0;
    const legend = container.querySelector('.heritage-legend');
    legend.replaceChildren();
    for (const type of new Set(graph.edges.map(edge=>edge[2]))) {
      const item = document.createElement('li');
      const sample = document.createElement('i');
      sample.className = 'edge-' + type;
      sample.setAttribute('aria-hidden','true');
      item.append(sample,types[type]);
      legend.append(item);
    }
    const sources = container.querySelector('.heritage-sources div');
    sources.replaceChildren();
    for (const row of graph.rows || []) {
      if (row.note) appendText(sources,'p',row.title + ' · ' + row.note);
    }
    for (const [,name,date,note] of graph.timeline || []) appendText(sources,'p',name + ' · ' + date + '。' + note);
    appendText(sources,'p',graph.sources);
  }

  for (const button of trackButtons) button.addEventListener('click',()=>render(button.dataset.track));
  for (const button of modeButtons) button.addEventListener('click',()=>render(button.dataset.view));
  for (const button of zoomButtons) {
    button.addEventListener('click',()=>{
      viewport.classList.toggle('actual',button.dataset.size==='actual');
      for (const control of zoomButtons) control.setAttribute('aria-pressed',String(control===button));
    });
  }

  render('performance');
})();
