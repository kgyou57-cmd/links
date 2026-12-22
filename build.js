// 링크 페이지 생성: node deploy/links/build.js  → life/index.html, yozm/index.html
const fs = require('fs'), path = require('path');
const DISC = '이 페이지의 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
const P = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8'));
const won = (n) => n.toLocaleString('ko-KR') + '원';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function page(c) {
  const sns = c.sns.map(([l, u]) => `<a class="pill" href="${u}" target="_blank" rel="noopener">${l}</a>`).join('');
  const main = c.main.map(([l, s, u]) => `<a class="big" href="${u}" target="_blank" rel="noopener"><b>${l}</b><span>${s}</span></a>`).join('');
  const items = c.items.map(([e, n, u, tag]) => { const d = P[u.split('/').pop()] || {}; return `<a class="item" href="${u}" target="_blank" rel="noopener sponsored">${d.img ? `<img class="th" src="${d.img}" alt="${esc(n)}" loading="lazy">` : `<i>${e}</i>`}<div><b>${esc(n)}</b>${tag ? `<small>${esc(tag)}</small>` : ''}${d.price ? `<strong>${won(d.price)}</strong>` : ''}</div><em>보러 가기 ›</em></a>`; }).join('');
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${c.name} | 링크 모음</title><meta name="description" content="${c.intro}"><meta property="og:title" content="${c.name}"><meta property="og:description" content="${c.intro}"><meta property="og:image" content="../img/${c.img}">
<link rel="icon" href="../img/${c.img}">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Pretendard,-apple-system,'Malgun Gothic',sans-serif;background:${c.bg};color:#1f2a44;min-height:100vh}
.wrap{max-width:480px;margin:0 auto;padding:40px 20px 56px}
header{text-align:center}
header img{width:112px;height:112px;border-radius:50%;box-shadow:0 6px 20px rgba(0,0,0,.12);background:#fff}
h1{font-size:24px;font-weight:800;margin-top:14px;letter-spacing:-.02em}
.intro{font-size:15px;color:#4a5570;margin-top:8px;line-height:1.55}
.sns{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px}
.pill{font-size:13px;font-weight:700;color:#1f2a44;text-decoration:none;background:#fff;border-radius:999px;padding:8px 14px;box-shadow:0 2px 6px rgba(0,0,0,.06)}
.big{display:block;text-decoration:none;color:${c.btnText};background:${c.accent};border-radius:18px;padding:16px 20px;margin-top:12px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.08);transition:transform .1s}
.big:active,.item:active{transform:scale(.98)}
.big b{display:block;font-size:17px}.big span{display:block;font-size:13px;opacity:.85;margin-top:3px}
.main{margin-top:26px}
h2{font-size:18px;font-weight:800;margin:36px 0 6px}
.disc{font-size:12px;color:#6b7590;line-height:1.5;margin-bottom:12px}
.item{display:flex;align-items:center;gap:14px;text-decoration:none;color:#1f2a44;background:#fff;border-radius:16px;padding:14px 16px;margin-top:10px;box-shadow:0 2px 8px rgba(0,0,0,.05)}
.item i{font-style:normal;font-size:30px;width:76px;height:76px;border-radius:12px;background:${c.soft};display:flex;align-items:center;justify-content:center;flex:none}
.th{width:76px;height:76px;border-radius:12px;object-fit:cover;background:#f4f4f4;flex:none}
.item strong{display:block;font-size:16px;font-weight:800;color:${c.more};margin-top:4px}
.item div{flex:1;min-width:0}.item b{display:block;font-size:15px;font-weight:700}
.item small{display:block;font-size:12px;color:#7a849c;margin-top:2px}
.item em{font-style:normal;font-size:12px;font-weight:700;color:${c.more};flex:none}
footer{text-align:center;font-size:12px;color:#8a93a8;margin-top:40px}
</style></head><body><div class="wrap">
<header><img src="../img/${c.img}" alt="${c.name}"><h1>${c.name}</h1><p class="intro">${c.intro}</p><nav class="sns">${sns}</nav></header>
<section class="main">${main}</section>
<h2>${c.listTitle}</h2><p class="disc">${DISC}<br>가격은 등록일(12월 7~9일) 기준이며 할인·품절에 따라 달라질 수 있어요.</p>
<section>${items}</section>
<footer>© ${c.name}</footer>
</div></body></html>`;
}
const cp = (k) => 'https://link.coupang.com/a/' + k;
const life = { name: '너가 모르는 이야기', img: 'story.png', bg: '#FFF8DC', accent: '#1f1f1f', btnText: '#FFD23F', soft: '#FFF3C4', more: '#c99700',
  intro: '늘 쓰던 물건·음식에 숨은 진짜 이야기를 1분으로 풀어 드려요',
  sns: [['▶️ 유튜브', 'https://www.youtube.com/@lifezip_info'], ['📷 인스타그램', 'https://www.instagram.com/n_nabi.zip'], ['🎵 틱톡', 'https://www.tiktok.com/@nnabi0']],
  main: [['▶️ 1분 이야기 쇼츠 보러 가기', '물건 속 숨은 반전 이야기', 'https://www.youtube.com/@lifezip_info']],
  listTitle: '🛒 영상 속 그 제품',
  items: [['🧤', '마미손 고무장갑 5개', cp('jkAWqnVQaa'), '고무장갑 편'], ['☕', '테팔 스텐 텀블러 450ml', cp('jkAA2bkeVo'), '보온병 편'], ['🫧', '리스테린 구강청결제 1L', cp('jkATucCzgO'), '가글 편'], ['☂️', '장우산', cp('jkADX25PWe'), '우산 편'], ['🍭', '솜사탕 기계', cp('jkAFqQCPhQ'), '솜사탕 편'], ['🎨', '아이클레이 10색 세트', cp('jkAGURaIgv'), '점토 편'], ['📝', '3M 포스트잇 20패드', cp('jkAIoydzsy'), '포스트잇 편'], ['🤧', '크리넥스 각티슈 12개', cp('jkAJRrv3sa'), '크리넥스 편'], ['💡', '앵두전구 100구', cp('jkAUWMCkp2'), '트리 전구 편'], ['💌', '크리스마스카드', cp('jkAMOSlKcm'), '크리스마스카드 편'], ['❄️', '스노우볼', cp('jkAOkbQF52'), '스노우볼 편'], ['🎧', '방한 귀마개', cp('jkAPPkRELQ'), '귀마개 편'], ['💄', '챕스틱 립밤', cp('jkARkcWdGu'), '챕스틱 편']] };
const yozm = { name: '요즘꿀템', img: 'yozm.png', bg: '#FFF1EC', accent: '#FF7A59', btnText: '#ffffff', soft: '#FFE6DD', more: '#e8603f',
  intro: '그 맛, 그 꿀템! 영상에 나온 제품을 한곳에 모았어요',
  sns: [['▶️ 유튜브', 'https://www.youtube.com/@yozm_kkultem']],
  main: [['▶️ 요즘꿀템 쇼츠 보러 가기', '레시피 유출·꿀템 이야기', 'https://www.youtube.com/@yozm_kkultem']],
  listTitle: '🛒 영상 속 그 제품',
  items: [['🥨', '첵스 믹스 스낵', cp('jGyJkIo3K8'), '첵스 파티 믹스 편'], ['🍩', '미니 글레이즈드 도넛', cp('jGyMPyUDHE'), '미키 베녜 편'], ['🍪', '칩스아호이 초코칩 쿠키', cp('jGyLc4woyO'), '톨하우스 쿠키 편'], ['🍍', '냉동 파인애플', cp('jGbk4Uq1Ku'), '파인애플 디저트 편'], ['🍛', '판코 빵가루', cp('jGbjN9Zqxw'), '카츠카레 편'], ['🧁', '머핀 틀', cp('jGbixuI0se'), '진저 머핀 편'], ['🥤', '닥터페퍼 24캔', cp('jGbhik9ENE'), '닥터페퍼 편'], ['🍞', '드라이 이스트', cp('jGbf3cwgcC'), '도우볼 편'], ['🧀', '체다 치즈 슬라이스', cp('jGbmHiFWjQ'), '치즈 토스트 편'], ['🍗', '크리스피 순살치킨', cp('jcLY51rUJM'), '크리스마스 편'], ['🍌', '바나나맛우유 6개', cp('jcLXPjVsuO'), '바나나맛우유 편'], ['🍫', '토블론 밀크 초콜릿', cp('jcLWwBajbU'), '토블론 편'], ['🍪', '오레오 화이트 600g', cp('jcLVgeq9WS'), '오레오 편'], ['🥔', '프링글스 오리지날 6개', cp('jcLTZhnxMi'), '프링글스 편'], ['🍟', '슈스트링 감자튀김 2kg', cp('jcLSIFCUqy'), '감자튀김 편'], ['🍈', '메로나', cp('jcLRr0cyrY'), '메로나 편'], ['🌶️', '불닭볶음면 5개', cp('jcLQbH3uRo'), '불닭 편'], ['🥄', '누텔라 368.5g', cp('jcLOUk3hMi'), '누텔라 편'], ['🍫', '킷캣 오리지널', cp('jcLNEIB0wu'), '킷캣 편'], ['🍗', '치킨너겟 1kg', cp('jcLMoQGXfM'), '맥너겟 편'], ['🍪', '초코칩 쿠키', cp('jcszdWB3PU'), ''], ['🧁', '잉글리시 머핀', cp('jcsADSX6C4'), ''], ['🍩', '시나몬 츄러스', cp('jcssygl44i'), ''], ['🧆', '이케아 냉동 미트볼', cp('jcsBYwoP5E'), ''], ['🥤', '제로 콜라 30개', cp('jcsvj9MqqG'), ''], ['🍔', '버거 패티', cp('jcswTRicto'), ''], ['🍗', '치킨 패티', cp('jcle7rWzdY'), '']] };
const D = __dirname;
fs.writeFileSync(path.join(D, 'life/index.html'), page(life));
fs.writeFileSync(path.join(D, 'yozm/index.html'), page(yozm));
fs.writeFileSync(path.join(D, 'index.html'), '<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=life/"><a href="life/">생활정보zip</a>');
console.log('ok');
