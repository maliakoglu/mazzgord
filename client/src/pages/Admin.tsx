import { useState, useEffect } from "react";
import { Shield, Mail, FileText, Download, LogOut, RefreshCw, Inbox, ClipboardList, CreditCard, CheckCircle2, Eye, X, TrendingUp, Clock, AlertTriangle, DollarSign, Users, Languages, Package, Star } from "lucide-react";
import { toast } from "sonner";
import AdminServices from "@/components/admin/AdminServices";

// Admin token — backend /api/admin/login'den alınır, sessionStorage'da saklanır

interface Message {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
}

interface Quote {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  source_language: string;
  target_language: string;
  document_type: string | null;
  page_count: number | null;
  notes: string | null;
  file_key: string | null;
  status: string;
  created_at: string;
  service_type?: string | null;
  urgency?: string | null;
  delivery_method?: string | null;
  word_count?: number | null;
  yeminli?: number;
  noter_onay?: number;
  order_status?: string | null;
  estimated_price?: number | null;
  translator?: string | null;
  delivery_date?: string | null;
  shipping_address?: string | null;
  shipping_tracking?: string | null;
  offer_status?: string | null;
  offer_note?: string | null;
  delivered_file_key?: string | null;
}

interface Customer {
  email: string;
  name: string;
  phone: string | null;
  total_orders: number;
  lang_variety: number;
  first_order: string;
  last_order: string;
  total_spent: number;
  lang_pairs: string | null;
  customer_id: number | null;
  has_account: boolean;
  account_created_at: string | null;
  tracking_stage?: string;
  tracking_priority?: string;
  next_follow_up_at?: string | null;
  tracking_source?: string | null;
}

interface CustomerTracking {
  email: string;
  name: string | null;
  phone: string | null;
  stage: string;
  priority: string;
  source: string | null;
  assigned_to: string | null;
  last_contact_at: string | null;
  next_follow_up_at: string | null;
  created_at?: string;
  updated_at?: string;
}

interface CustomerTrackingNote {
  id: number;
  email: string;
  note: string;
  created_by: string;
  created_at: string;
}

interface ActivityItem {
  type: string;
  id: number;
  date: string;
  label: string;
  status?: string;
}

interface CustomerDetail {
  customer: { id: number; email: string; name: string; phone: string; created_at: string } | null;
  tracking: CustomerTracking;
  trackingNotes: CustomerTrackingNote[];
  quotes: Quote[];
  payments: Payment[];
  messages: Message[];
  reviews: Review[];
  orderMessages: Array<{ id: number; quote_id: number; sender: string; message: string; created_at: string }>;
  activity: ActivityItem[];
}

interface UnmatchedMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  created_at: string;
}

interface DashboardData {
  todayQuotes: number;
  pendingQuotes: number;
  urgentQuotes: number;
  todayRevenue: number;
  monthRevenue: number;
  totalQuotes: number;
  totalPaid: number;
  topLanguages: Array<{ pair: string; count: number }>;
  recentCustomers: Array<{ name: string; email: string; created_at: string }>;
}

const ORDER_STATUSES = [
  { value: "pending", label: "Yeni Talep", color: "bg-yellow-100 text-yellow-800" },
  { value: "contacted", label: "İletişime Geçildi", color: "bg-blue-100 text-blue-800" },
  { value: "needs_info", label: "Bilgi/Belge Eksik", color: "bg-amber-100 text-amber-800" },
  { value: "qualified", label: "Teklif için Hazır", color: "bg-cyan-100 text-cyan-800" },
  { value: "quote_sent", label: "Teklif Gönderildi", color: "bg-sky-100 text-sky-800" },
  { value: "follow_up", label: "Takip Gerekli", color: "bg-orange-100 text-orange-800" },
  { value: "won", label: "İş Onaylandı", color: "bg-indigo-100 text-indigo-800" },
  { value: "payment_pending", label: "Ödeme Bekleniyor", color: "bg-orange-100 text-orange-800" },
  { value: "paid", label: "Ödeme Alındı", color: "bg-green-100 text-green-800" },
  { value: "in_progress", label: "Çeviri Yapılıyor", color: "bg-indigo-100 text-indigo-800" },
  { value: "reviewing", label: "İnceleniyor", color: "bg-blue-100 text-blue-800" },
  { value: "translating", label: "Çeviriye Başlandı", color: "bg-indigo-100 text-indigo-800" },
  { value: "quality_control", label: "Kalite Kontrol", color: "bg-purple-100 text-purple-800" },
  { value: "completed", label: "Tamamlandı", color: "bg-teal-100 text-teal-800" },
  { value: "delivered", label: "Teslim Edildi", color: "bg-emerald-100 text-emerald-800" },
  { value: "repeat_closed", label: "Tekrar İş/Kapandı", color: "bg-gray-100 text-gray-800" },
  { value: "lost", label: "Kaybedildi", color: "bg-red-100 text-red-800" },
  { value: "cancelled", label: "İptal", color: "bg-red-100 text-red-800" },
  { value: "rejected", label: "Reddedildi", color: "bg-gray-200 text-gray-700" },
];

interface Payment {
  id: number;
  quote_id: number | null;
  amount: number;
  description: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  payment_link_id: string;
  status: string;
  iyzico_payment_id: string | null;
  created_at: string;
  paid_at: string | null;
}

interface Order {
  id: number;
  payment_link_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  items_json: string;
  total: number;
  status: string;
  delivery_method: string;
  shipping_address: string | null;
  shipping_tracking: string | null;
  source_language?: string | null;
  target_language?: string | null;
  file_key?: string | null;
  created_at: string;
  items?: any[];
}

