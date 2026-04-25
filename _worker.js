// =====================================================
// Cloudflare Worker — tricicluri.katpiovra.net
// Triciclu Electric RDB XL-Klass4
// =====================================================
// NOTA IMAGINI: Fisierele /images/... nu sunt servite
// automat de un Worker. Foloseste Cloudflare Pages sau
// R2 pentru a servi imaginile statice.
// =====================================================

// =====================================================
// Handler trimitere email prin Resend API
// Necesita variabila de mediu RESEND_API_KEY in Cloudflare Pages
// =====================================================
async function handleContact(request, env) {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json; charset=UTF-8',
  };

  try {
    const data = await request.json();
    const name    = (data.name    || '').trim();
    const phone   = (data.phone   || '').trim();
    const email   = (data.email   || '').trim();
    const message = (data.message || '').trim();

    if (!name || !phone || !message) {
      return new Response(JSON.stringify({ ok: false, error: 'Campuri obligatorii lipsa.' }), { status: 400, headers: cors });
    }

    const apiKey = env.RESEND_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ ok: false, error: 'Configuratie email lipsa pe server.' }), { status: 500, headers: cors });
    }

    const bodyText = [
      'Cerere noua de oferta primita de pe tricicluri.katpiovra.net',
      '',
      'Nume:     ' + name,
      'Telefon:  ' + phone,
      'Email:    ' + (email || 'necompletat'),
      '',
      'Mesaj:',
      message,
    ].join('\n');

    const resendResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Tricicluri Kat Piovra <noreply@tricicluri.katpiovra.net>',
        to: ['office@ketshop.ro'],
        reply_to: email || undefined,
        subject: 'Cerere oferta triciclu – ' + name + ' (' + phone + ')',
        text: bodyText,
      }),
    });

    if (!resendResp.ok) {
      const errText = await resendResp.text();
      console.error('Resend error:', errText);
      return new Response(JSON.stringify({ ok: false, error: 'Eroare la trimiterea emailului. Te rugam sa suni direct.' }), { status: 500, headers: cors });
    }

    return new Response(JSON.stringify({ ok: true }), { headers: cors });
  } catch (err) {
    console.error('Contact handler error:', err);
    return new Response(JSON.stringify({ ok: false, error: 'Eroare server. Te rugam sa suni direct.' }), { status: 500, headers: cors });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Handler formular contact (POST /contact)
    if (url.pathname === '/contact' && request.method === 'POST') {
      return handleContact(request, env);
    }

    // Preflight CORS
    if (url.pathname === '/contact' && request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' } });
    }

    // Pentru orice alt path (imagini, favicon etc.) servim din fisierele statice Pages
    if (url.pathname !== '/') {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response('Not found', { status: 404 });
    }

    // =====================================================
    // CONFIGURARE — Inlocuieste valorile de mai jos
    // =====================================================
    const PHONE_DISPLAY  = '+40 765 759 641';   // REPLACE: numar afisat
    const PHONE_HREF     = '+40765759641';        // REPLACE: numar pentru tel:
    const WA_NUM         = '40765759641';         // REPLACE: WhatsApp fara + (ex: 40721000000)
    const EMAIL          = 'office@ketshop.ro'; // REPLACE: email contact
    // =====================================================

    const html = `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Triciclu Electric RDB XL-Klass4 4000W – Cargo Fara Permis | 9.999 RON</title>
<meta name="description" content="Triciclu electric cargo RDB XL-Klass4, motor 4000W, baterie 72V/45Ah, sarcina maxima 681 kg, autonomie 60-70 km. Transport marfa fara permis. Pret 9.999 RON. Factura si certificat conformitate European incluse.">
<link rel="canonical" href="https://tricicluri.katpiovra.net/">
<meta property="og:type"        content="product">
<meta property="og:locale"      content="ro_RO">
<meta property="og:site_name"   content="Kat Piovra – Tricicluri Electrice">
<meta property="og:title"       content="Triciclu Electric RDB XL-Klass4 4000W – Transport Cargo Fara Permis">
<meta property="og:description" content="Motor 4000W · Sarcina 681 kg · Autonomie 60-70 km · Pret 9.999 RON. Factura + certificat conformitate European incluse.">
<meta property="og:image"       content="https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-1.webp">
<meta property="og:url"         content="https://tricicluri.katpiovra.net/">
<meta name="twitter:card"       content="summary_large_image">
<meta name="twitter:title"      content="Triciclu Electric RDB XL-Klass4 4000W – Cargo Fara Permis">
<meta name="twitter:description" content="Motor 4000W · Sarcina 681 kg · Autonomie 60-70 km · Pret 9.999 RON.">
<meta name="twitter:image"      content="https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-1.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@graph": [
    {
      "@type": "Product",
      "name": "Triciclu Electric RDB XL-Klass4 1.5m 4000W 72V 45Ah 25km/h",
      "description": "Triciclu electric cargo cu motor de 4000W si baterie 72V/45Ah. Sarcina maxima 681 kg, autonomie 60-70 km, viteza maxima 25 km/h. Utilizare fara permis. Bena basculabila manuala 1.5m.",
      "brand": { "@type": "Brand", "name": "RDB" },
      "model": "XL-Klass4",
      "image": [
        "https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-1.webp",
        "https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-2.webp",
        "https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-3.webp",
        "https://tricicluri.katpiovra.net/images/triciclu-rdb-xl-klass4-4.webp"
      ],
      "offers": {
        "@type": "Offer",
        "url": "https://tricicluri.katpiovra.net/",
        "priceCurrency": "RON",
        "price": "9999",
        "priceValidUntil": "2026-12-31",
        "availability": "https://schema.org/InStock",
        "seller": { "@type": "Organization", "name": "Kat Piovra", "url": "https://tricicluri.katpiovra.net" }
      }
    },
    {
      "@type": "Organization",
      "name": "Kat Piovra",
      "url": "https://tricicluri.katpiovra.net",
      "contactPoint": { "@type": "ContactPoint", "contactType": "sales", "availableLanguage": "Romanian" }
    }
  ]
}
<\/script>
<style>
/* ===== RESET ===== */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Barlow',system-ui,-apple-system,sans-serif;font-weight:400;color:var(--text);background:var(--white);line-height:1.6;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
ul{list-style:none}
button{cursor:pointer;border:none;background:none;font-family:inherit}

/* ===== VARIABLES ===== */
:root{
  --navy:#0d1f35;
  --navy-mid:#142d4c;
  --petrol:#1a3c60;
  --orange:#e8550a;
  --orange-dark:#c94408;
  --orange-light:rgba(232,85,10,0.1);
  --blue:#2b7de9;
  --white:#ffffff;
  --gray-50:#f7f9fc;
  --gray-100:#eef2f7;
  --gray-200:#dde5ef;
  --gray-400:#8fa0b2;
  --gray-600:#4a617a;
  --text:#1a2535;
  --text-muted:#526070;
  --radius:10px;
  --radius-lg:18px;
  --shadow:0 2px 16px rgba(13,31,53,0.08);
  --shadow-md:0 6px 32px rgba(13,31,53,0.12);
  --shadow-lg:0 16px 56px rgba(13,31,53,0.18);
  --transition:0.22s ease;
  --header-h:70px;
}

/* ===== TYPOGRAPHY ===== */
h1,h2,h3,h4{font-family:'Barlow Condensed',system-ui,sans-serif;font-weight:700;line-height:1.15;letter-spacing:-0.01em}
h1{font-size:clamp(2.4rem,6vw,4.2rem)}
h2{font-size:clamp(1.9rem,4vw,3rem)}
h3{font-size:clamp(1.15rem,2.5vw,1.55rem)}
h4{font-size:1.1rem}
p{line-height:1.7}

/* ===== LAYOUT ===== */
.container{max-width:1180px;margin:0 auto;padding:0 24px}
.section{padding:80px 0}
.section-label{display:inline-block;font-size:0.8rem;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--orange);margin-bottom:12px}
.section-title{margin-bottom:16px}
.section-lead{font-size:1.05rem;color:var(--text-muted);max-width:620px;margin-bottom:48px}

/* ===== BUTTONS ===== */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:'Barlow',sans-serif;font-weight:600;font-size:1rem;padding:14px 28px;border-radius:var(--radius);transition:var(--transition);cursor:pointer;white-space:nowrap;text-decoration:none}
.btn:focus-visible{outline:3px solid var(--orange);outline-offset:3px}
.btn-primary{background:var(--orange);color:var(--white);box-shadow:0 4px 20px rgba(232,85,10,0.35)}
.btn-primary:hover{background:var(--orange-dark);transform:translateY(-1px);box-shadow:0 6px 28px rgba(232,85,10,0.45)}
.btn-outline{background:transparent;color:var(--white);border:2px solid rgba(255,255,255,0.4)}
.btn-outline:hover{border-color:var(--white);background:rgba(255,255,255,0.08)}
.btn-dark{background:var(--navy);color:var(--white)}
.btn-dark:hover{background:var(--navy-mid);transform:translateY(-1px)}
.btn-lg{font-size:1.05rem;padding:16px 36px;border-radius:12px}

/* ===== HEADER ===== */
header{position:fixed;top:0;left:0;right:0;z-index:100;height:var(--header-h);background:rgba(13,31,53,0.97);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,0.06)}
.header-inner{display:flex;align-items:center;justify-content:space-between;height:var(--header-h)}
.logo{display:flex;flex-direction:column;gap:2px}
.logo-name{font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:1.3rem;letter-spacing:0.07em;color:var(--white);line-height:1}
.logo-sub{font-size:0.6rem;letter-spacing:0.16em;text-transform:uppercase;color:var(--orange);font-weight:600}
.nav-links{display:flex;align-items:center;gap:2px;margin-right:10px}
.nav-links a{font-size:0.88rem;font-weight:500;color:rgba(255,255,255,0.72);padding:8px 11px;border-radius:8px;transition:var(--transition)}
.nav-links a:hover{color:var(--white);background:rgba(255,255,255,0.08)}
.nav-links a:focus-visible{outline:2px solid var(--orange)}
.nav-cta{background:var(--orange) !important;color:var(--white) !important;padding:9px 18px !important;border-radius:8px !important;font-weight:600 !important}
.nav-cta:hover{background:var(--orange-dark) !important}
.menu-toggle{display:none;flex-direction:column;gap:5px;padding:8px;cursor:pointer}
.menu-toggle span{display:block;width:22px;height:2px;background:var(--white);border-radius:2px;transition:var(--transition)}
.mobile-nav{display:none;position:fixed;top:var(--header-h);left:0;right:0;background:var(--navy);border-bottom:2px solid var(--orange);z-index:99;padding:16px 24px 24px;flex-direction:column;gap:4px}
.mobile-nav.open{display:flex}
.mobile-nav a{display:block;font-size:1rem;font-weight:500;color:rgba(255,255,255,0.82);padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.07);transition:var(--transition)}
.mobile-nav a:hover{color:var(--orange)}
.mobile-nav .btn{margin-top:12px;width:100%;justify-content:center}

/* ===== HERO ===== */
.hero{background:var(--navy);min-height:100vh;padding-top:var(--header-h);position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 72% 50%,rgba(43,128,232,0.09) 0%,transparent 60%),radial-gradient(ellipse 45% 70% at 8% 80%,rgba(232,85,10,0.07) 0%,transparent 60%);pointer-events:none}
.hero-inner{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;min-height:calc(100vh - var(--header-h) - 120px);padding:60px 0 40px}
.hero-badge{display:inline-flex;align-items:center;gap:8px;font-size:0.78rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--orange);background:rgba(232,85,10,0.12);border:1px solid rgba(232,85,10,0.25);padding:6px 14px;border-radius:100px;margin-bottom:22px}
.hero-badge::before{content:'';width:7px;height:7px;background:var(--orange);border-radius:50%;flex-shrink:0}
.hero h1{color:var(--white);margin-bottom:18px;font-weight:800}
.hero h1 em{font-style:normal;color:var(--orange)}
.hero-desc{font-size:1.05rem;color:rgba(255,255,255,0.62);margin-bottom:28px;max-width:480px}
.hero-price-wrap{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:32px}
.hero-price{font-family:'Barlow Condensed',sans-serif;font-size:3rem;font-weight:800;color:var(--white);line-height:1}
.hero-price span{font-size:1.5rem;color:rgba(255,255,255,0.5)}
.hero-price-note{font-size:0.82rem;color:rgba(255,255,255,0.45);line-height:1.5}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap}
.hero-img-wrap{position:relative;display:flex;align-items:center;justify-content:center}
.hero-img-wrap::before{content:'';position:absolute;inset:-5%;background:radial-gradient(circle,rgba(43,125,233,0.13) 0%,transparent 70%);border-radius:50%;pointer-events:none}
.hero-img-wrap img{width:100%;max-width:600px;aspect-ratio:4/3;object-fit:contain;filter:drop-shadow(0 24px 64px rgba(0,0,0,0.5));will-change:transform;animation:floatImg 5s ease-in-out infinite}
@keyframes floatImg{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}

/* ===== TRUST STRIP ===== */
.trust-strip{border-top:1px solid rgba(255,255,255,0.08);padding:24px 0}
.trust-grid{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.trust-item{display:flex;align-items:center;gap:7px;font-size:0.82rem;font-weight:600;color:rgba(255,255,255,0.78);background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);padding:7px 14px;border-radius:100px}

/* ===== BENEFITS ===== */
.benefits{background:var(--white)}
.benefits-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.benefit-card{padding:28px 24px;border-radius:var(--radius-lg);background:var(--gray-50);border:1px solid var(--gray-100);transition:var(--transition)}
.benefit-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);border-color:var(--gray-200)}
.benefit-icon{width:48px;height:48px;background:var(--orange-light);border-radius:13px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;font-size:1.4rem}
.benefit-card h3{font-size:1.1rem;margin-bottom:8px;color:var(--navy)}
.benefit-card p{font-size:0.9rem;color:var(--text-muted)}

/* ===== GALLERY ===== */
.gallery{background:var(--gray-50)}
.gallery-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.gallery-item{position:relative;border-radius:var(--radius-lg);overflow:hidden;background:var(--white);border:1px solid var(--gray-200);box-shadow:var(--shadow);transition:var(--transition)}
.gallery-item:hover{transform:scale(1.015);box-shadow:var(--shadow-md)}
.gallery-item img{width:100%;aspect-ratio:4/3;object-fit:contain;padding:16px;background:var(--white)}
.gallery-caption{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(to top,rgba(13,31,53,0.88),transparent);color:var(--white);font-size:0.82rem;font-weight:500;padding:28px 14px 12px}

/* ===== USE CASES ===== */
.use-cases{background:var(--navy)}
.use-cases .section-title{color:var(--white)}
.use-cases .section-lead{color:rgba(255,255,255,0.58)}
.cases-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.case-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-top:3px solid var(--orange);border-radius:var(--radius-lg);padding:26px 22px;transition:var(--transition)}
.case-card:hover{background:rgba(255,255,255,0.07);transform:translateY(-2px)}
.case-icon{font-size:1.9rem;margin-bottom:13px;display:block}
.case-card h3{font-size:1.1rem;color:var(--white);margin-bottom:8px}
.case-card p{font-size:0.86rem;color:rgba(255,255,255,0.52);line-height:1.65}

/* ===== SPECS ===== */
.specs{background:var(--white)}
.specs-wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}
.specs-table{width:100%;border-collapse:collapse}
.specs-table tr{border-bottom:1px solid var(--gray-100)}
.specs-table tr:last-child{border-bottom:none}
.specs-table td{padding:11px 8px;font-size:0.9rem;vertical-align:middle}
.specs-table td:first-child{color:var(--text-muted);font-weight:500;width:52%}
.specs-table td:last-child{font-weight:600;color:var(--text)}
.specs-table .hl td:last-child{color:var(--orange);font-size:0.95rem}
.specs-visual{display:flex;flex-direction:column;gap:14px}
.spec-big{background:var(--navy);color:var(--white);border-radius:var(--radius-lg);padding:26px 22px}
.spec-big .val{font-family:'Barlow Condensed',sans-serif;font-size:3rem;font-weight:800;color:var(--orange);line-height:1}
.spec-big .lbl{font-size:0.82rem;color:rgba(255,255,255,0.55);margin-top:4px}
.spec-mini-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:11px}
.spec-mini{background:var(--gray-50);border:1px solid var(--gray-100);border-radius:var(--radius);padding:16px;text-align:center}
.spec-mini .val{font-family:'Barlow Condensed',sans-serif;font-size:1.55rem;font-weight:700;color:var(--navy);line-height:1}
.spec-mini .lbl{font-size:0.75rem;color:var(--text-muted);margin-top:3px}

/* ===== CTA STRIP ===== */
.cta-strip{background:var(--orange);padding:44px 0;text-align:center}
.cta-strip h2{color:var(--white);font-size:clamp(1.6rem,3.5vw,2.4rem);margin-bottom:8px}
.cta-strip p{color:rgba(255,255,255,0.82);margin-bottom:24px}
.cta-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.btn-white{background:var(--white);color:var(--orange);font-weight:700}
.btn-white:hover{background:#f0f0f0}
.btn-navy-outline{background:transparent;color:var(--white);border:2px solid rgba(255,255,255,0.6)}
.btn-navy-outline:hover{background:rgba(255,255,255,0.12)}

/* ===== HOW TO ORDER ===== */
.how-to{background:var(--gray-50)}
.steps{display:flex;flex-direction:column;gap:18px;max-width:680px;margin:0 auto}
.step{display:flex;gap:18px;align-items:flex-start;background:var(--white);border-radius:var(--radius-lg);padding:22px;border:1px solid var(--gray-100);box-shadow:var(--shadow);transition:var(--transition)}
.step:hover{box-shadow:var(--shadow-md);border-color:var(--gray-200)}
.step-num{flex-shrink:0;width:40px;height:40px;background:var(--orange);color:var(--white);border-radius:11px;display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-size:1.25rem;font-weight:800}
.step-content h4{color:var(--navy);margin-bottom:3px}
.step-content p{font-size:0.88rem;color:var(--text-muted)}

/* ===== PRICING ===== */
.pricing{background:var(--white)}
.price-card-wrap{display:flex;justify-content:center}
.price-card{background:var(--navy);color:var(--white);border-radius:24px;padding:44px;max-width:500px;width:100%;box-shadow:var(--shadow-lg);position:relative;overflow:hidden}
.price-card::before{content:'';position:absolute;top:-60px;right:-60px;width:200px;height:200px;background:radial-gradient(circle,rgba(232,85,10,0.16),transparent 70%);pointer-events:none}
.price-tag{font-family:'Barlow Condensed',sans-serif;font-size:4.2rem;font-weight:800;color:var(--white);line-height:1;margin-bottom:4px}
.price-curr{font-size:1.8rem;vertical-align:super}
.price-sub{font-size:0.82rem;color:rgba(255,255,255,0.42);margin-bottom:26px}
.price-includes{display:flex;flex-direction:column;gap:10px;margin-bottom:28px;padding:22px;background:rgba(255,255,255,0.06);border-radius:13px;border:1px solid rgba(255,255,255,0.08)}
.price-includes li{display:flex;align-items:center;gap:10px;font-size:0.9rem;color:rgba(255,255,255,0.8)}
.price-includes li::before{content:'✓';display:flex;align-items:center;justify-content:center;width:20px;height:20px;min-width:20px;background:var(--orange);color:var(--white);border-radius:50%;font-size:0.72rem;font-weight:700}
.price-note{font-size:0.8rem;color:rgba(255,255,255,0.38);text-align:center;margin-top:14px;line-height:1.5}

/* ===== FAQ ===== */
.faq{background:var(--gray-50)}
.faq-list{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:9px}
details{background:var(--white);border:1px solid var(--gray-200);border-radius:var(--radius);overflow:hidden;transition:var(--transition)}
details[open]{border-color:var(--orange);box-shadow:var(--shadow)}
summary{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;font-weight:600;font-size:0.95rem;cursor:pointer;list-style:none;color:var(--text);transition:var(--transition);gap:12px}
summary::-webkit-details-marker{display:none}
summary:hover{color:var(--navy)}
summary::after{content:'+';flex-shrink:0;width:24px;height:24px;background:var(--gray-100);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:1.15rem;font-weight:400;color:var(--orange);transition:var(--transition);line-height:1}
details[open] summary::after{content:'−';background:var(--orange-light)}
.faq-body{padding:0 20px 18px;font-size:0.9rem;color:var(--text-muted);line-height:1.7}
.faq-disclaimer{max-width:760px;margin:22px auto 0;font-size:0.8rem;color:var(--text-muted);background:var(--white);border:1px solid var(--gray-200);border-left:3px solid var(--orange);border-radius:var(--radius);padding:13px 17px}

/* ===== CONTACT ===== */
.contact{background:var(--navy)}
.contact .section-title{color:var(--white)}
.contact-grid{display:grid;grid-template-columns:1fr 1.4fr;gap:48px;align-items:start}
.contact-info h3{color:var(--white);margin-bottom:14px}
.contact-info p{color:rgba(255,255,255,0.58);font-size:0.93rem;margin-bottom:26px}
.contact-links{display:flex;flex-direction:column;gap:11px}
.contact-link{display:flex;align-items:center;gap:13px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:var(--radius);padding:13px 16px;color:var(--white);transition:var(--transition);font-weight:500}
.contact-link:hover{background:rgba(232,85,10,0.14);border-color:rgba(232,85,10,0.28)}
.contact-link:focus-visible{outline:2px solid var(--orange);outline-offset:2px}
.contact-link-icon{width:38px;height:38px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex-shrink:0}
.contact-link-meta{font-size:0.75rem;color:rgba(255,255,255,0.38);margin-bottom:2px}
.contact-form{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:var(--radius-lg);padding:30px}
.form-row{margin-bottom:16px}
.form-row label{display:block;font-size:0.82rem;font-weight:600;color:rgba(255,255,255,0.68);margin-bottom:6px;letter-spacing:0.03em}
.form-row input,.form-row textarea{width:100%;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:var(--radius);padding:11px 15px;color:var(--white);font-family:'Barlow',sans-serif;font-size:0.93rem;transition:var(--transition);outline:none}
.form-row input::placeholder,.form-row textarea::placeholder{color:rgba(255,255,255,0.28)}
.form-row input:focus,.form-row textarea:focus{border-color:var(--orange);background:rgba(255,255,255,0.09)}
.form-row textarea{resize:vertical;min-height:100px}
.form-note{font-size:0.78rem;color:rgba(255,255,255,0.32);margin-top:11px;text-align:center;line-height:1.5}
#form-feedback{display:none;margin-top:14px;padding:13px 16px;border-radius:var(--radius);font-size:0.88rem;font-weight:500;text-align:center}

/* ===== FOOTER ===== */
footer{background:#07101c;color:rgba(255,255,255,0.45);padding:44px 0 28px;border-top:1px solid rgba(255,255,255,0.06)}
.footer-inner{display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:40px;margin-bottom:30px}
.footer-brand .logo-name{font-size:1.15rem;margin-bottom:5px}
.footer-brand p{font-size:0.8rem;line-height:1.65;max-width:290px}
.footer-col h4{font-size:0.78rem;font-weight:700;letter-spacing:0.11em;text-transform:uppercase;color:rgba(255,255,255,0.65);margin-bottom:13px}
.footer-col ul{display:flex;flex-direction:column;gap:7px}
.footer-col ul a{font-size:0.86rem;color:rgba(255,255,255,0.42);transition:var(--transition)}
.footer-col ul a:hover{color:var(--orange)}
.footer-bottom{border-top:1px solid rgba(255,255,255,0.06);padding-top:18px;font-size:0.76rem;line-height:1.65}

/* ===== STICKY MOBILE BAR ===== */
.sticky-bar{display:none;position:fixed;bottom:0;left:0;right:0;z-index:200;background:var(--navy);border-top:1px solid rgba(255,255,255,0.1);padding:10px 16px;gap:10px}
.sticky-bar .btn{flex:1;font-size:0.88rem;padding:12px 14px}

/* ===== RESPONSIVE ===== */
@media(max-width:900px){
  .nav-links{display:none}
  .menu-toggle{display:flex}
  .hero-inner{grid-template-columns:1fr;gap:28px}
  .hero-img-wrap{order:-1}
  .hero-img-wrap img{max-width:420px;margin:0 auto}
  .benefits-grid{grid-template-columns:repeat(2,1fr)}
  .cases-grid{grid-template-columns:repeat(2,1fr)}
  .specs-wrap{grid-template-columns:1fr;gap:32px}
  .contact-grid{grid-template-columns:1fr;gap:32px}
  .footer-inner{grid-template-columns:1fr 1fr}
}
@media(max-width:600px){
  :root{--header-h:60px}
  .section{padding:56px 0}
  .container{padding:0 16px}
  .hero{min-height:auto;padding-bottom:80px}
  .hero-inner{padding:28px 0 20px;min-height:auto}
  .hero h1{font-size:2.2rem}
  .hero-price{font-size:2.3rem}
  .hero-ctas{flex-direction:column}
  .hero-ctas .btn{width:100%}
  .benefits-grid{grid-template-columns:1fr}
  .gallery-grid{grid-template-columns:1fr}
  .cases-grid{grid-template-columns:1fr}
  .footer-inner{grid-template-columns:1fr}
  .price-card{padding:30px 22px}
  .price-tag{font-size:3.4rem}
  .sticky-bar{display:flex}
  body{padding-bottom:68px}
  .spec-mini-grid{grid-template-columns:repeat(2,1fr)}
  .contact-form{padding:22px 18px}
}

/* ===== FOCUS STATES ===== */
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid var(--orange);outline-offset:3px}
</style>
</head>
<body>

<!-- STICKY MOBILE BAR -->
<div class="sticky-bar" aria-label="Actiuni rapide">
  <a href="tel:${PHONE_HREF}" class="btn btn-outline" style="border-color:rgba(255,255,255,0.3);color:white;" aria-label="Suna telefonic">&#128222; Suna</a>
  <a href="https://wa.me/${WA_NUM}" class="btn btn-primary" target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
</div>

<!-- HEADER -->
<header>
  <div class="container header-inner">
    <a href="/" class="logo" aria-label="Kat Piovra - acasa">
      <span class="logo-name">KAT PIOVRA</span>
      <span class="logo-sub">Tricicluri Electrice</span>
    </a>
    <nav aria-label="Navigare principala">
      <div class="nav-links">
        <a href="#beneficii">Beneficii</a>
        <a href="#utilizari">Utilizari</a>
        <a href="#specificatii">Specificatii</a>
        <a href="#cum-comanzi">Cum comanzi</a>
        <a href="#pret">Pret</a>
        <a href="#contact" class="nav-cta">Cere oferta</a>
      </div>
      <button class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Deschide meniul">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </div>
</header>

<!-- MOBILE NAV -->
<nav id="mobile-nav" class="mobile-nav" aria-label="Navigare mobila">
  <a href="#beneficii">Beneficii</a>
  <a href="#utilizari">Utilizari</a>
  <a href="#specificatii">Specificatii</a>
  <a href="#cum-comanzi">Cum comanzi</a>
  <a href="#pret">Pret</a>
  <a href="#faq">Intrebari frecvente</a>
  <a href="#contact">Contact</a>
  <a href="tel:${PHONE_HREF}" class="btn btn-outline" style="border-color:rgba(255,255,255,0.35);color:white;margin-top:10px;">&#128222; ${PHONE_DISPLAY}</a>
  <a href="https://wa.me/${WA_NUM}" class="btn btn-primary" target="_blank" rel="noopener">WhatsApp</a>
</nav>

<!-- HERO -->
<section class="hero" aria-label="Prezentare produs">
  <div class="container">
    <div class="hero-inner">
      <div class="hero-text">
        <span class="hero-badge">Triciclu electric cargo &middot; Fara permis &middot; 25 km/h</span>
        <h1>Transport Electric<br>de Marfa.<br><em>Fara Permis.</em></h1>
        <p class="hero-desc">RDB XL-Klass4 &mdash; motor de 4000W, sarcina maxima 681 kg, autonomie 60&ndash;70 km. Solutia practica si economica pentru firme, ferme, depozite si livrari locale.</p>
        <div class="hero-price-wrap">
          <div class="hero-price">9.999 <span>RON</span></div>
          <div class="hero-price-note">Factura + certificat de<br>conformitate European incluse</div>
        </div>
        <div class="hero-ctas">
          <a href="#contact" class="btn btn-primary btn-lg">Cere oferta</a>
          <a href="tel:${PHONE_HREF}" class="btn btn-outline btn-lg">&#128222; Suna acum</a>
        </div>
      </div>
      <div class="hero-img-wrap">
        <img
          src="/images/triciclu-rdb-xl-klass4-1.webp"
          alt="Triciclu electric cargo RDB XL-Klass4 1.5m, vedere laterala, culoare albastru petrol cu bare de protectie portocalii"
          width="600"
          height="450"
          loading="eager"
        >
      </div>
    </div>
  </div>
  <div class="trust-strip">
    <div class="container">
      <div class="trust-grid" role="list">
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Fara permis</div>
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Motor 4000W</div>
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Sarcina 681 kg</div>
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Autonomie 60&ndash;70 km</div>
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Garantie motor 24 luni</div>
        <div class="trust-item" role="listitem"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>Bena basculabila manual</div>
      </div>
    </div>
  </div>
</section>

<!-- BENEFITS -->
<section id="beneficii" class="section benefits">
  <div class="container">
    <span class="section-label">De ce RDB XL-Klass4</span>
    <h2 class="section-title">Proiectat pentru munca reala,<br>costuri mici</h2>
    <p class="section-lead">Un triciclu electric cargo care face diferenta: transporti mai mult, cheltuiesti mai putin si nu ai nevoie de permis.</p>
    <div class="benefits-grid">
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#9889;</div>
        <h3>Costuri de operare foarte mici</h3>
        <p>Consumul de numai 2,5&ndash;3 kWh la 100 km inseamna ca transporti marfa la o fractiune din costul unui vehicul pe combustibil. Ideal pentru activitate zilnica intensa.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128230;</div>
        <h3>Capacitate de transport 681 kg</h3>
        <p>Sarcina maxima sustinuta de 681 kg si bena de 1,5 m iti permit sa transporti volume semnificative intr-o singura cursa, reducand numarul deplasarilor.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128267;</div>
        <h3>Autonomie 60&ndash;70 km</h3>
        <p>Bateria de 72V / 45Ah ofera o autonomie de 60&ndash;70 km in conditii optime &mdash; suficient pentru o zi de livrari locale, aprovizionare sau activitate in ferma.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128683;</div>
        <h3>Utilizare fara permis</h3>
        <p>Viteza maxima de 25 km/h permite utilizarea fara permis de conducere, conform reglementarilor aplicabile. Potrivit pentru mai multi operatori in cadrul firmei.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128260;</div>
        <h3>Bena basculabila manual</h3>
        <p>Bena basculabila manual simplifica descarcare marfii, reduce efortul fizic si economiseste timp. Un avantaj practic pentru activitate zilnica repetitiva.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128203;</div>
        <h3>Documente complete incluse</h3>
        <p>Factura fiscala, certificat de conformitate European si garantie incluse in pret. Transparenta completa si siguranta pentru orice achizitie.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#127981;</div>
        <h3>Potrivit pentru zone industriale si urbane</h3>
        <p>Dimensiunile compacte permit circulatia in spatii relativ inguste &mdash; depozite, hale, piete, campusuri industriale sau zone urbane aglomerate.</p>
      </article>
      <article class="benefit-card">
        <div class="benefit-icon" aria-hidden="true">&#128268;</div>
        <h3>Reincarcare simpla, fara infrastructura speciala</h3>
        <p>Bateria se incarca in 4&ndash;8 ore la o priza standard. Nu ai nevoie de statii speciale &mdash; orice punct de alimentare electric este suficient.</p>
      </article>
    </div>
  </div>
</section>

<!-- GALLERY -->
<section id="galerie" class="section gallery" aria-label="Galerie foto produs">
  <div class="container">
    <span class="section-label">Galerie produs</span>
    <h2 class="section-title">RDB XL-Klass4 &mdash; detalii vizuale</h2>
    <p class="section-lead">Constructie robusta, bena spatioasa, design industrial modern. Albastru petrol cu accente portocalii.</p>
    <div class="gallery-grid">
      <figure class="gallery-item">
        <img src="/images/triciclu-rdb-xl-klass4-1.webp" alt="Triciclu electric cargo RDB XL-Klass4, vedere laterala stanga &ndash; bena de 1.5m si zona de conducere" width="600" height="450" loading="lazy">
        <figcaption class="gallery-caption">Vedere laterala &mdash; bena 1,5 m si zona de conducere</figcaption>
      </figure>
      <figure class="gallery-item">
        <img src="/images/triciclu-rdb-xl-klass4-2.webp" alt="Triciclu electric RDB XL-Klass4, vedere laterala dreapta &ndash; scaun, bare de protectie portocalii si far frontal" width="600" height="450" loading="lazy">
        <figcaption class="gallery-caption">Vedere laterala &mdash; scaun, bare de protectie portocalii si far</figcaption>
      </figure>
      <figure class="gallery-item">
        <img src="/images/triciclu-rdb-xl-klass4-3.webp" alt="Triciclu electric RDB XL-Klass4, vedere frontala &ndash; ghidon, far LED si oglinzi laterale" width="600" height="450" loading="lazy">
        <figcaption class="gallery-caption">Vedere frontala &mdash; far LED, oglinzi si ghidon</figcaption>
      </figure>
      <figure class="gallery-item">
        <img src="/images/triciclu-rdb-xl-klass4-4.webp" alt="Triciclu electric RDB XL-Klass4, vedere spate &ndash; motor hub, stopuri si bena" width="600" height="450" loading="lazy">
        <figcaption class="gallery-caption">Vedere spate &mdash; motor hub si sisteme de iluminare</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- USE CASES -->
<section id="utilizari" class="section use-cases">
  <div class="container">
    <span class="section-label" style="color:var(--orange)">Domenii de utilizare</span>
    <h2 class="section-title">Util in activitate zilnica,<br>in mai multe sectoare</h2>
    <p class="section-lead">RDB XL-Klass4 este ales de firme mici si mijlocii, fermieri, administratori de spatii si antreprenori care au nevoie de transport de marfa eficient si economic.</p>
    <div class="cases-grid">
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#128666;</span>
        <h3>Livrari locale si curierat</h3>
        <p>Transport de colete, bunuri si marfa in zona locala. Cost redus per livrare, fara permis, potrivit pentru rute scurte si repetitive.</p>
      </article>
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#127807;</span>
        <h3>Ferme si gospodarii</h3>
        <p>Transport de furaje, unelte, produse agricole si materiale. Ideal pe teren variat si in zone fara acces usor pentru vehicule mari.</p>
      </article>
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#127981;</span>
        <h3>Depozite si hale industriale</h3>
        <p>Transport intern de marfa, paleti sau echipamente intre zonele unui depozit. Reduce dependenta de stivuitoare pentru loturi mici.</p>
      </article>
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#128717;</span>
        <h3>Piete, magazine si aprovizionare</h3>
        <p>Transport zilnic de produse la standuri, puncte de vanzare sau magazine. Flexibil, silentios si cu cost de operare minim.</p>
      </article>
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#128230;</span>
        <h3>Transport intern de marfa</h3>
        <p>Campusuri de firme, parcuri logistice sau zone extinse unde transportul intern pe distante scurte se face frecvent si repetitiv.</p>
      </article>
      <article class="case-card">
        <span class="case-icon" aria-hidden="true">&#127959;</span>
        <h3>Administrare spatii si parcuri industriale</h3>
        <p>Aprovizionare interna, colectare deseuri reciclabile, transport echipamente de intretinere in parcuri mari sau campusuri extinse.</p>
      </article>
    </div>
  </div>
</section>

<!-- SPECS -->
<section id="specificatii" class="section specs">
  <div class="container">
    <span class="section-label">Date tehnice</span>
    <h2 class="section-title">Specificatii complete</h2>
    <p class="section-lead">Toate datele tehnice pentru RDB XL-Klass4, prezentate clar si complet.</p>
    <div class="specs-wrap">
      <div>
        <table class="specs-table" aria-label="Specificatii tehnice RDB XL-Klass4">
          <tbody>
            <tr><td>Model</td><td>RDB XL-Klass4</td></tr>
            <tr><td>Lungime bena</td><td>1,5 m</td></tr>
            <tr class="hl"><td>Putere motor</td><td>4000W electric</td></tr>
            <tr class="hl"><td>Baterie</td><td>72V / 45Ah &middot; VRLA</td></tr>
            <tr><td>Viteza maxima</td><td>25 km/h</td></tr>
            <tr><td>Permis necesar</td><td>Nu este necesar</td></tr>
            <tr class="hl"><td>Autonomie</td><td>60&ndash;70 km (conditii optime)</td></tr>
            <tr><td>Timp incarcare</td><td>4&ndash;8 ore</td></tr>
            <tr class="hl"><td>Consum</td><td>2,5&ndash;3 kWh / 100 km</td></tr>
            <tr class="hl"><td>Sarcina maxima</td><td>681 kg</td></tr>
            <tr><td>Dimensiuni totale</td><td>298 &times; 117 &times; 134 cm</td></tr>
            <tr><td>Pneuri fata</td><td>110/90-16</td></tr>
            <tr><td>Pneuri spate</td><td>4.5-12</td></tr>
            <tr><td>Frana fata</td><td>Disc hidraulic</td></tr>
            <tr><td>Frana spate</td><td>Tambur</td></tr>
            <tr><td>Unghi urcare</td><td>Pana la 25%</td></tr>
            <tr><td>Bena</td><td>Basculabila manual</td></tr>
            <tr class="hl"><td>Garantie motor</td><td>24 luni</td></tr>
            <tr><td>Documente incluse</td><td>Factura + certificat conformitate EU + garantie</td></tr>
          </tbody>
        </table>
      </div>
      <div class="specs-visual">
        <div class="spec-big">
          <div class="val">681 kg</div>
          <div class="lbl">Sarcina maxima sustinuta</div>
        </div>
        <div class="spec-mini-grid">
          <div class="spec-mini"><div class="val">4000W</div><div class="lbl">Putere motor</div></div>
          <div class="spec-mini"><div class="val">60&ndash;70</div><div class="lbl">km autonomie</div></div>
          <div class="spec-mini"><div class="val">72V</div><div class="lbl">Tensiune baterie</div></div>
          <div class="spec-mini"><div class="val">25</div><div class="lbl">km/h viteza max.</div></div>
          <div class="spec-mini"><div class="val">~2,5</div><div class="lbl">kWh/100km</div></div>
          <div class="spec-mini"><div class="val">4&ndash;8h</div><div class="lbl">Timp incarcare</div></div>
        </div>
        <a href="#contact" class="btn btn-primary btn-lg" style="justify-content:center;">Solicita oferta</a>
      </div>
    </div>
  </div>
</section>

<!-- CTA STRIP -->
<div class="cta-strip">
  <div class="container">
    <h2>Disponibilitatea se confirma telefonic</h2>
    <p>Contacteaza-ne pentru a verifica stocul, culoarea disponibila si conditiile de livrare.</p>
    <div class="cta-btns">
      <a href="#contact" class="btn btn-white btn-lg">Formular de contact</a>
      <a href="tel:${PHONE_HREF}" class="btn btn-navy-outline btn-lg">&#128222; Suna direct</a>
    </div>
  </div>
</div>

<!-- HOW TO ORDER -->
<section id="cum-comanzi" class="section how-to">
  <div class="container">
    <span class="section-label">Proces de achizitie</span>
    <h2 class="section-title" style="text-align:center;margin-bottom:8px">Cum comanzi</h2>
    <p class="section-lead" style="text-align:center;margin:0 auto 44px">Procesul este simplu si transparent, de la primul contact pana la livrare.</p>
    <ol class="steps">
      <li class="step">
        <div class="step-num" aria-hidden="true">1</div>
        <div class="step-content"><h4>Ne contactezi</h4><p>Prin telefon, WhatsApp sau formularul de contact de pe pagina. Iti raspundem rapid cu informatiile de care ai nevoie.</p></div>
      </li>
      <li class="step">
        <div class="step-num" aria-hidden="true">2</div>
        <div class="step-content"><h4>Confirmam disponibilitatea</h4><p>Verificam impreuna stocul disponibil, culoarea si orice detalii legate de produs sau livrare.</p></div>
      </li>
      <li class="step">
        <div class="step-num" aria-hidden="true">3</div>
        <div class="step-content"><h4>Primesti factura si detaliile</h4><p>Iti transmitem factura fiscala si toate informatiile necesare pentru finalizarea achizitiei.</p></div>
      </li>
      <li class="step">
        <div class="step-num" aria-hidden="true">4</div>
        <div class="step-content"><h4>Stabilim ridicarea sau livrarea</h4><p>Convenim impreuna metoda de transport sau ridicare, in functie de disponibilitate si locatie.</p></div>
      </li>
      <li class="step">
        <div class="step-num" aria-hidden="true">5</div>
        <div class="step-content"><h4>Primesti produsul cu garantie si documente</h4><p>Triciclu electric, factura, certificat de conformitate European si garantie — totul inclus.</p></div>
      </li>
    </ol>
  </div>
</section>

<!-- PRICING -->
<section id="pret" class="section pricing">
  <div class="container">
    <span class="section-label">Pret si conditii</span>
    <h2 class="section-title" style="text-align:center;margin-bottom:8px">Investitie clara, fara surprize</h2>
    <p class="section-lead" style="text-align:center;margin:0 auto 44px">Tot ce este inclus in pret, transparent de la inceput.</p>
    <div class="price-card-wrap">
      <div class="price-card">
        <div class="price-tag"><span class="price-curr">RON</span> 9.999</div>
        <div class="price-sub">Triciclu electric RDB XL-Klass4 &middot; 1.5m &middot; 4000W &middot; 72V 45Ah</div>
        <ul class="price-includes" aria-label="Ce include pretul">
          <li>Factura fiscala</li>
          <li>Certificat de conformitate European</li>
          <li>Garantie produs</li>
          <li>Garantie motor 24 luni</li>
          <li>Bena basculabila manuala (1,5 m)</li>
          <li>Baterie 72V / 45Ah tip VRLA</li>
        </ul>
        <a href="#contact" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;">Solicita disponibilitate</a>
        <p class="price-note">Stocul, culoarea si conditiile de livrare se confirma telefonic. Pretul nu include eventualele costuri de transport.</p>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq" class="section faq">
  <div class="container">
    <span class="section-label">Intrebari frecvente</span>
    <h2 class="section-title" style="text-align:center;margin-bottom:8px">Ai o intrebare?</h2>
    <p class="section-lead" style="text-align:center;margin:0 auto 36px">Raspunsuri la cele mai frecvente intrebari despre RDB XL-Klass4.</p>
    <div class="faq-list">
      <details>
        <summary>Este nevoie de permis pentru acest triciclu electric?</summary>
        <div class="faq-body">Nu. RDB XL-Klass4 are o viteza maxima de 25 km/h, ceea ce il incadreaza in categoria vehiculelor utilizabile fara permis de conducere. Recomandam verificarea legislatiei locale in vigoare la momentul achizitiei.</div>
      </details>
      <details>
        <summary>Ce autonomie are RDB XL-Klass4?</summary>
        <div class="faq-body">Autonomia este de 60&ndash;70 km in conditii optime de utilizare. Aceasta poate varia in functie de greutatea transportata, tipul de teren, temperatura, stilul de conducere si presiunea in pneuri.</div>
      </details>
      <details>
        <summary>Cat poate transporta?</summary>
        <div class="faq-body">RDB XL-Klass4 sustine o sarcina maxima de 681 kg. Bena de 1,5 m ofera un volum generos pentru saci, cutii, materiale, unelte sau echipamente diverse.</div>
      </details>
      <details>
        <summary>Cat dureaza incarcarea bateriei?</summary>
        <div class="faq-body">Bateria de 72V / 45Ah se incarca in aproximativ 4&ndash;8 ore la o priza standard. Durata exacta depinde de nivelul de descarcare si de conditiile de alimentare.</div>
      </details>
      <details>
        <summary>Ce consum are?</summary>
        <div class="faq-body">Consumul estimat este de 2,5&ndash;3 kWh la 100 km in conditii normale de utilizare. Semnificativ mai economic fata de vehiculele cu combustibil pe trasee similare.</div>
      </details>
      <details>
        <summary>Se ofera garantie?</summary>
        <div class="faq-body">Da. Produsul vine cu garantie inclusa, iar motorul beneficiaza de garantie de 24 de luni. Detaliile complete ale garantiei sunt comunicate la momentul achizitiei.</div>
      </details>
      <details>
        <summary>Primesc factura si certificat de conformitate?</summary>
        <div class="faq-body">Da. Fiecare triciclu livrat vine insotit de factura fiscala si certificat de conformitate European. Aceste documente sunt incluse in pret, fara costuri suplimentare.</div>
      </details>
      <details>
        <summary>Este potrivit pentru firme?</summary>
        <div class="faq-body">Da. RDB XL-Klass4 este utilizat de firme mici si mijlocii in activitati de curierat local, aprovizionare, transport intern de marfa si activitati in depozite sau hale. Documentele fiscale complete il fac potrivit pentru utilizare profesionala.</div>
      </details>
      <details>
        <summary>Are bena basculabila?</summary>
        <div class="faq-body">Da. Bena de 1,5 m este basculabila manual, ceea ce faciliteaza descarcare rapida si reduce efortul fizic al operatorului.</div>
      </details>
      <details>
        <summary>De ce autonomia poate varia?</summary>
        <div class="faq-body">Autonomia de 60&ndash;70 km este valabila in conditii optime: teren plat, greutate redusa, temperatura moderata si conducere constanta. Factorii care o pot reduce includ: greutatea transportata, urcari frecvente, temperatura scazuta, presiunea inadecvata in pneuri si pornirile frecvente de pe loc.</div>
      </details>
    </div>
    <div class="faq-disclaimer" role="note">
      <strong>Nota privind autonomia:</strong> Autonomia poate varia in functie de greutatea transportata, tipul de teren, temperatura, stilul de utilizare, presiunea in roti si conditiile reale de exploatare. Valorile indicate sunt estimative, valabile in conditii optime.
    </div>
  </div>
</section>

<!-- CONTACT -->
<section id="contact" class="section contact">
  <div class="container">
    <span class="section-label" style="color:var(--orange)">Contact si oferta</span>
    <h2 class="section-title" style="margin-bottom:36px">Hai sa vorbim</h2>
    <div class="contact-grid">
      <div class="contact-info">
        <h3>Contacteaza-ne direct</h3>
        <p>Suna sau trimite un mesaj pe WhatsApp pentru a verifica disponibilitatea, culoarea si a primi toate detaliile de care ai nevoie. Sau completeaza formularul si iti raspundem cat mai curand.</p>
        <div class="contact-links">
          <!-- REPLACE: inlocuieste numarul de telefon in href si in text -->
          <a href="tel:${PHONE_HREF}" class="contact-link" aria-label="Suna la numarul de telefon">
            <div class="contact-link-icon" style="background:rgba(43,128,232,0.15)" aria-hidden="true">&#128222;</div>
            <div><div class="contact-link-meta">Telefon</div><div>${PHONE_DISPLAY}</div></div>
          </a>
          <!-- REPLACE: inlocuieste numarul WhatsApp in href (format: 40XXXXXXXXX) -->
          <a href="https://wa.me/${WA_NUM}" class="contact-link" target="_blank" rel="noopener" aria-label="Contacteaza prin WhatsApp">
            <div class="contact-link-icon" style="background:rgba(37,211,102,0.15)" aria-hidden="true">&#128172;</div>
            <div><div class="contact-link-meta">WhatsApp</div><div>${PHONE_DISPLAY}</div></div>
          </a>
          <!-- REPLACE: inlocuieste adresa de email -->
          <a href="mailto:${EMAIL}" class="contact-link" aria-label="Trimite email">
            <div class="contact-link-icon" style="background:rgba(232,85,10,0.15)" aria-hidden="true">&#9993;</div>
            <div><div class="contact-link-meta">Email</div><div>${EMAIL}</div></div>
          </a>
        </div>
      </div>
      <form class="contact-form" id="contact-form" aria-label="Formular de contact" novalidate>
        <div class="form-row">
          <label for="f-name">Numele tau</label>
          <input type="text" id="f-name" name="name" placeholder="ex. Ion Popescu" autocomplete="name" required>
        </div>
        <div class="form-row">
          <label for="f-phone">Telefon</label>
          <input type="tel" id="f-phone" name="phone" placeholder="ex. 0721 000 000" autocomplete="tel" required>
        </div>
        <div class="form-row">
          <label for="f-email">Email <span style="color:rgba(255,255,255,0.32);font-weight:400">(optional)</span></label>
          <input type="email" id="f-email" name="email" placeholder="ex. ion@firma.ro" autocomplete="email">
        </div>
        <div class="form-row">
          <label for="f-msg">Mesajul tau</label>
          <textarea id="f-msg" name="message" placeholder="Vreau informatii despre disponibilitate, culoare sau livrare..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;">Trimite mesajul</button>
        <p class="form-note">Vom reveni cu un raspuns cat mai curand. Sau suna direct pentru raspuns imediat.</p>
        <div id="form-feedback"></div>
      </form>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="container">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="logo-name" style="color:white">KAT PIOVRA</div>
        <div class="logo-sub" style="color:var(--orange);font-size:0.6rem;letter-spacing:0.16em;text-transform:uppercase;font-weight:600;margin-bottom:10px">Tricicluri Electrice</div>
        <p>tricicluri.katpiovra.net</p>
        <p style="margin-top:12px;color:rgba(255,255,255,0.3)">Informatiile tehnice sunt prezentate pe baza datelor disponibile pentru modelul RDB XL-Klass4. Disponibilitatea, culoarea, livrarea si conditiile comerciale se confirma telefonic.</p>
      </div>
      <div class="footer-col">
        <h4>Navigare</h4>
        <ul>
          <li><a href="#beneficii">Beneficii</a></li>
          <li><a href="#utilizari">Utilizari</a></li>
          <li><a href="#specificatii">Specificatii</a></li>
          <li><a href="#cum-comanzi">Cum comanzi</a></li>
          <li><a href="#pret">Pret</a></li>
          <li><a href="#faq">Intrebari frecvente</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <!-- REPLACE: numarul de telefon in href si text -->
          <li><a href="tel:${PHONE_HREF}">&#128222; ${PHONE_DISPLAY}</a></li>
          <!-- REPLACE: numarul WhatsApp in href -->
          <li><a href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener">&#128172; WhatsApp</a></li>
          <!-- REPLACE: adresa de email -->
          <li><a href="mailto:${EMAIL}">&#9993; ${EMAIL}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      &copy; 2026 Kat Piovra &middot; tricicluri.katpiovra.net &middot; Toate drepturile rezervate.<br>
      RDB XL-Klass4 este marca inregistrata a producatorului. Datele tehnice sunt orientative.
    </div>
  </div>
</footer>

<script>
(function(){
  'use strict';

  // ---- Mobile menu ----
  var toggle = document.querySelector('.menu-toggle');
  var mNav   = document.getElementById('mobile-nav');
  if (toggle && mNav) {
    toggle.addEventListener('click', function(){
      var open = mNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mNav.querySelectorAll('a').forEach(function(l){
      l.addEventListener('click', function(){
        mNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function(e){
      if (!toggle.contains(e.target) && !mNav.contains(e.target)) {
        mNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Smooth scroll with header offset ----
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var hh = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 70;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - hh - 12, behavior: 'smooth' });
    });
  });

  // ---- Contact form: trimitere prin /contact API ----
  var form     = document.getElementById('contact-form');
  var feedback = document.getElementById('form-feedback');

  function showFeedback(msg, isError) {
    feedback.style.display      = 'block';
    feedback.style.background   = isError ? 'rgba(232,85,10,0.14)' : 'rgba(43,232,128,0.14)';
    feedback.style.color        = isError ? '#ffaa80' : '#80ffb0';
    feedback.style.border       = isError ? '1px solid rgba(232,85,10,0.3)' : '1px solid rgba(43,232,128,0.3)';
    feedback.style.borderRadius = '8px';
    feedback.style.padding      = '12px 16px';
    feedback.textContent        = msg;
  }

  if (form && feedback) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name  = (document.getElementById('f-name').value  || '').trim();
      var phone = (document.getElementById('f-phone').value || '').trim();
      var email = (document.getElementById('f-email').value || '').trim();
      var msg   = (document.getElementById('f-msg').value   || '').trim();

      if (!name || !phone || !msg) {
        showFeedback('Te rugam sa completezi numele, telefonul si mesajul.', true);
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled    = true;
      btn.textContent = 'Se trimite...';
      feedback.style.display = 'none';

      fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, phone: phone, email: email, message: msg }),
      })
      .then(function(r){ return r.json(); })
      .then(function(result){
        if (result.ok) {
          showFeedback('Mesaj trimis cu succes! Te vom contacta in curand.', false);
          form.reset();
        } else {
          showFeedback(result.error || 'Eroare la trimitere. Te rugam sa suni direct.', true);
        }
      })
      .catch(function(){
        showFeedback('Eroare de retea. Te rugam sa suni direct sau pe WhatsApp.', true);
      })
      .finally(function(){
        btn.disabled    = false;
        btn.textContent = 'Trimite mesajul';
      });
    });
  }

})();
<\/script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=UTF-8',
        'Cache-Control': 'public, max-age=1800',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      }
    });
  }
};
