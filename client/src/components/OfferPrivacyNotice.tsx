export default function OfferPrivacyNotice() {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
      <p>
        Formda paylaştığınız iletişim ve teklif bilgileri, talebinizi değerlendirmek ve size yanıt vermek için işlenir.
        Yüklediğiniz kaynak ve teslim dosyaları için 90 günlük saklama süresi uygulanır. Veri sorumlusu, hizmet
        sağlayıcıları, diğer saklama bilgileri ve KVKK kapsamındaki haklar için{" "}
        <a href="/gizlilik" className="font-medium text-primary underline underline-offset-2">
          Gizlilik Politikası sayfasını
        </a>
        {" "}inceleyebilirsiniz.
      </p>
    </div>
  );
}
