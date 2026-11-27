"use strict";
const CASES = [
  ["Çay mı, kahve mi?", "Çay her zaman daha üstündür", "Kahve her zaman daha üstündür"],
  ["Pizzaya ananas", "Ananas pizzaya yakışır", "Ananas pizzada suçtur"],
  ["Pijamayla markete gitmek", "Pijamayla markete gitmek özgürlüktür", "Pijamayla markete gitmek ayıptır"],
  ["Çorapla uyumak", "Çorapla uyumak şarttır", "Çorapla uyumak insanlık dışıdır"],
  ["Dolmaya limon sıkmak", "Limon dolmanın ayrılmaz parçasıdır", "Limon dolmaya saygısızlıktır"],
  ["Sesli mesaj", "Sesli mesaj atmak serbest olmalı", "Sesli mesaj atmak cezalandırılmalı"],
  ["Kediler", "Kediler evin gerçek sahibidir", "Kediler sadece tüylü misafirlerdir"],
  ["Kış mı, yaz mı?", "Yaz tartışmasız daha iyidir", "Kış tartışmasız daha iyidir"],
  ["Asansörde müzik", "Asansörde şarkı mırıldanmak hakkımdır", "Asansörde sessizlik kutsaldır"],
  ["Pijama mı, eşofman mı?", "Eşofman evin resmi kıyafetidir", "Pijama evin resmi kıyafetidir"],
  ["Son börek kimin?", "Son böreği yemek hakkımdı, ben yedim", "Son böreği yemek ahlaksızlıktır, sen yedin"],
  ["Mantıya yoğurt", "Mantı yoğurtsuz yenmez", "Mantıya yoğurt sürmek mantıya ihanettir"],
  ["Kuru fasulyenin yanında pilav", "Fasulyenin yanına pilav şarttır", "Pilav fasulyenin gölgesinde kalır"],
  ["Cumartesi sabahı alarm", "Alarm kurmak hafta sonu suçudur", "Alarm kurmak sorumluluk gereğidir"],
  ["Ekmeğin ucunu koparmak", "Ekmeğin ucunu koparan yolun hakkını alır", "Ekmeğin ucu herkesin ortak malıdır"],
  ["Havlu mu, kurulanma bezi mi?", "Ellerimi pantolonuma silmek meşrudur", "Ellerimi pantolonuma silmek asla meşru değildir"],
  ["Kanepede yemek yemek", "Kanepede yemek yemek konforun zirvesidir", "Kanepe yemek masası değildir"],
  ["Şarkıyı duş sırasında söylemek", "Duşta şarkı söylemek sanattır", "Duşta şarkı söylemek komşulara işkencedir"],
  ["Çay bardağı mı, fincan mı?", "Çay ince belli bardakla içilir", "Çay kupayla içilir, doyumluk içer"],
  ["Kediye isim vermek", "Kedinin adını kedi seçer", "Kediye ismi insan koyar"],
  ["Pazartesi", "Pazartesi tarihin en büyük hatasıdır", "Pazartesi aslında masum bir gündür"],
  ["Telefonu şarjda kullanmak", "Şarjda telefon kullanmak yasaklanmalı", "Kısa kablo ile yaşamak kader değildir"],
  ["Mandalina kabuğunu bir parça soymak", "Mandalina tek parça soyulur", "Mandalina kabuğu istenen şekilde soyulur"],
  ["Ayakkabıyla eve girmek", "Ayakkabıyla eve girmek medeniyet suçudur", "Ayakkabıyla eve girmek pratikliktir"],
  ["Çikolatayı buzdolabına koymak", "Çikolata dolapta saklanır", "Çikolata dolap tabanında hayatını kaybeder"],
  ["Hafta sonu kahvaltısı", "Kahvaltı sabah yapılır", "Kahvaltı öğlene kadar uzayabilir"],
  ["Bayat simit", "Bayat simit hâlâ simittir", "Bayat simit hükmen yok sayılır"],
  ["Havuç mu, salatalık mı?", "Salatalık salatanın efendisidir", "Havuç salatanın efendisidir"],
  ["Balkonda çamaşır", "Çamaşırı balkonda kurutmak adetimdir", "Çamaşırı balkonda kurutmak komşuyu rahatsız eder"],
  ["Sürekli yarım içilen su bardağı", "Yarım bardak su dünyayı kurtarır", "Yarım bardağı masada unutmak suçtur"],
  ["Rüyada yenen yemekler", "Rüyada yemek yemek kalori sayılmaz", "Rüyada yenen yemek de hesaba katılır"],
  ["Ev terliği", "Ev terliği misafir terliğinden üstündür", "Misafir terliği evin en asil terliğidir"],
  ["Süt mü, tahin pekmez mi?", "Kahvaltının kralı tahin pekmezdir", "Kahvaltının kralı süttür"],
  ["Alarmı ertelemek", "Alarmı ertelemek sağlıktır", "Alarmı ertelemek kendine ihanettir"],
  ["Haftada bir kez mutfağı toplamak", "Mutfak haftada bir toplanır", "Mutfak her akşam toplanır"],
  ["Sinemada mısır", "Sinemada mısır yemek zorunludur", "Sinemada mısır yemek konsantrasyonu bozar"]
];
const ADJ = ["Titiz", "Sinirli", "Uykulu", "Şüpheli", "Asi", "Hesaplı", "Meraklı", "Dramatik", "Alık", "Cesur", "Kusursuz", "Gizemli", "Mahcup", "Telaşlı", "Büyük", "Ciddi"];
const NOUN = ["Patates", "Simit", "Kedi", "Hıyar", "Papağan", "Çaydanlık", "Kaktüs", "Pelikan", "Baklava", "Terlik", "Ördek", "Mantı", "Kaşık", "Börek", "Lahmacun", "Zeytin"];
// {W} kazanan, {L} kaybeden
const GEREKCE_W = [
  "{W}, savunmasının üçüncü kelimesinde hâkimin kalbini çaldı, kalan kelimeler sadece süsmüş. {L} ise ilk cümlesinde bile rakibin gölgesinde kaldı.",
  "Mahkeme heyeti (yani hâkim ve masadaki çay) oy birliğiyle {W} lehine karar verdi. {L}'in savunması ise çaya bile bir şey katmadı.",
  "{W}'in savunmasını okurken hâkimin gözleri doldu. Duygulandı mı, kaşık mı kaçtı, bilinmiyor ama sonuç net.",
  "Bilirkişi kedinin kuyruğu {W} yönünü gösterdi. Kedi yalan söylemez, {L}.",
  "Hâkim {L}'in savunmasını okurken iki kez esnedi, {W}'inkinde ise ayağa kalkıp alkışladı. Tutanaklara öyle geçti.",
  "{W} o kadar ikna ediciydi ki hâkim bir an kendi kararından şüphe etti, sonra kararı yine de verdi. Hukuk böyle bir şey.",
  "Hâkim, {W}'in savunmasındaki ritmi beğendi. {L}'inki ise bozuk bir saat gibi sürekli aynı yerde takıldı.",
  "Davanın seyri {W}'in lehine döndü. {L} savunmasında bir şey söyledi ama hâkim o sırada çayını yeniliyordu, duymadı.",
  "Hâkim tereddüt etti, tavana baktı, pencereye baktı, sonra {W}'e baktı. Bu kadar baktıktan sonra karar kaçınılmazdı.",
  "{W} gerçekten tehlikeli bir hatip. Hâkim savunmayı bitirir bitirmez ne için dava açıldığını unuttu. Kazanan belli.",
  "Hâkimin bilgisayarı da {W}'e oy verdi. Evet, bilgisayarın da oy hakkı var, bu mahkemede her şeyin var.",
  "{L}'in savunması güzeldi ama {W}'inki daha güzeldi. Hukukta buna 'daha güzeldi' ilkesi denir.",
  "{W}, argümanlarını öyle bir sıraladı ki hâkim not defterine 'bu kişiyle tartışma' yazdı. {L} ise tartıştı, kaybetti.",
  "Hâkimin kafasında iki ihtimal vardı: {W} haklıydı ya da {W} çok iyi yalan söylüyordu. Fark etmedi, kazandı.",
  "Duruşma sırasında hâkimin elmasının tadı değişti. Elmanın tadını değiştiren taraf {W}. Hukuken kayıtlı."
];
const GEREKCE_T = [
  "{A} da {B} de o kadar iyiydi ki hâkim kafasını masaya vurup uyuyakaldı. Uyanınca karar: berabere.",
  "Hâkim iki savunmayı da okudu, ikisine de güldü, ikisini de haklı buldu. Mahkeme tarihinde ilk kez herkes kazandı.",
  "Hâkimin para atışı havada kaldı, tavana yapıştı. Bu bir işaret: {A} ve {B} berabere.",
  "{A} ve {B}'nin savunmaları birbirini öyle güzel dengeledi ki hâkim terazinin kolunu kırdı. Karar: berabere.",
  "Hâkim karar vermek için kahve içti, çay içti, ayran içti. Hâlâ karar veremedi. Berabere.",
  "İki tarafın savunması da hâkimi güldürdü. Hâkim bunu ciddiye alıp ikisini de ödüllendirmeye karar verdi."
];
const CEZA_L = [
  "{L}, bir hafta boyunca her cümlesini “sayın hâkim” ile bitirecek.",
  "{L}, en yakın pelikana yazılı özür dilekçesi sunacak (pelikan bulunamazsa güvercin de olur).",
  "{L}, bir sonraki çayı demlemekle ve soğutmadan servis etmekle yükümlüdür.",
  "{L}, bugün boyunca tüm cümlelerini bir kediymiş gibi bitirecek: miyav.",
  "{L}, ekmeğin ucunu koparan kişiye bir hafta boyunca 'efendim' diye hitap edecek.",
  "{L}, bir hafta boyunca evde sadece tek ayağında terlikle yürüyecek.",
  "{L}, her sabah aynaya bakıp 'dün hâkim haklıydı' diyecek.",
  "{L}, mahkeme kedisine bir hafta boyunca günde iki kez 'günaydın' diyecek.",
  "{L}, bir sonraki gruba atacağı mesajın başına 'Sayın Heyet' yazacak.",
  "{L}, bir hafta boyunca tüm çaylarını sağ elle değil, sol elle içecek (kimse görmese bile).",
  "{L}, bir sonraki börek fırından çıkınca ilk dilimi {W}'e bırakacak.",
  "{L}, bir hafta boyunca telefonunu hep %20'de bırakacak ve şarj aramaya yeltenmeyecek.",
  "{L}, pazartesi sabahını 'şahane' kelimesiyle açmak zorundadır, ruh hali ne olursa olsun.",
  "{L}, bir gün boyunca konuşmalarına ünlemle son verecek!",
  "{L}, mahkeme önünde bir tur dönüp 'haklıydın {W}' diye bağıracak. Sesli mesaj olarak gönderse de kabulümüzdür.",
  "{L}, bir hafta boyunca meyve suyunu pipetle içecek. Pipet çevreye zarar verir ama hâkim bu bedeli ödemeye razı.",
  "{L}, kendisine bir saat boyunca 'Yüce {W}'in hizmetkârı' diye hitap edecek.",
  "{L}, bir sonraki toplantıda 'efendim' kelimesini en az üç kez kullanacak.",
  "{L}, yarın akşam yemeğinde ilk lokmayı {W} adına yiyecek, sonra ne olacağını göreceğiz.",
  "{L}, elindeki çayı bir saat içinde bitirecek, soğutursa ceza iki katına çıkar."
];
const CEZA_T = [
  "{A} ve {B} birbirine bir çay ısmarlayacak. Hâkim de uğrayıp bir yudum alacak.",
  "İki taraf da en yakın pelikana ortak bir özür borçlu. Pelikan kararı bekliyor.",
  "{A} ve {B}, bir hafta boyunca birbirine 'sayın meslektaşım' diyecek.",
  "{A} ve {B} aynı anda 'kazandık' diye bağıracak. Bağırmayı kim önce bitirirse kaybeder.",
  "İki taraf da bir sonraki davada rolleri değiştirecek. Hâkim bu karar için kendini kutluyor.",
  "{A} ve {B}, mahkeme kedisini birlikte sevecek. Kedi karşı çıkarsa dava yeniden açılır."
];

