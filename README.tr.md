# Radiestezi — 18 seviyeli kurs

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; betimleyici çalışma (terapötik iddia içermez) · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Çubukla su arama (radiyestezi: sarkaç, çubuklar, jeobiyoloji) üzerine, tek bir HTML dosyasında sunulan çevrimdışı bir kurs; bilimsel olarak doğrulanmış bir yöntem olarak değil, bir gelenek ve dikkat alıştırması olarak sunulmaktadır.

**Canlı uygulama:** https://chiuta.github.io/Radiestezie/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Romence, 18 seviyeli bir kurs; ayrıca bir sözlük, bilimsel araştırmalar bölümü, bir metodoloji, bir uygulama günlüğü ve uluslararası bağlama dair 9 ek (Romanya, Avrupa, Asya, Afrika, Avustralya ve Okyanusya, Güney Amerika, Orta Amerika ve Karayipler, Kuzey Amerika, diğer bölgeler). Her seviyede teori, bir kontrol listesiyle "Pratik uygulama" ve açık uçlu sorularla bir öz değerlendirme bulunur.

Metin en başından itibaren, çubukla su aramanın bilim camiası tarafından sahte bilim olarak sınıflandırıldığını ve kontrollü testlerin rastlantının üzerinde sonuç göstermediğini belirtir. Kurs, geleneğin tekniğini ve sözcük dağarcığını sınırlarıyla birlikte öğretir.

## Özellikler

Kodda ve tarayıcıda doğrulanmıştır:
- 32 bölümde gezinme (sol menü, mobilde ☰), içindekiler tablosunda arama (aksan işaretlerine duyarsız), ilerleme takibi, her bölüme doğrudan bağlantı (`#l5`, `#jurnal` vb.) ve tarayıcının Geri düğmesi desteği.
- İdeomotor etkinin gösterim testi (Seviye 1; ivmeölçer olmadan, örneğin masaüstünde, otomatik olarak imleç varyantına geçer): telefonun ivmeölçeri elin 8 saniyelik mikro hareketlerini kaydeder ve bir grafik çizer. "Enerjileri" algılamaz.
- Aynı testin sensörsüz varyantı (Seviye 1, "Hareket sensörü olmadan"): masaüstü bilgisayarlar veya erişilebilir ivmeölçeri olmayan telefonlar için imlecin veya parmağın başlangıç noktasına göre 8 saniyelik istemsiz hareketlerini ölçer ve grafikte gösterir. Tarayıcıda simüle edilmiş hareketlerle test edilmiştir; "enerjileri" algılamaz.
- İstek üzerine canlandırılan SVG şemaları, bir "hafif" mod (şemasız), onay kutuları için daha büyük dokunma hedefleri.
- İlerleme sayacı olan kontrol listeleri (varsayılan olarak yalnızca açık sayfada; isteğe bağlı olarak tarayıcıda saklanabilir, aşağıya bakın).
- Seviye başına bir not içeren, `.txt` veya `.md` olarak indirilebilen uygulama günlüğü; isteğe bağlı "Günlüğü ve işaretleri bu tarayıcıda sakla" kutusu (varsayılan olarak kapalı) bunları şifrelenmemiş olarak `localStorage` içine kaydeder, işareti kaldırmak kopyayı siler.
- "Bu bölümün alıntısını kopyala", "Anılan kaynakları çıkar" (bir `.txt` indirir) ve Seviye 14'ün (sağlık sınırları) tek ekranlık, indirilebilir özeti.
- Yazdırma: görüntülenen bölüm yazdırılır.

## Kullanım kılavuzu

