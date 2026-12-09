"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";

type FormValues = {
  fullName: string;
  role: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  collaborationType: string;
  sector: string;
  projectName: string;
  message: string;
  budget: string;
  timeline: string;
  contactPreference: string;
  website: string;
  consent: boolean;
};

const initialValues: FormValues = {
  fullName: "", role: "", organization: "", email: "", phone: "",
  country: "Indonesia", city: "", collaborationType: "", sector: "",
  projectName: "", message: "", budget: "", timeline: "",
  contactPreference: "Email", website: "", consent: false,
};

const copy = {
  id: {
    title: "Ceritakan peluang kolaborasi Anda",
    intro: "Lengkapi formulir berikut. Tim NUSA DHIPA akan meninjau kebutuhan Anda dan menghubungi kembali.",
    identity: "Informasi kontak",
    name: "Nama lengkap", role: "Jabatan", organization: "Perusahaan / institusi / organisasi",
    email: "Email bisnis", phone: "Nomor WhatsApp", country: "Negara", city: "Kota",
    opportunity: "Peluang kerja sama", type: "Jenis kerja sama", sector: "Bidang minat",
    project: "Nama proyek / inisiatif", message: "Ceritakan kebutuhan atau peluang kerja sama",
    budget: "Estimasi anggaran (opsional)", timeline: "Target waktu pelaksanaan",
    preference: "Cara terbaik untuk menghubungi", consent: "Saya menyetujui informasi kontak ini digunakan NUSA DHIPA untuk menindaklanjuti permintaan kerja sama saya.",
    submit: "Kirim Partnership Inquiry", sending: "Mengirim...", required: "Mohon lengkapi semua kolom wajib dan persetujuan.",
    success: "Terima kasih! Inquiry Anda sudah tersimpan. Tim kami akan menindaklanjuti melalui kontak yang diberikan.",
    partial: "Inquiry tersimpan, tetapi notifikasi email internal belum berhasil dikirim. Tim tetap dapat melihatnya di dashboard.",
    error: "Pengiriman belum berhasil. Silakan coba kembali beberapa saat lagi atau hubungi info@nusadhipa.shop.",
    requiredMark: "Wajib diisi", choose: "Pilih salah satu",
    types: ["Strategic Partnership", "Government & Institutional Collaboration", "Agriculture & Livestock Technology", "AI, IoT & Digital Transformation", "Research & Development", "Investment & Business Opportunity", "Technology Procurement", "Lainnya"],
    sectors: ["Pertanian / tanaman pangan", "Peternakan / unggas", "Perikanan / akuakultur", "Rantai pasok / agribisnis", "AI / data / analitik", "IoT / smart farming", "Riset / pendidikan", "Lintas sektor"],
    budgets: ["Belum ditentukan", "Di bawah Rp50 juta", "Rp50–100 juta", "Rp100–500 juta", "Rp500 juta–1 miliar", "Di atas Rp1 miliar", "Menyesuaikan ruang lingkup"],
    timelines: ["Segera", "1–3 bulan", "3–6 bulan", "6–12 bulan", "Lebih dari 12 bulan", "Tahap penjajakan"],
    preferences: ["Email", "WhatsApp", "Telepon", "Pertemuan daring"],
    sendAnother: "Kirim inquiry lainnya",
  },
  en: {
    title: "Tell us about your collaboration opportunity",
    intro: "Complete the form below. The NUSA DHIPA team will review your needs and get back to you.",
    identity: "Contact information", name: "Full name", role: "Job title", organization: "Company / institution / organization",
    email: "Business email", phone: "WhatsApp number", country: "Country", city: "City",
    opportunity: "Collaboration opportunity", type: "Collaboration type", sector: "Area of interest",
    project: "Project / initiative name", message: "Describe your needs or opportunity", budget: "Estimated budget (optional)",
    timeline: "Target timeline", preference: "Preferred contact method",
    consent: "I agree that NUSA DHIPA may use this contact information to follow up on my collaboration inquiry.",
    submit: "Submit Partnership Inquiry", sending: "Submitting...", required: "Please complete all required fields and consent.",
    success: "Thank you! Your inquiry has been saved. Our team will follow up using the contact details provided.",
    partial: "Your inquiry was saved, but the internal email notification could not be sent. The team can still view it in the dashboard.",
    error: "Submission failed. Please try again shortly or contact info@nusadhipa.shop.",
    requiredMark: "Required", choose: "Select an option",
    types: ["Strategic Partnership", "Government & Institutional Collaboration", "Agriculture & Livestock Technology", "AI, IoT & Digital Transformation", "Research & Development", "Investment & Business Opportunity", "Technology Procurement", "Other"],
    sectors: ["Agriculture / crops", "Livestock / poultry", "Fisheries / aquaculture", "Supply chain / agribusiness", "AI / data / analytics", "IoT / smart farming", "Research / education", "Cross-sector"],
    budgets: ["Not determined", "Below IDR 50 million", "IDR 50–100 million", "IDR 100–500 million", "IDR 500 million–1 billion", "Above IDR 1 billion", "Depending on scope"],
    timelines: ["Immediately", "1–3 months", "3–6 months", "6–12 months", "More than 12 months", "Exploratory stage"],
    preferences: ["Email", "WhatsApp", "Phone", "Online meeting"], sendAnother: "Submit another inquiry",
  },
  zh: {
    title: "告诉我们您的合作机会", intro: "请填写以下表格。NUSA DHIPA 团队将评估您的需求并与您联系。",
    identity: "联系信息", name: "姓名", role: "职位", organization: "公司 / 机构 / 组织",
    email: "商务邮箱", phone: "WhatsApp 电话", country: "国家", city: "城市",
    opportunity: "合作机会", type: "合作类型", sector: "感兴趣的领域", project: "项目 / 计划名称",
    message: "请介绍您的需求或合作机会", budget: "预计预算（选填）", timeline: "目标时间",
    preference: "首选联系方式", consent: "我同意 NUSA DHIPA 使用此联系信息跟进我的合作咨询。",
    submit: "提交合作咨询", sending: "正在提交...", required: "请填写所有必填项并勾选同意。",
    success: "感谢您！合作咨询已保存，我们的团队将通过您提供的联系方式与您联系。",
    partial: "咨询已保存，但内部邮件通知未能发送。团队仍可在管理面板中查看。",
    error: "提交失败，请稍后重试或联系 info@nusadhipa.shop。",
    requiredMark: "必填", choose: "请选择",
    types: ["战略合作", "政府及机构合作", "农业与畜牧技术", "人工智能、物联网与数字化转型", "研究与开发", "投资与商业机会", "技术采购", "其他"],
    sectors: ["农业 / 作物", "畜牧 / 家禽", "渔业 / 水产养殖", "供应链 / 农业综合企业", "人工智能 / 数据 / 分析", "物联网 / 智慧农业", "研究 / 教育", "跨领域"],
    budgets: ["尚未确定", "低于 5000 万印尼盾", "5000 万至 1 亿印尼盾", "1 亿至 5 亿印尼盾", "5 亿至 10 亿印尼盾", "超过 10 亿印尼盾", "视项目范围而定"],
    timelines: ["立即", "1–3 个月", "3–6 个月", "6–12 个月", "超过 12 个月", "初步洽谈阶段"],
    preferences: ["电子邮件", "WhatsApp", "电话", "在线会议"], sendAnother: "提交另一份咨询",
  },
  fr: {
    title: "Parlons de votre opportunité de collaboration", intro: "Remplissez le formulaire. L’équipe NUSA DHIPA étudiera votre demande et vous répondra.",
    identity: "Coordonnées", name: "Nom complet", role: "Fonction", organization: "Entreprise / institution / organisation",
    email: "E-mail professionnel", phone: "Numéro WhatsApp", country: "Pays", city: "Ville",
    opportunity: "Opportunité de collaboration", type: "Type de collaboration", sector: "Domaine d’intérêt",
    project: "Nom du projet / initiative", message: "Décrivez votre besoin ou opportunité", budget: "Budget estimé (facultatif)",
    timeline: "Calendrier souhaité", preference: "Moyen de contact préféré",
    consent: "J’accepte que NUSA DHIPA utilise ces coordonnées pour donner suite à ma demande de collaboration.",
    submit: "Envoyer la demande", sending: "Envoi...", required: "Veuillez remplir les champs obligatoires et donner votre accord.",
    success: "Merci ! Votre demande a été enregistrée. Notre équipe vous contactera via les coordonnées fournies.",
    partial: "Votre demande est enregistrée, mais la notification interne par e-mail n’a pas pu être envoyée. L’équipe peut la consulter dans le tableau de bord.",
    error: "Échec de l’envoi. Réessayez plus tard ou contactez info@nusadhipa.shop.",
    requiredMark: "Obligatoire", choose: "Sélectionner",
    types: ["Partenariat stratégique", "Collaboration gouvernementale et institutionnelle", "Technologies agricoles et d’élevage", "Transformation numérique, IA et IoT", "Recherche et développement", "Investissement et opportunités commerciales", "Acquisition de technologies", "Autre"],
    sectors: ["Agriculture / cultures", "Élevage / volaille", "Pêche / aquaculture", "Chaîne d’approvisionnement / agro-industrie", "IA / données / analytique", "IoT / agriculture intelligente", "Recherche / éducation", "Multi-sectoriel"],
    budgets: ["Non défini", "Moins de 50 millions IDR", "50–100 millions IDR", "100–500 millions IDR", "500 millions–1 milliard IDR", "Plus d’un milliard IDR", "Selon le périmètre"],
    timelines: ["Immédiatement", "1–3 mois", "3–6 mois", "6–12 mois", "Plus de 12 mois", "Phase exploratoire"],
    preferences: ["E-mail", "WhatsApp", "Téléphone", "Réunion en ligne"], sendAnother: "Envoyer une autre demande",
  },
  ar: {
    title: "أخبرنا عن فرصة التعاون", intro: "يرجى إكمال النموذج. سيقوم فريق NUSA DHIPA بمراجعة طلبك والتواصل معك.",
    identity: "معلومات الاتصال", name: "الاسم الكامل", role: "المسمى الوظيفي", organization: "الشركة / المؤسسة / المنظمة",
    email: "البريد الإلكتروني للعمل", phone: "رقم واتساب", country: "الدولة", city: "المدينة",
    opportunity: "فرصة التعاون", type: "نوع التعاون", sector: "مجال الاهتمام", project: "اسم المشروع / المبادرة",
    message: "صف احتياجاتك أو فرصة التعاون", budget: "الميزانية التقديرية (اختياري)", timeline: "الجدول الزمني المستهدف",
    preference: "طريقة التواصل المفضلة",
    consent: "أوافق على استخدام NUSA DHIPA لمعلومات الاتصال هذه لمتابعة طلب التعاون الخاص بي.",
    submit: "إرسال طلب التعاون", sending: "جارٍ الإرسال...", required: "يرجى إكمال الحقول المطلوبة والموافقة.",
    success: "شكراً لك! تم حفظ طلبك وسيتواصل فريقنا معك عبر بيانات الاتصال المقدمة.",
    partial: "تم حفظ الطلب، لكن تعذر إرسال إشعار البريد الداخلي. لا يزال بإمكان الفريق رؤيته في لوحة التحكم.",
    error: "تعذر الإرسال. يرجى المحاولة لاحقاً أو التواصل عبر info@nusadhipa.shop.",
    requiredMark: "مطلوب", choose: "اختر",
    types: ["شراكة استراتيجية", "تعاون حكومي ومؤسسي", "تقنيات الزراعة والثروة الحيوانية", "التحول الرقمي والذكاء الاصطناعي وإنترنت الأشياء", "البحث والتطوير", "الاستثمار والفرص التجارية", "شراء التكنولوجيا", "أخرى"],
    sectors: ["الزراعة / المحاصيل", "الثروة الحيوانية / الدواجن", "مصايد الأسماك / الاستزراع المائي", "سلسلة الإمداد / الأعمال الزراعية", "الذكاء الاصطناعي / البيانات / التحليلات", "إنترنت الأشياء / الزراعة الذكية", "البحث / التعليم", "متعدد القطاعات"],
    budgets: ["غير محدد", "أقل من 50 مليون روبية", "50–100 مليون روبية", "100–500 مليون روبية", "500 مليون–مليار روبية", "أكثر من مليار روبية", "حسب نطاق المشروع"],
    timelines: ["فوراً", "1–3 أشهر", "3–6 أشهر", "6–12 شهراً", "أكثر من 12 شهراً", "مرحلة الاستكشاف"],
    preferences: ["البريد الإلكتروني", "واتساب", "الهاتف", "اجتماع عبر الإنترنت"], sendAnother: "إرسال طلب آخر",
  },
} as const;

