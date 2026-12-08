const $ = (selector) => document.querySelector(selector);
const state = { phrases: [], selected: new Set(), timer: null };
const themes = {
  '回家的路': ['把旅途中的小風景，寫成一步步靠近熟悉屋簷的故事。','路燈、鞋底的聲音與遠遠亮起的家門。'],
  '山城清晨': ['清晨的山城逐漸甦醒，主角在晨霧裡聽見熟悉的呼喚。','天光、山風與第一聲鳥鳴。'],
  '雨天想念': ['雨聲把現在和記憶連在一起，寫給一個不在身邊的人。','窗上的雨痕、未寄出的話與一盞燈。'],
  '家人圍桌': ['從一桌家常菜寫起，讓平常的問候慢慢唱出牽掛。','碗筷聲、茶香與有人替你留的位子。'],
  '離鄉與重逢': ['離開故鄉多年後回望，把走過的路唱成一封家書。','車站、老屋與再次相見的眼神。'],
  '自訂的一段記憶': ['挑一個記得最清楚的畫面，讓它成為整首歌的入口。','一種氣味、一句話，以及當時的光線。']
};
const styles = {
  '溫柔民謠':['warm acoustic folk, gentle fingerpicked guitar','soft piano, acoustic guitar, subtle strings'],
  '輕快流行':['bright Hakka pop, light upbeat groove','acoustic guitar, handclaps, warm bass'],
  '山歌新編':['modern Hakka mountain folk, lyrical call-and-response','moon lute inspired plucks, bamboo flute, organic percussion'],
  '木吉他抒情':['intimate acoustic ballad, slow steady tempo','fingerstyle guitar, soft piano, restrained strings'],
  'Lo-fi 慢拍':['gentle lo-fi folk, relaxed downtempo beat','muted guitar, soft tape texture, brushed percussion']
};
const moods = {'溫暖懷念':'warm, nostalgic, tender','明亮期待':'hopeful, bright, quietly uplifting','安靜思念':'intimate, reflective, wistful','自在歡喜':'joyful, easygoing, gently playful','淡淡不捨':'bittersweet, delicate, heartfelt'};
// Translation and reading aids are intentionally marked as approximations.
// Japanese uses kana + Hepburn; Korean uses Hangul + Revised Romanization.
const languageGuide = {
  '天光':['daybreak','夜明け','yoake','새벽','saebyeok','tʰien˨˦ kɔŋ˨˦','tiān guāng','ㄊㄧㄢ ㄍㄨㄤ','/tʰjɛn˥ kʊŋ˥/'],
  '星仔':['little star','小さな星','chiisana hoshi','작은 별','jageun byeol','sen˨˦ e˩','xīng zi','ㄒㄧㄥ ㄗˇ','/ɕiŋ˥ tsɿ˨˩˦/'],
  '山風':['mountain breeze','山風','yamakaze','산바람','sanbaram','san˨˦ fuŋ˨˦','shān fēng','ㄕㄢ ㄈㄥ','/ʂan˥ fɤŋ˥/'],
  '落水':['rain','雨が降る','ame ga furu','비가 오다','biga oda','lok˩ sui˩','xià yǔ','ㄒㄧㄚˋ ㄩˇ','/ɕja˥˩ y˨˩˦/'],
  '花開':['flowers bloom','花が咲く','hana ga saku','꽃이 피다','kkochi pida','fa˨˦ kʰoi˨˦','huā kāi','ㄏㄨㄚ ㄎㄞ','/xwa˥ kʰaɪ˥/'],
  '溪水':['stream water','渓流の水','keiryū no mizu','시냇물','sinaenmul','kʰai˨˦ sui˩','xī shuǐ','ㄒㄧ ㄕㄨㄟˇ','/ɕi˥ ʂweɪ˨˩˦/'],
  '日頭':['sun','太陽','taiyō','태양','taeyang','ŋit˩ tʰeu˧','tài yáng','ㄊㄞˋ ㄧㄤˊ','/tʰaɪ˥˩ jaŋ˧˥/'],
  '月光光':['bright moonlight','明るい月','akarui tsuki','밝은 달빛','balgeun dalbit','ŋiet˩ kɔŋ˨˦ kɔŋ˨˦','míngliàng de yuèguāng','ㄇㄧㄥˊ ㄌㄧㄤˋ ㄉㄜ˙ ㄩㄝˋ ㄍㄨㄤ','/miŋ˧˥ ljɑŋ˥˩ tə yɛ˥˩ kwaŋ˥/'],
  '想你':['miss you','あなたが恋しい','anata ga koishii','네가 보고 싶어','nega bogo sipeo','sioŋ˩ ŋi˧','xiǎng nǐ','ㄒㄧㄤˇ ㄋㄧˇ','/ɕjaŋ˨˩˦ ni˨˩˦/'],
  '心肝':['dear heart','大切な人','taisetsu na hito','소중한 사람','sojunghan saram','sim˨˦ kon˨˦','xīn gān','ㄒㄧㄣ ㄍㄢ','/ɕin˥ kan˥/'],
  '毋使愁':['don’t worry','心配しないで','shinpai shinaide','걱정하지 마','geokjeonghaji ma','m˧ sii˩ seu˧','bú yòng chóu','ㄅㄨˊ ㄩㄥˋ ㄔㄡˊ','/pu˧˥ jʊŋ˥˩ ʈʂʰoʊ˧˥/'],
  '歡喜':['happy','うれしい','ureshii','기쁘다','gippeuda','fon˨˦ hi˩','kuài lè','ㄎㄨㄞˋ ㄌㄜˋ','/kʰwaɪ˥˩ lə˥˩/'],
  '惜別':['farewell with affection','別れを惜しむ','wakare o oshimu','아쉬운 작별','aswiun jakbyeol','sia˩ pʰiet˩','zhēnxī biélí','ㄓㄣ ㄒㄧ ㄅㄧㄝˊ ㄌㄧˊ','/ʈʂən˥ ɕi˥ pjɛ˧˥ li˧˥/'],
  '屋下':['at home','家の中','ie no naka','집 안','jib an','vuk˩ ha˨˦','jiā lǐ','ㄐㄧㄚ ㄌㄧˇ','/tɕja˥ li˨˩˦/'],
  '食飯':['eat a meal','ご飯を食べる','gohan o taberu','밥을 먹다','babeul meokda','sit˩ fan˩','chī fàn','ㄔ ㄈㄢˋ','/ʈʂʰɻ̩˥ fan˥˩/'],
  '行路':['walk along the road','道を歩く','michi o aruku','길을 걷다','gireul geotda','haŋ˧ lu˩','zǒu lù','ㄗㄡˇ ㄌㄨˋ','/tsoʊ˨˩˦ lu˥˩/'],
  '煮茶':['brew tea','お茶をいれる','ocha o ireru','차를 끓이다','chareul kkeurida','zu˩ tsʰa˧','zhǔ chá','ㄓㄨˇ ㄔㄚˊ','/ʈʂu˨˩˦ ʈʂʰa˧˥/'],
  '老屋':['old house','古い家','furui ie','오래된 집','oraedoen jib','lo˨˦ vuk˩','lǎo fángzi','ㄌㄠˇ ㄈㄤˊ ㄗ˙','/laʊ˨˩˦ fɑŋ˧˥ tsɿ/'],
  '山歌':['mountain folk song','山歌','sanka','산노래','sannorae','san˨˦ ko˨˦','shān gē','ㄕㄢ ㄍㄜ','/ʂan˥ kɤ˥/'],
  '弦仔聲':['string instrument sound','弦楽器の音','gen gakki no oto','현악기 소리','hyeonakgi sori','hien˧ e˩ sɑŋ˨˦','xián yuè shēng','ㄒㄧㄢˊ ㄩㄝˋ ㄕㄥ','/ɕjɛn˧˥ ɥɛ˥˩ ʂɤŋ˥/']
};

