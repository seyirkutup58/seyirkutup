const levels = [
  { title: "1. İstasyon: Arktik", info: "Arktik kuzeydedir ve çevresi okyanusla çevrilidir.", q: "Hangi kutup bölgesi deniz buzu ağırlıklıdır?", opts: ["Arktik", "Antarktika"], ans: 0 },
  { title: "2. İstasyon: Antarktika", info: "Antarktika kıtasal buz tabakasına sahiptir.", q: "Dünya tatlı suyunun büyük kısmı nerededir?", opts: ["Antarktika", "Sahra"], ans: 0 },
  { title: "3. İstasyon: Bilim Üssü", info: "Araştırma istasyonları iklim ve buzul verisi toplar.", q: "Kutup üslerinin temel amacı nedir?", opts: ["Bilimsel gözlem", "Madencilik"], ans: 0 },
  { title: "4. İstasyon: Albedo", info: "Beyaz buz güneş ışığını uzaya yansıtır.", q: "Buz erirse yansıtma nasıl etkilenir?", opts: ["Azalır", "Artar"], ans: 0 },
  { title: "5. İstasyon: Deniz Seviyesi", info: "Kara buzullarının erimesi kıyıları etkiler.", q: "Hangi erime deniz seviyesini doğrudan yükseltir?", opts: ["Kara buzulları", "Bardaktaki buz"], ans: 0 },
  { title: "6. İstasyon: Tuzluluk", info: "Buz oluşumu çevredeki suyu daha tuzlu yapabilir.", q: "Soğuk ve tuzlu suyun davranışı nasıldır?", opts: ["Derine batar", "Yüzeye çıkar"], ans: 0 },
  { title: "7. İstasyon: Akıntılar", info: "Okyanus akıntıları küresel ısıyı taşır.", q: "Okyanus akıntıları neyi dengeler?", opts: ["İklimi", "Gelgit saatini"], ans: 0 },
  { title: "8. İstasyon: Ekosistem", info: "Kutup türleri dar sıcaklık aralığına uyumludur.", q: "Hızlı ısınma türleri nasıl etkiler?", opts: ["Habitat daraltır", "Zarar vermez"], ans: 0 },
  { title: "9. İstasyon: Buz Çekirdeği", info: "Derin buz katmanları geçmiş atmosferi saklar.", q: "Buz çekirdekleri neyi gösterir?", opts: ["Geçmiş iklimi", "Yeraltı petrolünü"], ans: 0 },
  { title: "10. İstasyon: Veri Paylaşımı", info: "Açık bilim karar alıcıları destekler.", q: "Sefer sonrası en kritik adım nedir?", opts: ["Analiz ve rapor", "Veriyi silmek"], ans: 0 }
];

let idx = 0, score = 0;
const mount = document.getElementById("game-mount");

function render() {
  if (idx >= levels.length) {
    mount.innerHTML = `<p>Sefer tamamlandı! Skor: <strong>${score} / ${levels.length}</strong></p>
      <button class="btn" onclick="restart()">Tekrar Oyna</button>`;
    return;
  }
  const lv = levels[idx];
  mount.innerHTML = `
    <p><strong>${lv.title}</strong> — ${lv.info}</p>
    <p>${lv.q}</p>
    <div class="choices">
      ${lv.opts.map((o, i) => `<button class="choice-btn" onclick="answer(${i})">${o}</button>`).join("")}
    </div>`;
}

window.answer = (i) => {
  if (i === levels[idx].ans) score++;
  idx++;
  render();
};

window.restart = () => { idx = 0; score = 0; render(); };
render();
