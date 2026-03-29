/* ═══════════════════════════════════════════
   CELESTIAL BLUEPRINT  ·  app.js
   ═══════════════════════════════════════════ */

// ─────────────────────────────────────────────
// 1. STAR CANVAS
// ─────────────────────────────────────────────
;(function starCanvas() {
  const c = document.getElementById('starCanvas');
  const cx = c.getContext('2d');
  let stars = [];

  const resize = () => {
    c.width = innerWidth; c.height = innerHeight;
    stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 1.1 + 0.15,
      ph: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.007 + 0.002
    }));
  };

  const draw = t => {
    cx.clearRect(0, 0, c.width, c.height);
    stars.forEach(s => {
      const a = 0.25 + 0.55 * Math.abs(Math.sin(s.ph + t * s.sp));
      cx.beginPath();
      cx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      cx.fillStyle = `rgba(255,255,255,${a})`;
      cx.fill();
    });
    requestAnimationFrame(draw);
  };

  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(draw);
})();


// ─────────────────────────────────────────────
// 2. KOREAN CITIES DATA (with lat/lng)
// ─────────────────────────────────────────────
const KR_CITIES = [
  // 특별시·광역시
  { name: '서울특별시',       lat: 37.5665, lng: 126.9780 },
  { name: '부산광역시',       lat: 35.1796, lng: 129.0756 },
  { name: '인천광역시',       lat: 37.4563, lng: 126.7052 },
  { name: '대구광역시',       lat: 35.8714, lng: 128.6014 },
  { name: '대전광역시',       lat: 36.3504, lng: 127.3845 },
  { name: '광주광역시',       lat: 35.1595, lng: 126.8526 },
  { name: '울산광역시',       lat: 35.5384, lng: 129.3114 },
  { name: '세종특별자치시',   lat: 36.4801, lng: 127.2890 },
  // 경기도
  { name: '수원시',           lat: 37.2636, lng: 127.0286 },
  { name: '고양시',           lat: 37.6584, lng: 126.8320 },
  { name: '용인시',           lat: 37.2411, lng: 127.1776 },
  { name: '성남시',           lat: 37.4449, lng: 127.1388 },
  { name: '부천시',           lat: 37.5035, lng: 126.7660 },
  { name: '화성시',           lat: 37.1996, lng: 126.8312 },
  { name: '안산시',           lat: 37.3219, lng: 126.8309 },
  { name: '남양주시',         lat: 37.6360, lng: 127.2163 },
  { name: '안양시',           lat: 37.3943, lng: 126.9568 },
  { name: '평택시',           lat: 36.9921, lng: 127.1129 },
  { name: '시흥시',           lat: 37.3799, lng: 126.8027 },
  { name: '파주시',           lat: 37.7601, lng: 126.7800 },
  { name: '의정부시',         lat: 37.7381, lng: 127.0337 },
  { name: '김포시',           lat: 37.6149, lng: 126.7159 },
  { name: '광주시',           lat: 37.4296, lng: 127.2556 },
  { name: '하남시',           lat: 37.5392, lng: 127.2148 },
  { name: '광명시',           lat: 37.4786, lng: 126.8638 },
  { name: '군포시',           lat: 37.3617, lng: 126.9352 },
  { name: '이천시',           lat: 37.2720, lng: 127.4350 },
  { name: '오산시',           lat: 37.1498, lng: 127.0773 },
  { name: '양주시',           lat: 37.7854, lng: 127.0456 },
  { name: '구리시',           lat: 37.5998, lng: 127.1298 },
  { name: '안성시',           lat: 37.0079, lng: 127.2798 },
  { name: '포천시',           lat: 37.8947, lng: 127.2003 },
  { name: '의왕시',           lat: 37.3449, lng: 126.9688 },
  { name: '양평군',           lat: 37.4914, lng: 127.4879 },
  { name: '여주시',           lat: 37.2983, lng: 127.6375 },
  { name: '동두천시',         lat: 37.9035, lng: 127.0607 },
  { name: '과천시',           lat: 37.4290, lng: 126.9877 },
  { name: '가평군',           lat: 37.8318, lng: 127.5114 },
  { name: '연천군',           lat: 38.0961, lng: 127.0748 },
  // 강원도
  { name: '춘천시',           lat: 37.8813, lng: 127.7298 },
  { name: '원주시',           lat: 37.3422, lng: 127.9202 },
  { name: '강릉시',           lat: 37.7519, lng: 128.8761 },
  { name: '동해시',           lat: 37.5244, lng: 129.1144 },
  { name: '태백시',           lat: 37.1641, lng: 128.9859 },
  { name: '속초시',           lat: 38.2070, lng: 128.5918 },
  { name: '삼척시',           lat: 37.4500, lng: 129.1650 },
  { name: '홍천군',           lat: 37.6975, lng: 127.8889 },
  { name: '횡성군',           lat: 37.4914, lng: 127.9849 },
  { name: '영월군',           lat: 37.1836, lng: 128.4614 },
  { name: '평창군',           lat: 37.3705, lng: 128.3905 },
  { name: '정선군',           lat: 37.3800, lng: 128.6600 },
  { name: '철원군',           lat: 38.1467, lng: 127.3138 },
  { name: '화천군',           lat: 38.1063, lng: 127.7083 },
  { name: '양구군',           lat: 38.1120, lng: 127.9887 },
  { name: '인제군',           lat: 38.0697, lng: 128.1706 },
  { name: '고성군 (강원)',    lat: 38.3798, lng: 128.4679 },
  { name: '양양군',           lat: 38.0754, lng: 128.6187 },
  // 충청북도
  { name: '청주시',           lat: 36.6424, lng: 127.4890 },
  { name: '충주시',           lat: 36.9910, lng: 127.9259 },
  { name: '제천시',           lat: 37.1326, lng: 128.1908 },
  { name: '보은군',           lat: 36.4895, lng: 127.7296 },
  { name: '옥천군',           lat: 36.3063, lng: 127.5712 },
  { name: '영동군',           lat: 36.1750, lng: 127.7759 },
  { name: '증평군',           lat: 36.7851, lng: 127.5813 },
  { name: '진천군',           lat: 36.8558, lng: 127.4352 },
  { name: '괴산군',           lat: 36.8154, lng: 127.7872 },
  { name: '음성군',           lat: 36.9400, lng: 127.6900 },
  { name: '단양군',           lat: 36.9845, lng: 128.3654 },
  // 충청남도
  { name: '천안시',           lat: 36.8151, lng: 127.1139 },
  { name: '공주시',           lat: 36.4465, lng: 127.1192 },
  { name: '보령시',           lat: 36.3334, lng: 126.6127 },
  { name: '아산시',           lat: 36.7898, lng: 127.0023 },
  { name: '서산시',           lat: 36.7848, lng: 126.4503 },
  { name: '논산시',           lat: 36.1875, lng: 127.0987 },
  { name: '계룡시',           lat: 36.2749, lng: 127.2489 },
  { name: '당진시',           lat: 36.8895, lng: 126.6458 },
  { name: '금산군',           lat: 36.1087, lng: 127.4882 },
  { name: '부여군',           lat: 36.2752, lng: 126.9099 },
  { name: '서천군',           lat: 36.0797, lng: 126.6917 },
  { name: '청양군',           lat: 36.4592, lng: 126.8029 },
  { name: '홍성군',           lat: 36.6010, lng: 126.6629 },
  { name: '예산군',           lat: 36.6797, lng: 126.8487 },
  { name: '태안군',           lat: 36.7455, lng: 126.2981 },
  // 전라북도
  { name: '전주시',           lat: 35.8242, lng: 127.1480 },
  { name: '군산시',           lat: 35.9675, lng: 126.7368 },
  { name: '익산시',           lat: 35.9483, lng: 126.9546 },
  { name: '정읍시',           lat: 35.5698, lng: 126.8561 },
  { name: '남원시',           lat: 35.4161, lng: 127.3900 },
  { name: '김제시',           lat: 35.8032, lng: 126.8808 },
  { name: '완주군',           lat: 35.9052, lng: 127.1597 },
  { name: '진안군',           lat: 35.7912, lng: 127.4243 },
  { name: '무주군',           lat: 35.9057, lng: 127.6612 },
  { name: '장수군',           lat: 35.6472, lng: 127.5210 },
  { name: '임실군',           lat: 35.6177, lng: 127.2893 },
  { name: '순창군',           lat: 35.3748, lng: 127.1380 },
  { name: '고창군',           lat: 35.4353, lng: 126.7024 },
  { name: '부안군',           lat: 35.7316, lng: 126.7326 },
  // 전라남도
  { name: '목포시',           lat: 34.8118, lng: 126.3922 },
  { name: '여수시',           lat: 34.7604, lng: 127.6622 },
  { name: '순천시',           lat: 34.9506, lng: 127.4872 },
  { name: '나주시',           lat: 35.0160, lng: 126.7109 },
  { name: '광양시',           lat: 34.9406, lng: 127.6960 },
  { name: '담양군',           lat: 35.3219, lng: 126.9882 },
  { name: '곡성군',           lat: 35.2820, lng: 127.2922 },
  { name: '구례군',           lat: 35.2027, lng: 127.4627 },
  { name: '고흥군',           lat: 34.6073, lng: 127.2862 },
  { name: '보성군',           lat: 34.7714, lng: 127.0800 },
  { name: '화순군',           lat: 35.0642, lng: 126.9864 },
  { name: '장흥군',           lat: 34.6813, lng: 126.9072 },
  { name: '강진군',           lat: 34.6416, lng: 126.7670 },
  { name: '해남군',           lat: 34.5739, lng: 126.5993 },
  { name: '영암군',           lat: 34.8007, lng: 126.6968 },
  { name: '무안군',           lat: 34.9903, lng: 126.4820 },
  { name: '함평군',           lat: 35.0659, lng: 126.5165 },
  { name: '영광군',           lat: 35.2770, lng: 126.5121 },
  { name: '장성군',           lat: 35.3017, lng: 126.7896 },
  { name: '완도군',           lat: 34.3116, lng: 126.7548 },
  { name: '진도군',           lat: 34.4869, lng: 126.2633 },
  { name: '신안군',           lat: 34.8300, lng: 126.1000 },
  // 경상북도
  { name: '포항시',           lat: 36.0190, lng: 129.3435 },
  { name: '경주시',           lat: 35.8562, lng: 129.2247 },
  { name: '김천시',           lat: 36.1398, lng: 128.1136 },
  { name: '안동시',           lat: 36.5684, lng: 128.7294 },
  { name: '구미시',           lat: 36.1197, lng: 128.3446 },
  { name: '영주시',           lat: 36.8057, lng: 128.6237 },
  { name: '영천시',           lat: 35.9733, lng: 128.9386 },
  { name: '상주시',           lat: 36.4109, lng: 128.1588 },
  { name: '문경시',           lat: 36.5868, lng: 128.1872 },
  { name: '경산시',           lat: 35.8251, lng: 128.7414 },
  { name: '군위군',           lat: 36.2398, lng: 128.5714 },
  { name: '의성군',           lat: 36.3526, lng: 128.6971 },
  { name: '청송군',           lat: 36.4358, lng: 129.0573 },
  { name: '영양군',           lat: 36.6667, lng: 129.1121 },
  { name: '영덕군',           lat: 36.4155, lng: 129.3648 },
  { name: '청도군',           lat: 35.6476, lng: 128.7355 },
  { name: '고령군',           lat: 35.7279, lng: 128.2634 },
  { name: '성주군',           lat: 35.9191, lng: 128.2828 },
  { name: '칠곡군',           lat: 35.9955, lng: 128.4015 },
  { name: '예천군',           lat: 36.6578, lng: 128.2967 },
  { name: '봉화군',           lat: 36.8936, lng: 128.7325 },
  { name: '울진군',           lat: 36.9929, lng: 129.4005 },
  { name: '울릉군',           lat: 37.4845, lng: 130.9057 },
  // 경상남도
  { name: '창원시',           lat: 35.2279, lng: 128.6811 },
  { name: '진주시',           lat: 35.1802, lng: 128.1076 },
  { name: '통영시',           lat: 34.8541, lng: 128.4333 },
  { name: '사천시',           lat: 35.0037, lng: 128.0643 },
  { name: '김해시',           lat: 35.2342, lng: 128.8811 },
  { name: '밀양시',           lat: 35.5036, lng: 128.7464 },
  { name: '거제시',           lat: 34.8806, lng: 128.6216 },
  { name: '양산시',           lat: 35.3351, lng: 129.0378 },
  { name: '의령군',           lat: 35.3222, lng: 128.2615 },
  { name: '함안군',           lat: 35.2730, lng: 128.4065 },
  { name: '창녕군',           lat: 35.5443, lng: 128.4921 },
  { name: '고성군 (경남)',    lat: 34.9737, lng: 128.3223 },
  { name: '남해군',           lat: 34.8374, lng: 127.8921 },
  { name: '하동군',           lat: 35.0673, lng: 127.7515 },
  { name: '산청군',           lat: 35.4148, lng: 127.8735 },
  { name: '함양군',           lat: 35.5206, lng: 127.7254 },
  { name: '거창군',           lat: 35.6872, lng: 127.9099 },
  { name: '합천군',           lat: 35.5667, lng: 128.1652 },
  // 제주도
  { name: '제주시',           lat: 33.4996, lng: 126.5312 },
  { name: '서귀포시',         lat: 33.2541, lng: 126.5600 },
];