const PENALTIES = [
  ["İtiraf Cezası", "Bir itiraf yap: bugüne kadar yaptığın en saçma ama zararsız şeyi anlat (gerçek kişi ya da özel bilgi verme).", "İtirafı dinledin. Affedecek misin, ağır mı bulacaksın? Gerekçeni yaz."],
  ["Reklam Cezası", "Elindeki en sıradan nesne (terlik, kaşık, bardak) için coşkulu bir reklam metni yaz.", "Reklamı okudun. Bu ürünü alır mıydın? Pazarlıkçı bir müşteri gibi yanıt ver."],
  ["Özür Dilekçesi Cezası", "Mahkeme kedisine ya da en yakın pelikana resmi bir özür dilekçesi yaz.", "Dilekçeyi kediyi (ya da pelikanı) oynayarak onayla veya reddet. Kararını yaz."],
  ["Dedikodu Cezası", "Bir eşya hakkında uydurma, zararsız bir dedikodu yaz (örneğin buzdolabının gizli hayatı).", "Dedikoduyu duydun. Şaşkın bir komşu gibi tepki ver."],
  ["Mani Cezası", "Dava konusunu da içeren iki satırlık komik bir mani ya da şiir uydur.", "Şiire jüri gibi 10 üzerinden puan ver ve tek cümlelik eleştiri yaz."],
  ["Hayat Dersi Cezası", "Kendinden çok emin bir ses tonuyla en saçma hayat tavsiyeni ver.", "Bu tavsiyeyi uygulamaya çalışan biri olarak ne olduğunu anlat."],
  ["Gizli Yetenek Cezası", "Uydurma bir gizli yeteneğini anlat ve onu nasıl kullandığını yaz.", "Yeteneği gördün. Spor spikeri gibi coşkuyla yorumla."],
  ["Rüya Cezası", "Dün gece gördüğün komik, uydurma bir rüyayı anlat.", "Rüya tabircisi ol: rüyayı saçma bir dille yorumla."]
];
const KAPANIS = [
  "Mahkeme kapanmıştır. Çaylar soğumadan dağılın.",
  "Bu dava tarihe geçecek. Hangi tarihe, bilmiyorum ama geçecek.",
  "Hâkim cüppesini astı, kediyi sevdi ve evine gitti. Dava kapandı.",
  "{W} ve {L}, bu mahkemeden hiçbir zaman eskisi gibi çıkamayacak. Kapanış.",
  "Kayıtlara geçti: {W} haklıydı, {L} ise cesurdu. Oturum kapalı.",
  "Pelikan alkışlıyor, kedi esniyor, hâkim ağlıyor. Mahkeme dağıldı.",
  "Bugün hukuk kazandı, çay soğudu. Herkes evine.",
  "İtirazı olan sonraki duruşmaya gelsin, hâkim o zamana kadar mola veriyor."
];
const BAD_MSGS = [
  "Hâkim küfürlü cümleyi duyunca kulaklarını kapattı. Biraz daha nazik bir şey yaz.",
  "Mahkeme salonunda küfür serbest değil, kedi bile kaşlarını çattı. Cümleni yumuşat.",
  "Bu cümle mahkemeden geçmedi. Aynı espriyi küfürsüz yapmayı dene, daha komik olur."
];