1. Sayfayı açın ve ilk sayfadaki "Giriş notu"nu okuyun.
2. Menüden bir seviye seçin veya "Seviye 01'i başlat"a basın. Mobilde menü ☰ ile açılır, Esc tuşuyla veya arka plana dokunarak kapanır.
3. Seviye 1'de telefonunuzla 8 saniyelik testi yapabilirsiniz (tarayıcı hareket sensörü için izin ister; iOS'ta bir onay penceresi görünür).
4. "Pratik uygulama" bölümündeki alıştırmaları yapın ve işaretleyin.
5. Notlarınızı "Uygulama günlüğüm" bölümüne yazın ve sayfayı kapatmadan önce indirin: varsayılan olarak tarayıcıda saklanmazlar (isteğe bağlı olarak "Günlüğü ve işaretleri bu tarayıcıda sakla" kutusunu işaretleyin).
6. Eleştirel bağlam için "Bilimsel araştırmalar" bölümünü ve uluslararası ekleri okuyun.

## Gizlilik ve ağ

- Depolama: varsayılan olarak uygulama `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz. Yalnızca siz "Günlüğü ve işaretleri bu tarayıcıda sakla" kutusunu işaretlerseniz notlar ve işaretler (şifrelenmemiş) `localStorage` içine (`radiestezie.*` anahtarları) kaydedilir; işareti kaldırmak onları siler. Aksi halde günlük notları ve işaretler yalnızca sayfa açıkken vardır; kapatırken kaydedilmemiş notlar varsa tarayıcı uyarır.
- Ağ: yüklenirken hiçbir harici istek yapılmaz (tarayıcıda doğrulanmıştır). Sayfadaki güvenlik politikası (`Content-Security-Policy`, SHA-256 özetiyle yetkilendirilmiş betik, betikler için `'unsafe-inline'` yok) diğer tüm harici kaynakları engeller.
- Tek harici bağlantı, Romanya ekinde alıntılanan Digi24 haberidir; yalnızca tıklarsanız açılır (yeni sekmede, `noopener` ile).
- İzinler: yalnızca hareket sensörü (ivmeölçer), yalnızca "Testi başlat"a bastığınızda. Hiçbir yere hiçbir şey gönderilmez.
- Dosyalar (günlük, kaynaklar, özet) tarayıcıda yerel olarak oluşturulur ve cihazınıza indirilir.

## Sınırlar ve uyarılar

- Çubukla su aramanın bilimsel bir doğrulaması yoktur. Sarkacın veya çubukların hareketi ideomotor etkiyle açıklanır; kontrollü testler rastlantının üzerinde sonuç göstermez.
- Teşhis, tedavi veya doz seçimi, bir çocuğun sağlığının değerlendirilmesi ya da gıdaların güvenliği için kullanmayın. Acil durumlarda 112'yi arayın.
- Mali, hukuki, gayrimenkul veya inşaat kararları (sondaj, kazı, ev satın alma veya yenileme) için kullanmayın. Herhangi bir kazıdan önce altyapı şebekelerinin konumunu resmi olarak kontrol edin.
- Uluslararası ekler, anılan kuruluslarla iletişime geçilmeden, herkese açık çevrimiçi kaynaklardan derlenmiş belgelendirmedir (uygulamadaki metodoloji bölümüne göre). Fiyatlar ve kurs adları değişir; özgün kaynakları kontrol edin. Bazı tarihsel veriler (kitap adları, bazı derneklerin kuruluş yılı) bağımsız olarak doğrulanmamıştır.
- İvmeölçer testi cihaza ve tarayıcıya bağlıdır; masaüstünde genellikle çalışmaz.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; harici bağımlılığı yoktur. GitHub Pages üzerinde de aynı şekilde çalışır.

## Kanıt paneli: kaynaklar (2026-10-27)

Araştırma bölümü ("Cercetarea științifică") artık bir **"Kanıtlar ne diyor (kısaca)"** özetiyle ve bir **Kaynaklar** bloğuyla (8 dil) açılıyor: Enright, *Naturwissenschaften* 1995;82:360-369; Enright, *Skeptical Inquirer* 1999;23(1):39-46; Betz, "Follow-up: dowsing successful" yanıtı ve Enright'ın "The Whole Truth" karşı yanıtı, *Skeptical Inquirer* Eylül/Ekim 1999:59-60; Betz, *J Sci Exploration* 1995;9(1)/9(2); Vogt & Hyman, *Water Witching U.S.A.*, 1979. USGS Water Science School, "Water Dowsing" (usgs.gov/water-science-school/science/water-dowsing) artık alıntılanıyor; bir meta-analiz/sistematik derleme hâlâ "kaynak tamamlanacak" olarak işaretli (hiçbiri bulunamadı).

### Kaynak kontrolü (2026-10-27, 2.0.2)

- **Doğrulandı**: Enright 1999, *Skeptical Inquirer* 23(1) (Ocak/Şubat):39-46 ve Betz yanıtı / Enright karşı yanıtı (Eylül/Ekim 1999:59-60); ikisi de bu tartışmada basılan kaynakça listesinden (cdn.centerforinquiry.org, p59.pdf). Bu listede Enright'ın başlığı "Testing dowsing" olarak geçer; daha önce kullanılan "the failure of the Munich experiments" alt başlığı doğrulanamadı, bu nedenle uygulama artık yalnızca doğrulanmış başlığı alıntılıyor. USGS sayfası: başlık ve adres sayfa açılarak doğrulandı.
- **Doğrulanmadı**: Betz 1995, *J Sci Exploration* 9(1)/9(2): sayfa numaraları açabildiğim hiçbir sayfada görünmüyordu (bir Vikipedi kaynağı yalnızca "9 (1995)" veriyor). Olduğu gibi bırakıldı, yeniden doğrulanacak.
- Çubukla su arama üzerine hiçbir meta-analiz veya sistematik derleme bulunamadı. Terapötik iddia yok.

## Geçmiş / Değişiklik günlüğü

### 1.2.6 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama sahteciliği (clickjacking) koruması

### 1.2.2 — 2026-10-22
- Sayfa başına tek H1 (31 seviye başlığı artık aynı görünümle H2); bir başlık satır sonu içerdiğinde sayfa başlığı artık sözcükleri birleştirmiyor; gerçek service worker ve manifest (çevrimdışı çalışır, https üzerinden kurulabilir); tarayıcının confirm/prompt pencereleri 8 dile çevrilmiş kendi diyaloglarımızla değiştirildi; görüntü alanı artık yakınlaştırmayı sınırlamıyor; mobilde en az 24 px onay kutuları ve en az 12 px metin.

### 1.1.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 1.0.0 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir ("Metodoloji ve son kontrol" bölümü).

### 11.10.2026 (üçüncü güncelleme) — 11 Ekim 2026
- Düzeltildi: masaüstünde "Testi başlat" (sensörlü) işe yarar bir şey yapmıyordu; artık sensör yoksa veya 2 saniye içinde veri göndermezse, net bir iletiyle otomatik olarak imleç/parmak varyantına geçer.
- Günlük ve işaretler: tarayıcıda isteğe bağlı saklama (varsayılan olarak kapalı, saklamanın şifrelenmediği uyarısıyla).

### 11.10.2026 (ikinci güncelleme) — 11 Ekim 2026
- Güvenlik: `script-src` için SHA-256 özetli CSP, betikler için `'unsafe-inline'` yok.
- Seviye 1: hareket sensörü olmayan cihazlar için imleç veya parmakla alternatif ideomotor test (testin masaüstünde çalışmadığını bildiren düz mesajın yerine).

### 11.10.2026 — 11 Ekim 2026
- Erişilebilirlik: alt bilgi uyarısı artık main içine yerleştirilmiş bir contentinfo landmark'ı değil (bir nota dönüşür); axe kontrolü ihlalsiz.

## Lisans

MIT — LICENSE dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Çubukla su arama (radiyestezi) üzerine, 18 seviyeli, tek dosyalı, çevrimdışı, Romence bir kurs; bir sözlük, bir araştırma bölümü, dokuz uluslararası ek ve indirilebilir bir uygulama günlüğü içerir. Çubukla su aramanın sahte bilim olarak sınıflandırıldığını ve kontrollü testlerin rastlantı düzeyinde sonuç gösterdiğini açıkça belirtir; buna dayanarak tıbbi, mali veya inşaat kararları verilmesini yasaklar. Harici istek, çerez ve tarayıcı depolaması yoktur; günlük notları yalnızca açık sayfada yaşar ve indirilebilir.
