window.MORIN_HERITAGE_GRAPHS = {
  performance: {
    title: '马头琴演奏传承谱系',
    description: '从民间师承、文艺团体和艺校教学，看到培训班、院校教育与非遗认定如何参与演奏传承。',
    rows: [
      { title: '传统期', date: '至 1940 年代', nodes: [
        ['selaxi', '色拉西', '1887–1968 · 科尔沁潮尔大师'],
        ['balagong', '巴拉贡', '1910–1966 · 察哈尔泛音演奏法'],
        ['balagan', '巴拉干', '民间艺人 · 授徒']
      ], note: '家族传承与拜师学艺并行。1962 年 5 月 6 日，色拉西收七名弟子（张劲盛，2009，第四节）。' },
      { title: '建制期', date: '1947—1960 年代', nodes: [
        ['sang', '桑都仍', '1924–1967 · 亲传弟子、改革主导'],
        ['school', '敖特根巴雅尔、西日莫', '嫡传弟子 · 艺校任教'],
        ['assigned', '巴依尔、包向文', '1962 年派送师从桑都仍']
      ], note: '内蒙古文工团曾以团代校。1957 年内蒙古艺术学校聘色拉西教授潮尔，文艺团体之间也曾派送人员学习。' },
      { title: '第二代', date: '1960 年代—2006', nodes: [
        ['qi', '齐·宝力高', '国家级代表性传承人 02-0273', 'recognized'],
        ['bulin', '布林（布林巴雅尔）', '国家级代表性传承人 03-0836', 'recognized'],
        ['reform', '青格勒、达日玛', '演奏传承与乐器改革']
      ], note: '研究图标注了第二代对桑都仍传统的群体承继，以及 2006 年列入第一批国家级名录的蒙古族马头琴音乐（Ⅱ-35）。' },
      { title: '群体化', date: '1973 / 1989', nodes: [
        ['shanba', '陕坝培训班', '1973 · 齐·宝力高、达日玛任教', 'institution'],
        ['baiyin', '白音哈尔班', '1989 · 齐·宝力高任教、野马队', 'institution'],
        ['third', '第三代骨干', '布和那生、纳·呼和、张全胜']
      ], note: '研究图另列李波、扎登巴、巴音吉日嘎拉、包玉明等。部分学员后来在高校和文艺团体教授马头琴。' },
      { title: '非遗期', date: '2006 年起', nodes: [
        ['college', '院校专业教育', '从潮尔教学到马头琴教学', 'institution'],
        ['recognition', '代表性传承人认定', '认定机制进入传承体系', 'recognized'],
        ['spread', '跨地域扩散', '新疆 · 2013 年本科专业', 'institution']
      ], note: '布林巴雅尔记录了三种定弦与五种演奏法，包括潮尔胡尔、厄鲁特、察哈尔泛音、博尔赤斤泛音和图布尔顶指。' }
    ],
    edges: [
      ['selaxi','sang','teacher'], ['selaxi','school','teacher'], ['balagan','sang','teacher'],
      ['sang','qi','group'], ['qi','shanba','group'], ['qi','baiyin','group'],
      ['baiyin','recognition','institutional']
    ],
    sources: '据《马头琴演奏传承谱系五期图（修订版）》整理。原图参考通拉嘎（2010）、张劲盛（2009）、布林巴雅尔（2011）、胡亮（2018）及中国非遗网。'
  },
  craft: {
    title: '马头琴制作技艺可考师承',
    description: '实线表示文献记载的师承，虚线保留共同改良、制作协作等关系。作品、工厂与非遗认定提供各自的传承线索。',
    rows: [
      { title: '传统期', date: '至 1940 年代', nodes: [
        ['selaxi', '色拉西', '潮尔名家 · 自制自用'],
        ['balagan', '巴拉干', '民间艺人 · 授徒']
      ], note: '民间制作与演奏往往由同一人承担，目前材料中未见这一时期独立的制琴师谱系文本。' },
      { title: '改良起步', date: '1950—1960 年代', nodes: [
        ['sang', '桑都仍', '演奏家 · 主导改良'],
        ['zhang', '张纯华', '呼和浩特乐器厂 · 制琴师', 'craftsperson'],
        ['zhou', '周建雄', '北京乐器厂 · 提琴制作', 'craftsperson']
      ] },
      { title: '形制定型', date: '1970—1990 年代', nodes: [
        ['apprentices', '李福明、周印', '张纯华徒弟 · 技师', 'craftsperson'],
        ['duan', '段延俊', '音艺马头琴乐器厂', 'craftsperson'],
        ['players', '齐·宝力高、达日玛', '第二代演奏家']
      ], note: '研究图记录了 1981 年《蒙 QHH29-81 中音马头琴企业标准》。' },
      { title: '非遗期', date: '2006 年起', boundary: '厂制师徒与以下非遗节点之间，现有资料未见连续师承记载。', nodes: [
        ['bulin', '布林·巴雅尔', '国家级 · 马头琴音乐', 'recognized'],
        ['bater', '巴特尔', '自治区级 · 潮尔制作', 'recognized'],
        ['mode', '莫德乐图', '市级 · 拉弦乐器制作', 'recognized']
      ], note: '非遗期节点沿用原图标注。布林·巴雅尔与巴特尔间的点线保留原图关联。' }
    ],
    edges: [
      ['selaxi','sang','teacher'], ['balagan','sang','teacher'],
      ['sang','zhang','collaboration'], ['zhang','zhou','collaboration'],
      ['zhang','apprentices','teacher'], ['duan','players','collaboration'],
      ['apprentices','players','collaboration','under'],
      ['bulin','bater','documented']
    ],
    sources: '据《马头琴制作人可考师承骨架图》整理。'
  },
  mechanisms: {
    title: '马头琴制作技艺传承机制的四次转换',
    description: '从民间自制、国营乐器厂协作到市场扩散和非遗认定，观察传承如何在个人、机构与项目中展开。',
    timeline: [
      ['folk','民间自制','至 1940 年代','自制自用、言传身教。原图记录这一阶段无成文教材或标准。'],
      ['factory','单位协作','1950—1980 年代','国营厂师徒制、琴师主导改良。1981 年出现中音马头琴企业标准。'],
      ['market','市场扩散','1990 年代起','私营制琴厂发展，制琴知识进一步传播。部分师承关系难以查明。'],
      ['ich','非遗认定','2006 年起','代表性传承人认定、复原展示与研学。项目、认定和机构进入制琴技艺传承体系。']
    ],
    edges: [['folk','factory','transition'],['factory','market','transition'],['market','ich','transition']],
    sources: '据《马头琴制作技艺传承机制四次转换图（修订版）》整理。原图参考巴特·那日松《传承潮尔制作技艺》、赛吉拉胡（2017）、刘婷坤（2020）、通拉嘎（2010）。'
  }
};