// ---- küfür filtresi (kusursuz değil ama yaygın yazımları yakalar) ----
const EXACT = new Set(["amk", "amq", "aq", "mk", "mq", "got", "pic", "picler", "piclik", "pust", "pustu", "sg", "oc"]);
const PREFIX = ["orospu", "oruspu", "orosbu", "pezevenk", "yarak", "sikik", "sikis", "sikim", "sikey", "sikerim", "siktir", "sikti", "siker", "siken", "amcik", "amcuk", "amina", "gotun", "gotve", "gotlek", "ibne", "ibina", "kahpe", "kaltak", "gavat", "fahise"];
function wordBad(w) {
  if (EXACT.has(w)) return true;
  for (const p of PREFIX) if (w.startsWith(p)) return true;
  return false;
}
function hasProfanity(text) {
  let s = String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ı/g, "i");
  const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };
  s = s.replace(/[013457@$]/g, (c) => LEET[c]);
  const collapse = (w) => w.replace(/(.)\1+/g, "$1");
  if (s.split(/[^a-z]+/).filter(Boolean).some((w) => wordBad(collapse(w)))) return true;
  // harfler arasına boşluk/nokta konan yazımlar: s i k t i r
  const runs = s.match(/\b(?:[a-z][\s.\-_*]+){2,}[a-z]\b/g) || [];
  return runs.some((r) => wordBad(collapse(r.replace(/[^a-z]/g, ""))));
}

module.exports = { CASES, ADJ, NOUN, GEREKCE_W, GEREKCE_T, CEZA_L, CEZA_T, PENALTIES, KAPANIS, BAD_MSGS, hasProfanity };
