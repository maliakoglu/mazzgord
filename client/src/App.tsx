import { lazy, Suspense } from "react";
import { usePageAnalytics } from "@/lib/useAnalytics";
const Toaster = lazy(() => import("@/components/ui/sonner").then(m => ({ default: m.Toaster })));
const TooltipProvider = lazy(() => import("@/components/ui/tooltip").then(m => ({ default: m.TooltipProvider })));
import { blogRegistry } from "@/data/blogRegistry";
const NotFound = lazy(() => import("@/pages/NotFound"));
const Admin = lazy(() => import("@/pages/Admin"));
const TeklifFormu = lazy(() => import("@/pages/TeklifFormu"));
const Odeme = lazy(() => import("@/pages/Odeme"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const About = lazy(() => import("@/pages/About"));
const CookiePolicy = lazy(() => import("@/pages/CookiePolicy"));
const SSS = lazy(() => import("@/pages/SSS"));
const Fiyatlar = lazy(() => import("@/pages/Fiyatlar"));
const SiparisTakip = lazy(() => import("@/pages/SiparisTakip"));
const Degerlendir = lazy(() => import("@/pages/Degerlendir"));
const Iletisim = lazy(() => import("@/pages/Iletisim"));
const Giris = lazy(() => import("@/pages/Giris"));
const Hesabim = lazy(() => import("@/pages/Hesabim"));
const YeminliTercume = lazy(() => import("@/pages/YeminliTercume"));
const TeknikCeviri = lazy(() => import("@/pages/TeknikCeviri"));
const AkademikCeviri = lazy(() => import("@/pages/AkademikCeviri"));
const VizeCeviri = lazy(() => import("@/pages/VizeCeviri"));
const IngilizceTurkceCeviri = lazy(() => import("@/pages/IngilizceTurkceCeviri"));
const PasaportCeviri = lazy(() => import("@/pages/PasaportCeviri"));
const DiplomaCeviri = lazy(() => import("@/pages/DiplomaCeviri"));
const TranskriptCeviri = lazy(() => import("@/pages/TranskriptCeviri"));
const AdliSicilCevirisi = lazy(() => import("@/pages/AdliSicilCevirisi"));
const NufusKayitOrnegiCevirisi = lazy(() => import("@/pages/NufusKayitOrnegiCevirisi"));
const AcilTercume = lazy(() => import("@/pages/AcilTercume"));
const DenizliYeminliTercume = lazy(() => import("@/pages/DenizliYeminliTercume"));
const DenizliNoterOnayliTercume = lazy(() => import("@/pages/DenizliNoterOnayliTercume"));
const DenizliPasaportTercumesi = lazy(() => import("@/pages/DenizliPasaportTercumesi"));
const DenizliDiplomaTercumesi = lazy(() => import("@/pages/DenizliDiplomaTercumesi"));
const DenizliVizeTercumesi = lazy(() => import("@/pages/DenizliVizeTercumesi"));
const DenizliApostilTercume = lazy(() => import("@/pages/DenizliApostilTercume"));
const NoterOnayliTercume = lazy(() => import("@/pages/NoterOnayliTercume"));
const ApostilTercume = lazy(() => import("@/pages/ApostilTercume"));
const Blog = lazy(() => import("@/pages/Blog"));
const ChatWidget = lazy(() => import("@/components/ChatWidget"));
import { Route, Switch, useParams, useLocation } from "wouter";
import Landing from "@/pages/Landing";
import { LanguageProvider } from "@/lib/i18n";
import MobileStickyCTA from "@/components/home/MobileStickyCTA";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CookieConsent from "@/components/CookieConsent";
const Home = lazy(() => import("./pages/Home"));

// Dinamik blog route — registry'den slug'a göre component seç
function BlogRoute() {
  const { slug } = useParams();
  const Component = blogRegistry[slug as keyof typeof blogRegistry];
  if (!Component) return <NotFound />;
  return <Component />;
}

function Router() {
  usePageAnalytics();
  return (
    <LanguageProvider>
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
    <Switch>
      <Route path={"/admin"} component={Admin} />
      <Route path={"/odeme"} component={Odeme} />
      <Route path={"/odeme/sonuc"} component={Odeme} />
      <Route path={"/teklif"} component={TeklifFormu} />
      <Route path={"/en"} component={Landing} />
      <Route path={"/"} component={Landing} />
      <Route path={"/gizlilik"} component={Privacy} />
      <Route path={"/kullanim-kosullari"} component={Terms} />
      <Route path={"/hakkimizda"} component={About} />
      <Route path={"/cerez-politikasi"} component={CookiePolicy} />
      <Route path={"/sss"} component={SSS} />
      <Route path={"/fiyatlar"} component={Fiyatlar} />
      <Route path={"/siparis"} component={SiparisTakip} />
      <Route path={"/degerlendir"} component={Degerlendir} />
      <Route path={"/iletisim"} component={Iletisim} />
      <Route path={"/giris"} component={Giris} />
      <Route path={"/hesabim"} component={Hesabim} />
      <Route path={"/yeminli-tercume"} component={YeminliTercume} />
      <Route path={"/teknik-ceviri"} component={TeknikCeviri} />
      <Route path={"/akademik-ceviri"} component={AkademikCeviri} />
      <Route path={"/vize-ceviri"} component={VizeCeviri} />
      <Route path={"/ingilizce-turkce-ceviri"} component={IngilizceTurkceCeviri} />
      <Route path={"/pasaport-ceviri"} component={PasaportCeviri} />
      <Route path={"/diploma-ceviri"} component={DiplomaCeviri} />
      <Route path={"/transkript-ceviri"} component={TranskriptCeviri} />
      <Route path={"/adli-sicil-cevirisi"} component={AdliSicilCevirisi} />
      <Route path={"/nufus-kayit-ornegi-cevirisi"} component={NufusKayitOrnegiCevirisi} />
      <Route path={"/acil-tercume"} component={AcilTercume} />
      <Route path={"/denizli-yeminli-tercume"} component={DenizliYeminliTercume} />
      <Route path={"/denizli-noter-onayli-tercume"} component={DenizliNoterOnayliTercume} />
      <Route path={"/denizli-pasaport-tercumesi"} component={DenizliPasaportTercumesi} />
      <Route path={"/denizli-diploma-tercumesi"} component={DenizliDiplomaTercumesi} />
      <Route path={"/denizli-vize-tercumesi"} component={DenizliVizeTercumesi} />
      <Route path={"/denizli-apostil-tercume"} component={DenizliApostilTercume} />
      <Route path={"/noter-onayli-tercume"} component={NoterOnayliTercume} />
      <Route path={"/apostil-tercume"} component={ApostilTercume} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:slug"} component={BlogRoute} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
    </LanguageProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <a href="#main-content" className="skip-link">Ana içeriğe geç</a>
        <TooltipProvider>
            <Toaster />
            <main id="main-content"><Router /></main>
            <Suspense fallback={null}><ChatWidget /></Suspense>
            <MobileStickyCTA />
            <CookieConsent />
          </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
