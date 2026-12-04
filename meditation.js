// ════════════════════════════════════════════════════════════════
//  성경묵상 (원어 분석 · 문학적 구조 · 문맥 묵상) — 추가 기능
//  기존 index.html 코드를 수정하지 않도록 독립 모듈로 구성:
//   - 탭 버튼/섹션/스타일을 스스로 DOM에 주입
//   - setMode()를 감싸서(wrap) 'meditate' 모드만 추가 처리
//  본문은 index.html의 RAW_PS119, PRESETS(개역개정)를 그대로 사용
// ════════════════════════════════════════════════════════════════
(function () {
  'use strict';

  // ── 시편 119편의 8가지 '말씀' 용어 ─────────────────────────────
  const SYN = {
    torah:  { h: 'תּוֹרָה',     tr: '토라',     ko: '율법 · 법',   c: '#8B1A1A',
              m: '가르침·교훈. 어근 יָרָה(야라)는 "화살을 쏘듯 방향을 가리키다". 금지 목록이 아니라 삶의 방향을 일러 주는 아버지의 가르침.' },
    edot:   { h: 'עֵדוֹת',      tr: '에도트',   ko: '증거 · 교훈', c: '#1F5F8B',
              m: '증언. 언약궤를 "증거궤"라 부르듯, 하나님이 스스로 증언하고 확증하신 언약의 조항.' },
    piqq:   { h: 'פִּקּוּדִים',  tr: '피쿠딤',   ko: '법도',        c: '#6A3D9A',
              m: '어근 פָּקַד(파카드) "살피다·맡기다". 감독자가 세심히 맡긴 세부 지침 — 삶의 구석구석을 돌보시는 하나님.' },
    huqq:   { h: 'חֻקִּים',     tr: '후킴',     ko: '율례',        c: '#2D6A4F',
              m: '어근 חָקַק(하카크) "새기다". 돌에 새긴 듯 변하지 않는 규정. 이유를 다 몰라도 지키는 영원한 질서.' },
    mitz:   { h: 'מִצְוֺת',     tr: '미츠보트', ko: '계명',        c: '#B5651D',
              m: '어근 צָוָה(차바) "명령하다". 왕이신 하나님의 인격적 명령 — 순종을 요구하는 직접적인 말씀.' },
    mish:   { h: 'מִשְׁפָּטִים', tr: '미쉬파팀', ko: '규례 · 판단', c: '#8B6914',
              m: '어근 שָׁפַט(샤파트) "재판하다". 재판장의 판결. 하나님이 역사 속에서 내리신 공의로운 결정들.' },
    davar:  { h: 'דָּבָר',      tr: '다바르',   ko: '말씀',        c: '#0F6B6B',
              m: '말해진 것, 그리고 일어난 일(사건). 하나님의 말씀은 말하는 대로 이루어진다.' },
    imrah:  { h: 'אִמְרָה',     tr: '이므라',   ko: '말씀',        c: '#A0336B',
              m: '어근 אָמַר(아마르) "말하다". 시편 119편에서는 특히 "약속의 말씀". 그래서 "말씀대로 ~하소서"라는 간구와 자주 결합.' }
  };
  const SYN_ORDER = ['torah','edot','piqq','huqq','mitz','mish','davar','imrah'];
  const KO2SYN = { '율법':'torah', '법':'torah', '증거':'edot', '교훈':'edot', '법도':'piqq',
                   '율례':'huqq', '계명':'mitz', '규례':'mish', '판단':'mish' };
  // '말씀'은 다바르/이므라 두 단어로 번역되므로 절마다 원문 확인 (순서대로, null = 원문에 없음)
  const MALSSEUM = { 9:['davar'], 11:['imrah'], 16:['davar'], 17:['davar'], 25:['davar'], 28:['davar'],
                     38:['imrah'], 41:['imrah'], 42:['davar'], 43:['davar'], 49:['davar'], 50:[null,'imrah'],
                     57:['davar'], 58:['imrah'] };

  // ── 단락별 묵상 데이터 ────────────────────────────────────────
  const MED = {
    ps119_1_8: {
      label: '시편 119:1-8 · א 알레프', from: 0, start: 1, ps119: true,
      letter: 'א', letterName: '알레프 (Aleph)',
      theme: '복 있는 길 — 선언에서 기도로',
      context: '시편 119편 전체의 서문입니다. 시편 1편처럼 "복 있는 자(אַשְׁרֵי)"로 시작하여, 토라를 따라 "걷는" 삶이 어떤 삶인지 먼저 선언하고, 이어서 그 길을 걷지 못하는 나의 연약함을 고백하며 기도로 넘어갑니다.',
      structure: [
        { r: '1–3절', t: '그들 — 3인칭 지혜 선언: 길이 온전한 자의 복' },
        { r: '4절',   t: '당신 — 강조된 대명사 אַתָּה(앗타): 시선이 하나님께로' },
        { r: '5–8절', t: '나 — 1인칭 탄식·소원·서원: "아, 내 길이 견고해지기를!"' }
      ],
      structureNote: '그들 → 당신 → 나. 객관적 진리를 선언하는 데서 멈추지 않고, 그 진리 앞에 선 나의 기도로 좁혀 들어가는 구조입니다. 4절의 "매우(מְאֹד) 지키게" 와 8절의 "아주(עַד־מְאֹד) 버리지 마소서"가 서로 호응합니다.',
      words: [
        { h: 'אַשְׁרֵי', tr: '아쉬레', m: '"오, 복되도다!" 감탄형 복수. 외적 형통보다 바른 길 위에 있는 사람의 상태' },
        { h: 'תָּמִים', tr: '타밈', m: '온전함. 흠 없는 제물에 쓰이던 말 — 나뉘지 않은 삶' },
        { h: 'הָלַךְ', tr: '할라크', m: '걷다. 율법은 아는 것이 아니라 그 안에서 "걷는" 것' },
        { h: 'שָׁמַר', tr: '샤마르', m: '지키다. 동산을 지키듯(창2:15) 소중히 간수하다' }
      ],
      questions: [
        '나는 말씀을 "아는" 사람인가, 말씀 "안에서 걷는" 사람인가?',
        '5절의 탄식 "아, 내 길이 견고해지기를!"이 내 고백이 되는 영역은 어디인가?',
        '"나를 아주 버리지 마옵소서" — 순종의 결심이 은혜를 구하는 기도로 끝나는 이유는 무엇일까?'
      ],
      notes: [
        { h: 'אַשְׁרֵי תְמִימֵי־דָרֶךְ', tr: '아쉬레 테미메-다레크', lit: '복되도다, 길이 온전한 자들이여', n: '시편 1:1과 같은 말로 시작합니다. "토라 안에서 걷는 자들(הַהֹלְכִים בְּתוֹרַת יְהוָה)" — 율법은 걷는 길입니다.' },
        { h: 'אַשְׁרֵי נֹצְרֵי עֵדֹתָיו', tr: '아쉬레 노체레 에도타우', lit: '복되도다, 그의 증거들을 지키는 자들이여', n: 'נָצַר(나차르)는 망대의 파수꾼처럼 "간수하다". 그들이 온 마음으로 찾는(דָּרַשׁ) 대상은 율법이 아니라 "여호와(그분)"입니다.' },
        { h: 'אַף לֹא־פָעֲלוּ עַוְלָה', tr: '아프 로-파알루 아블라', lit: '참으로 그들은 불의를 행하지 않고', n: '개역의 "주의 도"는 원문 בִּדְרָכָיו(비드라카우) "그의 길들로" — 1절의 "길(דֶּרֶךְ)" 주제가 이어집니다.' },
        { h: 'אַתָּה צִוִּיתָה', tr: '앗타 치비타', lit: '당신이 명령하셨습니다', n: '대명사 "당신(אַתָּה)"을 맨 앞에 두어 강조합니다. 3인칭 선언이 2인칭 기도로 바뀌는 전환점. "명령하다(צָוָה)"는 계명(מִצְוָה)과 같은 어근입니다.' },
        { h: 'אַחֲלַי יִכֹּנוּ דְרָכָי', tr: '아할라이 이코누 데라카이', lit: '아, 내 길들이 견고해지기를!', n: 'אַחֲלַי(아할라이)는 구약에 두 번만(왕하5:3) 나오는 간절한 탄식형 소원어. 4절의 명령 앞에서 내 연약함을 아는 자의 한숨입니다.' },
        { h: 'אָז לֹא־אֵבוֹשׁ', tr: '아즈 로-에보쉬', lit: '그때에 나는 부끄럽지 않으리', n: '"주의할 때(הִבִּיט, 눈여겨보다)". 수치(בּוֹשׁ)는 시편 119편에 반복되는 주제입니다(31, 46절).' },
        { h: 'אוֹדְךָ בְּיֹשֶׁר לֵבָב', tr: '오데카 베요셰르 레바브', lit: '마음의 정직함으로 당신께 감사하리', n: '"배울 때에(בְּלָמְדִי)" 감사가 나옵니다. 판단(מִשְׁפָּטִים)을 배우는 것이 감사의 원인이 됩니다.' },
        { h: 'אֶת־חֻקֶּיךָ אֶשְׁמֹר', tr: '에트-후케카 에쉬모르', lit: '당신의 율례들을 내가 지키리', n: '목적어 표지 אֶת(에트)를 앞세워 알레프로 시작. "아주(עַד־מְאֹד) 버리지 마소서"는 4절 "매우(מְאֹד) 지키게"와 짝 — 주께서 "매우" 지키라 하셨으니, 나를 "아주" 버리지 마소서.' }
      ]
    },

    ps119_9_16: {
      label: '시편 119:9-16 · ב 베트', from: 8, start: 9, ps119: true,
      letter: 'ב', letterName: '베트 (Beth)',
      theme: '말씀을 마음에 — 청년의 길',
      context: '지혜문학의 교육적 질문("청년이 무엇으로?")으로 시작합니다. 여덟 줄이 모두 전치사 בְּ(베, "~으로/~안에")로 시작하는 경우가 많아, "무엇 안에서 사는가"를 묻는 단락입니다. 암송의 고전적 근거 구절(11절)이 여기 있습니다.',
      structure: [
        { r: '9절',    t: '질문과 답 — 무엇으로 깨끗하게? 말씀대로 지킴으로' },
        { r: '10–11절', t: '마음(לֵב)의 쌍 — 온 마음으로 찾음 / 마음에 간직함' },
        { r: '12절',   t: '중심의 송영 — "복되십니다 여호와여, 가르치소서"' },
        { r: '13–16절', t: '입술 · 기쁨 · 묵상 · 잊지 않음 — 말씀이 온몸으로 번짐' }
      ],
      structureNote: '마음(10–11) → 송영(12) → 입술(13) → 기쁨(14) → 묵상(15) → 기억(16). 11절 "마음에 감추었다"와 16절 "잊지 않으리"가 앞뒤에서 "암송"을 감쌉니다.',
      words: [
        { h: 'זָכָה', tr: '자카', m: '깨끗하게 하다 (9절)' },
        { h: 'צָפַן', tr: '차판', m: '보물을 감추어 간직하다 (11절) — 암송의 본질' },
        { h: 'שִׂיחַ', tr: '시아흐', m: '중얼거리듯 되뇌며 묵상하다 (15절, 개역 "작은 소리로 읊조리며")' },
        { h: 'שָׁעַע', tr: '샤아', m: '즐거워하다 — 아이가 놀며 기뻐하듯 (16절)' }
      ],
      questions: [
        '내가 "마음에 감추어 둔(צָפַן)" 말씀은 실제로 몇 구절이나 되는가?',
        '12절에서 가르침을 구하기 전에 먼저 하나님을 송축하는 순서는 내 기도에 무엇을 말해 주는가?',
        '"작은 소리로 읊조림(שִׂיחַ)"을 오늘 하루 중 언제 실천할 수 있을까?'
      ],
      notes: [
        { h: 'בַּמֶּה יְזַכֶּה־נַּעַר', tr: '밤메 예자케-나아르', lit: '무엇으로 청년이 깨끗하게 할까', n: '지혜 교사가 제자에게 던지는 질문. 답은 "당신의 말씀(דָּבָר)대로 지킴으로(לִשְׁמֹר כִּדְבָרֶךָ)".' },
        { h: 'בְּכָל־לִבִּי דְרַשְׁתִּיךָ', tr: '베콜-립비 데라쉬티카', lit: '내 온 마음으로 당신을 찾았습니다', n: '2절에서 "그들"의 모습이었던 것이 이제 "나"의 고백이 됩니다. "떠나지 말게(שָׁגָה)"는 양이 길을 잃고 헤매는 것.' },
        { h: 'בְּלִבִּי צָפַנְתִּי אִמְרָתֶךָ', tr: '벨립비 차판티 이므라테카', lit: '내 마음에 당신의 말씀을 감추었습니다', n: 'צָפַן(차판)은 보물을 숨겨 간직하는 동사. 여기 "말씀"은 약속의 말씀 אִמְרָה(이므라). 범죄하지 않기 위한 가장 깊은 저장소는 마음입니다.' },
        { h: 'בָּרוּךְ אַתָּה יְהוָה', tr: '바루크 앗타 아도나이', lit: '복되십니다, 당신 여호와여', n: '단락 중심의 유일한 송영. 1절의 사람의 복(אַשְׁרֵי)에서 하나님을 송축(בָּרוּךְ)함으로. "가르치소서(לַמְּדֵנִי)"는 시편 119편에 반복되는 간구(26, 64절).' },
        { h: 'בִּשְׂפָתַי סִפַּרְתִּי', tr: '비스파타이 시파르티', lit: '내 입술로 낱낱이 세어 말했습니다', n: 'סָפַר(사파르)는 "세다·열거하다". "주의 입의 규례" → "나의 입술" — 하나님의 입에서 나온 말이 내 입으로 흘러갑니다.' },
        { h: 'בְּדֶרֶךְ עֵדְוֺתֶיךָ שַׂשְׂתִּי', tr: '베데레크 에드보테카 사스티', lit: '당신의 증거들의 길을 기뻐했습니다', n: '"모든 재물 위에서처럼(כְּעַל כָּל־הוֹן)". 무엇을 더 기뻐하는지가 가치관을 드러냅니다. 개역의 "도"는 길(דֶּרֶךְ).' },
        { h: 'בְּפִקֻּדֶיךָ אָשִׂיחָה', tr: '베피쿠데카 아시하', lit: '당신의 법도들을 묵상하리라', n: 'שִׂיחַ(시아흐)는 소리 내어 되뇌는 묵상 — 개역은 "작은 소리로 읊조리며"로 살렸습니다. "주의 길들(אֹרְחֹת)에 주목하리라".' },
        { h: 'בְּחֻקֹּתֶיךָ אֶשְׁתַּעֲשָׁע', tr: '베후코테카 에쉬타아샤', lit: '당신의 율례들로 스스로 즐거워하리', n: 'שָׁעַע(샤아)는 젖먹이가 뛰노는 기쁨(사11:8)에 쓰이는 말. "잊지 아니하리(לֹא אֶשְׁכַּח)"는 11절 "간직함"과 짝을 이룹니다.' }
      ]
    },

    ps119_17_24: {
      label: '시편 119:17-24 · ג 기멜', from: 16, start: 17, ps119: true,
      letter: 'ג', letterName: '기멜 (Gimel)',
      theme: '나그네의 눈뜸 — 비방 속의 상담자',
      context: '처음으로 대적(교만한 자, 고관들)이 등장합니다. 시인은 땅에서 "나그네"로 살며 비방을 받지만, 그 한가운데서 말씀을 "나의 즐거움, 나의 상담자"로 삼습니다.',
      structure: [
        { r: '17–19절', t: '간구 — 살게 하소서 / 눈을 여소서 / 숨기지 마소서' },
        { r: '20절',    t: '갈망 — 영혼이 부서지도록 사모함' },
        { r: '21–23절', t: '대적 — 교만한 자, 비방과 멸시, 앉아서 모의하는 고관들' },
        { r: '24절',    t: '결론 — 증거들은 나의 즐거움, 나의 상담자들' }
      ],
      structureNote: '"주의 종(עַבְדְּךָ)"이 17절과 23절에서 단락을 감쌉니다. 23절과 24절이 모두 גַּם(감, "~도/또한")으로 시작 — 고관들이 "앉아서 모의할 때에도", 나에게는 말씀이라는 "상담자들"이 있습니다.',
      words: [
        { h: 'גָּלָה', tr: '갈라', m: '덮개를 벗기다·드러내다 (18절) — 계시의 동사' },
        { h: 'נִפְלָאוֹת', tr: '니플라오트', m: '기이한 일들 — 출애굽 이적에 쓰인 말 (18절)' },
        { h: 'גֵּר', tr: '게르', m: '나그네, 땅을 기업으로 갖지 못한 거류민 (19절)' },
        { h: 'אַנְשֵׁי עֲצָתִי', tr: '안셰 아차티', m: '"나의 조언의 사람들" — 상담자·참모들 (24절)' }
      ],
      questions: [
        '나는 성경을 펼치기 전에 "내 눈을 열어 주소서"라고 기도하는가?',
        '비방과 오해 속에서 나는 누구의 조언을 가장 먼저 듣는가?',
        '이 땅에서 "나그네"라는 정체성은 나의 선택과 소유에 어떤 영향을 주는가?'
      ],
      notes: [
        { h: 'גְּמֹל עַל־עַבְדְּךָ', tr: '게몰 알-아브데카', lit: '당신의 종에게 넉넉히 베푸소서', n: 'גָּמַל(가말)은 "은혜로 갚다·넉넉히 대하다". 살게 하시면(אֶחְיֶה) 말씀을 지키겠다 — 생명의 목적이 말씀입니다.' },
        { h: 'גַּל־עֵינַי', tr: '갈-에나이', lit: '내 눈을 벗기소서', n: 'גָּלָה(갈라)는 덮개를 벗겨 드러내는 동사. 율법 속 "기이한 일(נִפְלָאוֹת)"은 홍해의 기적에 쓰인 말 — 말씀 안에 구원의 기적이 들어 있습니다.' },
        { h: 'גֵּר אָנֹכִי בָאָרֶץ', tr: '게르 아노키 바아레츠', lit: '나는 땅에서 나그네입니다', n: '기업 없는 거류민에게 길 안내는 생명줄입니다. 그래서 "계명을 숨기지 마소서".' },
        { h: 'גָּרְסָה נַפְשִׁי', tr: '가르사 나프쉬', lit: '내 영혼이 부서집니다', n: 'גָּרַס(가라스)는 "으스러지다"(애3:16). 개역 "마음이 상하나이다" — 그리움(תַּאֲבָה)이 영혼을 으스러뜨릴 만큼의 갈망입니다.' },
        { h: 'גָּעַרְתָּ זֵדִים', tr: '가아르타 제딤', lit: '당신이 교만한 자들을 꾸짖으셨습니다', n: 'זֵדִים(제딤) "오만한 자들"은 이후 51절에도 등장. 꾸짖음(גָּעַר)은 창조 때 혼돈의 물을 꾸짖으신 말(시104:7).' },
        { h: 'גַּל מֵעָלַי', tr: '갈 메알라이', lit: '내게서 굴려 치우소서', n: 'גָּלַל(갈랄) "굴리다". 18절 גַּל(벗기소서)과 소리가 같은 언어유희 — 눈의 덮개는 "벗기시고", 수치는 "굴려 치우소서". 개역의 "교훈들"은 증거들(עֵדֹת).' },
        { h: 'גַּם יָשְׁבוּ שָׂרִים', tr: '감 야쉐부 사림', lit: '고관들이 앉아서도', n: '"앉아서(יָשַׁב)" 나를 두고 모의하는 고관들 ↔ 그 시간에 "주의 종"은 율례를 묵상(שִׂיחַ)합니다. 같은 시간, 다른 대화.' },
        { h: 'גַּם־עֵדֹתֶיךָ שַׁעֲשֻׁעָי', tr: '감-에도테카 샤아슈아이', lit: '또한 당신의 증거들은 나의 즐거움', n: '16절 שָׁעַע(즐거워하다)의 명사형. "충고자(אַנְשֵׁי עֲצָתִי)"는 직역 "나의 조언의 사람들" — 고관들의 회의 대신 말씀이 나의 자문단입니다.' }
      ]
    },

    ps119_25_32: {
      label: '시편 119:25-32 · ד 달레트', from: 24, start: 25, ps119: true,
      letter: 'ד', letterName: '달레트 (Daleth)',
      theme: '진토에서 달음질로',
      context: '영혼이 흙에 붙을 만큼 낙심한 자리에서 시작해, 마음이 넓어져 계명의 길을 달려가는 자리로 끝납니다. "길(דֶּרֶךְ)"이라는 단어가 다섯 번(26, 27, 29, 30, 32절) 등장하는 "길의 단락"입니다.',
      structure: [
        { r: '25–28절', t: '낮아짐 — 흙에 붙음, 행위 고백, 슬픔으로 녹아내림 (살리소서 · 세우소서)' },
        { r: '29–30절', t: '두 길 — 거짓의 길(שֶׁקֶר) vs 신실의 길(אֱמוּנָה)' },
        { r: '31–32절', t: '붙듦과 달려감 — 증거에 붙고, 넓어진 마음으로 달림' }
      ],
      structureNote: '25절 "내 영혼이 진토에 붙었다(דָּבְקָה)" ↔ 31절 "내가 주의 증거들에 붙었다(דָּבַקְתִּי)". 같은 동사 דָּבַק(다바크)로, 붙는 대상이 흙에서 말씀으로 바뀝니다. 엎드림(25) → 녹아내림(28) → 선택(30) → 달음질(32).',
      words: [
        { h: 'דָּבַק', tr: '다바크', m: '달라붙다, 합하다 (25·31절, 창2:24 "합하여")' },
        { h: 'חַיֵּנִי', tr: '하예니', m: '"나를 살리소서" — 시편 119편의 핵심 간구 (25절)' },
        { h: 'דָּלַף', tr: '달라프', m: '물이 뚝뚝 새다 — 눈물로 녹아내림 (28절)' },
        { h: 'רָחַב', tr: '라하브', m: '넓히다 (32절) — 45절 "자유롭게(넓은 곳)"와 같은 어근' }
      ],
      questions: [
        '지금 내 영혼이 "붙어 있는" 것은 흙(염려, 낙심)인가, 말씀인가?',
        '26절처럼 내 길을 정직하게 "아뢰는" 기도를 마지막으로 드린 때는 언제인가?',
        '순종을 "걷기"가 아니라 "달리기"로 바꾸는 힘(32절)은 어디서 오는가?'
      ],
      notes: [
        { h: 'דָּבְקָה לֶעָפָר נַפְשִׁי', tr: '다브카 레아파르 나프쉬', lit: '내 영혼이 흙에 달라붙었습니다', n: '죽음에 가까운 극한의 낙심(창3:19 "흙"). 그러나 "말씀대로 나를 살리소서(חַיֵּנִי)" — 살리는 근거는 나의 상태가 아니라 하나님의 말씀(דָּבָר)입니다.' },
        { h: 'דְּרָכַי סִפַּרְתִּי', tr: '데라카이 시파르티', lit: '내 길들을 낱낱이 아뢰었더니', n: '정직한 고백 → "당신이 내게 응답하셨다(וַתַּעֲנֵנִי)" → 다시 "가르치소서".' },
        { h: 'דֶּרֶךְ־פִּקּוּדֶיךָ הֲבִינֵנִי', tr: '데레크-피쿠데카 하비네니', lit: '당신의 법도들의 길을 깨닫게 하소서', n: 'בִּין(빈)은 분별하여 이해함. 깨달음 → 묵상(שִׂיחַ) → 기이한 일(נִפְלְאוֹת, 18절과 연결).' },
        { h: 'דָּלְפָה נַפְשִׁי', tr: '달파 나프쉬', lit: '내 영혼이 (슬픔으로) 새어 흐릅니다', n: 'דָּלַף(달라프)는 지붕에서 물이 새는 모습(전10:18). "세우소서(קַיְּמֵנִי)" — 녹아내린 자를 일으켜 세우는 것도 말씀입니다.' },
        { h: 'דֶּרֶךְ־שֶׁקֶר הָסֵר', tr: '데레크-셰케르 하세르', lit: '거짓의 길을 치우소서', n: '"당신의 토라로 내게 은혜를 베푸소서(וְתוֹרָתְךָ חָנֵּנִי)" — 율법이 은혜의 통로로 고백됩니다.' },
        { h: 'דֶּרֶךְ־אֱמוּנָה בָחָרְתִּי', tr: '데레크-에무나 바하르티', lit: '신실함의 길을 내가 택했습니다', n: '29절 "거짓(שֶׁקֶר)"과 30절 "신실(אֱמוּנָה)"의 대구. "내 앞에 두었다(שִׁוִּיתִי)"는 시16:8 "여호와를 내 앞에 모심"과 같은 동사.' },
        { h: 'דָּבַקְתִּי בְעֵדְוֺתֶיךָ', tr: '다바크티 베에드보테카', lit: '내가 당신의 증거들에 달라붙었습니다', n: '25절과 같은 동사 דָּבַק. 흙에 붙어 있던 영혼이 이제 말씀에 붙었습니다. 개역의 "매달렸사오니"가 그 절박함을 살립니다.' },
        { h: 'דֶּרֶךְ־מִצְוֺתֶיךָ אָרוּץ', tr: '데레크-미츠보테카 아루츠', lit: '당신의 계명들의 길을 달리리이다', n: '"당신이 내 마음을 넓히시면(כִּי תַרְחִיב לִבִּי)". 25절 엎드림에서 32절 달음질로 — 순종의 동력은 하나님이 넓혀 주신 마음입니다.' }
      ]
    },

    ps119_33_40: {
      label: '시편 119:33-40 · ה 헤', from: 32, start: 33, ps119: true,
      letter: 'ה', letterName: '헤 (He)',
      theme: '가르치소서 — 일곱 번의 "~하게 하소서"',
      context: '히브리어 사역형(Hiphil) 명령은 ה(헤)로 시작하는 경우가 많습니다. 시인은 이를 이용해 33–39절을 모두 "나로 하여금 ~하게 하소서"라는 사역형 간구로 채웁니다. 내가 하겠다는 결심이 아니라, 하나님이 나를 움직여 달라는 기도입니다.',
      structure: [
        { r: '33–35절', t: '머리와 발 — 가르치소서(הוֹרֵנִי) · 깨닫게(הֲבִינֵנִי) · 걷게(הַדְרִיכֵנִי)' },
        { r: '36–37절', t: '마음과 눈 — 마음을 기울게(הַט) · 눈을 돌이키게(הַעֲבֵר)' },
        { r: '38–39절', t: '약속과 수치 — 말씀을 세우소서(הָקֵם) · 비방을 떠나게(הַעֲבֵר)' },
        { r: '40절',    t: '결론 — "보소서(הִנֵּה)! 내가 사모하였나이다"' }
      ],
      structureNote: '일곱 개의 사역형 간구 뒤에 마지막 40절은 명령이 아닌 감탄사 הִנֵּה(힌네, "보소서")로 끝납니다. 37절과 39절은 같은 동사 הַעֲבֵר(하아베르, "지나가게 하소서")를 써서 짝을 이룹니다 — 헛된 것에서 내 눈을, 내게서 수치를.',
      words: [
        { h: 'יָרָה', tr: '야라', m: '"가르치다(방향을 가리키다)" — 토라(תּוֹרָה)의 어근. 33절 הוֹרֵנִי(호레니)' },
        { h: 'נָטָה', tr: '나타', m: '기울이다 (36절) — 마음의 방향' },
        { h: 'שָׁוְא', tr: '샤브', m: '헛됨, 공허, 우상 (37절 "허탄한 것")' },
        { h: 'חַיֵּנִי', tr: '하예니', m: '"나를 살리소서" (37·40절) — 단락의 두 번 반복된 간구' }
      ],
      questions: [
        '나는 "제가 하겠습니다"와 "저로 하여금 하게 하소서" 중 어떤 기도를 더 많이 드리는가?',
        '지금 내 마음이 "기울어 있는(נָטָה)" 방향은 말씀인가, 이익(בֶּצַע)인가?',
        '37절 — 오늘 내 눈이 머문 "허탄한 것(שָׁוְא)"은 무엇이었는가?'
      ],
      notes: [
        { h: 'הוֹרֵנִי יְהוָה', tr: '호레니 아도나이', lit: '여호와여, 나를 가르치소서', n: 'יָרָה(야라)는 화살을 쏘듯 방향을 가리키는 동사로, 토라(תּוֹרָה)의 어근입니다. "끝까지(עֵקֶב)"는 "발꿈치까지, 마지막까지"의 뉘앙스.' },
        { h: 'הֲבִינֵנִי', tr: '하비네니', lit: '나를 깨닫게 하소서', n: '깨달음 → 준행 → "온 마음으로(בְכָל־לֵב)" 지킴. 이해가 순종의 출발점입니다.' },
        { h: 'הַדְרִיכֵנִי', tr: '하드리케니', lit: '나를 걷게 하소서', n: 'דָּרַךְ(다라크) "밟다"에서 "길(דֶּרֶךְ)"이 나왔습니다. "그것을 내가 기뻐함이라(חָפָצְתִּי)" — 시1:2 "여호와의 율법을 즐거워하여"와 같은 단어.' },
        { h: 'הַט־לִבִּי', tr: '하트-립비', lit: '내 마음을 기울게 하소서', n: 'נָטָה(나타) "기울이다". 탐욕(בֶּצַע)은 부당한 이익. 마음은 저절로 기울어 있으니, 하나님께서 방향을 돌려 주셔야 합니다.' },
        { h: 'הַעֲבֵר עֵינַי', tr: '하아베르 에나이', lit: '내 눈을 지나가게 하소서', n: '36절 마음 → 37절 눈. "허탄한 것(שָׁוְא)"은 헛된 것·우상. 눈이 머무는 곳에 마음이 갑니다.' },
        { h: 'הָקֵם לְעַבְדְּךָ', tr: '하켐 레아브데카', lit: '당신의 종에게 세우소서', n: 'קוּם(쿰) "세우다·확증하다". 약속의 말씀(אִמְרָה)을 이루어 달라는 간구. 그 말씀의 목적은 "경외(יִרְאָה)"입니다.' },
        { h: 'הַעֲבֵר חֶרְפָּתִי', tr: '하아베르 헤르파티', lit: '나의 수치를 지나가게 하소서', n: '37절과 같은 동사. 근거는 "주의 규례들은 선함이니이다(טוֹבִים)" — 하나님의 판단을 신뢰하기에 비방을 맡깁니다.' },
        { h: 'הִנֵּה תָּאַבְתִּי', tr: '힌네 타아브티', lit: '보소서, 내가 사모하였습니다', n: '일곱 간구 끝에 "보소서". 요구가 아닌 사모함을 보여 드리며, "당신의 의로(בְּצִדְקָתְךָ) 나를 살리소서".' }
      ]
    },

    ps119_41_48: {
      label: '시편 119:41-48 · ו 바브', from: 40, start: 41, ps119: true,
      letter: 'ו', letterName: '바브 (Waw)',
      theme: '그리하면 — 말씀이 나의 대답이 되다',
      context: 'ו(바브)로 시작하는 히브리어 단어는 대부분 접속사 "그리고"입니다. 그래서 여덟 절이 "그리고… 그리고…"로 사슬처럼 이어집니다. 41절의 간구 하나에, 42–48절의 결과와 결심들이 줄줄이 매달려 있는 구조입니다.',
      structure: [
        { r: '41절',    t: '간구 — 인자하심(חֶסֶד)과 구원이 임하게 하소서' },
        { r: '42–43절', t: '입 — 비방자에게 대답할 말, 진리의 말씀이 입에서 떠나지 않게' },
        { r: '44–46절', t: '삶 — 영원히 지킴 · 자유롭게 걸음 · 왕들 앞에서 증언' },
        { r: '47–48절', t: '사랑 — 사랑하는 계명을 즐거워하고, 손을 들고 묵상함' }
      ],
      structureNote: '42–48절은 대부분 1인칭 청유형("내가 ~하리라")입니다: 대답하리라, 지키리라, 걸으리라, 말하리라, 즐거워하리라, 손을 들리라. 시편 119편에서 "사랑하다(אָהַב)"가 처음 등장하는 곳이 47–48절입니다.',
      words: [
        { h: 'חֶסֶד', tr: '헤세드', m: '언약적 사랑, 변치 않는 인자 (41절)' },
        { h: 'בָּטַח', tr: '바타흐', m: '신뢰하다, 기대다 (42절)' },
        { h: 'רְחָבָה', tr: '레하바', m: '넓은 곳 — 개역 "자유롭게" (45절)' },
        { h: 'אָהַב', tr: '아하브', m: '사랑하다 — 시편 119편 첫 등장 (47·48절)' }
      ],
      questions: [
        '나를 비난하는 말 앞에서 나의 대답은 어디에서 나오는가?',
        '45절 — 말씀을 지키는 것이 나에게 "속박"인가, "넓은 곳"인가?',
        '"내가 사랑하는 주의 계명" — 나는 말씀을 의무가 아니라 사랑으로 대하고 있는가?'
      ],
      notes: [
        { h: 'וִיבֹאֻנִי חֲסָדֶךָ', tr: '비보우니 하사데카', lit: '당신의 인자하심들이 내게 오게 하소서', n: '인자(חֶסֶד)와 구원(תְּשׁוּעָה)이 "약속의 말씀(אִמְרָה)대로" 오기를. 단락 전체의 출발점이 되는 간구입니다.' },
        { h: 'וְאֶעֱנֶה חֹרְפִי דָבָר', tr: '베에에네 호르피 다바르', lit: '그러면 나를 비방하는 자에게 말로 대답하리', n: '대답할 "말"도 다바르(דָּבָר), 내가 의지하는 "말씀"도 다바르(בִּדְבָרֶךָ) — 하나님의 말씀이 곧 나의 말이 됩니다.' },
        { h: 'וְאַל־תַּצֵּל מִפִּי', tr: '베알-타첼 밉피', lit: '내 입에서 빼앗지 마소서', n: '"진리의 말씀(דְבַר־אֱמֶת)". "바랐음이니이다(יִחָלְתִּי)"는 기다림 속의 소망을 뜻합니다.' },
        { h: 'וְאֶשְׁמְרָה תוֹרָתְךָ תָמִיד', tr: '베에쉬메라 토라테카 타미드', lit: '당신의 토라를 늘 지키리', n: '"늘(תָמִיד) · 영원히(לְעוֹלָם) · 영원토록(וָעֶד)" — 시간의 삼중 강조.' },
        { h: 'וְאֶתְהַלְּכָה בָרְחָבָה', tr: '베에트할레카 바르하바', lit: '그리고 넓은 곳에서 걸으리', n: 'רְחָבָה(레하바) "넓은 곳" — 개역 "자유롭게". 32절 "마음을 넓히시면(רָחַב)"과 같은 어근. 말씀은 좁은 감옥이 아니라 넓은 곳입니다.' },
        { h: 'וַאֲדַבְּרָה בְעֵדֹתֶיךָ', tr: '바아다베라 베에도테카', lit: '그리고 당신의 증거들을 말하리', n: '"왕들 앞에서(נֶגֶד מְלָכִים)". 개역 "교훈들"은 증거들(עֵדֹת). 6절 "부끄럽지 아니하리이다"가 공적인 자리에서 다시 울립니다.' },
        { h: 'וְאֶשְׁתַּעֲשַׁע בְּמִצְוֺתֶיךָ', tr: '베에쉬타아샤 베미츠보테카', lit: '그리고 당신의 계명들로 즐거워하리', n: '"내가 사랑하는(אָהָבְתִּי)" — 시편 119편에서 처음 나오는 "사랑". 16절의 즐거움(שָׁעַע)이 사랑으로 깊어집니다.' },
        { h: 'וְאֶשָּׂא־כַפַּי', tr: '베에사-카파이', lit: '그리고 내 손바닥을 들리라', n: '손을 드는 것은 기도·경배의 몸짓(시134:2, 141:2). 말씀을 향해 손을 든다 — 말씀을 주신 분께 드리는 경배. 그리고 "묵상하리라(שִׂיחַ)".' }
      ]
    },

    ps119_49_56: {
      label: '시편 119:49-56 · ז 자인', from: 48, start: 49, ps119: true,
      letter: 'ז', letterName: '자인 (Zayin)',
      theme: '기억 — 고난 중의 위로, 밤의 노래',
      context: 'ז(자인)으로 시작하는 동사 זָכַר(자카르, "기억하다")가 단락의 뼈대입니다. 하나님께 "기억하소서"라고 구하고(49), 나도 주의 규례와 이름을 "기억합니다"(52, 55). 조롱과 분노, 나그네살이와 밤이라는 어두운 배경 속에서 말씀이 위로와 노래가 됩니다.',
      structure: [
        { r: '49–50절', t: '하나님의 기억 — "말씀을 기억하소서", 이것이 고난 중의 위로' },
        { r: '51–53절', t: '대적 속의 기억 — 조롱 속에도 떠나지 않음, 옛 규례를 기억, 거룩한 분노' },
        { r: '54–55절', t: '나그네와 밤 — 율례가 노래가 되고, 밤에 이름을 기억' },
        { r: '56절',    t: '결론 — "이것이 내 것이 되었으니"' }
      ],
      structureNote: '50절 "이것(זֹאת)이 나의 위로"와 56절 "이것(זֹאת)이 내게 있었으니"가 같은 단어로 단락을 감쌉니다. "기억하다(זָכַר)" 3회(49, 52, 55절)가 하나님의 기억 ↔ 나의 기억으로 맞물립니다.',
      words: [
        { h: 'זָכַר', tr: '자카르', m: '기억하다 — 단순 회상이 아니라 언약에 따라 행동함 (49·52·55절)' },
        { h: 'נֶחָמָה', tr: '네하마', m: '위로 (50절) / 52절 "스스로 위로하였나이다"(נָחַם)' },
        { h: 'זְמִרוֹת', tr: '제미로트', m: '노래들, 찬송 (54절)' },
        { h: 'זֹאת', tr: '조트', m: '"이것" — 50·56절의 수미상관 (개역 50절 "이 말씀은")' }
      ],
      questions: [
        '고난 중에 나를 실제로 "살렸던(חִיָּה)" 말씀 한 구절은 무엇인가?',
        '하나님께 "약속을 기억하소서"라고 구하려면 나는 어떤 약속을 알고 있어야 하는가?',
        '나그네 된 집, 밤 — 나의 가장 어두운 시간에 부를 "말씀의 노래"는 무엇인가?'
      ],
      notes: [
        { h: 'זְכֹר־דָּבָר לְעַבְדֶּךָ', tr: '제코르-다바르 레아브데카', lit: '당신의 종에게 (하신) 말씀을 기억하소서', n: '하나님께 "기억하소서"라고 구하는 것은 약속을 이행해 달라는 언약적 호소입니다. "내게 소망을 갖게 하셨다(יִחַלְתָּנִי)" — 소망도 그분이 주신 것.' },
        { h: 'זֹאת נֶחָמָתִי בְעָנְיִי', tr: '조트 네하마티 베온이', lit: '이것이 내 고난 중의 위로', n: '개역의 "이 말씀은"에서 "말씀"은 번역상 보충이고 원문은 "이것(זֹאת)". 그 이유: "당신의 약속(אִמְרָה)이 나를 살렸기 때문".' },
        { h: 'זֵדִים הֱלִיצֻנִי', tr: '제딤 헬리추니', lit: '교만한 자들이 나를 심히 조롱했습니다', n: 'לִיץ(리츠) "비웃다"는 시1:1 "오만한 자(לֵצִים)"와 같은 어근. "떠나지(נָטָה) 아니하였다"는 36절 "기울게 하소서"와 같은 동사 — 조롱에도 기울지 않았습니다.' },
        { h: 'זָכַרְתִּי מִשְׁפָּטֶיךָ', tr: '자카르티 미쉬파테카', lit: '내가 당신의 규례들을 기억했습니다', n: '"옛적부터의(מֵעוֹלָם)" 규례 — 역사 속에서 하나님이 내리신 공의로운 판결을 기억하며 "스스로 위로하였다(וָאֶתְנֶחָם)".' },
        { h: 'זַלְעָפָה אֲחָזַתְנִי', tr: '잘아파 아하자트니', lit: '타는 분노가 나를 사로잡았습니다', n: 'זַלְעָפָה(잘아파)는 사막의 뜨거운 바람(시11:6 "태우는 바람"). 율법을 "버린" 악인들에 대한 거룩한 분노입니다.' },
        { h: 'זְמִרוֹת הָיוּ־לִי', tr: '제미로트 하유-리', lit: '노래들이 되었습니다', n: '율례가 노래가 되었다! "나그네살이의 집(בֵּית מְגוּרָי)" — 19절 "나는 땅에서 나그네"와 연결됩니다. 암송한 말씀은 낯선 곳에서 부르는 노래가 됩니다.' },
        { h: 'זָכַרְתִּי בַלַּיְלָה', tr: '자카르티 발라일라', lit: '밤에 내가 기억했습니다', n: '밤은 고독과 위험의 시간. 그때 기억한 것은 "당신의 이름(שִׁמְךָ)". 이름은 그분의 성품 전체입니다.' },
        { h: 'זֹאת הָיְתָה־לִּי', tr: '조트 하예타-리', lit: '이것이 내게 있었습니다', n: '50절 "이것(זֹאת)"과 호응하는 결론. 법도를 지킨 것 자체가 나의 소유이자 상급입니다.' }
      ]
    },

    ps119_57_64: {
      label: '시편 119:57-64 · ח 헤트', from: 56, start: 57, ps119: true,
      letter: 'ח', letterName: '헤트 (Heth)',
      theme: '여호와는 나의 분깃 — 나에서 온 땅으로',
      context: '"여호와는 나의 분깃"이라는 신앙 고백으로 시작해, "주의 인자하심이 땅에 충만하다"는 찬양으로 끝납니다. 그 사이에 돌이킴(59), 즉각적 순종(60), 올무(61), 한밤의 감사(62), 신앙 공동체(63)가 놓여 있습니다.',
      structure: [
        { r: '57–58절', t: '고백과 간구 — 여호와는 나의 분깃, 전심으로 간구' },
        { r: '59–60절', t: '돌이킴 — 내 길을 생각하고 발을 돌려, 지체 없이 순종' },
        { r: '61–62절', t: '밤 — 악인의 줄에 얽혀도 잊지 않고, 한밤중에 감사' },
        { r: '63–64절', t: '확장 — 경외하는 자들의 친구, 인자가 충만한 온 땅' }
      ],
      structureNote: '57절 "나의 분깃(חֶלְקִי)" — 개인의 몫에서 시작해 64절 "온 땅(הָאָרֶץ)"으로 넓어집니다. 단락의 두 축이 하나님의 이름 "여호와"(57·64절)로 시작하고 끝납니다. 59–60절은 "생각 → 돌이킴 → 서두름"이라는 회개의 순서를 보여 줍니다.',
      words: [
        { h: 'חֵלֶק', tr: '헬레크', m: '분깃, 기업의 몫 — 땅 대신 하나님을 받은 레위인 (57절, 민18:20)' },
        { h: 'חָשַׁב', tr: '하샤브', m: '헤아리다, 계산하다 (59절)' },
        { h: 'שׁוּב', tr: '슈브', m: '돌이키다 — 회개의 동사 (59절)' },
        { h: 'חָבֵר', tr: '하베르', m: '동반자, 친구 — 결합된 자 (63절)' }
      ],
      questions: [
        '"여호와는 나의 분깃" — 나는 무엇을 가졌을 때 비로소 만족하는가?',
        '60절 — 말씀을 깨닫고도 "지체하고 있는" 순종이 있는가?',
        '63절 — 함께 말씀을 지키는 "친구"는 누구인가? 오늘 그에게 이 말씀을 나눌 수 있을까?'
      ],
      notes: [
        { h: 'חֶלְקִי יְהוָה', tr: '헬키 아도나이', lit: '나의 분깃은 여호와', n: 'חֵלֶק(헬레크)는 가나안 땅을 나눌 때의 몫. 땅을 받지 못한 레위인에게 "내가 곧 네 분깃이요 기업"(민18:20)이라 하신 말씀을 시인이 자기 고백으로 삼습니다.' },
        { h: 'חִלִּיתִי פָנֶיךָ', tr: '힐리티 파네카', lit: '내가 당신의 얼굴을 간청했습니다', n: 'חָלָה(할라, 피엘) "얼굴을 누그러뜨리다" — 은총을 구하는 관용 표현. "온 마음으로", "약속(אִמְרָה)대로 은혜를 베푸소서(חָנֵּנִי)".' },
        { h: 'חִשַּׁבְתִּי דְרָכָי', tr: '힛샤브티 데라카이', lit: '내가 내 길들을 헤아렸습니다', n: 'חָשַׁב(하샤브)는 회계하듯 따져 보는 것. 그리고 "내 발을 돌이켰다(וָאָשִׁיבָה)" — 생각이 발걸음으로 이어진 회개.' },
        { h: 'חַשְׁתִּי וְלֹא הִתְמַהְמָהְתִּי', tr: '하쉬티 벨로 히트마흐마흐티', lit: '서둘렀고 지체하지 않았습니다', n: 'מָהַהּ(마하) "꾸물거리다"는 소돔을 떠나며 "지체하던" 롯(창19:16)에게 쓰인 말. 깨달음 후의 즉각적 순종.' },
        { h: 'חֶבְלֵי רְשָׁעִים', tr: '헤블레 레샤임', lit: '악인들의 줄들이', n: 'חֶבֶל(헤벨)은 사냥꾼의 밧줄·올무. 사방으로 "얽혔어도" 토라를 잊지 않았습니다(16절 "잊지 아니하리이다"의 성취).' },
        { h: 'חֲצוֹת־לַיְלָה', tr: '하초트-라일라', lit: '한밤중에', n: '55절 "밤에 기억"에서 62절 "한밤중에 일어나 감사(לְהוֹדוֹת)"로. 7절 "감사하리이다"와 같은 동사입니다.' },
        { h: 'חָבֵר אָנִי', tr: '하베르 아니', lit: '나는 동반자입니다', n: 'חָבֵר(하베르) "결합된 자, 친구". 나그네(19, 54절)였던 시인이 "주를 경외하는 모든 자들"의 공동체에 속합니다.' },
        { h: 'חַסְדְּךָ יְהוָה מָלְאָה הָאָרֶץ', tr: '하스데카 아도나이 말아 하아레츠', lit: '여호와여, 당신의 인자가 땅에 가득합니다', n: '57절 "나의 몫"이 "온 땅"으로 넓어집니다. 그리고 다시 "가르치소서(לַמְּדֵנִי)" — 12, 26절의 간구가 단락을 맺습니다.' }
      ]
    },

    ps23: {
      label: '시편 23편 · 목자 시편', ps23: true, start: 1,
      letter: 'רֹעִי', letterName: '로이 — "나의 목자"',
      theme: '목자이신 여호와, 주인이신 여호와',
      context: '다윗의 신뢰 시편입니다. 전반부는 양을 돌보는 "목자", 후반부는 손님을 맞는 "주인(호스트)"의 이미지로 그려집니다. 히브리어 원문은 첫 절이 단 네 단어 — "여호와 나의목자 아니 내가부족하리라" — 로 시작합니다.',
      structure: [
        { r: '1–3절', t: 'A  목자 이미지 — "그가" (3인칭): 눕게, 인도, 소생' },
        { r: '4절',   t: 'B  중심 — 골짜기에서 "당신이 나와 함께"(כִּי־אַתָּה עִמָּדִי) (2인칭 전환)' },
        { r: '5절',   t: "A' 주인 이미지 — \"당신이\" (2인칭): 상을 차리고 기름을 부으심" },
        { r: '6절',   t: '결론 — 선함과 인자가 나를 "추격", 여호와의 집으로' }
      ],
      structureNote: '1–3절에서 하나님을 "그(He)"라고 부르던 시인이, 가장 어두운 골짜기(4절)에 이르자 "당신(You)"이라고 부르기 시작합니다. 시 전체의 정중앙에 "당신이 나와 함께하심이라"가 놓여 있습니다. 첫 단어 "여호와(יְהוָה)"와 끝 "여호와의 집"이 시를 감쌉니다.',
      words: [
        { h: 'רֹעֶה', tr: '로에', m: '목자 — 고대 근동에서 왕을 부르는 칭호이기도 함' },
        { h: 'שׁוּב', tr: '슈브', m: '돌이키다 → "소생시키다" (3절), "돌아가리라" (6절)' },
        { h: 'צַלְמָוֶת', tr: '찰마베트', m: '짙은 어둠, 죽음의 그늘 (4절)' },
        { h: 'רָדַף', tr: '라다프', m: '추격하다 — 원수가 아니라 선함과 인자가 나를 쫓음 (6절)' }
      ],
      questions: [
        '하나님이 "그분"에서 "당신"으로 바뀌었던 나의 골짜기는 언제였는가?',
        '"원수의 목전에서" 차려 주신 상 — 문제가 사라지지 않은 자리에서 받은 은혜는 무엇인가?',
        '오늘 나를 "쫓아오는" 선하심과 인자하심을 하나 찾아 감사해 보자.'
      ],
      notes: [
        { h: 'יְהוָה רֹעִי לֹא אֶחְסָר', tr: '아도나이 로이 로 에흐사르', lit: '여호와는 나의 목자, 나는 부족하지 않으리', n: '"부족하다(חָסַר)"는 광야 40년을 회고하는 신2:7 "네게 부족함이 없었느니라"와 같은 동사 — 광야에서도 채우신 하나님.' },
        { h: 'בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי', tr: '빈오트 데셰 야르비체니', lit: '푸른 풀의 초장에 나를 눕게 하시며', n: 'רָבַץ(라바츠)는 짐승이 배불러 엎드려 쉬는 모습. "쉴 만한 물(מֵי מְנֻחוֹת)"은 직역 "안식의 물들". 인도하다(נָהַל)는 어미 양을 조심스레 이끄는 동사(사40:11).' },
        { h: 'נַפְשִׁי יְשׁוֹבֵב', tr: '나프쉬 예쇼베브', lit: '내 영혼을 돌이키시며', n: 'שׁוּב(슈브) — 길 잃은 양을 되돌리고 생기를 회복시킴. "의의 길(מַעְגְּלֵי־צֶדֶק)"은 "바른 수레바퀴 자국", 곧 곧게 난 길. "자기 이름을 위하여" — 목자의 명예가 걸려 있습니다.' },
        { h: 'גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת', tr: '감 키-엘레크 베게 찰마베트', lit: '내가 짙은 어둠의 골짜기를 걸을지라도', n: '시의 중심. "당신이 나와 함께(כִּי־אַתָּה עִמָּדִי)" — 처음으로 하나님을 "당신"이라 부릅니다. 막대기(שֵׁבֶט)는 맹수를 막는 곤봉, 지팡이(מִשְׁעֶנֶת)는 기대는 지팡이.' },
        { h: 'תַּעֲרֹךְ לְפָנַי שֻׁלְחָן', tr: '타아로크 레파나이 슐한', lit: '당신이 내 앞에 상을 차리십니다', n: '장면 전환: 목자 → 주인. 근동의 환대에서 손님을 들인 주인은 그의 안전을 책임집니다. "원수의 목전에서". 잔이 넘침(רְוָיָה)은 "흠뻑 적셔진" 풍성함.' },
        { h: 'אַךְ טוֹב וָחֶסֶד יִרְדְּפוּנִי', tr: '아크 토브 바헤세드 이르데푸니', lit: '오직 선함과 인자가 나를 추격하리니', n: 'רָדַף(라다프)는 원수가 쫓아올 때 쓰는 "추격하다". 이제 나를 쫓는 것은 원수가 아니라 선하심과 인자하심(חֶסֶד)입니다. "영원히(לְאֹרֶךְ יָמִים)"는 직역 "날들의 길이만큼".' }
      ]
    }
  };
  const MED_KEYS = Object.keys(MED);
  const NOTE_KEY = 'bible-memory-meditation-notes';
  const VIEW_KEY = 'bible-memory-meditation-view';

  // ── 유틸 ─────────────────────────────────────────────────────
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const body = line => line.replace(/^\d+절[:：.\s]*/, '').trim();

  function versesOf(key) {
    const d = MED[key];
    if (d.ps23) return PRESETS.ps23.verses.map((l, i) => ({ num: i + 1, text: body(l) }));
    return RAW_PS119.slice(d.from, d.from + 8).map((l, i) => ({ num: d.start + i, text: body(l) }));
  }

  // 8가지 말씀 용어 강조 (시편 119편에만)
  function highlight(text, num, counts) {
    let mIdx = 0;
    return text.replace(/(율법|법도|율례|계명|규례|판단|증거|교훈|말씀|법)/g, w => {
      let id;
      if (w === '말씀') {
        const list = MALSSEUM[num] || [];
        id = list[mIdx++];
        if (!id) return w;
      } else id = KO2SYN[w];
      const s = SYN[id];
      if (counts) counts[id] = (counts[id] || 0) + 1;
      return `<span class="md-kw" style="--kc:${s.c}" title="${esc(s.h + ' ' + s.tr)}" data-syn="${id}">${w}<sup dir="rtl" lang="he">${s.h}</sup></span>`;
    });
  }

  // 암송용 첫 글자 힌트: 어절마다 첫 글자만 남기고 ○
  const hintText = t => t.split(' ').map(w => w[0] + '○'.repeat(Math.max(0, w.length - 1))).join(' ');

  function loadNotes() { try { return JSON.parse(localStorage.getItem(NOTE_KEY) || '{}'); } catch { return {}; } }

  // ── 상태 ─────────────────────────────────────────────────────
  let current = 'ps119_33_40';
  let view = localStorage.getItem(VIEW_KEY) || 'full'; // full | hint | hide

  // ── 렌더링 ───────────────────────────────────────────────────
  function render() {
    const d = MED[current];
    const verses = versesOf(current);
    const counts = {};
    const verseHtml = verses.map((v, i) => {
      const n = d.notes[i];
      const textHtml = d.ps119 ? highlight(esc(v.text), v.num, counts) : esc(v.text);
      return `
        <div class="md-verse" data-i="${i}">
          <div class="md-verse-top">
            <span class="md-vnum">${v.num}</span>
            <span class="md-heb" dir="rtl" lang="he">${n.h}</span>
          </div>
          <div class="md-translit">${esc(n.tr)} · <em>“${esc(n.lit)}”</em></div>
          <div class="md-ko md-view-${view}" onclick="mdReveal(this)">
            <span class="md-ko-full">${textHtml}</span>
            <span class="md-ko-hint">${esc(hintText(v.text))}</span>
            <span class="md-ko-hide">탭하여 확인 · ${v.text.split(' ').length}어절</span>
          </div>
          <div class="md-note">${esc(n.n)}</div>
        </div>`;
    }).join('');

    const notes = loadNotes();
    const distHtml = d.ps119 ? `
      <div class="md-block">
        <h3>이 단락의 '말씀' 용어</h3>
        <div class="md-dist">${SYN_ORDER.map(id => {
          const s = SYN[id], c = counts[id] || 0;
          return `<div class="md-dist-item${c ? '' : ' zero'}" style="--kc:${s.c}" title="${esc(s.m)}">
            <span class="md-dist-heb" dir="rtl" lang="he">${s.h}</span>
            <span class="md-dist-ko">${s.ko}</span>
            <span class="md-dist-n">${c}</span></div>`;
        }).join('')}</div>
        <div class="md-small">본문에서 색으로 표시된 단어에 마우스를 올리거나 아래 '8가지 말씀 용어'를 펼치면 원어 뜻을 볼 수 있습니다.</div>
      </div>` : '';

    document.getElementById('mdContent').innerHTML = `
      <div class="md-hero">
        <div class="md-letter" dir="rtl" lang="he">${d.letter}</div>
        <div>
          <div class="md-letter-name">${esc(d.letterName)}</div>
          <div class="md-theme">${esc(d.theme)}</div>
        </div>
      </div>
      <p class="md-context">${esc(d.context)}</p>

      <div class="md-block">
        <h3>문학적 구조</h3>
        <ol class="md-structure">${d.structure.map(s => `<li><b>${esc(s.r)}</b><span>${esc(s.t)}</span></li>`).join('')}</ol>
        <p class="md-small">${esc(d.structureNote)}</p>
      </div>

      <div class="md-block">
        <h3>핵심 원어</h3>
        <div class="md-words">${d.words.map(w => `
          <div class="md-word"><span class="md-word-heb" dir="rtl" lang="he">${w.h}</span>
          <span class="md-word-tr">${esc(w.tr)}</span><span class="md-word-m">${esc(w.m)}</span></div>`).join('')}</div>
      </div>

      ${distHtml}

      <div class="md-block">
        <div class="md-verse-head">
          <h3>절별 원어 묵상</h3>
          <div class="md-view-toggle" role="group" aria-label="본문 보기 방식">
            <button type="button" data-v="full" onclick="mdSetView('full')">전체 보기</button>
            <button type="button" data-v="hint" onclick="mdSetView('hint')">첫 글자 힌트</button>
            <button type="button" data-v="hide" onclick="mdSetView('hide')">가리고 암송</button>
          </div>
        </div>
        <div class="md-verses">${verseHtml}</div>
      </div>

      <div class="md-block">
        <h3>묵상 질문</h3>
        <ol class="md-questions">${d.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ol>
      </div>

      <div class="md-block">
        <h3>나의 묵상 노트</h3>
        <textarea id="mdNote" rows="5" placeholder="오늘 이 말씀에서 붙잡은 한 단어, 한 문장을 적어 보세요. (이 기기에 자동 저장됩니다)"
          oninput="mdSaveNote(this.value)">${esc(notes[current] || '')}</textarea>
        <div class="md-small" id="mdNoteStatus">${notes[current] ? '저장된 묵상이 있습니다.' : ''}</div>
      </div>

      <div class="btn-row">
        ${prevNextButtons()}
      </div>`;
    syncViewButtons();
  }

  function prevNextButtons() {
    const i = MED_KEYS.indexOf(current);
    const p = MED_KEYS[i - 1], n = MED_KEYS[i + 1];
    return [
      p ? `<button class="btn btn-ghost" onclick="mdGo('${p}')">← ${esc(MED[p].label)}</button>` : '',
      n ? `<button class="btn btn-gold" onclick="mdGo('${n}')">${esc(MED[n].label)} →</button>` : ''
    ].join('');
  }

  function syncViewButtons() {
    document.querySelectorAll('#meditateSection .md-view-toggle button')
      .forEach(b => b.classList.toggle('active', b.dataset.v === view));
  }

  // ── 전역 핸들러 ──────────────────────────────────────────────
  window.mdGo = function (key) {
    current = key;
    document.getElementById('mdSelect').value = key;
    render();
    document.getElementById('meditateSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  window.mdSetView = function (v) {
    view = v;
    localStorage.setItem(VIEW_KEY, v);
    document.querySelectorAll('#meditateSection .md-ko').forEach(el => {
      el.className = `md-ko md-view-${v}`;
    });
    syncViewButtons();
  };
  window.mdReveal = function (el) {
    if (view === 'full') return;
    el.classList.toggle('revealed');
  };
  let saveTimer = null;
  window.mdSaveNote = function (val) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const notes = loadNotes();
      if (val.trim()) notes[current] = val; else delete notes[current];
      localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
      const st = document.getElementById('mdNoteStatus');
      if (st) st.textContent = val.trim() ? '✓ 저장되었습니다.' : '';
    }, 400);
  };

  // ── DOM 주입 ─────────────────────────────────────────────────
  function injectStyles() {
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+Hebrew:wght@400;600&display=swap';
    document.head.appendChild(font);

    const st = document.createElement('style');
    st.textContent = `
      #meditateSection [lang="he"] { font-family: 'Noto Serif Hebrew', 'SBL Hebrew', 'Times New Roman', serif; }
      .md-intro summary { cursor: pointer; font-weight: 700; color: var(--ink-mid); font-size: 0.88rem; padding: 4px 0; }
      .md-intro { margin: 0 0 16px; padding: 10px 14px; border: 1px dashed rgba(139,105,20,0.45); border-radius: 4px; background: rgba(201,168,76,0.06); }
      .md-intro p { font-size: 0.84rem; line-height: 1.75; color: var(--ink-mid); margin-top: 8px; }
      .md-syn-table { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; margin-top: 10px; }
      .md-syn { border-left: 4px solid var(--kc); background: rgba(255,255,255,0.55); padding: 8px 10px; border-radius: 3px; font-size: 0.8rem; line-height: 1.6; }
      .md-syn b { font-size: 1.05rem; color: var(--kc); }
      .md-syn .ko { color: var(--ink-light); font-weight: 700; margin-left: 4px; }

      .md-hero { display: flex; align-items: center; gap: 16px; margin-bottom: 10px; }
      .md-letter { min-width: 72px; height: 72px; padding: 0 10px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, var(--ink), var(--ink-mid)); color: var(--gold-light); font-size: 2.4rem;
        border: 1px solid var(--gold-dark); box-shadow: 0 2px 10px rgba(26,18,8,0.25); }
      .md-letter-name { font-size: 0.8rem; color: var(--ink-light); letter-spacing: 0.04em; }
      .md-theme { font-family: 'Nanum Myeongjo', serif; font-size: 1.15rem; font-weight: 800; color: var(--ink); margin-top: 2px; word-break: keep-all; }
      .md-context { font-size: 0.88rem; line-height: 1.8; color: var(--ink-mid); margin-bottom: 18px; word-break: keep-all; }

      .md-block { margin-bottom: 22px; }
      .md-block h3 { font-family: 'Nanum Myeongjo', serif; font-size: 0.95rem; color: var(--crimson); margin-bottom: 10px;
        padding-bottom: 6px; border-bottom: 1px solid rgba(139,105,20,0.3); letter-spacing: 0.04em; }
      .md-small { font-size: 0.78rem; line-height: 1.7; color: var(--ink-light); margin-top: 8px; word-break: keep-all; }

      .md-structure { list-style: none; display: flex; flex-direction: column; gap: 6px; }
      .md-structure li { display: flex; gap: 10px; align-items: baseline; font-size: 0.86rem; line-height: 1.6;
        padding: 8px 12px; background: rgba(255,255,255,0.5); border-radius: 4px; border-left: 3px solid var(--gold); word-break: keep-all; }
      .md-structure li b { color: var(--gold-dark); min-width: 4.6em; flex-shrink: 0; font-size: 0.8rem; }

      .md-words { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }
      .md-word { background: rgba(255,255,255,0.55); border: 1px solid rgba(139,105,20,0.25); border-radius: 4px; padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; }
      .md-word-heb { font-size: 1.35rem; color: var(--ink); text-align: right; }
      .md-word-tr { font-size: 0.78rem; font-weight: 700; color: var(--gold-dark); }
      .md-word-m { font-size: 0.8rem; line-height: 1.55; color: var(--ink-mid); word-break: keep-all; }

      .md-dist { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
      .md-dist-item { border: 1px solid var(--kc); border-radius: 4px; padding: 6px 8px; display: flex; flex-direction: column; align-items: center; background: rgba(255,255,255,0.5); }
      .md-dist-item.zero { opacity: 0.4; }
      .md-dist-heb { font-size: 1.1rem; color: var(--kc); }
      .md-dist-ko { font-size: 0.72rem; color: var(--ink-light); }
      .md-dist-n { font-size: 1.05rem; font-weight: 700; color: var(--kc); }

      .md-verse-head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid rgba(139,105,20,0.3); margin-bottom: 10px; padding-bottom: 6px; }
      .md-verse-head h3 { border: none; margin: 0; padding: 0; }
      .md-view-toggle { display: flex; gap: 4px; flex-wrap: wrap; }
      .md-view-toggle button { font-family: inherit; font-size: 0.74rem; padding: 4px 10px; border-radius: 14px; cursor: pointer;
        border: 1px solid var(--gold-dark); background: transparent; color: var(--ink-mid); }
      .md-view-toggle button.active { background: var(--ink-mid); color: var(--gold-light); }

      .md-verses { display: flex; flex-direction: column; gap: 10px; }
      .md-verse { background: rgba(255,255,255,0.6); border: 1px solid rgba(139,105,20,0.25); border-radius: 6px; padding: 12px 14px; }
      .md-verse-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
      .md-vnum { font-family: 'Nanum Myeongjo', serif; font-weight: 800; color: var(--gold-dark); font-size: 1.05rem; flex-shrink: 0; }
      .md-heb { font-size: 1.45rem; color: var(--ink); text-align: right; line-height: 1.5; }
      .md-translit { font-size: 0.78rem; color: var(--ink-light); margin: 2px 0 8px; word-break: keep-all; }
      .md-translit em { color: var(--ink-mid); }
      .md-ko { font-family: 'Nanum Myeongjo', serif; font-size: 1.02rem; line-height: 2.1; color: var(--ink); padding: 8px 10px;
        background: rgba(201,168,76,0.09); border-radius: 4px; word-break: keep-all; min-height: 2.6em; }
      .md-ko-hint, .md-ko-hide { display: none; }
      .md-view-hint, .md-view-hide { cursor: pointer; }
      .md-view-hint .md-ko-full, .md-view-hide .md-ko-full { display: none; }
      .md-view-hint .md-ko-hint { display: inline; letter-spacing: 0.04em; color: var(--ink-mid); }
      .md-view-hide .md-ko-hide { display: inline; color: var(--ink-light); font-size: 0.82rem; font-family: 'Noto Serif KR', serif; }
      .md-ko.revealed .md-ko-full { display: inline; }
      .md-ko.revealed .md-ko-hint, .md-ko.revealed .md-ko-hide { display: none; }
      .md-kw { color: var(--kc); font-weight: 700; border-bottom: 2px solid var(--kc); cursor: help; }
      .md-kw sup { font-size: 0.62rem; font-weight: 400; margin-left: 1px; opacity: 0.85; font-family: 'Noto Serif Hebrew', serif; }
      .md-note { font-size: 0.84rem; line-height: 1.75; color: var(--ink-mid); margin-top: 8px; word-break: keep-all; }

      .md-questions { padding-left: 1.3em; display: flex; flex-direction: column; gap: 6px; font-size: 0.88rem; line-height: 1.7; color: var(--ink-mid); word-break: keep-all; }
      #mdNote { width: 100%; font-family: 'Noto Serif KR', serif; font-size: 0.9rem; line-height: 1.7; padding: 10px 12px;
        border: 1px solid rgba(139,105,20,0.45); border-radius: 4px; background: rgba(255,255,255,0.7); resize: vertical; }

      @media (max-width: 540px) {
        .md-dist { grid-template-columns: repeat(2, 1fr); }
        .md-heb { font-size: 1.25rem; }
        .md-letter { min-width: 60px; height: 60px; font-size: 2rem; }
      }
      @media print { #meditateSection { display: none !important; } }
    `;
    document.head.appendChild(st);
  }

  function injectDom() {
    const tabs = document.querySelector('.mode-tabs');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mode-tab';
    btn.id = 'tabMeditate';
    btn.textContent = '성경묵상';
    btn.onclick = () => setMode('meditate');
    tabs.appendChild(btn);

    const sec = document.createElement('div');
    sec.className = 'card';
    sec.id = 'meditateSection';
    sec.style.display = 'none';
    sec.innerHTML = `
      <div class="card-header">
        <div class="step-badge">✦</div>
        <h2>성경묵상 · 원어로 읽는 말씀</h2>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-col">
            <label>묵상 본문</label>
            <select id="mdSelect" onchange="mdGo(this.value)">
              ${MED_KEYS.map(k => `<option value="${k}">${esc(MED[k].label)}</option>`).join('')}
            </select>
          </div>
        </div>
        <details class="md-intro">
          <summary>📜 시편 119편 읽는 법 — 알파벳 시와 8가지 말씀 용어</summary>
          <p>시편 119편은 히브리어 알파벳 22자를 따라 22개 단락으로 짜인 <b>알파벳 이합체 시(acrostic)</b>입니다. 각 단락은 8절이며, 한 단락의 여덟 줄은 모두 같은 글자로 시작합니다(총 176절). 알파벳 순서는 "처음부터 끝까지, 말씀의 모든 것"을 노래한다는 뜻이자, 암송을 돕는 장치였습니다.</p>
          <p>거의 모든 절에 '말씀'을 가리키는 여덟 단어가 번갈아 나옵니다. 한국어 번역에서는 구별이 흐려지지만, 원어에서는 각각 고유한 색깔을 가집니다.</p>
          <div class="md-syn-table">
            ${SYN_ORDER.map(id => { const s = SYN[id]; return `
              <div class="md-syn" style="--kc:${s.c}"><b dir="rtl" lang="he">${s.h}</b> ${s.tr}<span class="ko">개역 "${s.ko}"</span><br>${esc(s.m)}</div>`; }).join('')}
          </div>
        </details>
        <div id="mdContent"></div>
      </div>`;
    const blank = document.getElementById('blankSection');
    blank.parentNode.insertBefore(sec, blank.nextSibling);
  }

  // ── setMode 확장 (기존 함수는 그대로 호출) ─────────────────────
  function wrapSetMode() {
    const original = window.setMode;
    window.setMode = function (mode) {
      original(mode); // 'meditate'일 때 기존 섹션들은 모두 숨겨짐
      const on = mode === 'meditate';
      document.getElementById('tabMeditate').classList.toggle('active', on);
      document.getElementById('meditateSection').style.display = on ? 'block' : 'none';
      if (on && !document.getElementById('mdContent').innerHTML) render();
    };
  }

  function init() {
    if (typeof RAW_PS119 === 'undefined' || typeof setMode !== 'function') return;
    injectStyles();
    injectDom();
    document.getElementById('mdSelect').value = current;
    wrapSetMode();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
