# Agenty Buddy

<a href="https://buymeacoffee.com/tsdevfrostyts"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee — DevFrosty'ye destek ol" width="180"></a>

[English](README.md) · [MIT Lisansı](LICENSE)

DevFrosty tarafından hazırlanan bağımsız, açık kaynak ajan beceri paketi. Dot tarzı kişisel ajanlara uygulama geliştirme ve web tasarım görevlerinde doğru kategori seçimi, model tercihi, kapsamlı test ve teslim süreci sunar. Resmî OpenAI ürünü değildir.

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
