# Agenty Buddy

<a href="https://buymeacoffee.com/tsdevfrostyts"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee — DevFrosty'ye destek ol" width="180"></a>

[English](README.md) · [MIT Lisansı](LICENSE)

DevFrosty tarafından hazırlanan bağımsız, açık kaynak ajan beceri paketi. Dot tarzı kişisel ajanlara uygulama geliştirme ve web tasarım görevlerinde doğru kategori seçimi, model tercihi, kapsamlı test ve teslim süreci sunar. Resmî OpenAI ürünü değildir.

## v1.1.0 ile gelen yenilikler

| Özellik | Ne sağlar? |
| --- | --- |
| Genişletilmiş kütüphane | 26 kategoride 45 beceri: 12 özgün MIT lisanslı yardımcı skill ve 33 sabitlenmiş harici öneri. |
| Kurulumsuz kullanım | Yerleşik becerileri doğrudan sohbetlerde prompt olarak kullanma. |
| Yerel hazır olma kontrolü | Bilinen proje/kullanıcı klasörlerindeki mevcut skill dosyalarını değiştirmeden denetleme. |
| Göreve göre öneri | Kategori ve anahtar kelimeyle, seçili Türkçe ifadeler dahil, uygun becerileri arama. |
| Seçimli kurulum | Yerleşik becerileri tek tek önizleme ve kurma; eski dosyaların üzerine yazmama. |
| Taşınabilir iş akışı | Tam promptu kullanma veya uygulama, web ve karma görevler için ayrı metin üretme. |

