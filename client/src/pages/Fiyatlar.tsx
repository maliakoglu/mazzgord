import { useState, useEffect } from "react";
import Navbar from "@/components/home/Navbar";
import { Search, FileText, CheckCircle2 } from "lucide-react";
import { track } from "@/lib/analytics";

interface PriceItem {
  id: number;
  document_name: string;
  yeminli_price: number;
  noter_price: number;
  apostil_price: number;
  noter_masraf: number;
  noter_takip: number;
  apostil_takip: number;
  has_apostil_variant: number;
  category: string;
}

function readPricingSnapshot(): PriceItem[] {
  const node = document.getElementById("mazzgord-pricing-snapshot");
  if (!node?.textContent) return [];
  try {
    const snapshot = JSON.parse(node.textContent) as { data?: unknown };
    return Array.isArray(snapshot.data) ? snapshot.data as PriceItem[] : [];
  } catch {
    return [];
  }
}

const CATEGORY_LABELS: Record<string, string> = {
  resmi: "Resmi Belgeler",
  egitim: "Eğitim Belgeleri",
  ticari: "Ticari Belgeler" };

function formatPrice(price: number): string {
  return price.toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function Fiyatlar() {
  const initialPrices = readPricingSnapshot();
  const [prices, setPrices] = useState<PriceItem[]>(initialPrices);
  const [loading, setLoading] = useState(initialPrices.length === 0);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      let list: PriceItem[] = [];
      try {
        const response = await fetch("/api/pricing");
        const data = await response.json();
        if (response.ok && data.success && Array.isArray(data.data)) list = data.data;
      } catch { /* API kullanılamazsa statik yedeği dene */ }

      if (!list.length) {
        try {
          const response = await fetch("/api/pricing.json");
          const data = await response.json();
          if (response.ok && Array.isArray(data?.data)) list = data.data;
        } catch { /* gömülü snapshot son yedek olarak kalır */ }
      }

      if (!alive) return;
      if (list.length) setPrices(list);
      else if (!initialPrices.length) setError(true);
      setLoading(false);
    };
    void load();
    return () => { alive = false; };
  }, []);

  const filtered = prices.filter(p => {
    const matchSearch = p.document_name.toLocaleLowerCase("tr-TR").includes(search.toLocaleLowerCase("tr-TR"));
    const matchCategory = activeCategory === "all" || p.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const categories = ["all", ...Array.from(new Set(prices.map(p => p.category)))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-3">Yeminli Tercüme Fiyatları</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Belge görülmeden kesin fiyat verilmez. Aşağıdaki başlangıç fiyatları referans amaçlıdır. Net teklif için belgenizi gönderin.
          </p>
        </div>

        {/* 3 Katmanlı Sistem */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-2">Yeminli Tercüme</h3>
            <p className="text-sm text-muted-foreground">Belge türü ve yoğunluğa göre başlangıç fiyatı. Çeviri, imza ve kaşe dahil.</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-2">Noter İşlem/Takip</h3>
            <p className="text-sm text-muted-foreground">Gerçek noter bedeli makbuzla teyit edilir. İşlem/takip bedeli belgeyi notere götürme ve teslim alma hizmetidir.</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-2">Apostil İşlem/Takip</h3>
            <p className="text-sm text-muted-foreground">Devlet apostil bedeli ayrı alınmaz. Başvuru, takip ve teslim hizmeti için işlem/takip bedeli alınır.</p>
          </div>
        </div>

        {/* Belge bazlı fiyat tablosu */}
        <h2 className="text-2xl font-bold text-foreground mb-4">Belge Bazlı Başlangıç Fiyatları</h2>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Belge ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
              >
                {cat === "all" ? "Tümü" : CATEGORY_LABELS[cat] || cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-14 bg-secondary/50 rounded-lg animate-pulse" style={{ animationDelay: i * 0.05 + "s" }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            {error ? (
              <div>
                <p className="text-muted-foreground mb-2">Fiyat listesi yüklenemedi. Lütfen daha sonra tekrar deneyin.</p>
                <button onClick={() => window.location.reload()} className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition">Tekrar Dene</button>
              </div>
            ) : (
              <div>
                <p className="text-muted-foreground mb-2">Aramanızla eşleşen belge bulunamadı.</p>
                <p className="text-sm text-muted-foreground mb-6">Aradığınız belge listede yoksa net fiyat için sorun.</p>
                <a
                  href="https://wa.me/905386295040?text=Merhaba,%20fiyat%20listesinde%20arad%C4%B1%C4%9F%C4%B1m%20belgeyi%20bulamad%C4%B1m.%20Fiyat%20teklifi%20alabilir%20miyim?"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  onClick={() => track.whatsappClick("pricing_section", "general")}
                  className="inline-block px-8 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition"
                >
                  WhatsApp'tan Sor
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 font-bold text-foreground">Belge Adı</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Yeminli Tercüme</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Noter Masrafı</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Noter Takip</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Noter ile Toplam</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Apostil Takip</th>
                  <th className="text-right py-3 px-4 font-bold text-foreground whitespace-nowrap">Apostil ile Toplam</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-border hover:bg-secondary/20 transition">
                    <td className="py-3 px-4 text-foreground font-medium">{p.document_name}</td>
                    <td className="py-3 px-4 text-right text-foreground whitespace-nowrap">{formatPrice(p.yeminli_price)} ₺</td>
                    <td className="py-3 px-4 text-right text-muted-foreground whitespace-nowrap text-sm">{formatPrice(p.noter_masraf || 0)} ₺</td>
                    <td className="py-3 px-4 text-right text-muted-foreground whitespace-nowrap text-sm">{formatPrice(p.noter_takip || 0)} ₺</td>
                    <td className="py-3 px-4 text-right text-foreground whitespace-nowrap font-semibold">{formatPrice(p.noter_price)} ₺</td>
                    <td className="py-3 px-4 text-right text-muted-foreground whitespace-nowrap text-sm">{p.has_apostil_variant ? `${formatPrice(p.apostil_takip || 0)} ₺` : "—"}</td>
                    <td className="py-3 px-4 text-right text-foreground whitespace-nowrap font-semibold">{p.has_apostil_variant ? `${formatPrice(p.apostil_price)} ₺` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Önemli Bilgiler */}
        <div className="mt-10 bg-secondary/30 rounded-lg p-6">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            Önemli Bilgiler
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Yeminli tercüme bedeli belge türü ve yoğunluğa göre değişir; her belge için sabit değildir.</li>
            <li>• Noter masrafı, 2026 Noterlik Ücret Tarifesi'ne göre hesaplanır: yazı ücreti (80,68 ₺/sayfa), karşılaştırma ücreti (80,68 ₺/sayfa) ve noter ücreti (min 58,82 ₺).</li>
            <li>• Noter masrafı, belgenin sayfa sayısına göre değişir; işlem öncesi noter makbuzuyla teyit edilir.</li>
            <li>• Noter takip bedeli, belgeyi notere götürme, takip etme ve teslim alma hizmetidir.</li>
            <li>• Apostil şerhi valilik/kaymakamlıkça düzenlenir; devlet apostil bedeli ayrı alınmaz.</li>
            <li>• Apostil takip bedeli, başvuru, takip ve teslim hizmetidir.</li>
            <li>• Acil teslimde +%30-%50 ek ücret uygulanır; kapasiteye bağlıdır.</li>
            <li>• Kargo bedeli gerçek gönderim bedelidir; şehir ve teslim şekline göre değişir.</li>
            <li className="font-medium text-foreground">• Kurum kabulü veya vize sonucu garanti edilmez; belgenin kullanılacağı kurumun güncel şartlarını ayrıca kontrol edin.</li>
          </ul>
        </div>

        {/* Fiyat Nasıl Belirlenir */}
        <div className="mt-10 bg-card border border-border rounded-lg p-6">
          <h3 className="font-bold text-foreground mb-4 text-lg">Fiyat Nasıl Belirlenir?</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-foreground mb-1">Belgeyi incelerim</h4>
              <p className="text-sm text-muted-foreground">Belge türü, dil yönü, sayfa sayısı, yoğunluk ve formatı kontrol ederim. Hangi onaya ihtiyaç duyduğunu söylerim.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Kalemleri ayrı gösteririm</h4>
              <p className="text-sm text-muted-foreground">Yeminli tercüme bedeli, noter bedeli (gerçek), noter işlem/takip, apostil işlem/takip ve kargo ayrı kalemler olarak teklif edilir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Onay sonrası üretime başlarım</h4>
              <p className="text-sm text-muted-foreground">Teklifi onayladığınızda ödeme bilgileri gönderilir. Ödeme doğrulanınca çeviri üretime alınır.</p>
            </div>
          </div>
        </div>

        {/* SSS */}
        <div className="mt-10 bg-secondary/30 rounded-lg p-6">
          <h3 className="font-bold text-foreground mb-4 text-lg">Sıkça Sorulan Sorular</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-foreground mb-1">Yeminli tercüme nedir?</h4>
              <p className="text-sm text-muted-foreground">Noter yeminli tercüman tarafından yapılan, imzalı ve kaşeli resmi çeviridir. Pasaport, diploma, adli sicil gibi belgeler için gereklidir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Noter bedeli neden sabit değil?</h4>
              <p className="text-sm text-muted-foreground">Noter bedeli belge türüne, sayfa sayısına ve noter uygulamasına göre değişir. İşlem öncesi noter makbuzuyla gerçek bedel teyit edilir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Apostil ne demek?</h4>
              <p className="text-sm text-muted-foreground">Apostil, belgenizin yabancı bir ülkede kullanılabilmesi için valilik/kaymakamlıkça eklenen uluslararası tasdik şerhidir. Devlet apostil bedeli ayrı alınmaz; başvuru ve takip hizmeti için işlem/takip bedeli alınır.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Kargo ile teslimat var mı?</h4>
              <p className="text-sm text-muted-foreground">Evet, Türkiye'nin her yerine kargo ile fiziksel teslimat yapılır. Dijital teslimat (PDF) e-posta veya WhatsApp ile de mümkündür. Kargo bedeli gerçek gönderim bedelidir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Yeminli tercüme fiyatları ne kadar?</h4>
              <p className="text-sm text-muted-foreground">Yeminli tercüme sayfa başı 450 TL'den başlar. Pasaport, diploma, transkript, adli sicil gibi standart belgelerde fiyat sayfa sayısına göre belirlenir. Net fiyat için belgenizi WhatsApp'tan göndermeniz yeterli.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Transkript çeviri ücreti ne kadar?</h4>
              <p className="text-sm text-muted-foreground">Transkript çevirisi sayfa başı 450 TL'den başlar. Yurt dışı üniversite başvuruları için yeminli tercüman tarafından çevrilir, imzalanır ve kaşelenir. Çok sayfalı transkriptlerde toplu indirim uygulanabilir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Akademik çeviri ücretleri nasıl hesaplanır?</h4>
              <p className="text-sm text-muted-foreground">Tez, makale ve bildiri çevirisi sayfa başı 450 TL'den başlar. Akademik terminoloji, APA/MLA formatı ve kaynakça düzenlemesi dahildir. Uzun belgelerde (tez gibi) toplu fiyat teklifi verilir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Noter onaylı çeviri ücreti ne kadar?</h4>
              <p className="text-sm text-muted-foreground">Noter onaylı çeviride yeminli tercüme bedeli (sayfa başı 450 TL) + noter tasdik bedeli alınır. Noter bedeli belge türüne ve sayfa sayısına göre değişir; işlem öncesi noter makbuzuyla gerçek bedel teyit edilir.</p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">Belge tercümesi fiyatları neye göre değişir?</h4>
              <p className="text-sm text-muted-foreground">Belge türü, dil yönü, sayfa sayısı, metin yoğunluğu ve istenen onay türü (yeminli, noter, apostil) fiyatı belirler. Standart resmi belgelerde sayfa başı 450 TL sabit fiyat uygulanır.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <a href="/teklif" className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:bg-primary/90 transition mr-4">
            Belgem İçin Teklif Al
          </a>
          <a
            href="https://wa.me/905386295040?text=Merhaba,%20belgem%20için%20fiyat%20teklifi%20almak%20istiyorum."
            target="_blank"
            rel="nofollow noopener noreferrer"
            onClick={() => track.whatsappClick("pricing_section")}
            className="inline-block px-8 py-4 bg-green-500 text-white rounded-lg font-bold text-lg hover:bg-green-600 transition"
          >
            WhatsApp'tan Sor
          </a>
          <p className="text-sm text-muted-foreground mt-4">
            Sorularınız için: <a href="mailto:info@mazzgord.com" onClick={() => track.emailClick("pricing_section")} className="text-primary hover:underline">info@mazzgord.com</a> · <a href="tel:+905386295040" onClick={() => track.phoneClick("pricing_section")} className="text-primary hover:underline">+90 538 629 50 40</a>
          </p>
        </div>
      </div>
    </div>
  );
}