// ─────────────────────────────────────────────
// 3. INIT SELECTS
// ─────────────────────────────────────────────
;(function init() {
  // Days
  const selDay = document.getElementById('selDay');
  for (let d = 1; d <= 31; d++) selDay.add(new Option(d + '일', d));

  // Years
  const selYear = document.getElementById('selYear');
  const now = new Date().getFullYear();
  for (let y = now; y >= 1920; y--) selYear.add(new Option(y + '년', y));

  // Hours
  const selHour = document.getElementById('selHour');
  for (let h = 0; h <= 23; h++) {
    const label = String(h).padStart(2,'0') + '시';
    selHour.add(new Option(label, h));
  }

  // Minutes
  const selMin = document.getElementById('selMin');
  for (let m = 0; m <= 59; m += 5) {
    const label = String(m).padStart(2,'0') + '분';
    selMin.add(new Option(label, m));
  }

  // Cities
  const selCity = document.getElementById('selCity');
  KR_CITIES.forEach(c => selCity.add(new Option(c.name, c.name)));

  selCity.addEventListener('change', () => {
    const city = KR_CITIES.find(c => c.name === selCity.value);
    if (city) {
      document.getElementById('dLat').textContent = city.lat + '° N';
      document.getElementById('dLng').textContent = city.lng + '° E';
      document.getElementById('dTz').textContent = 'Asia/Seoul (UTC+9)';
    } else {
      document.getElementById('dLat').textContent = '—';
      document.getElementById('dLng').textContent = '—';
    }
  });

  // Month change → re-calc max days
  document.getElementById('selMonth').addEventListener('change', updateDays);
  document.getElementById('selYear').addEventListener('change', updateDays);
})();