interface Review {
  id: number;
  quote_id: number;
  rating: number;
  comment: string | null;
  created_at: string;
  customer_name: string | null;
  customer_email: string | null;
  source_language: string | null;
  target_language: string | null;
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"dashboard" | "messages" | "quotes" | "payments" | "customers" | "services" | "orders" | "reviews">("dashboard");
  const [messages, setMessages] = useState<Message[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentForm, setPaymentForm] = useState({ amount: "", description: "", customer_name: "", customer_email: "", customer_phone: "" });
  const [paymentCatalog, setPaymentCatalog] = useState<Array<{key:string;sku:string;name:string;unit:string;unit_price:number;price_source:string;kind:string}>>([]);
  const [paymentItems, setPaymentItems] = useState<Array<{item_key:string;quantity:number}>>([{item_key:"",quantity:1}]);
  const [paymentFormLoading, setPaymentFormLoading] = useState(false);
  const [refundingId, setRefundingId] = useState<string | null>(null);
  const [createdPaymentUrl, setCreatedPaymentUrl] = useState("");
  const [previewFile, setPreviewFile] = useState<{ url: string; name: string; type: string } | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedCustomerEmail, setSelectedCustomerEmail] = useState<string | null>(null);
  const [customerDetail, setCustomerDetail] = useState<CustomerDetail | null>(null);
  const [customerDetailLoading, setCustomerDetailLoading] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [unmatchedMessages, setUnmatchedMessages] = useState<UnmatchedMessage[]>([]);
  const [customerDetailTab, setCustomerDetailTab] = useState<"summary" | "tracking" | "activity" | "messages" | "quotes" | "payments">("summary");
  const [trackingForm, setTrackingForm] = useState({ name: "", phone: "", stage: "new", priority: "normal", source: "", assigned_to: "", next_follow_up_at: "" });
  const [trackingNote, setTrackingNote] = useState("");
  const [trackingSaving, setTrackingSaving] = useState(false);
  const [showNewTracking, setShowNewTracking] = useState(false);
  const [newTrackingForm, setNewTrackingForm] = useState({ name: "", email: "", phone: "" });
  const [newTrackingSaving, setNewTrackingSaving] = useState(false);
  const [deliveringOrderId, setDeliveringOrderId] = useState<string | null>(null);
  const [deliverForm, setDeliverForm] = useState<{ tracking_number: string; delivery_note: string; file: File | null }>({ tracking_number: "", delivery_note: "", file: null });
  const [deliverLoading, setDeliverLoading] = useState(false);
  const [deliveringQuoteId, setDeliveringQuoteId] = useState<number | null>(null);
  const [quoteDeliverForm, setQuoteDeliverForm] = useState<{ tracking_number: string; delivery_note: string; file: File | null }>({ tracking_number: "", delivery_note: "", file: null });
  const [quoteDeliverLoading, setQuoteDeliverLoading] = useState(false);
  const [editingQuoteId, setEditingQuoteId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ order_status: "", estimated_price: "", translator: "", delivery_date: "" });
  const [offerForm, setOfferForm] = useState<{ quoteId: number | null; price: string; deliveryDays: string; note: string }>({ quoteId: null, price: "", deliveryDays: "", note: "" });
  const [offerLoading, setOfferLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("mazzgord_admin");
    if (saved) {
      setAdminToken(saved);
      setAuthed(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        setAdminToken(data.token);
        setAuthed(true);
        sessionStorage.setItem("mazzgord_admin", data.token);
      } else {
        setError("Hatalı şifre");
      }
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setAdminToken("");
    sessionStorage.removeItem("mazzgord_admin");
    setPassword("");
  };

  const handleRefund = async (paymentLinkId: string) => {
    if (!confirm("Bu ödemeyi iade etmek istediğinize emin misiniz?")) return;
    setRefundingId(paymentLinkId);
    try {
      const res = await fetch("/api/payment/refund", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${adminToken}` },
        body: JSON.stringify({ payment_link_id: paymentLinkId }),
      });
      const data = await res.json();
      if (data.success) {
        setPayments(payments.map(p => p.payment_link_id === paymentLinkId ? { ...p, status: "refunded" } : p));
        toast.success("Ödeme iade edildi");
      } else {
        toast.error(data.error || "İade işlemi başarısız");
      }
    } catch {
      toast.error("Sunucu hatası");
    } finally {
      setRefundingId(null);
    }
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentFormLoading(true);
    setCreatedPaymentUrl("");
    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          ...(paymentItems.some(i => i.item_key) ? { items: paymentItems.filter(i => i.item_key).map(i => ({ item_key: i.item_key, quantity: i.quantity })) } : { amount: parseFloat(paymentForm.amount), description: paymentForm.description || "Çeviri Hizmeti" }),
          customer_name: paymentForm.customer_name,
          customer_email: paymentForm.customer_email,
          customer_phone: paymentForm.customer_phone || null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setCreatedPaymentUrl(data.payment_url);
        setPaymentForm({ amount: "", description: "", customer_name: "", customer_email: "", customer_phone: "" });
        setPaymentItems([{item_key:"",quantity:1}]);
        fetchData();
      } else {
        alert("Hata: " + (data.error || "Ödeme oluşturulamadı"));
      }
    } catch (err) {
      alert("Bağlantı hatası");
    }
    setPaymentFormLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Ödeme linki kopyalandı!");
  };

  const createPaymentFromQuote = (q: Quote) => {
    const descParts = [
      q.source_language && q.target_language ? `${q.source_language}→${q.target_language}` : "",
      q.document_type || "",
    ].filter(Boolean).join(" — ");
    setPaymentForm({
      amount: "",
      description: descParts || "Çeviri Hizmeti",
      customer_name: q.name,
      customer_email: q.email,
      customer_phone: q.phone || "",
    });
    setShowPaymentModal(true);
    setCreatedPaymentUrl("");
    setTab("payments");
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${adminToken}` };
      const [msgRes, quoteRes, payRes, dashRes, custRes, ordRes, revRes, unmatchedRes] = await Promise.all([
        fetch("/api/messages", { headers }),
        fetch("/api/quotes", { headers }),
        fetch("/api/payments", { headers }),
        fetch("/api/dashboard", { headers }),
        fetch("/api/customers", { headers }),
        fetch("/api/orders", { headers }),
        fetch("/api/admin/reviews", { headers }),
        fetch("/api/customers/unmatched", { headers }),
      ]);
      if (msgRes.ok) {
        const msgData = await msgRes.json();
        setMessages(msgData.data || []);
      }
      if (quoteRes.ok) {
        const quoteData = await quoteRes.json();
        setQuotes(quoteData.data || []);
      }
      if (payRes.ok) {
        const payData = await payRes.json();
        setPayments(payData.data || []);
      }
      if (dashRes.ok) {
        const dashData = await dashRes.json();
        setDashboard(dashData.data || null);
      }
      if (custRes.ok) {
        const custData = await custRes.json();
        setCustomers(custData.data || []);
      }
      if (ordRes.ok) {
        const ordData = await ordRes.json();
        setOrders(ordData.data || []);
      }
      if (revRes.ok) {
        const revData = await revRes.json();
        setReviews(revData.data || []);
      }
      if (unmatchedRes.ok) {
        const unmatchedData = await unmatchedRes.json();
        setUnmatchedMessages(unmatchedData.data || []);
      }
    } catch (err) {
      console.error("Veri çekme hatası:", err);
    }
    setLoading(false);
  };

  const fetchCustomerDetail = async (email: string) => {
    setCustomerDetailLoading(true);
    try {
      const res = await fetch(`/api/customer-detail?email=${encodeURIComponent(email)}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCustomerDetail(data.data);
        const tracking = data.data.tracking || {};
        setTrackingForm({
          name: tracking.name || data.data.customer?.name || data.data.quotes?.[0]?.name || "",
          phone: tracking.phone || data.data.customer?.phone || data.data.quotes?.[0]?.phone || "",
          stage: tracking.stage || "new",
          priority: tracking.priority || "normal",
          source: tracking.source || "",
          assigned_to: tracking.assigned_to || "",
          next_follow_up_at: tracking.next_follow_up_at ? String(tracking.next_follow_up_at).slice(0, 10) : "",
        });
        setTrackingNote("");
        setCustomerDetailTab("summary");
      }
    } catch (err) {
      console.error("Müşteri detayı yüklenemedi:", err);
    } finally {
      setCustomerDetailLoading(false);
    }
  };

  const saveCustomerTracking = async () => {
    if (!selectedCustomerEmail) return;
    setTrackingSaving(true);
    try {
      const res = await fetch("/api/customer-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ email: selectedCustomerEmail, ...trackingForm, note: trackingNote }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Takip kaydı kaydedilemedi");
      setCustomerDetail((current) => current ? { ...current, tracking: data.data.tracking, trackingNotes: data.data.trackingNotes } : current);
      setTrackingNote("");
      setCustomers((current) => current.map((c) => c.email.toLowerCase() === selectedCustomerEmail.toLowerCase()
        ? { ...c, name: trackingForm.name || c.name, phone: trackingForm.phone || c.phone, tracking_stage: trackingForm.stage, tracking_priority: trackingForm.priority, next_follow_up_at: data.data.tracking.next_follow_up_at, tracking_source: trackingForm.source || null }
        : c));
      toast.success("Müşteri takip bilgileri kaydedildi");
    } catch (err: any) {
      toast.error(err.message || "Takip kaydı kaydedilemedi");
    } finally {
      setTrackingSaving(false);
    }
  };

  const createTrackedCustomer = async () => {
    if (!newTrackingForm.name.trim() || !newTrackingForm.email.trim()) {
      toast.error("Ad ve e-posta zorunludur");
      return;
    }
    setNewTrackingSaving(true);
    try {
      const res = await fetch("/api/customer-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ ...newTrackingForm, stage: "new", priority: "normal", source: "manual" }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Müşteri kaydı oluşturulamadı");
      const email = newTrackingForm.email.trim().toLowerCase();
      setShowNewTracking(false);
      setNewTrackingForm({ name: "", email: "", phone: "" });
      toast.success("Müşteri takip kaydı oluşturuldu");
      await fetchData();
      openCustomerDetail(email);
    } catch (err: any) {
      toast.error(err.message || "Müşteri kaydı oluşturulamadı");
    } finally {
      setNewTrackingSaving(false);
    }
  };

  const openCustomerDetail = (email: string) => {
    setSelectedCustomerEmail(email);
    fetchCustomerDetail(email);
    setTab("customers");
  };

  const updateQuoteStatus = async (quoteId: number) => {
    try {
      const res = await fetch(`/api/quote/${quoteId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          status: editForm.order_status,
          estimated_price: editForm.estimated_price ? parseFloat(editForm.estimated_price) : null,
          translator: editForm.translator || null,
          delivery_date: editForm.delivery_date || null,
        }),
      });
      if (res.ok) {
        setEditingQuoteId(null);
        fetchData();
      }
    } catch (err) {
      console.error("Durum güncelleme hatası:", err);
    }
  };

  const sendOffer = async () => {
    if (!offerForm.quoteId || !offerForm.price) return;
    setOfferLoading(true);
    try {
      const today = new Date();
      const deliveryDate = new Date(today);
      deliveryDate.setDate(today.getDate() + (parseInt(offerForm.deliveryDays) || 3));
      const res = await fetch(`/api/quote/${offerForm.quoteId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          offer_status: "offered",
          offer_note: offerForm.note || null,
          estimated_price: parseFloat(offerForm.price),
          delivery_date: deliveryDate.toISOString().split("T")[0],
        }),
      });
      if (res.ok) {
        setOfferForm({ quoteId: null, price: "", deliveryDays: "", note: "" });
        fetchData();
      } else {
        alert("Teklif gönderilemedi");
      }
    } catch {
      alert("Bağlantı hatası");
    }
    setOfferLoading(false);
  };

  const startSendOffer = (q: Quote) => {
    setOfferForm({ quoteId: q.id, price: q.estimated_price?.toString() || "", deliveryDays: "", note: q.offer_note || "" });
  };

  const startEditQuote = (q: Quote) => {
    setEditingQuoteId(q.id);
    setEditForm({
      order_status: q.order_status || q.status || "pending",
      estimated_price: q.estimated_price?.toString() || "",
      translator: q.translator || "",
      delivery_date: q.delivery_date || "",
    });
  };

  const getStatusLabel = (status: string) => {
    const s = ORDER_STATUSES.find(o => o.value === status);
    return s ? s.label : status;
  };

  const getStatusColor = (status: string) => {
    const s = ORDER_STATUSES.find(o => o.value === status);
    return s ? s.color : "bg-gray-100 text-gray-800";
  };

  useEffect(() => {
    if (authed) {
      fetchData();
      fetch("/api/admin/payment-catalog", { headers: { Authorization: `Bearer ${adminToken}` } }).then(r => r.json()).then(d => { if (d.success) setPaymentCatalog(d.data || []); }).catch(() => {});
    }
  }, [authed]);

  const downloadFile = async (fileKey: string) => {
    try {
      const key = fileKey.replace("uploads/", "");
      const res = await fetch(`/api/files/${key}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = key.split("-").slice(1).join("-") || key;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error("İndirme hatası:", err);
    }
  };

  const viewFile = async (fileKey: string) => {
    try {
      const key = fileKey.replace("uploads/", "");
      const res = await fetch(`/api/files/${key}`, {
        headers: { Authorization: `Bearer ${adminToken}`, "X-View-Mode": "inline" },
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const fileName = fileKey.split("/").pop() || key;
        const ext = fileName.split(".").pop()?.toLowerCase() || "";
        setPreviewFile({ url, name: fileName, type: ext });
      }
    } catch (err) {
      console.error("Görüntüleme hatası:", err);
    }
  };

  const closePreview = () => {
    if (previewFile) {
      URL.revokeObjectURL(previewFile.url);
    }
    setPreviewFile(null);
  };

  const deliverOrder = async (linkId: string) => {
    setDeliverLoading(true);
    try {
      const formData = new FormData();
      formData.append("tracking_number", deliverForm.tracking_number || "");
      formData.append("delivery_note", deliverForm.delivery_note || "");
      if (deliverForm.file) formData.append("file", deliverForm.file);
      const res = await fetch(`/api/orders/${linkId}/deliver`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setDeliveringOrderId(null);
        setDeliverForm({ tracking_number: "", delivery_note: "", file: null });
        fetchData();
      } else {
        alert("Hata: " + (data.error || "Teslim edilemedi"));
      }
    } catch {
      alert("Bağlantı hatası");
    }
    setDeliverLoading(false);
  };

  const startDeliverOrder = (linkId: string, deliveryMethod: string) => {
    setDeliveringOrderId(linkId);
    setDeliverForm({
      tracking_number: "",
      delivery_note: deliveryMethod === "digital"
        ? "Çeviri belgeleri e-posta ve WhatsApp ile gönderilecektir."
        : "",
      file: null,
    });
  };

  const deliverQuote = async (quoteId: number) => {
    setQuoteDeliverLoading(true);
    try {
      const formData = new FormData();
      formData.append("tracking_number", quoteDeliverForm.tracking_number || "");
      formData.append("delivery_note", quoteDeliverForm.delivery_note || "");
      if (quoteDeliverForm.file) formData.append("file", quoteDeliverForm.file);
      const res = await fetch(`/api/quote/${quoteId}/deliver`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setDeliveringQuoteId(null);
        setQuoteDeliverForm({ tracking_number: "", delivery_note: "", file: null });
        fetchData();
      } else {
        alert("Hata: " + (data.error || "Teslim edilemedi"));
      }
    } catch {
      alert("Bağlantı hatası");
    }
    setQuoteDeliverLoading(false);
  };

  const startDeliverQuote = (quoteId: number, deliveryMethod: string | null | undefined) => {
    setDeliveringQuoteId(quoteId);
    setQuoteDeliverForm({
      tracking_number: "",
      delivery_note: deliveryMethod !== "shipping"
        ? "Çeviri belgeleri e-posta ve WhatsApp ile gönderilecektir."
        : "",
      file: null,
    });
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground mt-2">Mazzgord Yönetim Girişi</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Şifre</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                placeholder="Admin şifresi"
                required
                autoFocus
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
            >
              Giriş Yap
            </button>
          </form>
          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition">← Ana Sayfaya Dön</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Admin Panel</h1>
            <span className="text-sm text-muted-foreground hidden md:inline">| Mazzgord</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={fetchData} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition">
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden md:inline">Yenile</span>
            </button>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition">
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setTab("dashboard")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${tab === "dashboard" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <TrendingUp className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => setTab("messages")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${tab === "messages" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <Mail className="w-4 h-4" />
            Mesajlar ({messages.length})
          </button>
          <button
            onClick={() => setTab("customers")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${tab === "customers" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <Users className="w-4 h-4" />
            Müşteriler ({customers.length})
          </button>
          <button
            onClick={() => setTab("quotes")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${tab === "quotes" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <ClipboardList className="w-4 h-4" />
            Teklifler ({quotes.length})
          </button>
          <button
            onClick={() => setTab("payments")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${tab === "payments" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <CreditCard className="w-4 h-4" />
            Ödemeler ({payments.length})
          </button>
          <button
            onClick={() => setTab("services")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${tab === "services" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <Package className="w-4 h-4" />
            Hizmetler
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${tab === "orders" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <FileText className="w-4 h-4" />
            Siparişler ({orders.length})
          </button>
          <button
            onClick={() => setTab("reviews")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${tab === "reviews" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
          >
            <Star className="w-4 h-4" />
            Değerlendirmeler ({reviews.length})
          </button>
        </div>

        {tab === "dashboard" && dashboard && (
          <div className="space-y-6">
            {/* Stat kartları */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ClipboardList className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-muted-foreground">Bugünkü Sipariş</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.todayQuotes}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm text-muted-foreground">Bekleyen İş</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.pendingQuotes}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-muted-foreground">Acil İşler</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.urgentQuotes}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-muted-foreground">Bugünkü Kazanç</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.todayRevenue.toFixed(2)} ₺</p>
              </div>
            </div>

            {/* İkinci satır */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-muted-foreground">Bu Ay Kazanç</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.monthRevenue.toFixed(2)} ₺</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ClipboardList className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm text-muted-foreground">Toplam Sipariş</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.totalQuotes}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm text-muted-foreground">Tamamlanan Ödeme</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{dashboard.totalPaid}</p>
              </div>
            </div>

            {/* En çok çevrilen diller */}
            {dashboard.topLanguages.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Languages className="w-5 h-5 text-primary" />
                  En Çok Çeviri Yapılan Diller
                </h3>
                <div className="space-y-3">
                  {dashboard.topLanguages.map((lang, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-foreground">{lang.pair}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-secondary rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full"
                            style={{ width: `${(lang.count / dashboard.topLanguages[0].count) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground font-medium w-8">{lang.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Son müşteriler */}
            {dashboard.recentCustomers.length > 0 && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Son Müşteriler
                </h3>
                <div className="space-y-3">
                  {dashboard.recentCustomers.map((c, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-foreground">{c.name}</p>
                        <p className="text-sm text-muted-foreground">{c.email}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(c.created_at + "Z").toLocaleDateString("tr-TR")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "dashboard" && !dashboard && (
          <div className="text-center py-20 text-muted-foreground">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Dashboard yükleniyor...</p>
          </div>
        )}

        {tab === "customers" && (
          <div className="space-y-4">
            {selectedCustomerEmail ? (
              <div>
                <button
                  onClick={() => setSelectedCustomerEmail(null)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
                >
                  ← Müşteri Listesine Dön
                </button>
                {customerDetailLoading ? (
                  <div className="text-center py-20 text-muted-foreground">
                    <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin" />
                    <p>Yükleniyor...</p>
                  </div>
                ) : customerDetail ? (
                  <div className="space-y-4">
                    <div className="bg-card border border-border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h2 className="text-xl font-bold text-foreground">
                            {customerDetail.customer?.name || customerDetail.quotes[0]?.name || "İsimsiz Müşteri"}
                          </h2>
                          <p className="text-sm text-muted-foreground">{selectedCustomerEmail}</p>
                          {customerDetail.customer?.phone && (
                            <p className="text-sm text-muted-foreground">📞 {customerDetail.customer.phone}</p>
                          )}
                          {customerDetail.customer && (
                            <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                              ✓ Kayıtlı Hesap
                            </span>
                          )}
                        </div>
                        <div className="text-right space-y-1">
                          <div>
                            <span className="text-xs text-muted-foreground">Teklif</span>
                            <p className="text-lg font-bold text-foreground">{customerDetail.quotes.length}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Ödeme</span>
                            <p className="text-lg font-bold text-foreground">{customerDetail.payments.length}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap border-b border-border pb-2">
                      {[
                        { key: "summary", label: "Özet" },
                        { key: "tracking", label: "Takip & Notlar" },
                        { key: "activity", label: "Aktivite" },
                        { key: "messages", label: `Mesajlar (${customerDetail.messages.length})` },
                        { key: "quotes", label: `Teklifler (${customerDetail.quotes.length})` },
                        { key: "payments", label: `Ödemeler (${customerDetail.payments.length})` },
                      ].map((t) => (
                        <button
                          key={t.key}
                          onClick={() => setCustomerDetailTab(t.key as any)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                            customerDetailTab === t.key
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-foreground hover:bg-secondary/80"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {customerDetailTab === "summary" && (
                      <div className="space-y-3">
                        {customerDetail.customer && (
                          <div className="bg-card border border-border rounded-lg p-4">
                            <h3 className="font-semibold text-foreground mb-2">Hesap Bilgileri</h3>
                            <p className="text-sm text-muted-foreground">
                              Kayıt Tarihi: {new Date(customerDetail.customer.created_at + "Z").toLocaleDateString("tr-TR")}
                            </p>
                          </div>
                        )}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div className="bg-card border border-border rounded-lg p-4">
                            <span className="text-xs text-muted-foreground">Toplam Teklif</span>
                            <p className="text-xl font-bold text-foreground">{customerDetail.quotes.length}</p>
                          </div>
                          <div className="bg-card border border-border rounded-lg p-4">
                            <span className="text-xs text-muted-foreground">Toplam Ödeme</span>
                            <p className="text-xl font-bold text-foreground">{customerDetail.payments.length}</p>
                          </div>
                          <div className="bg-card border border-border rounded-lg p-4">
                            <span className="text-xs text-muted-foreground">Mesajlar</span>
                            <p className="text-xl font-bold text-foreground">{customerDetail.messages.length}</p>
                          </div>
                          <div className="bg-card border border-border rounded-lg p-4">
                            <span className="text-xs text-muted-foreground">Değerlendirmeler</span>
                            <p className="text-xl font-bold text-foreground">{customerDetail.reviews.length}</p>
                          </div>
                        </div>
                        {customerDetail.quotes.length > 0 && (
                          <div className="bg-card border border-border rounded-lg p-4">
                            <h3 className="font-semibold text-foreground mb-2">Dil Çiftleri</h3>
                            <div className="flex flex-wrap gap-2">
                              {[...new Set(customerDetail.quotes.map(q => `${q.source_language} → ${q.target_language}`))].map((pair, i) => (
                                <span key={i} className="px-2 py-1 text-xs bg-secondary rounded">{pair}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {customerDetailTab === "tracking" && (
                      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
                        <div className="bg-card border border-border rounded-lg p-5 space-y-4">
                          <div>
                            <h3 className="font-semibold text-foreground">Müşteri takip kartı</h3>
                            <p className="text-xs text-muted-foreground mt-1">Durum, öncelik ve bir sonraki iletişim tarihini kaydedin.</p>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <label className="text-sm">Ad Soyad
                              <input value={trackingForm.name} onChange={(e) => setTrackingForm({ ...trackingForm, name: e.target.value })} maxLength={160} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" />
                            </label>
                            <label className="text-sm">Telefon
                              <input value={trackingForm.phone} onChange={(e) => setTrackingForm({ ...trackingForm, phone: e.target.value })} maxLength={60} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" />
                            </label>
                            <label className="text-sm">Takip aşaması
                              <select value={trackingForm.stage} onChange={(e) => setTrackingForm({ ...trackingForm, stage: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2">
                                <option value="new">Yeni müşteri</option><option value="contacted">İletişime geçildi</option><option value="quote_sent">Teklif gönderildi</option><option value="waiting_reply">Yanıt bekleniyor</option><option value="follow_up">Takip gerekli</option><option value="won">İş alındı</option><option value="lost">Kaybedildi / kapandı</option>
                              </select>
                            </label>
                            <label className="text-sm">Öncelik
                              <select value={trackingForm.priority} onChange={(e) => setTrackingForm({ ...trackingForm, priority: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2">
                                <option value="low">Düşük</option><option value="normal">Normal</option><option value="high">Yüksek</option><option value="urgent">Acil</option>
                              </select>
                            </label>
                            <label className="text-sm">Müşteri kaynağı
                              <select value={trackingForm.source} onChange={(e) => setTrackingForm({ ...trackingForm, source: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2">
                                <option value="">Belirtilmedi</option><option value="website">Web sitesi</option><option value="referral">Tavsiye</option><option value="repeat">Tekrar müşteri</option><option value="social">Sosyal medya</option><option value="manual">Manuel kayıt</option><option value="other">Diğer</option>
                              </select>
                            </label>
                            <label className="text-sm">Sorumlu kişi
                              <input value={trackingForm.assigned_to} onChange={(e) => setTrackingForm({ ...trackingForm, assigned_to: e.target.value })} maxLength={120} placeholder="Örn. Mehmet" className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" />
                            </label>
                            <label className="text-sm sm:col-span-2">Bir sonraki takip tarihi
                              <input type="date" value={trackingForm.next_follow_up_at} onChange={(e) => setTrackingForm({ ...trackingForm, next_follow_up_at: e.target.value })} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" />
                            </label>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Son görüşme: {customerDetail.tracking?.last_contact_at ? new Date(customerDetail.tracking.last_contact_at).toLocaleString("tr-TR") : "Henüz kaydedilmedi"}
                          </div>
                          <label className="block text-sm">Görüşme notu / yapılacak iş
                            <textarea value={trackingNote} onChange={(e) => setTrackingNote(e.target.value)} maxLength={2000} rows={4} placeholder="Görüşme özeti, müşteriden beklenen belge veya sonraki adım..." className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2" />
                          </label>
                          <button onClick={saveCustomerTracking} disabled={trackingSaving} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50">
                            {trackingSaving ? "Kaydediliyor..." : "Takip bilgilerini kaydet"}
                          </button>
                        </div>
                        <div className="bg-card border border-border rounded-lg p-5">
                          <h3 className="font-semibold text-foreground mb-3">Görüşme geçmişi</h3>
                          {customerDetail.trackingNotes.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Henüz not yok. İlk notunuzu eklediğinizde tarihçede görünür.</p>
                          ) : (
                            <div className="space-y-3">
                              {customerDetail.trackingNotes.map((item) => (
                                <div key={item.id} className="border-l-2 border-primary/40 pl-3 py-1">
                                  <p className="text-sm whitespace-pre-wrap text-foreground">{item.note}</p>
                                  <p className="text-xs text-muted-foreground mt-1">{new Date(item.created_at + (item.created_at?.endsWith("Z") ? "" : "Z")).toLocaleString("tr-TR")} · {item.created_by}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {customerDetailTab === "activity" && (
                      <div className="space-y-2">
                        {customerDetail.activity.length === 0 ? (
                          <div className="text-center py-12 text-muted-foreground">
                            <Clock className="w-10 h-10 mx-auto mb-3 opacity-50" />
                            <p>Aktivite kaydı yok</p>
                          </div>
                        ) : (
                          customerDetail.activity.map((item, i) => (
                            <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-lg p-3">
                              <div className="mt-1">
                                {item.type === "quote" && <FileText className="w-4 h-4 text-blue-500" />}
                                {item.type === "payment" && <CreditCard className="w-4 h-4 text-green-500" />}
                                {item.type === "message" && <Mail className="w-4 h-4 text-amber-500" />}
                                {item.type === "review" && <Star className="w-4 h-4 text-purple-500" />}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm text-foreground">{item.label}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(item.date + "Z").toLocaleDateString("tr-TR")}
                                  {item.status && ` · ${item.status}`}
                                </p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {customerDetailTab === "messages" && (
                      <div className="space-y-2">
                        {customerDetail.messages.length === 0 ? (
                          <div className="text-center py-12 text-muted-foreground">
                            <Mail className="w-10 h-10 mx-auto mb-3 opacity-50" />
                            <p>Mesaj kaydı yok</p>
                          </div>
                        ) : (
                          customerDetail.messages.map((m) => (
                            <div key={m.id} className="bg-card border border-border rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-sm font-medium text-foreground">{m.subject || "Konu yok"}</span>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(m.created_at + "Z").toLocaleDateString("tr-TR")}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{m.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {customerDetailTab === "quotes" && (
                      <div className="space-y-2">
                        {customerDetail.quotes.length === 0 ? (
                          <div className="text-center py-12 text-muted-foreground">
                            <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
                            <p>Teklif kaydı yok</p>
                          </div>
                        ) : (
                          customerDetail.quotes.map((q) => {
                            const statusInfo = ORDER_STATUSES.find(s => s.value === q.order_status);
                            return (
                              <div key={q.id} className="bg-card border border-border rounded-lg p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <div>
                                    <span className="text-sm font-medium text-foreground">
                                      MZ-{String(q.id).padStart(5, "0")}
                                    </span>
                                    <span className="text-sm text-muted-foreground ml-2">
                                      {q.source_language} → {q.target_language}
                                    </span>
                                  </div>
                                  <span className={`px-2 py-1 text-xs rounded ${statusInfo?.color || "bg-gray-100 text-gray-800"}`}>
                                    {statusInfo?.label || q.order_status || "Bilinmiyor"}
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {new Date(q.created_at + "Z").toLocaleDateString("tr-TR")}
                                  {q.estimated_price ? ` · ${q.estimated_price}₺` : ""}
                                  {q.offer_status ? ` · Teklif: ${q.offer_status}` : ""}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}

                    {customerDetailTab === "payments" && (
                      <div className="space-y-2">
                        {customerDetail.payments.length === 0 ? (
                          <div className="text-center py-12 text-muted-foreground">
                            <CreditCard className="w-10 h-10 mx-auto mb-3 opacity-50" />
                            <p>Ödeme kaydı yok</p>
                          </div>
                        ) : (
                          customerDetail.payments.map((p) => (
                            <div key={p.id} className="bg-card border border-border rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-sm font-medium text-foreground">{p.amount}₺</span>
                                <span className={`px-2 py-1 text-xs rounded ${
                                  p.status === "paid" ? "bg-green-100 text-green-800" :
                                  p.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                                  "bg-red-100 text-red-800"
                                }`}>
                                  {p.status === "paid" ? "Ödendi" : p.status === "pending" ? "Bekliyor" : p.status}
                                </span>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {new Date(p.created_at + "Z").toLocaleDateString("tr-TR")}
                                {p.paid_at ? ` · Ödeme: ${new Date(p.paid_at + "Z").toLocaleDateString("tr-TR")}` : ""}
                                {p.description ? ` · ${p.description}` : ""}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-20 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Müşteri detayı bulunamadı</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><h2 className="text-lg font-semibold text-foreground">Müşteri takibi</h2><p className="text-sm text-muted-foreground">Teklif, sipariş ve manuel takip kayıtları</p></div>
                  <button onClick={() => setShowNewTracking(!showNewTracking)} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">+ Yeni müşteri takibi</button>
                </div>
                {showNewTracking && (
                  <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input value={newTrackingForm.name} onChange={(e) => setNewTrackingForm({ ...newTrackingForm, name: e.target.value })} maxLength={160} placeholder="Ad Soyad *" className="rounded-md border border-border bg-background px-3 py-2" />
                      <input type="email" value={newTrackingForm.email} onChange={(e) => setNewTrackingForm({ ...newTrackingForm, email: e.target.value })} placeholder="E-posta *" className="rounded-md border border-border bg-background px-3 py-2" />
                      <input value={newTrackingForm.phone} onChange={(e) => setNewTrackingForm({ ...newTrackingForm, phone: e.target.value })} maxLength={60} placeholder="Telefon" className="rounded-md border border-border bg-background px-3 py-2" />
                    </div>
                    <button onClick={createTrackedCustomer} disabled={newTrackingSaving} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50">{newTrackingSaving ? "Oluşturuluyor..." : "Takip kaydı oluştur"}</button>
                  </div>
                )}
                <input
                  type="text"
                  placeholder="İsim veya e-posta ara..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />

                {unmatchedMessages.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h3 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Eşleştirilmemiş Mesajlar ({unmatchedMessages.length})
                    </h3>
                    <p className="text-xs text-amber-700 mb-3">
                      Bu mesajlar herhangi bir müşteri hesabıyla eşleşmiyor.
                    </p>
                    <div className="space-y-2">
                      {unmatchedMessages.map((m) => (
                        <div key={m.id} className="bg-white border border-amber-200 rounded p-3 flex justify-between items-center">
                          <div>
                            <span className="text-sm font-medium text-foreground">{m.name}</span>
                            <span className="text-xs text-muted-foreground ml-2">{m.subject || "Konu yok"}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(m.created_at + "Z").toLocaleDateString("tr-TR")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {customers.length === 0 ? (
                  <div className="text-center py-20 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Henüz müşteri yok</p>
                  </div>
                ) : (
                  customers
                    .filter((c) => {
                      if (!customerSearch) return true;
                      const s = customerSearch.toLowerCase();
                      return c.name?.toLowerCase().includes(s) || c.email?.toLowerCase().includes(s);
                    })
                    .map((c) => (
                      <div
                        key={c.email}
                        onClick={() => openCustomerDetail(c.email)}
                        className="bg-card border border-border rounded-lg p-6 cursor-pointer hover:border-primary transition"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-foreground">
                              {c.name}
                              {c.has_account && (
                                <span className="ml-2 inline-block px-1.5 py-0.5 text-xs bg-green-100 text-green-800 rounded">Hesap</span>
                              )}
                            </h3>
                            <p className="text-sm text-muted-foreground">{c.email}</p>
                            {c.phone && <p className="text-sm text-muted-foreground">📞 {c.phone}</p>}
                            <div className="flex flex-wrap gap-2 mt-2">
                              <span className="px-2 py-0.5 rounded-full text-xs bg-secondary text-foreground">{({new:"Yeni",contacted:"İletişimde",quote_sent:"Teklif gönderildi",waiting_reply:"Yanıt bekleniyor",follow_up:"Takip gerekli",won:"İş alındı",lost:"Kapandı"} as Record<string,string>)[c.tracking_stage || "new"] || "Yeni"}</span>
                              {c.tracking_priority && c.tracking_priority !== "normal" && <span className={`px-2 py-0.5 rounded-full text-xs ${c.tracking_priority === "urgent" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"}`}>{c.tracking_priority === "urgent" ? "Acil öncelik" : c.tracking_priority === "high" ? "Yüksek öncelik" : "Düşük öncelik"}</span>}
                              {c.next_follow_up_at && <span className="px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">Takip: {new Date(c.next_follow_up_at).toLocaleDateString("tr-TR")}</span>}
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-muted-foreground">Son Aktivite:</span>
                            <p className="text-sm font-medium text-foreground">
                              {c.last_order ? new Date(c.last_order + "Z").toLocaleDateString("tr-TR") : c.account_created_at ? new Date(c.account_created_at + "Z").toLocaleDateString("tr-TR") : "—"}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                          <div>
                            <span className="text-xs text-muted-foreground">Toplam Teklif</span>
                            <p className="text-lg font-bold text-foreground">{c.total_orders}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Toplam Harcama</span>
                            <p className="text-lg font-bold text-green-600">{c.total_spent.toFixed(2)} ₺</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Dil Çeşitliliği</span>
                            <p className="text-lg font-bold text-foreground">{c.lang_variety}</p>
                          </div>
                        </div>
                        {c.lang_pairs && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <span className="text-xs text-muted-foreground">Dil Çiftleri: </span>
                            <span className="text-sm text-foreground">{c.lang_pairs}</span>
                          </div>
                        )}
                        {c.first_order && (
                          <div className="mt-2 text-xs text-muted-foreground">
                            İlk Teklif: {new Date(c.first_order + "Z").toLocaleDateString("tr-TR")}
                          </div>
                        )}
                      </div>
                    ))
                )}
              </div>
            )}
          </div>
        )}

        {tab === "services" && (
          <AdminServices adminToken={adminToken} />
        )}

        {tab === "orders" && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Henüz sipariş yok</p>
              </div>
            ) : (
              orders.map((o) => {
                let items: any[] = [];
                try { items = o.items_json ? JSON.parse(o.items_json) : (o.items || []); } catch {}
                const isDelivered = o.status === "delivered";
                const isPending = o.status === "pending";
                return (
                  <div key={o.id} className="bg-card border border-border rounded-lg p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-sm text-muted-foreground">#{o.payment_link_id}</span>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${isDelivered ? "bg-emerald-100 text-emerald-800" : isPending ? "bg-orange-100 text-orange-800" : "bg-blue-100 text-blue-800"}`}>
                            {isDelivered ? "Teslim Edildi" : isPending ? "Beklemede" : o.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-foreground">{o.customer_name}</h3>
                        <p className="text-sm text-muted-foreground">{o.customer_email}{o.customer_phone ? ` · ${o.customer_phone}` : ""}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary">{Number(o.total).toLocaleString("tr-TR")} ₺</div>
                        <p className="text-xs text-muted-foreground">{new Date(o.created_at + "Z").toLocaleString("tr-TR")}</p>
                      </div>
                    </div>

                    <div className="bg-secondary/20 rounded-lg p-3 mb-3">
                      <div className="flex flex-wrap gap-2 mb-2">
                        {items.map((item, i) => (
                          <span key={i} className="text-sm bg-background px-2 py-1 rounded border border-border">
                            {item.name} × {item.quantity}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        {(o.source_language || o.target_language) && (
                          <span>Dil: <strong className="text-foreground">{o.source_language || "?"} → {o.target_language || "?"}</strong></span>
                        )}
                        <span>Teslimat: <strong className="text-foreground">{o.delivery_method === "shipping" ? "Kargo" : "Dijital"}</strong></span>
                        {o.shipping_address && (
                          <span className="text-foreground">📍 {o.shipping_address.substring(0, 80)}{o.shipping_address.length > 80 ? "..." : ""}</span>
                        )}
                        {o.shipping_tracking && (
                          <span>Kargo Takip: <strong className="text-foreground font-mono">{o.shipping_tracking}</strong></span>
                        )}
                      </div>
                    </div>

                    {o.file_key && (
                      <div className="mt-3 flex items-center gap-3">
                        <FileText className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground truncate">{o.file_key.split("/").pop()}</span>
                        <button onClick={() => viewFile(o.file_key!)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:bg-primary/90 transition">
                          <Eye className="w-3 h-3" /> Görüntüle
                        </button>
                        <button onClick={() => downloadFile(o.file_key!)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-medium hover:bg-secondary/80 transition">
                          <Download className="w-3 h-3" /> İndir
                        </button>
                      </div>
                    )}

                    {!isDelivered && (
                      <div className="mt-4 pt-4 border-t border-border">
                        {deliveringOrderId === o.payment_link_id ? (
                          <div className="space-y-3">
                            {o.delivery_method === "shipping" && (
                              <div>
                                <label className="block text-sm font-medium text-foreground mb-1">Kargo Takip No</label>
                                <input type="text" value={deliverForm.tracking_number}
                                  onChange={(e) => setDeliverForm({ ...deliverForm, tracking_number: e.target.value })}
                                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                  placeholder="Kargo takip numarası" />
                              </div>
                            )}
                            <div>
                              <label className="block text-sm font-medium text-foreground mb-1">Çevrilmiş Dosya (PDF/DOCX)</label>
                              <input type="file" accept=".pdf,.docx,.doc,.txt,.rtf"
                                onChange={(e) => setDeliverForm({ ...deliverForm, file: e.target.files?.[0] || null })}
                                className="w-full text-sm text-muted-foreground file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90" />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-foreground mb-1">Teslimat Notu (opsiyonel)</label>
                              <textarea value={deliverForm.delivery_note}
                                onChange={(e) => setDeliverForm({ ...deliverForm, delivery_note: e.target.value })}
                                rows={2}
                                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                                placeholder="Müşteriye iletilecek not" />
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => deliverOrder(o.payment_link_id)} disabled={deliverLoading}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium text-sm hover:bg-emerald-700 transition disabled:opacity-50">
                                {deliverLoading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Gönderiliyor...</> : <><CheckCircle2 className="w-4 h-4" /> Teslim Et ve E-posta Gönder</>}
                              </button>
                              <button onClick={() => { setDeliveringOrderId(null); setDeliverForm({ tracking_number: "", delivery_note: "", file: null }); }}
                                className="px-4 py-2 bg-secondary text-foreground rounded-lg font-medium text-sm hover:bg-secondary/80 transition">
                                İptal
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button onClick={() => startDeliverOrder(o.payment_link_id, o.delivery_method)}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium text-sm hover:bg-emerald-700 transition">
                            <CheckCircle2 className="w-4 h-4" /> Teslim Et
                          </button>
                        )}
                      </div>
                    )}

                    {isDelivered && (
                      <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-emerald-600">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Bu sipariş teslim edildi</span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {tab === "messages" && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <Inbox className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Henüz mesaj yok</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-foreground">{msg.name}</h3>
                      <p className="text-sm text-muted-foreground">{msg.email}</p>
                      {msg.phone && <p className="text-sm text-muted-foreground">📞 {msg.phone}</p>}
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(msg.created_at + "Z").toLocaleString("tr-TR")}
                    </span>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-4 mt-3">
                    <p className="text-foreground whitespace-pre-wrap">{msg.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "quotes" && (
          <div className="space-y-4">
            {quotes.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <ClipboardList className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Henüz teklif talebi yok</p>
              </div>
            ) : (
              quotes.map((q) => (
                <div key={q.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-foreground">{q.name}</h3>
                      <p className="text-sm text-muted-foreground">{q.email}</p>
                      {q.phone && <p className="text-sm text-muted-foreground">📞 {q.phone}</p>}
                      <button
                        onClick={() => openCustomerDetail(q.email)}
                        className="mt-1 text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        <Users className="w-3 h-3" /> Müşteriyi Gör
                      </button>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {q.offer_status && q.offer_status !== "pending" && (
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${q.offer_status === "offered" ? "bg-sky-100 text-sky-800" : q.offer_status === "accepted" ? "bg-green-100 text-green-800" : q.offer_status === "rejected" ? "bg-gray-200 text-gray-700" : "bg-blue-100 text-blue-800"}`}>
                          {q.offer_status === "offered" ? "Teklif Hazır" : q.offer_status === "accepted" ? "Kabul Edildi" : q.offer_status === "rejected" ? "Reddedildi" : q.offer_status}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(q.order_status || q.status || "pending")}`}>
                        {getStatusLabel(q.order_status || q.status || "pending")}
                      </span>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(q.created_at + "Z").toLocaleString("tr-TR")}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Kaynak Dil:</span>
                      <p className="font-medium text-foreground">{q.source_language}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Hedef Dil:</span>
                      <p className="font-medium text-foreground">{q.target_language}</p>
                    </div>
                    {q.document_type && (
                      <div>
                        <span className="text-muted-foreground">Belge Türü:</span>
                        <p className="font-medium text-foreground">{q.document_type}</p>
                      </div>
                    )}
                    {q.page_count && (
                      <div>
                        <span className="text-muted-foreground">Sayfa:</span>
                        <p className="font-medium text-foreground">{q.page_count}</p>
                      </div>
                    )}
                  </div>
                  {q.notes && (
                    <div className="bg-secondary/30 rounded-lg p-4 mt-3">
                      <span className="text-xs text-muted-foreground">Notlar:</span>
                      <p className="text-foreground mt-1 whitespace-pre-wrap">{q.notes}</p>
                    </div>
                  )}
                  {q.file_key && (
                    <div className="mt-3 p-3 bg-secondary/20 rounded-lg border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">
                          {q.file_key.split("/").pop()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => viewFile(q.file_key!)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                        >
                          <Eye className="w-4 h-4" />
                          Görüntüle
                        </button>
                        <button
                          onClick={() => downloadFile(q.file_key!)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition"
                        >
                          <Download className="w-4 h-4" />
                          İndir
                        </button>
                      </div>
                    </div>
                  )}
                  {/* Teslimat Bilgisi */}
                  {(q.delivery_method || q.shipping_address) && (
                    <div className="mt-3 p-3 bg-secondary/20 rounded-lg">
                      <div className="flex flex-wrap gap-3 text-sm">
                        <span className="text-muted-foreground">Teslimat: <strong className="text-foreground">{q.delivery_method === "shipping" ? "Kargo" : "Dijital"}</strong></span>
                        {q.shipping_address && (
                          <span className="text-foreground">📍 {q.shipping_address.substring(0, 80)}{q.shipping_address.length > 80 ? "..." : ""}</span>
                        )}
                        {q.shipping_tracking && (
                          <span className="text-muted-foreground">Kargo Takip: <strong className="text-foreground font-mono">{q.shipping_tracking}</strong></span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Teklif Gönder / Ödeme Linki — offer_status'e göre */}
                  {(!q.offer_status || q.offer_status === "pending") && (
                    <button
                      onClick={() => startSendOffer(q)}
                      className="flex items-center gap-2 mt-3 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm font-medium hover:bg-sky-700 transition"
                    >
                      <ClipboardList className="w-4 h-4" />
                      Teklif Gönder
                    </button>
                  )}
                  {q.offer_status === "offered" && (
                    <div className="mt-3 p-3 bg-sky-50 rounded-lg border border-sky-200">
                      <p className="text-sm text-sky-800 font-medium mb-1">✓ Teklif gönderildi — Müşteri yanıtı bekleniyor</p>
                      {q.estimated_price && <p className="text-xs text-sky-600">Tutar: {q.estimated_price} ₺</p>}
                    </div>
                  )}
                  {q.offer_status === "accepted" && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm text-green-800 font-medium mb-1">✓ Müşteri kabul etti</p>
                      <p className="text-xs text-green-600">Ödeme durumu: {q.order_status === "payment_pending" ? "Bekleniyor" : q.order_status === "in_progress" || q.order_status === "paid" ? "Ödendi" : (q.order_status || "—")}</p>
                    </div>
                  )}
                  {q.offer_status === "rejected" && (
                    <div className="mt-3 p-3 bg-gray-100 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-700 font-medium">✗ Müşteri teklifi reddetti</p>
                      {q.offer_note && <p className="text-xs text-gray-500 mt-1">{q.offer_note}</p>}
                    </div>
                  )}
                  {/* Offer form */}
                  {offerForm.quoteId === q.id && (
                    <div className="mt-3 p-4 bg-secondary/20 rounded-lg space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1">Fiyat (₺)</label>
                          <input type="number" step="0.01" value={offerForm.price}
                            onChange={(e) => setOfferForm({ ...offerForm, price: e.target.value })}
                            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="2500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1">Teslim (gün)</label>
                          <input type="number" value={offerForm.deliveryDays}
                            onChange={(e) => setOfferForm({ ...offerForm, deliveryDays: e.target.value })}
                            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="3" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Teklif Notu (opsiyonel)</label>
                        <textarea value={offerForm.note}
                          onChange={(e) => setOfferForm({ ...offerForm, note: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                          placeholder="Müşteriye iletilecek not" />
                      </div>
                      <div className="flex gap-2">
                        <button onClick={sendOffer} disabled={offerLoading || !offerForm.price}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg font-medium text-sm hover:bg-sky-700 transition disabled:opacity-50">
                          {offerLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />} Teklif Gönder
                        </button>
                        <button onClick={() => setOfferForm({ quoteId: null, price: "", deliveryDays: "", note: "" })}
                          className="px-4 py-2 bg-secondary text-foreground rounded-lg font-medium text-sm hover:bg-secondary/80 transition">İptal</button>
                      </div>
                    </div>
                  )}

                  {/* Teslim Et */}
                  {(q.order_status || q.status) !== "delivered" && (
                    <div className="mt-3">
                      {deliveringQuoteId === q.id ? (
                        <div className="space-y-3 p-3 bg-secondary/20 rounded-lg">
                          {q.delivery_method === "shipping" && (
                            <div>
                              <label className="block text-sm font-medium text-foreground mb-1">Kargo Takip No</label>
                              <input type="text" value={quoteDeliverForm.tracking_number}
                                onChange={(e) => setQuoteDeliverForm({ ...quoteDeliverForm, tracking_number: e.target.value })}
                                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Kargo takip numarası" />
                            </div>
                          )}
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Çevrilmiş Dosya (PDF/DOCX)</label>
                            <input type="file" accept=".pdf,.docx,.doc,.txt,.rtf"
                              onChange={(e) => setQuoteDeliverForm({ ...quoteDeliverForm, file: e.target.files?.[0] || null })}
                              className="w-full text-sm text-muted-foreground file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Teslimat Notu (opsiyonel)</label>
                            <textarea value={quoteDeliverForm.delivery_note}
                              onChange={(e) => setQuoteDeliverForm({ ...quoteDeliverForm, delivery_note: e.target.value })}
                              rows={2}
                              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                              placeholder="Müşteriye iletilecek not" />
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => deliverQuote(q.id)} disabled={quoteDeliverLoading}
                              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium text-sm hover:bg-emerald-700 transition disabled:opacity-50">
                              {quoteDeliverLoading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Gönderiliyor...</> : <><CheckCircle2 className="w-4 h-4" /> Teslim Et ve E-posta Gönder</>}
                            </button>
                            <button onClick={() => { setDeliveringQuoteId(null); setQuoteDeliverForm({ tracking_number: "", delivery_note: "", file: null }); }}
                              className="px-4 py-2 bg-secondary text-foreground rounded-lg font-medium text-sm hover:bg-secondary/80 transition">
                              İptal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => startDeliverQuote(q.id, q.delivery_method)}
                          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium text-sm hover:bg-emerald-700 transition">
                          <CheckCircle2 className="w-4 h-4" /> Teslim Et
                        </button>
                      )}
                    </div>
                  )}
                  {(q.order_status || q.status) === "delivered" && (
                    <div className="mt-3 flex items-center gap-2 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="text-sm font-medium">Bu sipariş teslim edildi</span>
                    </div>
                  )}

                  {/* Sipariş Durumu Yönetimi */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Sipariş Durumu:</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(q.order_status || q.status)}`}>
                        {getStatusLabel(q.order_status || q.status)}
                      </span>
                    </div>
                    {(q.urgency || q.yeminli || q.noter_onay) && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {q.urgency === "acil" && (
                          <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">⚠️ Acil</span>
                        )}
                        {q.urgency === "hizli" && (
                          <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-800">⏩ Hızlı</span>
                        )}
                        {q.yeminli === 1 && (
                          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">📜 Yeminli</span>
                        )}
                        {q.noter_onay === 1 && (
                          <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-800">✒️ Noter Onaylı</span>
                        )}
                      </div>
                    )}
                    {q.estimated_price != null && (
                      <p className="text-sm text-green-600 font-medium mb-2">Tahmini Fiyat: {q.estimated_price.toFixed(2)} ₺</p>
                    )}
                    {editingQuoteId === q.id ? (
                      <div className="space-y-2 mt-3 p-3 bg-secondary/20 rounded-lg">
                        <select
                          value={editForm.order_status}
                          onChange={(e) => setEditForm({ ...editForm, order_status: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                        >
                          {ORDER_STATUSES.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>
                        <input
                          type="number"
                          step="0.01"
                          placeholder="Tahmini fiyat (₺)"
                          value={editForm.estimated_price}
                          onChange={(e) => setEditForm({ ...editForm, estimated_price: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Çevirmen"
                          value={editForm.translator}
                          onChange={(e) => setEditForm({ ...editForm, translator: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                        />
                        <input
                          type="date"
                          value={editForm.delivery_date}
                          onChange={(e) => setEditForm({ ...editForm, delivery_date: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateQuoteStatus(q.id)}
                            className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                          >
                            Kaydet
                          </button>
                          <button
                            onClick={() => setEditingQuoteId(null)}
                            className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition"
                          >
                            İptal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => startEditQuote(q)}
                          className="text-sm text-primary hover:underline"
                        >
                          ✏️ Durumu Güncelle
                        </button>
                        <button
                          onClick={async () => {
                            const res = await fetch("/api/calculate-price", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                page_count: q.page_count,
                                word_count: q.word_count,
                                urgency: q.urgency || "standart",
                                yeminli: q.yeminli === 1,
                                noter_onay: q.noter_onay === 1,
                              }),
                            });
                            const data = await res.json();
                            if (data.success) {
                              setEditForm({
                                order_status: q.order_status || q.status || "pending",
                                estimated_price: data.estimated_price.toFixed(2),
                                translator: q.translator || "",
                                delivery_date: q.delivery_date || "",
                              });
                              setEditingQuoteId(q.id);
                            }
                          }}
                          className="text-sm text-green-600 hover:underline"
                        >
                          💰 Fiyat Hesapla
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "payments" && (
          <div className="space-y-4">
            <button
              onClick={() => { setShowPaymentModal(true); setCreatedPaymentUrl(""); }}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition"
            >
              <CreditCard className="w-4 h-4" />
              Yeni Ödeme Linki Oluştur
            </button>

            {showPaymentModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowPaymentModal(false)}>
                <div className="bg-card border border-border rounded-lg p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <h3 className="text-lg font-bold text-foreground mb-4">Yeni Ödeme Linki</h3>
                  {createdPaymentUrl ? (
                    <div className="space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                        <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-foreground mb-3">Ödeme linki oluşturuldu!</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={createdPaymentUrl}
                            readOnly
                            className="flex-1 px-3 py-2 border border-border rounded-lg bg-secondary/30 text-sm text-foreground"
                          />
                          <button
                            onClick={() => copyToClipboard(createdPaymentUrl)}
                            className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                          >
                            Kopyala
                          </button>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={createdPaymentUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="flex-1 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium text-center hover:bg-secondary/80 transition"
                        >
                          Ödeme Sayfasını Aç
                        </a>
                        <button
                          onClick={() => { setShowPaymentModal(false); setCreatedPaymentUrl(""); }}
                          className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                        >
                          Kapat
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleCreatePayment} className="space-y-3">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between"><label className="block text-sm font-semibold text-foreground">Hizmet kalemleri</label><button type="button" onClick={() => setPaymentItems([...paymentItems,{item_key:"",quantity:1}])} className="px-3 py-1.5 bg-secondary rounded-lg text-sm">+ Kalem ekle</button></div>
                        {paymentItems.map((item,index) => {
                          const service = paymentCatalog.find(s => s.key === item.item_key);
                          return <div key={index} className="grid grid-cols-[1fr_88px_36px] gap-2 items-center">
                            <select value={item.item_key} onChange={e => setPaymentItems(paymentItems.map((x,i)=>i===index?{...x,item_key:e.target.value}:x))} className="min-w-0 px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                              <option value="">Hizmet / SKU seçin</option>{paymentCatalog.map(s=><option key={s.key} value={s.key}>{s.sku} — {s.name} ({Number(s.unit_price).toLocaleString("tr-TR")} ₺/{s.unit})</option>)}
                            </select>
                            <input type="number" min="1" max="1000" step="1" value={item.quantity} onChange={e=>setPaymentItems(paymentItems.map((x,i)=>i===index?{...x,quantity:Math.max(1,Number(e.target.value)||1)}:x))} className="px-2 py-2 border border-border rounded-lg bg-background text-foreground" aria-label={`Kalem ${index+1} miktarı`} />
                            <button type="button" aria-label={`Kalem ${index+1} sil`} disabled={paymentItems.length===1} onClick={()=>setPaymentItems(paymentItems.filter((_,i)=>i!==index))} className="text-red-600 disabled:opacity-30">×</button>
                            {service && <p className="col-span-3 -mt-1 text-xs text-muted-foreground">Satır toplamı: {(service.unit_price*item.quantity).toLocaleString("tr-TR",{minimumFractionDigits:2})} ₺ {service.price_source==="pricing"?"· Fiyatlar sayfasından":"· katalog fiyatı"}</p>}
                          </div>;
                        })}
                        <div className="text-right font-bold text-foreground">Hesaplanan toplam: {paymentItems.reduce((sum,item)=>{const s=paymentCatalog.find(x=>x.key===item.item_key);return sum+(s?s.unit_price*item.quantity:0)},0).toLocaleString("tr-TR",{minimumFractionDigits:2})} ₺</div>
                        <details className="text-sm text-muted-foreground"><summary className="cursor-pointer">Katalog dışı özel tutar kullan</summary><label className="block mt-2">Özel tutar (₺)<input type="number" step="0.01" min="0.01" value={paymentForm.amount} onChange={e=>{setPaymentForm({...paymentForm,amount:e.target.value});setPaymentItems([{item_key:"",quantity:1}]);}} className="mt-1 w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground" placeholder="250.00" /></label><label className="block mt-2">Açıklama<input type="text" value={paymentForm.description} onChange={e=>setPaymentForm({...paymentForm,description:e.target.value})} className="mt-1 w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground" placeholder="Özel hizmet" /></label></details>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Müşteri Adı *</label>
                        <input
                          type="text"
                          value={paymentForm.customer_name}
                          onChange={(e) => setPaymentForm({ ...paymentForm, customer_name: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                          placeholder="Ahmet Yılmaz"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">E-posta *</label>
                        <input
                          type="email"
                          value={paymentForm.customer_email}
                          onChange={(e) => setPaymentForm({ ...paymentForm, customer_email: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                          placeholder="musteri@email.com"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Telefon</label>
                        <input
                          type="tel"
                          value={paymentForm.customer_phone}
                          onChange={(e) => setPaymentForm({ ...paymentForm, customer_phone: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                          placeholder="+90 5xx xxx xx xx"
                        />
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button
                          type="submit"
                          disabled={paymentFormLoading}
                          className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition disabled:opacity-50"
                        >
                          {paymentFormLoading ? "Oluşturuluyor..." : "Link Oluştur"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowPaymentModal(false)}
                          className="px-4 py-2 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition"
                        >
                          İptal
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {payments.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Henüz ödeme yok</p>
              </div>
            ) : (
              payments.map((p) => (
                <div key={p.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-foreground">{p.customer_name}</h3>
                      <p className="text-sm text-muted-foreground">{p.customer_email}</p>
                      {p.customer_phone && <p className="text-sm text-muted-foreground">📞 {p.customer_phone}</p>}
                      <button
                        onClick={() => openCustomerDetail(p.customer_email)}
                        className="mt-1 text-xs text-primary hover:underline flex items-center gap-1"
                      >
                        <Users className="w-3 h-3" /> Müşteriyi Gör
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${p.status === "paid" ? "bg-green-100 text-green-800" : p.status === "failed" ? "bg-red-100 text-red-800" : p.status === "refunded" ? "bg-purple-100 text-purple-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {p.status === "paid" ? "✓ Ödendi" : p.status === "failed" ? "✗ Başarısız" : p.status === "refunded" ? "↩ İade Edildi" : "⏳ Bekliyor"}
                      </span>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(p.created_at + "Z").toLocaleString("tr-TR")}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-border">
                    <div>
                      <span className="text-sm text-muted-foreground">{p.description || "Çeviri Hizmeti"}</span>
                      {p.paid_at && (
                        <span className="text-xs text-green-600 ml-3">Ödeme: {new Date(p.paid_at + "Z").toLocaleString("tr-TR")}</span>
                      )}
                    </div>
                    <span className="text-xl font-bold text-primary">{p.amount?.toFixed(2)} ₺</span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-border text-xs">
                    <div>
                      <span className="text-muted-foreground">Referans: </span>
                      <span className="font-mono text-foreground">{p.payment_link_id}</span>
                    </div>
                    {p.iyzico_payment_id && (
                      <div>
                        <span className="text-muted-foreground">İşlem No: </span>
                        <span className="font-mono text-foreground">{p.iyzico_payment_id}</span>
                      </div>
                    )}
                    {p.status === "paid" && (
                      <button
                        onClick={() => handleRefund(p.payment_link_id)}
                        disabled={refundingId === p.payment_link_id}
                        className="ml-auto px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-medium hover:bg-red-100 transition disabled:opacity-50"
                      >
                        {refundingId === p.payment_link_id ? "İade ediliyor..." : "İade Et"}
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
        {tab === "reviews" && (
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <Star className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Henüz değerlendirme yok</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-card border border-border rounded-lg p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-foreground">{r.customer_name || "Anonim"}</h3>
                        <p className="text-xs text-muted-foreground">{r.customer_email}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-4 h-4 ${s <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">
                      {r.source_language} → {r.target_language}
                    </div>
                    {r.comment && (
                      <p className="text-sm text-foreground bg-secondary/30 rounded-lg p-3 mt-2">{r.comment}</p>
                    )}
                    <div className="text-xs text-muted-foreground mt-3">
                      {new Date(r.created_at + "Z").toLocaleDateString("tr-TR")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dosya Görüntüleme Modalı */}
      {previewFile && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={closePreview}>
          <div className="bg-card border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{previewFile.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewFile.url}
                  download={previewFile.name}
                  className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition"
                >
                  <Download className="w-4 h-4" /> İndir
                </a>
                <button
                  onClick={closePreview}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-secondary/10">
              {(previewFile.type === "pdf") ? (
                <iframe
                  src={previewFile.url}
                  className="w-full h-[70vh] border-0"
                  title={previewFile.name}
                />
              ) : ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(previewFile.type) ? (
                <img src={previewFile.url} alt={previewFile.name} className="max-w-full max-h-[70vh] object-contain" />
              ) : ["txt", "md"].includes(previewFile.type) ? (
                <iframe src={previewFile.url} className="w-full h-[70vh] border-0" title={previewFile.name} />
              ) : (
                <div className="text-center py-20">
                  <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-2">Bu dosya türü tarayıcıda görüntülenemiyor.</p>
                  <p className="text-sm text-muted-foreground">Dosya türü: .{previewFile.type}</p>
                  <a
                    href={previewFile.url}
                    download={previewFile.name}
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                  >
                    <Download className="w-4 h-4" /> Dosyayı İndir
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