Yayımlanan paket ve sürüm geçmişi için [v1.1.0 sürümüne](https://github.com/tsdevfrostyts/agenty-buddy/releases/tag/v1.1.0) ve [değişiklik günlüğüne](CHANGELOG.md) bakabilirsin.

## Nasıl çalışır?

1. **Görevi anlar:** Uygulama, Web Tasarım veya Karma kategorisini seçer; mevcut projeyi ve beklenen sonucu değerlendirir.
2. **Araçları belirler:** Yalnızca gerçekten mevcut model seçeneklerini sunar ve göreve uygun becerileri önerir; hazır olanları tekrar kurmaz.
3. **Uygular ve inceler:** Proje kurallarını korur, başarı ve hata durumlarını test eder; platform destekliyorsa ayrı bir incelemeci kullanır.
4. **Doğrular ve teslim eder:** Gerçek testlerle varsayımları ayırır, kanıt ve eksikleri belirtir, istenen yayın kapsamını korur.

| Örnek istek | Önerilen başlangıç |
| --- | --- |
| Android profil ekranını iyileştir | Uygulama + `agenty-mobile-lifecycle`; gezinme, durum ve dokunma alanlarını doğrula. |
| Galeriyi daha akıcı yap | Web Tasarım + `agenty-motion-accessibility` ve tarayıcı testi; klavye ve azaltılmış hareketi doğrula. |
| Oturum açma hatasını gider | Uygulama + `agenty-debugging-evidence` ve `agenty-api-contract`; kodu değiştirmeden hatayı yeniden üret. |
| Web sitesi ve API hazırla | Karma; arayüz ve API için ayrı kabul testleri, izinli yayın öncesinde release-readiness. |

## Kategoriler

- **Application / Uygulama:** Android, iOS, masaüstü, web uygulamaları, PWA, CLI, bot, API, veri yönetimi, güvenlik, performans ve sürüm.
- **Web Design / Web Tasarım:** web siteleri, UI/UX, renk ve tipografi, responsive tasarım, erişilebilirlik, animasyon, SEO, gizlilik ve yayınlama.
- **Mixed / Karma:** uygulama ve siteyi ayrı test edilebilir çıktılara ayırır.
- **Other / Diğer:** uzmanlık dışındaki görevlerde normal ajan akışına döner.

## Diğer ajanlarla kullanım

Claude Code, Grok Build (Agent SDK/bot dahil), Gemini CLI, Copilot, Codex ve diğer uyumlu ajanlarda aynı skill dosyası kullanılabilir. Grok sohbeti, ChatGPT/Dot ve özel botlarda beceri yükleme desteği yoksa [tek dosyalık promptu](PORTABLE-PROMPT.md) yükle veya yapıştır. [Uyumluluk ve kurulum rehberi](COMPATIBILITY.md) gerçek platform yollarını ve çevrimdışı prompt üreticisini açıklar. Model seçimi platformun gerçekten sunduğu modellerle sınırlıdır.

## Skill kütüphanesi

26 kategoride 12 yerleşik, doğrudan kurulabilir beceri ve kaynağı doğrulanmış 33 harici skill önerisi var. [Kütüphaneyi incele](LIBRARY.md).

```sh
agenty-buddy library list
agenty-buddy library list --ready
agenty-buddy library status --agent claude --scope project --ready
agenty-buddy library recommend --category mobile --query "android compose performans"
agenty-buddy library show android-compose-performance
agenty-buddy library install agenty-mobile-lifecycle --agent claude
```

`--ready` kurulum gerektirmeyen hazır prompt'ları gösterir; `status` bilinen yerel yollarda bulunan skill'leri de belirtir. Gerçek etkinliği kullandığın ajanda doğrula; zaten kullanılabilen skill'i tekrar kurmana gerek yok. Yerleşik skill'ler yalnız seçildiğinde kurulur. Harici kaynaklar, doğrulanmış commit ve lisans bağlantılarıyla önerilir; üçüncü taraf içerikleri paketlenmez veya otomatik indirilmez. Ana ajan uygun olanları göreve göre önerir.

### Skill durumları ne anlama geliyor?

| Durum | Anlamı | Sonraki adım |
| --- | --- | --- |
| Prompt-ready | 12 yerleşik beceriden biri, doğrudan metin olarak kullanılabilir. | `agenty-buddy library prompt <id>` |
| Present on disk | Bilinen yerel yolda uyumlu bir manifest bulunmuş. | Ajanın gerçekten tanıdığını doğrula; gereksiz yere tekrar kurma. |
| Check host / absent | Harici önerinin yerel kullanılabilirliği doğrulanmamış. | Ajanın beceri listesini kontrol et, isteğe bağlı kurulum öncesi kaynağı incele. |
| Unknown | Dosya veya yol güvenli şekilde doğrulanamamış. | Ajanın ayarlarını kontrol et; yok veya etkin olduğunu varsayma. |

Örneğin kurulum gerektirmeyen animasyon promptunu yazdır:

```sh
agenty-buddy library prompt agenty-motion-accessibility
```

Çıktıyı sohbetine görevle birlikte yapıştır veya ajan destekliyorsa ilgili beceriyi açıkça kur. Tüm kaynak ve becerileri [LIBRARY.md](LIBRARY.md) dosyasında bulabilirsin.

## Ajan seçimi

İki model gerçekten mevcutsa kapsamlı bir görevde kullanıcıya **GPT-6.2 Sol**, **GPT-6.2 Astra** ve **Otomatik** seçenekleri sunulur. Kullanıcı seçim yaptıysa tekrar sorulmaz. Sol odaklı işlerde, Astra daha karmaşık işlerde önerilir. Bu bir performans garantisi değildir. Model ya da alt ajan seçimi desteklenmiyorsa ajan bunu açıkça belirtir; sahte seçim sunmaz. Skill tek başına model veya harici API erişimi sağlamaz.

## npm / npx ile kurulum (v1.1.0)

Node.js 20 veya üzeri gerekiyor. GitHub Release içindeki npm arşivinden kurulum için npm hesabı veya npm registry yayını gerekmiyor.

```sh
npx --yes --allow-remote=root --package=https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz -- agenty-buddy list
npx --yes --allow-remote=root --package=https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz -- agenty-buddy install --agent claude --scope project
```

npm 12 sürümünde doğrudan HTTPS arşivleri varsayılan olarak engellenir; `--allow-remote=root` yalnız bu komuta izin verir. npm 11 veya öncesinde bu seçeneği kaldırabilirsin. Alternatif olarak sürümden TGZ dosyasını indirip `npx --yes --package=./agenty-buddy-1.1.0.tgz -- agenty-buddy list` çalıştır. Kalıcı npm ayarını değiştirmene gerek yok.

Kalıcı kullanım:

```sh
npm install --global --allow-remote=root https://github.com/tsdevfrostyts/agenty-buddy/releases/download/v1.1.0/agenty-buddy-1.1.0.tgz
agenty-buddy install --agent codex --scope user
agenty-buddy prompt
```

`--dry-run` hedef klasörü dosya yazmadan gösterir; CLI var olan skill'lerin üzerine yazmaz. [Uyumlu ajanları ve kurulum seçeneklerini gör](COMPATIBILITY.md). Yalnız paket adıyla `npx agenty-buddy` çalıştırmak için npm registry yayını ayrıca gerekir; şimdilik sürüm bağlantısı kullanılır.

[ZIP ve npm paketi indir](https://github.com/tsdevfrostyts/agenty-buddy/releases/tag/v1.1.0)

## Kullanım

1. Depoyu klonla veya indir.
2. CLI ile kur veya [uyumluluk rehberindeki](COMPATIBILITY.md) ana skill dosyalarını platformun desteklediği klasöre kopyala. `LIBRARY.md` ve `library/catalog.json` dosyalarını da ekle; yerleşik companion skill'leri tek tek seç. Skill klasörü olmayan sohbet ajanlarında [tek dosyalık promptu](PORTABLE-PROMPT.md) kullan.
3. Örneğin: `$agenty-buddy ile Android uygulamamın profil ekranını düzenle.`
4. Modelini seç, proje ve hedefi belirt. Platform destekliyorsa ajan gerçek araçları kullanarak devam eder.

[Skill dosyası](SKILL.md) · [Uygulama](references/application.md) · [Web tasarım](references/web-design.md) · [Model seçimi](references/model-routing.md) · [Örnekler](examples/scenarios.md)

Yapısal doğrulama: `python scripts/validate_skill.py` (Python 3.9+, ek kütüphane yok). Bu kontrol gerçek model çağrısını veya uygulama çalışmasını ispatlamaz.

## Mevcut kurulumu güncelleme

CLI paketi ile ajanın beceri klasörü ayrıdır. CLI'yi v1.0.0'dan v1.1.0'a yükseltmek, daha önce kurulmuş beceri dosyalarını **güncellemez**. Kurucu bilinçli olarak var olan klasörün üzerine yazmaz.

1. `agenty-buddy --version` ve `agenty-buddy list` ile CLI sürümünü ve desteklenen yolları kontrol et.
2. İlk kurulumdaki ajanı ve kapsamı (proje veya kullanıcı) belirle. Yalnızca eski `agenty-buddy` klasörünü, ajanın taradığı tüm beceri klasörlerinin dışına taşıyarak yedekle.
3. Gerekirse ilk kurulumun yapıldığı proje dizininden `agenty-buddy install --agent <ad> --scope <project|user> --dry-run` ile hedefi önizle (yer tutucuları değiştir). Hedef doğruysa `--dry-run` olmadan çalıştır.
4. Yeni klasörde `LIBRARY.md` ve `library/catalog.json` dosyalarını, ayrıca ajanın güncel beceriyi tek giriş olarak tanıdığını doğrula. Doğrulama bitene kadar yedeği sakla.

Yedeği ajanın taradığı klasörlerin içine koyma veya yanlışlıkla ikinci bir kapsamda kopya kurma. Sadece taşınabilir prompt kullanıyorsan eski metni güncel [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md) ile değiştirmen yeterli.

## FAQ / Sıkça Sorulan Sorular

<details>
<summary><strong>Agenty Buddy nedir, bir yapay zekâ modeli midir?</strong></summary>

Hayır. Uyumlu ajanlara geliştirme, planlama, uygulama, test ve inceleme işlerinde rehberlik eden tekrar kullanılabilir beceri ve iş akışı paketidir. Bağımsız bir model, sohbet servisi, tarayıcı eklentisi veya kod çalıştırma motoru değildir.
</details>

<details>
<summary><strong>Ücretli mi? Abonelik veya API anahtarı gerekiyor mu?</strong></summary>

Proje ve yerleşik beceriler MIT lisansı kapsamında ücretsizdir ve lisans şartlarına uygun ticari kullanım mümkündür. Kullandığın yapay zekâ servisi, dış araçlar veya barındırma hizmetleri kendi ücretlerine, lisanslarına ve hesap gereksinimlerine sahip olabilir. Agenty Buddy kendi başına API anahtarı istemez.
</details>

<details>
<summary><strong>Hangi yapay zekâ ajanlarıyla kullanabilirim?</strong></summary>

[Uyumluluk rehberinde](COMPATIBILITY.md) Codex, Claude Code, Grok Build, Grok SDK botları, Gemini CLI, GitHub Copilot ve Cursor için seçenekler bulunur. Diğer ajanlarda destek varsa yerel Agent Skills biçimi, yoksa taşınabilir prompt kullanılabilir. Araç ve model seçimi platforma göre değişir.
</details>

<details>
<summary><strong>ChatGPT, Dot veya Grok sohbetinde kurulum yapmadan kullanabilir miyim?</strong></summary>

Evet. Uyumlu sohbete [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md) dosyasını ekle veya içeriğini yapıştır, ardından görevini ve sınırlarını belirt. Dosya okuma, derleme veya repo düzenleme yeteneği olmayan bir sohbet ajanına skill bu yetkiyi kazandırmaz.
</details>

<details>
<summary><strong>Ana skill ile kütüphanenin farkı nedir?</strong></summary>

Ana skill görevi sınıflandırır ve genel kalite sürecini belirler. Kütüphane belirli görevler için yardımcı beceriler ve öneriler sunar. Ana skill'i kurarken katalog gelir; tüm yardımcı ve harici beceriler otomatik kurulmaz.
</details>

<details>
<summary><strong>Hangi beceriler yüklemeden kullanılabilir?</strong></summary>

12 yerleşik becerinin tamamı prompt-ready durumundadır. `agenty-buddy library list --ready` ve `agenty-buddy library prompt <id>` komutlarını kullanabilir veya [kütüphaneden](LIBRARY.md) metinlerini okuyabilirsin. Ajanında zaten bulunan beceriler de yeniden kurulum gerektirmeyebilir; ajan listesini kontrol et.
</details>

<details>
<summary><strong>Önerilen skill'ler otomatik kurulur mu?</strong></summary>

Hayır. Öneriler yerel kategori ve anahtar kelime eşleştirmesiyle seçilir. Yerleşik beceri kurulumu açık komut gerektirir; harici kaynaklar sabitlenmiş bağlantılar ve isteğe bağlı kurulum bilgileriyle sunulur. Kurmadan önce kaynağı, lisansı, bağımlılıkları ve scriptleri incele.
</details>

<details>
<summary><strong>Present on disk ne anlama geliyor?</strong></summary>

CLI, bilinen yerel yolda eşleşen bir beceri manifesti bulmuştur. Bu durum bulut oturumunun dosyayı gördüğünü, becerinin etkin olduğunu veya son sürüm olduğunu kanıtlamaz. Ajanın kendi beceri listesinden doğrula.
</details>

<details>
<summary><strong>Project ve user scope arasındaki fark nedir?</strong></summary>

Project, geçerli projenin desteklenen beceri klasörüne kurar. User, desteklenen ajanlarda kullanıcı ana dizinine kurar. İstenen tek kapsamı seç; gerçek beceri tarama kuralları ajana bağlıdır. `--dry-run` ile hedefi önizleyebilirsin.
</details>

<details>
<summary><strong>Node.js, Python ve Git kurmak zorunda mıyım?</strong></summary>

Markdown okumak veya prompt yapıştırmak için hayır. İsteğe bağlı CLI için Node.js 20+, çevrimdışı prompt üreticisi ve yapısal doğrulayıcı için Python 3.9+ gerekir. ZIP/TGZ indirirsen Git zorunlu değildir.
</details>

<details>
<summary><strong>npm/npx neden paketi bulamıyor veya arşivi engelliyor?</strong></summary>

Paket npm registry'de yalnız isimle yayımlanmış değildir; GitHub Releases üzerinden dağıtılır. Kurulum bölümündeki sürümlü TGZ bağlantısını kullan. npm 12 doğrudan arşiv için komut bazlı `--allow-remote=root` ister; eski npm sürümlerinde kaldırabilirsin. Arşivi indirip hash değerini doğruladıktan sonra yerel yolu da kullanabilirsin.
</details>

<details>
<summary><strong>Kurucu neden skill already exists hatası veriyor?</strong></summary>

Kurucu mevcut bir beceri klasörünün üzerine yazmaz; dry-run sırasında da mevcut hedefe izin vermez. Yedekleyip aynı kapsamda yeniden kurmak için [Mevcut kurulumu güncelleme](#mevcut-kurulumu-güncelleme) bölümünü izle.
</details>

<details>
<summary><strong>CLI'yi güncelledim ama ajan neden eski talimatları kullanıyor?</strong></summary>

Yerel beceri kopyası CLI paketine bağlı değildir. Eski klasörü beceri tarama alanlarının dışında yedekle, aynı kapsamda yeni sürümü kur ve katalog ile ajanın tanımasını doğrula. Sadece sohbet promptu kullanıyorsan metni değiştir.
</details>

<details>
<summary><strong>GPT-6.2 Sol veya Astra modelini zorunlu seçebilir miyim?</strong></summary>

Yalnızca ajan platformu ilgili modeli gerçekten sunuyorsa ve model seçimi veya alt ajan desteği varsa. Agenty Buddy model kilidi açmaz, sağlayıcı sınırlarını değiştirmez, abonelik kazandırmaz veya bağımsız incelemeci garantilemez. Başka sağlayıcılarda desteklenen gerçek modelleri kullan.
</details>

<details>
<summary><strong>Çevrimdışı çalışır mı? Projemi herhangi bir yere gönderir mi?</strong></summary>

Dosyalar indirildikten sonra okumak, prompt üretmek, becerileri listelemek ve yerleşik skill'leri kopyalamak yerelde çalışır. Agenty Buddy CLI model çağrısı yapmaz veya proje verisini göndermez. Kullandığın yapay zekâ platformu, paket indirimi, harici araçlar ve kurucular kendi ağ ve gizlilik kurallarına tabidir.
</details>

<details>
<summary><strong>Daha iyi kod, yüksek FPS veya başarılı yayın garantisi var mı?</strong></summary>

Hayır. Kabul ölçütleri ve kanıta dayalı test yaklaşımı sunar. Sonuçlar modele, projeye, donanıma ve araçlara bağlıdır. Gerçek derleme, cihaz/tarayıcı performansı ve yayını ayrı ayrı doğrula; kontrol listesini tek başına kanıt sayma.
</details>

<details>
<summary><strong>Skill'i özelleştirebilir veya diğer becerilerle birleştirebilir miyim?</strong></summary>

Evet. Projeye özel gereksinimleri koru ve rastgele çakışan iş akışları yerine birbirini tamamlayan becerileri seç. MIT lisansı gerekli bildirimlerin korunması koşuluyla yerleşik içerikleri değiştirme ve dağıtmaya izin verir. Harici becerilerin kendi lisansları geçerlidir.
</details>

<details>
<summary><strong>Hata bildirmek, yeni skill önermek veya destek olmak için ne yapmalıyım?</strong></summary>

[GitHub Issues](https://github.com/tsdevfrostyts/agenty-buddy/issues) üzerinden ajan/sürüm, işletim sistemi, kurulum kapsamı, CLI sürümü, komut, beklenen sonuç ve hassas verilerden arındırılmış küçük bir örnek paylaş. Token, şifre veya gizli kod gönderme. Katkı için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını incele; üstteki bağış butonuyla isteğe bağlı destek olabilirsin.
</details>