function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(state.timer); state.timer = setTimeout(() => el.classList.remove('show'), 2200);
}
function renderPhrases() {
  const query = $('#search').value.trim().toLocaleLowerCase();
  const accent = $('#accent-filter').value, category = $('#category-filter').value;
  const filtered = state.phrases.filter(p => {
    const haystack = [p.hakka,p.roman,p.mandarin,p.category,p.meaning,p.note,...p.tags,...(languageGuide[p.hakka] || [])].join(' ').toLocaleLowerCase();
    return haystack.includes(query) && (accent === 'all' || p.roman.includes(accent)) && (category === 'all' || p.category === category);
  });
  const list = $('#phrase-list');
  if (!filtered.length) { list.innerHTML = '<p class="empty-state">找不到符合的詞彙，試試其他關鍵字。</p>'; return; }
  list.innerHTML = filtered.map(p => { const g=languageGuide[p.hakka] || []; return `<article class="phrase-card"><div class="phrase-meta"><span>${p.roman.split('：')[0]}腔</span><span class="category-pill">${p.category}</span></div><h3>${p.hakka}</h3><p class="phrase-roman">客語拼音｜${p.roman}</p><p class="mandarin">華語｜${p.mandarin}</p><div class="language-grid"><p><b>English</b>${g[0]}</p><p><b>日本語</b>${g[1]}<small>羅馬字近似讀音：${g[2]}</small></p><p><b>한국어</b>${g[3]}<small>羅馬字近似讀音：${g[4]}</small></p></div><div class="romanization"><b>標音補充</b><span>客語 IPA（近似）：${g[5]}</span><span>華語漢語拼音：${g[6]}</span><span>華語注音：${g[7]}</span><span>華語 IPA（近似）：${g[8]}</span></div><p class="phrase-note">${p.note}</p><p class="phrase-meaning">${p.meaning}</p><div class="card-actions"><button class="small-button" data-copy="${p.id}">複製詞彙與多語讀音</button><button class="small-button" data-add="${p.id}">帶入創作靈感　＋</button></div></article>`; }).join('');
}
function renderSelected() {
  const el = $('#selected-words');
  const words = state.phrases.filter(p => state.selected.has(p.id));
  el.innerHTML = words.length ? words.map(p => `<span class="soft-chip">${p.hakka}</span>`).join('') : '<span class="empty-chip">尚未選擇</span>';
}
function generate() {
  const theme = $('#theme').value, genre = $('#genre').value, mood = $('#mood').value;
  const [story, image] = themes[theme];
  const picked = state.phrases.filter(p => state.selected.has(p.id));
  const suggested = [...picked];
  const pool = state.phrases.filter(p => p.category === (theme.includes('山城') ? '自然' : theme.includes('家') ? '生活' : theme.includes('雨') ? '情感' : '自然'));
  while (suggested.length < 3 && pool.length) { const p = pool[Math.floor(Math.random()*pool.length)]; if (!suggested.some(x=>x.id===p.id)) suggested.push(p); else if (pool.every(x=>suggested.some(y=>y.id===x.id))) break; }
  const names = [`${suggested[0]?.hakka || '故鄉'}的${theme}`,`${theme}个歌`,`${suggested[0]?.hakka || '月光'}照歸途`];
  $('#song-title').textContent = names[Math.floor(Math.random()*names.length)];
  $('#story-angle').textContent = `${story} 畫面線索：${image} 曲風採用「${genre}」，情緒放在「${mood}」。`;
  $('#word-suggestions').innerHTML = suggested.map(p=>`<span class="soft-chip">${p.hakka} · ${p.mandarin}</span>`).join('');
  $('#verse').textContent = `主歌先描寫「${image}」，用兩到四句具體細節帶出「${theme}」的場景；可把「${suggested[0]?.hakka || '天光'}」放在第一句。`;
  $('#chorus').textContent = `副歌讓「${suggested.map(p=>p.hakka).slice(0,2).join('、') || '想你'}」成為反覆句，旋律稍微拉開，唱出${mood}的核心心情。`;
  updatePrompt();
}
function updatePrompt() {
  const theme=$('#theme').value, genre=$('#genre').value, mood=$('#mood').value;
  const [style,instruments]=styles[genre];
  const prompt=`Style: ${style}; ${genre}; Hakka-language songwriting with clear, natural pronunciation.\nMood: ${moods[mood]}; inspired by ${theme}.\nInstrumentation: ${instruments}; organic, warm mix with space for the vocal.\nStructure: Intro (4 bars) → Verse 1 → Chorus → Verse 2 → Chorus → short instrumental bridge → final Chorus → gentle outro.\nVocal: expressive lead vocal, respectful Hakka cultural character, memorable singable chorus. Avoid exaggerated accents or generic cultural stereotypes.`;
  $('#music-prompt').textContent=prompt;
  $('#prompt-explanation').textContent=`以「${theme}」為故事核心，採用${genre}的編曲語彙，情緒設定為${mood}。建議保留自然清楚的客語咬字，並依實際演唱腔調校正詞句。`;
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); }
  catch { const area=document.createElement('textarea'); area.value=text; document.body.append(area); area.select(); document.execCommand('copy'); area.remove(); }
  toast('已複製到剪貼簿');
}
async function init() {
  try { const response=await fetch('/api/phrases'); if(!response.ok) throw new Error('資料載入失敗'); state.phrases=await response.json(); }
  catch { $('#phrase-list').innerHTML='<p class="empty-state">詞彙載入失敗，請重新整理頁面。</p>'; return; }
  [...new Set(state.phrases.map(p=>p.category))].forEach(c=>$('#category-filter').add(new Option(c,c)));
  renderPhrases(); updatePrompt();
  $('#search').addEventListener('input',renderPhrases);
  $('#accent-filter').addEventListener('change',renderPhrases);
  $('#category-filter').addEventListener('change',renderPhrases);
  $('#phrase-list').addEventListener('click',e=>{
    const copyButton=e.target.closest('[data-copy]'), addButton=e.target.closest('[data-add]');
    if(copyButton){const p=state.phrases.find(x=>x.id===Number(copyButton.dataset.copy));const g=languageGuide[p.hakka]||[];copy(`${p.hakka}\n客語拼音：${p.roman}\n華語：${p.mandarin}\nEnglish：${g[0]}\n日本語：${g[1]}（羅馬字近似：${g[2]}）\n한국어：${g[3]}（羅馬字近似：${g[4]}）\n客語 IPA（近似）：${g[5]}\n漢語拼音：${g[6]}\n注音：${g[7]}\n華語 IPA（近似）：${g[8]}`);}
    if(addButton){state.selected.add(Number(addButton.dataset.add));renderSelected();toast('詞彙已帶入創作工作室');}
  });
  $('#inspiration-form').addEventListener('submit',e=>{e.preventDefault();generate();});
  ['theme','genre','mood'].forEach(id=>$('#'+id).addEventListener('change',updatePrompt));
  $('#copy-prompt').addEventListener('click',()=>copy($('#music-prompt').textContent));
}
init();