function updateDays() {
  const y = +document.getElementById('selYear').value || 2000;
  const m = +document.getElementById('selMonth').value || 1;
  const max = new Date(y, m, 0).getDate();
  const cur = +document.getElementById('selDay').value;
  const sel = document.getElementById('selDay');
  sel.innerHTML = '<option value="">일</option>';
  for (let d = 1; d <= max; d++) sel.add(new Option(d + '일', d));
  if (cur && cur <= max) sel.value = cur;
}

function toggleUnknown(cb) {
  const h = document.getElementById('selHour');
  const m = document.getElementById('selMin');
  h.disabled = cb.checked;
  m.disabled = cb.checked;
  h.style.opacity = cb.checked ? .35 : 1;
  m.style.opacity = cb.checked ? .35 : 1;
  if (cb.checked) { h.value = ''; m.value = ''; }
}

function toggleKeyVis() {
  const inp = document.getElementById('inputKey');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}


// ─────────────────────────────────────────────
// 4. GENDER
// ─────────────────────────────────────────────
let gender = '';
function pickGender(btn) {
  document.querySelectorAll('.gender-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  gender = btn.dataset.v;
}


// ─────────────────────────────────────────────
// 5. ZODIAC HELPERS
// ─────────────────────────────────────────────
const ZODIAC = [
  { name:'양자리',     sym:'♈', el:'불' },
  { name:'황소자리',   sym:'♉', el:'땅' },
  { name:'쌍둥이자리', sym:'♊', el:'공기' },
  { name:'게자리',     sym:'♋', el:'물' },
  { name:'사자자리',   sym:'♌', el:'불' },
  { name:'처녀자리',   sym:'♍', el:'땅' },
  { name:'천칭자리',   sym:'♎', el:'공기' },
  { name:'전갈자리',   sym:'♏', el:'물' },
  { name:'사수자리',   sym:'♐', el:'불' },
  { name:'염소자리',   sym:'♑', el:'땅' },
  { name:'물병자리',   sym:'♒', el:'공기' },
  { name:'물고기자리', sym:'♓', el:'물' },
];

const SUN_DATES = [
  [3,21],[4,20],[5,21],[6,21],[7,23],[8,23],
  [9,23],[10,23],[11,22],[12,22],[1,20],[2,19]
];

function sunSign(m, d) {
  for (let i = 0; i < 12; i++) {
    const [sm, sd] = SUN_DATES[i];
    const [nm, nd] = SUN_DATES[(i+1)%12];
    if (i < 10) {
      if (m === sm && d >= sd) return ZODIAC[i];
      if (m === nm && d < nd)  return ZODIAC[i];
    } else {
      // Capricorn spans Dec–Jan
      if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return ZODIAC[9];
      if (m === 1 && d >= 20) return ZODIAC[10];
      if (m === 2 && d >= 19) return ZODIAC[11];
    }
  }
  return ZODIAC[0];
}

function approxSign(year, month, day, periodYrs) {
  const epoch = Date.UTC(2000,0,1);
  const date  = Date.UTC(year, month-1, day);
  const yrs   = (date - epoch) / (365.25 * 86400000);
  const deg   = ((yrs / periodYrs * 360) % 360 + 360) % 360;
  return ZODIAC[Math.floor(deg / 30)];
}

function moonSign(y, m, d) {
  const epoch = Date.UTC(2000,0,1);
  const date  = Date.UTC(y, m-1, d);
  const days  = (date - epoch) / 86400000;
  const deg   = ((days * 13.176) % 360 + 360) % 360;
  return ZODIAC[Math.floor(deg / 30)];
}


// ─────────────────────────────────────────────
// 6. PROMPT BUILDER
// ─────────────────────────────────────────────
function buildPrompt(info) {
  const { year, month, day, hour, min, cityName, lat, lng, gender } = info;
  const sun = sunSign(+month, +day);
  const gStr = gender === 'male' ? '남성' : '여성';
  const timeStr = info.unknownTime ? '출생 시간 미상'
    : `${String(hour).padStart(2,'0')}:${String(min).padStart(2,'0')}`;

  return `당신은 세계 최고 수준의 서양 점성술사입니다. 다음 출생 정보를 바탕으로 완전한 네이탈 차트 분석을 수행해주세요.

## 출생 정보
- 생년월일: ${year}년 ${month}월 ${day}일
- 태어난 시간: ${timeStr}
- 출생지: ${cityName}, 대한민국 (위도 ${lat}°N, 경도 ${lng}°E, Asia/Seoul UTC+9)
- 성별: ${gStr}
- 태양 별자리: ${sun.name} ${sun.sym} (${sun.el}의 원소)

## 분석 요청

아래 4가지 항목을 각각 심도 있게 분석해주세요. 각 섹션 최소 500자 이상으로 작성해주세요.

### 1. 🌟 타고난 기질과 성향
태양·달·상승궁 배치를 중심으로 이 사람의 핵심 성격, 기질, 대인관계 패턴, 강점과 취약점을 분석해주세요.

### 2. 💼 직업적 적성과 경쟁력
10·2·6번째 하우스 배치를 기반으로 직업 분야, 커리어 스타일, 금전적 재능, 독보적 경쟁력을 분석해주세요.

### 3. 🔮 내면 세계와 카이론
카이론 위치와 의미, 달의 노드(카르마/성장 방향), 12번째 하우스의 숨겨진 측면, 평생 치유해야 할 상처와 그것이 선물이 되는 방법을 분석해주세요.

### 4. 📅 인생의 주요 변곡점 전망
사투른 리턴, 주피터 사이클, 플루토 이동 등 주요 트랜짓을 기반으로 가장 중요한 전환점 시기(나이대)와 의미, 각 시기를 지혜롭게 통과하는 방법을 전망해주세요.

## 작성 지침
- 한국어로 작성
- 각 섹션을 "### 1." "### 2." 등의 헤더로 명확히 구분
- 점성술 전문 용어 사용, 이해하기 쉽게 설명
- 긍정·도전 양면 모두 솔직하게
- 실제로 도움이 되는 통찰 제공`;
}


// ─────────────────────────────────────────────
// 7. CLAUDE API CALL
// ─────────────────────────────────────────────
async function callClaude(prompt, key) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-opus-4-20250514',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error?.message || `API 오류 ${res.status}`);
  }
  const data = await res.json();
  return data.content[0].text;
}