type LocaleCopy = (typeof copy)[Locale];

export function PartnershipForm({ locale }: { locale: Locale }) {
  const text: LocaleCopy = copy[locale] ?? copy.en;
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "partial" | "error">("idle");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed");
      setStatus(result.emailSent ? "success" : "partial");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  }

  const inputClass = "partnership-input";
  const labelClass = "partnership-label";

  if (status === "success" || status === "partial") {
    return (
      <div className="partnership-result" role="status" aria-live="polite">
        <strong>{status === "success" ? text.success : text.partial}</strong>
        <button type="button" className="partnership-submit" onClick={() => setStatus("idle")}>{text.sendAnother}</button>
      </div>
    );
  }

  return (
    <form className="partnership-form" onSubmit={handleSubmit}>
      <div className="partnership-form-heading">
        <h3>{text.title}</h3>
        <p>{text.intro}</p>
      </div>

      <fieldset className="partnership-fieldset">
        <legend>{text.identity}</legend>
        <div className="partnership-fields">
          <label className={labelClass}>{text.name} *
            <input className={inputClass} name="fullName" autoComplete="name" required maxLength={120} value={values.fullName} onChange={(e) => update("fullName", e.target.value)} />
          </label>
          <label className={labelClass}>{text.role}
            <input className={inputClass} name="role" autoComplete="organization-title" maxLength={100} value={values.role} onChange={(e) => update("role", e.target.value)} />
          </label>
          <label className={labelClass}>{text.organization} *
            <input className={inputClass} name="organization" autoComplete="organization" required maxLength={160} value={values.organization} onChange={(e) => update("organization", e.target.value)} />
          </label>
          <label className={labelClass}>{text.email} *
            <input className={inputClass} name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(e) => update("email", e.target.value)} />
          </label>
          <label className={labelClass}>{text.phone} *
            <input className={inputClass} name="phone" type="tel" autoComplete="tel" required maxLength={32} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
          </label>
          <label className={labelClass}>{text.country} *
            <input className={inputClass} name="country" autoComplete="country-name" required maxLength={80} value={values.country} onChange={(e) => update("country", e.target.value)} />
          </label>
          <label className={labelClass}>{text.city}
            <input className={inputClass} name="city" autoComplete="address-level2" maxLength={80} value={values.city} onChange={(e) => update("city", e.target.value)} />
          </label>
        </div>
      </fieldset>

      <fieldset className="partnership-fieldset">
        <legend>{text.opportunity}</legend>
        <div className="partnership-fields">
          <label className={labelClass}>{text.type} *
            <select className={inputClass} required value={values.collaborationType} onChange={(e) => update("collaborationType", e.target.value)}>
              <option value="">{text.choose}</option>
              {text.types.map((item, index) => <option key={index} value={["strategic_partnership","government_institutional","agri_livestock_technology","ai_iot_digital","research_development","investment_business","technology_procurement","other"][index]}>{item}</option>)}
            </select>
          </label>
          <label className={labelClass}>{text.sector} *
            <select className={inputClass} required value={values.sector} onChange={(e) => update("sector", e.target.value)}>
              <option value="">{text.choose}</option>
              {text.sectors.map((item, index) => <option key={index} value={["agriculture","livestock_poultry","fisheries_aquaculture","supply_chain_agribusiness","ai_data_analytics","iot_smart_farming","research_education","cross_sector"][index]}>{item}</option>)}
            </select>
          </label>
          <label className={labelClass}>{text.project}
            <input className={inputClass} maxLength={160} value={values.projectName} onChange={(e) => update("projectName", e.target.value)} />
          </label>
          <label className={labelClass}>{text.budget}
            <select className={inputClass} value={values.budget} onChange={(e) => update("budget", e.target.value)}>
              <option value="">{text.choose}</option>
              {text.budgets.map((item, index) => <option key={index} value={["not_determined","under_50m_idr","50_100m_idr","100_500m_idr","500m_1b_idr","over_1b_idr","scope_dependent"][index]}>{item}</option>)}
            </select>
          </label>
          <label className={labelClass}>{text.timeline} *
            <select className={inputClass} required value={values.timeline} onChange={(e) => update("timeline", e.target.value)}>
              <option value="">{text.choose}</option>
              {text.timelines.map((item, index) => <option key={index} value={["immediately","1_3_months","3_6_months","6_12_months","over_12_months","exploratory"][index]}>{item}</option>)}
            </select>
          </label>
          <label className={labelClass}>{text.preference}
            <select className={inputClass} value={values.contactPreference} onChange={(e) => update("contactPreference", ["Email","WhatsApp","Phone","Online meeting"][text.preferences.indexOf(e.target.value)] ?? e.target.value)}>
              {text.preferences.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className={labelClass + " partnership-full"}>{text.message} *
            <textarea className={inputClass + " partnership-textarea"} required minLength={20} maxLength={3000} rows={6} value={values.message} onChange={(e) => update("message", e.target.value)} />
          </label>
        </div>
      </fieldset>

      <div className="partnership-honeypot" aria-hidden="true">
        <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} /></label>
      </div>
      <label className="partnership-consent">
        <input type="checkbox" required checked={values.consent} onChange={(e) => update("consent", e.target.checked)} />
        <span>{text.consent} *</span>
      </label>
      {status === "error" && <p className="partnership-error" role="alert">{text.error}</p>}
      <button className="partnership-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? text.sending : text.submit}
      </button>
      <p className="partnership-privacy">NUSA DHIPA uses submitted information only to respond to this inquiry and manage relevant business follow-up.</p>
    </form>
  );
}