// ─────────────────────────────────────────────
// 8. LOADING ANIMATION
// ─────────────────────────────────────────────
function runSteps() {
  const ids = ['s1','s2','s3'];
  let i = 0;
  return new Promise(res => {
    const tick = () => {
      ids.forEach((id, j) => {
        const el = document.getElementById(id);
        el.classList.toggle('active', j === i);
      });
      i++;
      if (i <= ids.length) setTimeout(tick, 2000);
      else res();
    };
    tick();
  });
}


// ─────────────────────────────────────────────
// 9. PARSE SECTIONS
// ─────────────────────────────────────────────
function parseSections(text) {
  const defs = [
    { icon:'🌟', title:'타고난 기질과 성향',   sub:'Core Character & Temperament',     pat:/###\s*1[^]*?(?=###\s*2|$)/i },
    { icon:'💼', title:'직업적 적성과 경쟁력', sub:'Career Aptitude & Competitive Edge', pat:/###\s*2[^]*?(?=###\s*3|$)/i },
    { icon:'🔮', title:'내면 세계와 카이론',   sub:'Inner World & Chiron Wounds',       pat:/###\s*3[^]*?(?=###\s*4|$)/i },
    { icon:'📅', title:'인생의 주요 변곡점',   sub:'Life Turning Points & Transits',    pat:/###\s*4[^]*?$/i },
  ];

  return defs.map((d, idx) => {
    const m = text.match(d.pat);
    let content = m ? m[0].replace(/###\s*\d+\.[^\n]*\n/, '').trim() : '';
    if (!content) {
      // fallback: split raw
      const parts = text.split(/###\s*\d+\./);
      content = parts[idx + 1] ? parts[idx + 1].replace(/^[^\n]+\n/, '').trim() : text;
    }
    return { ...d, content };
  });
}


// ─────────────────────────────────────────────
// 10. RENDER RESULT
// ─────────────────────────────────────────────
function renderPlanets(year, month, day) {
  const sun = sunSign(+month, +day);
  const moo = moonSign(+year, +month, +day);
  const mar = approxSign(+year, +month, +day, 1.88);
  const ven = approxSign(+year, +month, +day, 0.615);
  const mer = approxSign(+year, +month, +day, 0.241);
  const jup = approxSign(+year, +month, +day, 11.86);
  const sat = approxSign(+year, +month, +day, 29.46);
  const nep = approxSign(+year, +month, +day, 164.8);

  const planets = [
    { sym:'☉', name:'태양',   sign: sun },
    { sym:'☽', name:'달',     sign: moo },
    { sym:'♂', name:'화성',   sign: mar },
    { sym:'♀', name:'금성',   sign: ven },
    { sym:'☿', name:'수성',   sign: mer },
    { sym:'♃', name:'목성',   sign: jup },
    { sym:'♄', name:'토성',   sign: sat },
    { sym:'♆', name:'해왕성', sign: nep },
  ];

  const grid = document.getElementById('planetGrid');
  grid.innerHTML = '';
  planets.forEach((p, i) => {
    const d = document.createElement('div');
    d.className = 'p-card';
    d.style.animationDelay = `${i * 0.06}s`;
    d.innerHTML = `<span class="p-sym">${p.sym}</span><div class="p-name">${p.name}</div><div class="p-sign">${p.sign.sym} ${p.sign.name}</div>`;
    grid.appendChild(d);
  });
}

function renderAccordion(sections) {
  const acc = document.getElementById('accordion');
  acc.innerHTML = '';
  sections.forEach((s, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'acc-section';

    const head = document.createElement('div');
    head.className = 'acc-head';
    head.innerHTML = `
      <span class="acc-icon">${s.icon}</span>
      <div class="acc-title-wrap">
        <div class="acc-title">${s.title}</div>
        <div class="acc-sub">${s.sub}</div>
      </div>
      <span class="acc-chev">▼</span>`;

    const body = document.createElement('div');
    body.className = 'acc-body';
    const content = document.createElement('div');
    content.className = 'acc-content';
    content.textContent = s.content || '—';
    body.appendChild(content);

    head.addEventListener('click', () => {
      const open = body.classList.contains('open');
      head.classList.toggle('open', !open);
      body.classList.toggle('open', !open);
    });

    if (i === 0) { head.classList.add('open'); body.classList.add('open'); }

    wrap.appendChild(head);
    wrap.appendChild(body);
    acc.appendChild(wrap);
  });
}


// ─────────────────────────────────────────────
// 11. FORM SUBMIT
// ─────────────────────────────────────────────
let lastResult = null;
let lastInfo   = null;

async function submitForm() {
  const day   = document.getElementById('selDay').value;
  const month = document.getElementById('selMonth').value;
  const year  = document.getElementById('selYear').value;
  const hour  = document.getElementById('selHour').value;
  const min   = document.getElementById('selMin').value;
  const unk   = document.getElementById('chkUnknown').checked;
  const cityName = document.getElementById('selCity').value;
  const key   = document.getElementById('inputKey').value.trim();

  if (!day || !month || !year)      return toast('생년월일을 모두 선택해주세요.');
  if (!unk && (!hour || min === '')) return toast('태어난 시간을 선택하거나 "시간 모름"을 체크해주세요.');
  if (!cityName)                    return toast('출생 도시를 선택해주세요.');
  if (!gender)                      return toast('성별을 선택해주세요.');
  if (!key || !key.startsWith('sk-')) return toast('유효한 Claude API 키를 입력해주세요.');

  const city = KR_CITIES.find(c => c.name === cityName);
  lastInfo = { year, month, day, hour, min, unknownTime: unk, cityName, lat: city.lat, lng: city.lng, gender };

  // Switch to loading
  document.getElementById('formCard').classList.add('hidden');
  document.getElementById('loadingCard').classList.remove('hidden');

  try {
    const prompt = buildPrompt(lastInfo);
    const [text] = await Promise.all([callClaude(prompt, key), runSteps()]);

    lastResult = text;
    const sections = parseSections(text);
    const sun = sunSign(+month, +day);

    document.getElementById('resTitle').textContent = `${year}년 ${month}월 ${day}일의 별자리 운명`;
    document.getElementById('resSub').textContent   = `${sun.sym} ${sun.name} · ${cityName} · ${gender === 'male' ? '남성' : '여성'}`;

    renderPlanets(year, month, day);
    renderAccordion(sections);

    document.getElementById('loadingCard').classList.add('hidden');
    document.getElementById('resultWrap').classList.remove('hidden');
    scrollTo({ top: 0, behavior: 'smooth' });

  } catch (err) {
    document.getElementById('loadingCard').classList.add('hidden');
    document.getElementById('formCard').classList.remove('hidden');
    toast('오류: ' + err.message);
  }
}

function goBack() {
  document.getElementById('resultWrap').classList.add('hidden');
  document.getElementById('formCard').classList.remove('hidden');
  scrollTo({ top: 0, behavior: 'smooth' });
}

function dlResult() {
  if (!lastResult || !lastInfo) return;
  const { year, month, day, cityName } = lastInfo;
  const blob = new Blob([
    `별자리 운명 분석 결과\n`,
    `생년월일: ${year}년 ${month}월 ${day}일 · 출생지: ${cityName}\n\n`,
    lastResult
  ], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `별자리분석_${year}${String(month).padStart(2,'0')}${String(day).padStart(2,'0')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}


// ─────────────────────────────────────────────
// 12. TOAST
// ─────────────────────────────────────────────
function toast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}
