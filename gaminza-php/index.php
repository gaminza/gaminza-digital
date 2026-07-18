<?php
require_once 'translations.php';
$lang = 'pt'; // Idioma padrão

// 1. Prioridade para escolha manual via GET
if (isset($_GET['lang']) && in_array($_GET['lang'], ['pt', 'en', 'es', 'de', 'ar', 'zh', 'ru', 'fr', 'it'])) {
    $lang = $_GET['lang'];
    setcookie('lang', $lang, time() + (365 * 24 * 60 * 60), '/');
}
// 2. Segunda prioridade para cookie (lembrar escolha anterior)
elseif (isset($_COOKIE['lang']) && in_array($_COOKIE['lang'], ['pt', 'en', 'es', 'de', 'ar', 'zh', 'ru', 'fr', 'it'])) {
    $lang = $_COOKIE['lang'];
}
// 3. Terceira prioridade: Detector automático do navegador
else {
    $browser_langs = explode(',', $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '');
    foreach ($browser_langs as $bl) {
        $clean_lang = substr($bl, 0, 2);
        if (in_array($clean_lang, ['pt', 'en', 'es', 'de', 'ar', 'zh', 'ru', 'fr', 'it'])) {
            $lang = $clean_lang;
            break;
        }
    }
}
$t = $translations[$lang];

// Exporting translations to JS for minor UI feedbacks
$js_translations = json_encode([
    'form_sending' => $t['form_sending'],
    'form_error_connection' => $t['form_error_connection'],
    'lang' => $lang
]);
?>
<script>window.t = <?= $js_translations ?>;</script>

<!DOCTYPE html>
<html lang="<?= $lang ?>" <?php if ($lang === 'ar')
      echo 'dir="rtl"'; ?>>

<head>
    <meta charset="UTF-8">
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18093509599"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'AW-18093509599');
    </script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    <title><?php
    if ($lang == 'pt')
        echo 'Gaminza | Desenvolvimento de Sites e Landing Pages de Elite';
    elseif ($lang == 'es')
        echo 'Gaminza | Desarrollo de Sitios Web y Landing Pages de Elite';
    elseif ($lang == 'de')
        echo 'Gaminza | Elite Webentwicklung und Landing Pages';
    elseif ($lang == 'ar')
        echo 'Gaminza | تطوير المواقع وصفحات الهبوط النخبوية';
    elseif ($lang == 'fr')
        echo 'Gaminza | Développement de Sites Web et Landing Pages d\'Élite';
    elseif ($lang == 'it')
        echo 'Gaminza | Sviluppo di Siti Web e Landing Page d\'Élite';
    elseif ($lang == 'ru')
        echo 'Gaminza | Разработка элитных веб-сайтов и лендингов';
    elseif ($lang == 'zh')
        echo 'Gaminza | 精英级网站与落地页开发';
    else
        echo 'Gaminza | Elite Web Development & High-Conversion Landing Pages';
    ?></title>

    <!-- SEO Meta Tags -->
    <meta name="description" content="<?php
    if ($lang == 'pt')
        echo 'Agência Gaminza - Criamos Websites, Landing Pages, E-commerces e Web Plataformas de alta performance com design premium e foco em conversão.';
    elseif ($lang == 'es')
        echo 'Agencia Gaminza - Creamos Sitios Web, Landing Pages, E-commerces y Plataformas Web de alto rendimiento con diseño premium y enfoque en conversión.';
    elseif ($lang == 'de')
        echo 'Gaminza Agentur - Wir erstellen Hochleistungs-Websites, Landing Pages, E-Commerce und Web-Plattformen mit Premium-Design und Fokus auf Konversion.';
    elseif ($lang == 'ar')
        echo 'وكالة Gaminza - نقوم بإنشاء مواقع إلكترونية، صفحات هبوط، متاجر إلكترونية ومنصات ويب عالية الأداء بتصميم متميز وتركيز على التحويل.';
    elseif ($lang == 'fr')
        echo 'Agence Gaminza - Nous créons des sites Web, des pages de destination, des e-commerces et des plateformes Web hautes performances avec un design premium et un accent sur la conversion.';
    elseif ($lang == 'it')
        echo 'Agenzia Gaminza - Creiamo siti Web, landing page, e-commerce e piattaforme Web ad alte prestazioni con un design premium e un\'attenzione alla conversione.';
    elseif ($lang == 'ru')
        echo 'Агентство Gaminza - Мы создаем высокопроизводительные веб-сайты, лендинги, интернет-магазины и веб-платформы с премиальным дизайном и упором на конверсию.';
    elseif ($lang == 'zh')
        echo 'Gaminza 机构 - 我们以优质的设计和专注于转化为核心，创建高性能网站、落地页、电子商务和 Web 平台。';
    else
        echo 'Gaminza Agency - We create high-performance Websites, Landing Pages, E-commerces, and Web Platforms with premium design and a focus on conversion.';
    ?>">

    <!-- Multilingual SEO (hreflang) -->
    <link rel="canonical" href="https://gaminza.com/">
    <link rel="alternate" hreflang="x-default" href="https://gaminza.com/">
    <link rel="alternate" hreflang="pt-br" href="https://gaminza.com/?lang=pt">
    <link rel="alternate" hreflang="en" href="https://gaminza.com/?lang=en">
    <link rel="alternate" hreflang="es" href="https://gaminza.com/?lang=es">
    <link rel="alternate" hreflang="de" href="https://gaminza.com/?lang=de">
    <link rel="alternate" hreflang="ar" href="https://gaminza.com/?lang=ar">
    <link rel="alternate" hreflang="fr" href="https://gaminza.com/?lang=fr">
    <link rel="alternate" hreflang="it" href="https://gaminza.com/?lang=it">
    <link rel="alternate" hreflang="ru" href="https://gaminza.com/?lang=ru">
    <link rel="alternate" hreflang="zh" href="https://gaminza.com/?lang=zh">

    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#4ade80',
                        secondary: '#6366f1',
                        accent: '#a855f7',
                        dark: '#050505',
                    }
                }
            }
        }
    </script>

    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap" rel="stylesheet">

    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <!-- AOS Animation Library -->
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

    <!-- Custom CSS -->
    <link rel="stylesheet" href="assets/css/style.css">

    <!-- Intl-Tel-Input CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/css/intlTelInput.css">

    <!-- Facebook Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window,document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '660673243125101');
    fbq('track', 'PageView');
    </script>
    <noscript>
        <img height="1" width="1" style="display:none"
            src="https://www.facebook.com/tr?id=660673243125101&ev=PageView&noscript=1"/>
    </noscript>
    <!-- End Facebook Pixel Code -->
</head>

<body class="bg-[#050505] text-white">

    <!-- Ambient Background -->
    <div class="fixed inset-0 pointer-events-none -z-10 bg-black">
        <div class="bg-grid"></div>
        <div class="blob blob-1 animate-pulse-slow"></div>
        <div class="blob blob-2 animate-pulse-slow" style="animation-delay: 3s;"></div>
    </div>




    <!-- Navigation -->
    <header class="fixed top-0 left-0 w-full z-50">
        <nav class="header-pill glass mt-6 md:mt-10" id="main-header">
            <a href="#home" class="flex items-center gap-3 group">
                <img src="media/gaminza-logo.png" alt="Gaminza"
                    class="h-8 md:h-10 w-auto hover:rotate-12 transition-transform">
                <span class="text-xl md:text-2xl font-black tracking-tighter uppercase italic">Gaminza</span>
            </a>

            <div class="hidden md:flex gap-10 items-center text-xs font-bold uppercase tracking-widest text-gray-400">
                <a href="#services" class="hover:text-primary transition-colors"><?= $t['nav_services'] ?></a>
                <a href="#portfolio" class="hover:text-primary transition-colors"><?= $t['nav_portfolio'] ?></a>
                <a href="#pricing"
                    class="hidden lg:block hover:text-primary transition-colors"><?= $t['nav_pricing'] ?></a>
                <a href="#contact" class="hover:text-primary transition-colors"><?= $t['nav_contact'] ?></a>
            </div>

            <div class="flex items-center gap-4">
                <!-- Language Selector -->
                <div class="relative group" id="lang-selector">
                    <button
                        class="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest text-white">
                        <?php if ($lang === 'pt'): ?>
                            <img src="https://flagcdn.com/w40/br.png" class="w-4 h-4 rounded-full object-cover" alt="PT">
                            <span class="hidden lg:inline">Português</span>
                        <?php elseif ($lang === 'es'): ?>
                            <img src="https://flagcdn.com/w40/es.png" class="w-4 h-4 rounded-full object-cover" alt="ES">
                            <span class="hidden lg:inline">Español</span>
                        <?php elseif ($lang === 'de'): ?>
                            <img src="https://flagcdn.com/w40/de.png" class="w-4 h-4 rounded-full object-cover" alt="DE">
                            <span class="hidden lg:inline">Deutsch</span>
                        <?php elseif ($lang === 'ar'): ?>
                            <img src="https://flagcdn.com/w40/sa.png" class="w-4 h-4 rounded-full object-cover" alt="AR">
                            <span class="hidden lg:inline">العربية</span>
                        <?php elseif ($lang === 'fr'): ?>
                            <img src="https://flagcdn.com/w40/fr.png" class="w-4 h-4 rounded-full object-cover" alt="FR">
                            <span class="hidden lg:inline">Français</span>
                        <?php elseif ($lang === 'it'): ?>
                            <img src="https://flagcdn.com/w40/it.png" class="w-4 h-4 rounded-full object-cover" alt="IT">
                            <span class="hidden lg:inline">Italiano</span>
                        <?php elseif ($lang === 'ru'): ?>
                            <img src="https://flagcdn.com/w40/ru.png" class="w-4 h-4 rounded-full object-cover" alt="RU">
                            <span class="hidden lg:inline">Русский</span>
                        <?php elseif ($lang === 'zh'): ?>
                            <img src="https://flagcdn.com/w40/cn.png" class="w-4 h-4 rounded-full object-cover" alt="ZH">
                            <span class="hidden lg:inline">中文</span>
                        <?php else: ?>
                            <img src="https://flagcdn.com/w40/us.png" class="w-4 h-4 rounded-full object-cover" alt="EN">
                            <span class="hidden lg:inline">English</span>
                        <?php endif; ?>
                        <i data-lucide="chevron-down" class="w-3 h-3 text-gray-400"></i>
                    </button>

                    <div
                        class="absolute top-full <?php echo $lang === 'ar' ? 'left-0' : 'right-0'; ?> mt-2 w-40 glass rounded-2xl p-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50">
                        <button onclick="setLanguage('pt')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'pt' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/br.png" class="w-5 h-5 rounded-full object-cover"
                                alt="PT">
                            <span class="text-xs font-bold text-white">Português</span>
                            <?php if ($lang == 'pt'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('en')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'en' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/us.png" class="w-5 h-5 rounded-full object-cover"
                                alt="EN">
                            <span class="text-xs font-bold text-white">English</span>
                            <?php if ($lang == 'en'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('es')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'es' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/es.png" class="w-5 h-5 rounded-full object-cover"
                                alt="ES">
                            <span class="text-xs font-bold text-white">Español</span>
                            <?php if ($lang == 'es'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('de')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'de' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/de.png" class="w-5 h-5 rounded-full object-cover"
                                alt="DE">
                            <span class="text-xs font-bold text-white">Deutsch</span>
                            <?php if ($lang == 'de'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('ar')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'ar' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/sa.png" class="w-5 h-5 rounded-full object-cover"
                                alt="AR">
                            <span class="text-xs font-bold text-white">العربية</span>
                            <?php if ($lang == 'ar'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('fr')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'fr' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/fr.png" class="w-5 h-5 rounded-full object-cover"
                                alt="FR">
                            <span class="text-xs font-bold text-white">Français</span>
                            <?php if ($lang == 'fr'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('it')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'it' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/it.png" class="w-5 h-5 rounded-full object-cover"
                                alt="IT">
                            <span class="text-xs font-bold text-white">Italiano</span>
                            <?php if ($lang == 'it'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('ru')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'ru' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/ru.png" class="w-5 h-5 rounded-full object-cover"
                                alt="RU">
                            <span class="text-xs font-bold text-white">Русский</span>
                            <?php if ($lang == 'ru'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                        <button onclick="setLanguage('zh')"
                            class="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-left <?= $lang == 'zh' ? 'bg-white/10' : '' ?>">
                            <img src="https://flagcdn.com/w40/cn.png" class="w-5 h-5 rounded-full object-cover"
                                alt="ZH">
                            <span class="text-xs font-bold text-white">中文</span>
                            <?php if ($lang == 'zh'): ?>
                                <i data-lucide="check" class="w-3 h-3 text-primary ml-auto"></i>
                            <?php endif; ?>
                        </button>
                    </div>
                </div>

                <a href="#contact"
                    class="hidden sm:block px-6 py-2 bg-white text-black text-xs font-black rounded-full uppercase transition-all hover:bg-primary">
                    <?= $t['nav_start_project'] ?>
                </a>
                <div class="md:hidden flex items-center gap-3">
                    <button class="text-white" id="menu-toggle">
                        <i data-lucide="menu"></i>
                    </button>
                </div>
            </div>
        </nav>

        <!-- Mobile Menu -->
        <div id="mobile-menu"
            class="hidden absolute top-full left-0 w-full glass mt-2 p-6 flex flex-col gap-4 text-center font-bold uppercase tracking-widest text-sm z-40">
            <a href="#services"><?= $t['nav_services'] ?></a>
            <a href="#portfolio"><?= $t['nav_portfolio'] ?></a>
            <a href="#pricing"><?= $t['nav_pricing'] ?></a>
            <a href="#contact"><?= $t['nav_contact'] ?></a>

            <div class="h-px bg-white/5 my-2"></div>

            <div class="flex justify-center gap-4">
                <button onclick="setLanguage('pt')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'pt' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/br.png" class="w-4 h-4 rounded-full object-cover" alt="PT">
                    PT
                </button>
                <button onclick="setLanguage('en')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'en' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/us.png" class="w-4 h-4 rounded-full object-cover" alt="EN">
                    EN
                </button>
                <button onclick="setLanguage('es')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'es' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/es.png" class="w-4 h-4 rounded-full object-cover" alt="ES">
                    ES
                </button>
                <button onclick="setLanguage('de')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'de' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/de.png" class="w-4 h-4 rounded-full object-cover" alt="DE">
                    DE
                </button>
                <button onclick="setLanguage('ar')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'ar' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/sa.png" class="w-4 h-4 rounded-full object-cover" alt="AR">
                    AR
                </button>
                <button onclick="setLanguage('fr')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'fr' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/fr.png" class="w-4 h-4 rounded-full object-cover" alt="FR">
                    FR
                </button>
                <button onclick="setLanguage('it')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'it' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/it.png" class="w-4 h-4 rounded-full object-cover" alt="IT">
                    IT
                </button>
                <button onclick="setLanguage('ru')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'ru' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/ru.png" class="w-4 h-4 rounded-full object-cover" alt="RU">
                    RU
                </button>
                <button onclick="setLanguage('zh')"
                    class="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 <?= $lang == 'zh' ? 'bg-white text-black' : 'bg-white/5 text-white' ?>">
                    <img src="https://flagcdn.com/w40/cn.png" class="w-4 h-4 rounded-full object-cover" alt="ZH">
                    ZH
                </button>
            </div>
        </div>
    </header>

    <main>
        <!-- Hero Section -->
        <section id="home" class="min-h-screen flex items-center pt-24 pb-12">
            <div class="container mx-auto px-6">
                <div class="grid lg:grid-cols-12 gap-12 items-center">
                    <!-- Left Column: Main Headline -->
                    <div class="lg:col-span-8">
                        <div
                            class="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
                            <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            <span class="text-primary font-bold uppercase tracking-widest text-[10px]">Development
                                Studio</span>
                        </div>

                        <h1 class="hero-title mb-6" data-aos="fade-right">
                            <span class="text-reveal"><?= $t['hero_title_1'] ?></span>
                            <span class="text-reveal"><?= $t['hero_title_2'] ?></span>
                            <span class="text-outline"><?= $t['hero_title_3'] ?></span>
                        </h1>

                        <div class="flex flex-wrap gap-4 mt-10" data-aos="fade-up" data-aos-delay="400">
                            <a href="#contact" class="btn-premium">
                                <span><?= $t['hero_cta_start'] ?></span>
                                <i data-lucide="arrow-right" class="w-5 h-5"></i>
                            </a>
                            <a href="#portfolio"
                                class="px-8 py-4 glass border-white/5 rounded-2xl font-bold hover:bg-white/5 transition-all flex items-center gap-2 group">
                                <?= $t['hero_cta_portfolio'] ?>
                                <i data-lucide="external-link"
                                    class="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Right Column: Description & Social Proof -->
                    <div class="lg:col-span-4 lg:pl-12 flex flex-col gap-10" data-aos="fade-left">
                        <div>
                            <p
                                class="text-gray-400 text-lg md:text-xl leading-relaxed border-l-2 border-primary/30 pl-6 py-2">
                                <?= $t['hero_subtitle'] ?>
                            </p>
                        </div>

                        <div class="grid grid-cols-2 gap-6">
                            <div class="glass p-4 rounded-2xl border-white/5">
                                <span class="text-2xl font-black block text-primary">+1.600</span>
                                <span
                                    class="text-[10px] uppercase font-bold tracking-widest text-gray-500"><?= $t['hero_stats_projects'] ?></span>
                            </div>
                            <div class="glass p-4 rounded-2xl border-white/5">
                                <span class="text-2xl font-black block text-secondary">99%</span>
                                <span
                                    class="text-[10px] uppercase font-bold tracking-widest text-gray-500"><?= $t['hero_stats_satisfaction'] ?></span>
                            </div>
                        </div>

                        <div class="flex gap-8 items-center opacity-30">
                            <i data-lucide="framer" class="w-6 h-6"></i>
                            <i data-lucide="figma" class="w-6 h-6"></i>
                            <i data-lucide="github" class="w-6 h-6"></i>
                            <i data-lucide="code" class="w-6 h-6"></i>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Section -->
        <section id="services" class="py-20 md:py-32 relative">
            <div class="container mx-auto px-6">
                <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div class="max-w-2xl" data-aos="fade-right">
                        <h2 class="text-primary font-bold uppercase tracking-widest text-sm mb-4">
                            <?= $t['services_expertise'] ?>
                        </h2>
                        <h3 class="text-4xl md:text-6xl font-bold leading-tight"><?= $t['services_title'] ?><br><span
                                class="text-gradient"><?= $t['span_growth'] ?? $t['services_span'] ?></span></h3>
                    </div>
                    <p class="text-gray-500 md:w-1/3 mb-4" data-aos="fade-left">
                        <?= $t['services_desc'] ?>
                    </p>
                </div>

                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <!-- Service 1 -->
                    <div class="premium-card group" data-aos="fade-up">
                        <div
                            class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform">
                            <i data-lucide="layout" class="w-8 h-8"></i>
                        </div>
                        <h4 class="text-2xl font-bold mb-4"><?= $t['service_lp_title'] ?></h4>
                        <p class="text-gray-500 text-sm leading-relaxed mb-6">
                            <?= $t['service_lp_desc'] ?>
                        </p>
                        <ul class="text-xs space-y-2 text-gray-400">
                            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3 h-3 text-primary"></i>
                                <?= $t['service_lp_f1'] ?></li>
                            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3 h-3 text-primary"></i>
                                <?= $t['service_lp_f2'] ?></li>
                        </ul>
                    </div>

                    <!-- Service 2 -->
                    <div class="premium-card group" data-aos="fade-up" data-aos-delay="100">
                        <div
                            class="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 text-secondary group-hover:scale-110 transition-transform">
                            <i data-lucide="shopping-cart" class="w-8 h-8"></i>
                        </div>
                        <h4 class="text-2xl font-bold mb-4"><?= $t['service_ecommerce_title'] ?></h4>
                        <p class="text-gray-500 text-sm leading-relaxed mb-6">
                            <?= $t['service_ecommerce_desc'] ?>
                        </p>
                        <ul class="text-xs space-y-2 text-gray-400">
                            <li class="flex items-center gap-2"><i data-lucide="check"
                                    class="w-3 h-3 text-secondary"></i> <?= $t['service_ecommerce_f1'] ?></li>
                            <li class="flex items-center gap-2"><i data-lucide="check"
                                    class="w-3 h-3 text-secondary"></i> <?= $t['service_ecommerce_f2'] ?></li>
                        </ul>
                    </div>

                    <!-- Service 3 -->
                    <div class="premium-card group" data-aos="fade-up" data-aos-delay="200">
                        <div
                            class="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 text-accent group-hover:scale-110 transition-transform">
                            <i data-lucide="layers" class="w-8 h-8"></i>
                        </div>
                        <h4 class="text-2xl font-bold mb-4"><?= $t['service_platforms_title'] ?></h4>
                        <p class="text-gray-500 text-sm leading-relaxed mb-6">
                            <?= $t['service_platforms_desc'] ?>
                        </p>
                        <ul class="text-xs space-y-2 text-gray-400">
                            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3 h-3 text-accent"></i>
                                <?= $t['service_platforms_f1'] ?></li>
                            <li class="flex items-center gap-2"><i data-lucide="check" class="w-3 h-3 text-accent"></i>
                                <?= $t['service_platforms_f2'] ?></li>
                        </ul>
                    </div>

                    <!-- Service 4 -->
                    <div class="premium-card group" data-aos="fade-up" data-aos-delay="300">
                        <div
                            class="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 text-blue-500 group-hover:scale-110 transition-transform">
                            <i data-lucide="monitor" class="w-8 h-8"></i>
                        </div>
                        <h4 class="text-2xl font-bold mb-4"><?= $t['service_websites_title'] ?></h4>
                        <p class="text-gray-500 text-sm leading-relaxed mb-6">
                            <?= $t['service_websites_desc'] ?>
                        </p>
                        <ul class="text-xs space-y-2 text-gray-400">
                            <li class="flex items-center gap-2"><i data-lucide="check"
                                    class="w-3 h-3 text-blue-500"></i> <?= $t['service_websites_f1'] ?></li>
                            <li class="flex items-center gap-2"><i data-lucide="check"
                                    class="w-3 h-3 text-blue-500"></i> <?= $t['service_websites_f2'] ?></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Marquee / Tech Stack -->
        <div class="py-12 border-y border-white/5 overflow-hidden">
            <div class="flex gap-20 whitespace-nowrap animate-marquee">
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">JavaScript</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">PHP
                    Development</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">UI/UX
                    Design</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">Tailwind
                    CSS</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">MySQL
                    Expert</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">Next-Gen
                    Web</span>
                <!-- Duplicate for loop -->
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">JavaScript</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">PHP
                    Development</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">UI/UX
                    Design</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">Tailwind
                    CSS</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">MySQL
                    Expert</span>
                <span class="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter">Next-Gen
                    Web</span>
            </div>
        </div>


        <!-- Portfolio Section -->
        <section id="portfolio" class="py-20 md:py-32 bg-[#080808]">
            <div class="container mx-auto px-6">
                <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div data-aos="fade-right">
                        <h2 class="text-primary font-bold uppercase tracking-widest text-sm mb-4">
                            <?= $t['nav_portfolio'] ?>
                        </h2>
                        <h3 class="text-4xl md:text-6xl font-bold">
                            <?= $t['portfolio_title_1'] ?> <br> <span
                                class="text-gradient"><?= $t['portfolio_span'] ?></span>
                        </h3>
                    </div>
                </div>

            </div> <!-- Close Container -->

            <?php
            $projects = [
                ['name' => 'Pablo Marçal', 'img' => 'portfolio/metodo-ip.png'],
                ['name' => 'Gusttavo Lima', 'img' => 'portfolio/gusttavo-lima.png'],
                ['name' => 'WOUFX', 'img' => 'portfolio/woufx.png'],
                ['name' => 'Mari Maria Makeup', 'img' => 'portfolio/mari-maria-makeup.png'],
                ['name' => 'Loovi', 'img' => 'portfolio/loovi.png'],
                ['name' => 'Project 1', 'img' => 'portfolio/1.webp'],
                ['name' => 'Project 2', 'img' => 'portfolio/2.webp'],
                ['name' => 'Project 3', 'img' => 'portfolio/3.webp'],
                ['name' => 'Project 4', 'img' => 'portfolio/4.webp'],
                ['name' => 'Project 5', 'img' => 'portfolio/5.webp'],
                ['name' => 'Project 6', 'img' => 'portfolio/6.webp'],
            ];

            $total = count($projects);
            $row1 = array_slice($projects, 0, ceil($total / 2));
            $row2 = array_slice($projects, ceil($total / 2));
            ?>

            <div class="mt-10 overflow-hidden">
                <div class="portfolio-marquee-wrapper">
                    <!-- Row 1: Left -->
                    <div class="portfolio-marquee-track marquee-left">
                        <?php
                        $loopRow1 = array_merge($row1, $row1);
                        foreach ($loopRow1 as $p): ?>
                            <div class="portfolio-card-marquee group">
                                <img src="<?= $p['img'] ?>" loading="lazy" alt="<?= $p['name'] ?>">
                                <div class="portfolio-overlay">
                                    <h4 class="text-xl font-bold text-white mb-2"><?= $p['name'] ?></h4>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>

                    <!-- Row 2: Right -->
                    <div class="portfolio-marquee-track marquee-right">
                        <?php
                        $loopRow2 = array_merge($row2, $row2);
                        foreach ($loopRow2 as $p): ?>
                            <div class="portfolio-card-marquee group">
                                <img src="<?= $p['img'] ?>" loading="lazy" alt="<?= $p['name'] ?>">
                                <div class="portfolio-overlay">
                                    <h4 class="text-xl font-bold text-white mb-2"><?= $p['name'] ?></h4>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </section>

        <!-- Process Section -->
        <section id="process" class="py-20 md:py-32">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto text-center mb-16 md:mb-24" data-aos="fade-up">
                    <h2 class="text-primary font-bold uppercase tracking-widest text-sm mb-4"><?= $t['process_title'] ?>
                    </h2>
                    <h3 class="text-4xl md:text-5xl font-bold"><?= $t['process_subtitle'] ?> <span
                            class="text-gradient"><?= $t['process_span'] ?></span></h3>
                </div>

                <div class="grid md:grid-cols-3 gap-12 relative">
                    <!-- Step 1 -->
                    <div class="relative z-10" data-aos="fade-up">
                        <div class="text-8xl font-black text-white/5 absolute -top-10 -left-6 z-0">01</div>
                        <div class="relative z-10">
                            <h4 class="text-2xl font-bold mb-4"><?= $t['process_step1_title'] ?></h4>
                            <p class="text-gray-500 leading-relaxed">
                                <?= $t['process_step1_desc'] ?>
                            </p>
                        </div>
                    </div>

                    <!-- Step 2 -->
                    <div class="relative z-10" data-aos="fade-up" data-aos-delay="200">
                        <div class="text-8xl font-black text-white/5 absolute -top-10 -left-6 z-0">02</div>
                        <div class="relative z-10">
                            <h4 class="text-2xl font-bold mb-4"><?= $t['process_step2_title'] ?></h4>
                            <p class="text-gray-500 leading-relaxed">
                                <?= $t['process_step2_desc'] ?>
                            </p>
                        </div>
                    </div>

                    <!-- Step 3 -->
                    <div class="relative z-10" data-aos="fade-up" data-aos-delay="400">
                        <div class="text-8xl font-black text-white/5 absolute -top-10 -left-6 z-0">03</div>
                        <div class="relative z-10">
                            <h4 class="text-2xl font-bold mb-4"><?= $t['process_step3_title'] ?></h4>
                            <p class="text-gray-500 leading-relaxed">
                                <?= $t['process_step3_desc'] ?>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing Section -->
        <section id="pricing" class="py-20 md:py-32 relative">
            <div class="container mx-auto px-6 text-white">
                <!-- Header -->
                <div class="text-center mb-20" data-aos="fade-up">
                    <span
                        class="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6"><?= $t['pricing_title'] ?></span>
                    <h2 class="text-4xl md:text-6xl font-black mb-6"><?= $t['pricing_subtitle'] ?> <br><span
                            class="text-gradient"><?= $t['pricing_span'] ?></span></h2>
                    <p class="text-gray-500 max-w-2xl mx-auto text-lg italic"><?= $t['pricing_desc'] ?></p>
                </div>

                <div class="grid lg:grid-cols-3 gap-8 lg:gap-4 max-w-7xl mx-auto items-center py-10">
                    <!-- Plan 1: PRO -->
                    <div class="glass p-10 rounded-[3.5rem] relative overflow-hidden group border border-[#b166ff]/20 hover:border-[#b166ff]/50 transition-all duration-500 lg:scale-95 lg:opacity-80 hover:opacity-100 hover:scale-100 z-10"
                        data-aos="fade-up" data-aos-delay="100">
                        <div class="card-decoration">
                            <div class="decoration-blob blob-purple"></div>
                            <div class="decoration-shape shape-1"></div>
                            <div class="decoration-shape shape-2"></div>
                        </div>

                        <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-4">
                                <h3 class="text-3xl font-black uppercase"><?= $t['plan_pro'] ?></h3>
                            </div>
                            <p class="text-gray-300 font-bold mb-2"><?= $t['plan_pro_sub'] ?></p>
                            <p class="text-gray-500 text-sm mb-6 leading-relaxed"><?= $t['plan_pro_desc'] ?></p>

                            <div class="mb-10 text-sm font-bold flex items-center gap-2 text-[#b166ff]">
                                <i data-lucide="clock" class="w-4 h-4"></i> <?= $t['delivery_7'] ?>
                            </div>

                            <a href="#contact"
                                class="flex items-center justify-center w-full py-5 bg-[#b166ff] text-black font-black uppercase tracking-widest rounded-2xl hover:scale-[1.03] transition-all shadow-[0_10px_30px_rgba(177,102,255,0.3)] mb-10 text-xs text-center px-4">
                                <?= $t['cta_plan'] ?>
                            </a>

                            <ul class="space-y-4 text-sm">
                                <li class="flex items-start gap-4 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#b166ff] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_strat_design'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#b166ff] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_lp_structure'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#b166ff] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_contact_int'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#b166ff] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_responsive'] ?></span>
                                </li>
                                <li class="flex items-start gap-4 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#b166ff] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_speed'] ?></span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Plan 2: SPECIAL -->
                    <div class="pricing-card-special glass p-10 rounded-[3.5rem] relative group border-2 border-[#ccff00] transition-all duration-500 shadow-[0_20px_60px_rgba(204,255,0,0.2)] lg:scale-110 z-30"
                        data-aos="fade-up">
                        <div class="featured-badge"><?= $t['plan_featured'] ?></div>
                        <div class="card-decoration">
                            <div class="decoration-blob blob-green"></div>
                            <div class="decoration-shape shape-1"></div>
                            <div class="decoration-shape shape-3"></div>
                        </div>

                        <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-4">
                                <h3 class="text-3xl font-black uppercase"><?= $t['plan_special'] ?></h3>
                            </div>
                            <p class="text-gray-100 font-bold mb-2"><?= $t['plan_special_sub'] ?></p>
                            <p class="text-gray-400 text-sm mb-6 leading-relaxed"><?= $t['plan_special_desc'] ?></p>

                            <div class="mb-10 text-sm font-bold flex items-center gap-2 text-[#ccff00]">
                                <i data-lucide="clock" class="w-4 h-4"></i> <?= $t['delivery_12'] ?>
                            </div>

                            <a href="#contact"
                                class="flex items-center justify-center w-full py-5 bg-[#ccff00] text-black font-black uppercase tracking-widest rounded-2xl hover:scale-[1.03] transition-all shadow-[0_15px_40px_rgba(204,255,0,0.3)] mb-10 text-xs text-center px-4">
                                <?= $t['cta_plan'] ?>
                            </a>

                            <ul class="space-y-4 text-sm font-medium">
                                <li class="flex items-start gap-3 text-gray-100">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_everything_pro'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_5_pages'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_nav_structure'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_seo_basic'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_api_int'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_full_design'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_copy'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-200">
                                    <i data-lucide="check" class="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_support'] ?></span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Plan 3: ELITE -->
                    <div class="glass p-10 rounded-[3.5rem] relative overflow-hidden group border border-[#facc15]/20 hover:border-[#facc15]/50 transition-all duration-500 lg:scale-95 lg:opacity-80 hover:opacity-100 hover:scale-100 z-10"
                        data-aos="fade-up" data-aos-delay="200">
                        <div class="card-decoration">
                            <div class="decoration-blob blob-yellow"></div>
                            <div class="decoration-shape shape-1"></div>
                            <div class="decoration-shape shape-4"></div>
                        </div>

                        <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-4">
                                <h3 class="text-3xl font-black uppercase"><?= $t['plan_elite'] ?></h3>
                            </div>
                            <p class="text-gray-300 font-bold mb-2"><?= $t['plan_elite_sub'] ?></p>
                            <p class="text-gray-500 text-sm mb-6 leading-relaxed"><?= $t['plan_elite_desc'] ?></p>

                            <div class="mb-10 text-sm font-bold flex items-center gap-2 text-[#facc15]">
                                <i data-lucide="clock" class="w-4 h-4"></i> <?= $t['delivery_20'] ?>
                            </div>

                            <a href="#contact"
                                class="flex items-center justify-center w-full py-5 bg-[#facc15] text-black font-black uppercase tracking-widest rounded-2xl hover:scale-[1.03] transition-all shadow-[0_10px_30px_rgba(250,204,21,0.3)] mb-10 text-xs text-center px-4">
                                <?= $t['cta_plan'] ?>
                            </a>

                            <div
                                class="text-[10px] font-black uppercase tracking-widest text-[#facc15] mb-6 flex items-center gap-2">
                                <span><?= $t['plan_performance'] ?></span>
                            </div>

                            <ul class="space-y-4 text-sm">
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_everything_special'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_store_complete'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_payment_int'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_checkout'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_shipping'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_management'] ?></span>
                                </li>
                                <li class="flex items-start gap-3 text-gray-400">
                                    <i data-lucide="check" class="w-4 h-4 text-[#facc15] shrink-0 mt-0.5"></i>
                                    <span><?= $t['feat_training'] ?></span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="py-20 bg-[#050505] border-t border-white/5">
            <div class="container mx-auto px-6">
                <div class="grid lg:grid-cols-2 gap-20 items-center">
                    <div data-aos="fade-right">
                        <span
                            class="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6"><?= $t['contact_title'] ?></span>
                        <h2 class="text-4xl md:text-5xl font-black mb-6 leading-[1.1]">
                            <?= $t['contact_subtitle'] ?> <br>
                            <span class="text-gradient"><?= $t['contact_span'] ?></span>
                        </h2>
                        <p class="text-gray-500 text-base mb-10 max-w-md">
                            <?= $t['contact_desc'] ?>
                        </p>

                        <div class="space-y-5">
                            <a href="https://www.instagram.com/gaminzadigital" target="_blank"
                                class="flex items-center p-4 glass rounded-3xl border border-white/10 hover:border-accent/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300">
                                <div
                                    class="w-12 h-12 glass rounded-xl flex items-center justify-center text-accent shrink-0 mr-5 group-hover:bg-accent/20 transition-all">
                                    <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4.162 4.162 0 110-8.324 4.162 4.162 0 010 8.324zM18.406 4.162a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
                                    </svg>
                                </div>
                                <div>
                                    <p
                                        class="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                                        Instagram</p>
                                    <p class="text-base md:text-lg font-bold">@gaminzadigital</p>
                                </div>
                            </a>

                            <a href="https://wa.me/5538991387495" target="_blank"
                                class="flex items-center p-4 glass rounded-3xl border border-white/10 hover:border-green-500/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300">
                                <div
                                    class="w-12 h-12 glass rounded-xl flex items-center justify-center text-green-500 shrink-0 mr-5 group-hover:bg-green-500/20 transition-all">
                                    <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.402 0 .01 5.393.008 12.043c0 2.126.54 4.197 1.566 6.06L0 24l6.102-1.6c1.805.984 3.83 1.503 5.893 1.505h.005c6.648 0 12.04-5.393 12.042-12.043a11.77 11.77 0 00-3.517-8.525z" />
                                    </svg>
                                </div>
                                <div>
                                    <p
                                        class="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                                        WhatsApp</p>
                                    <p class="text-base md:text-lg font-bold">+55 38 99138-7495</p>
                                </div>
                            </a>

                            <a href="https://t.me/gaminzadigital" target="_blank"
                                class="flex items-center p-4 glass rounded-3xl border border-white/10 hover:border-blue-500/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300">
                                <div
                                    class="w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-400 shrink-0 mr-5 group-hover:bg-blue-400/20 transition-all">
                                    <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M11.944 0C5.356 0 0 5.365 0 12c0 6.635 5.356 12 11.944 12 6.588 0 11.944-5.365 11.944-12C23.888 5.365 18.532 0 11.944 0zM18.044 8.239l-2.028 9.546c-.15.672-.547.838-.909.633l-3.085-2.274-1.487 1.431c-.164.164-.303.302-.622.302l.221-3.138 5.717-5.165c.248-.221-.054-.344-.383-.125l-7.067 4.451-3.041-.951c-.663-.207-.676-.663.138-.98l11.888-4.58c.55-.207 1.03.124.856.88z">
                                        </path>
                                    </svg>
                                </div>
                                <div>
                                    <p
                                        class="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                                        Telegram</p>
                                    <p class="text-base md:text-lg font-bold">@gaminzadigital</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div class="glass p-6 md:p-10 rounded-3xl border border-white/5 relative" data-aos="fade-left">
                        <form id="contact-form" class="space-y-8 relative z-10">
                            <div class="grid md:grid-cols-2 gap-8">
                                <div class="space-y-2 lg:col-span-2">
                                    <label
                                        class="text-xs font-bold uppercase text-gray-500 ml-1"><?= $t['contact_name_placeholder'] ?></label>
                                    <input type="text" name="name" required
                                        class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all"
                                        placeholder="<?= $t['contact_name_placeholder'] ?>">
                                </div>
                                <div class="space-y-2 lg:col-span-2">
                                    <label
                                        class="text-xs font-bold uppercase text-gray-500 ml-1"><?= $t['contact_email_placeholder'] ?></label>
                                    <input type="email" name="email" required
                                        class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all"
                                        placeholder="<?= $t['contact_email_placeholder'] ?>">
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-xs font-bold uppercase text-gray-500 ml-1"><?= $t['contact_phone_placeholder'] ?></label>
                                <div class="international-phone">
                                    <input type="tel" id="phone" name="phone" required
                                        class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all">
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-xs font-bold uppercase text-gray-500 ml-1"><?= $lang == 'pt' ? 'Mensagem' : 'Message' ?></label>
                                <textarea name="message" required rows="4"
                                    class="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all"
                                    placeholder="<?= $t['contact_msg_placeholder'] ?>"></textarea>
                            </div>

                            <button type="submit"
                                class="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl hover:bg-primary transition-all flex justify-center items-center gap-3">
                                <span><?= $t['contact_submit'] ?></span>
                                <i data-lucide="send" class="w-5 h-5"></i>
                            </button>

                            <div id="form-message" class="hidden text-center p-4 rounded-xl"></div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="py-20 border-t border-white/5">
        <div class="container mx-auto px-6">
            <div class="flex flex-col md:flex-row justify-between items-center gap-12">
                <a href="#home" class="flex items-center gap-3 group cursor-pointer">
                    <img src="media/gaminza-logo.png" alt="Gaminza"
                        class="h-8 w-auto grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                    <span
                        class="text-xl font-black tracking-tighter uppercase opacity-50 group-hover:opacity-100 transition-all">Gaminza</span>
                </a>

                <div class="flex gap-10 text-xs font-bold uppercase tracking-widest text-gray-500">
                    <a href="https://www.instagram.com/gaminzadigital" target="_blank"
                        class="flex items-center gap-2 hover:text-white transition-colors">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                        Instagram
                    </a>
                    <a href="https://wa.me/5538991387495" target="_blank"
                        class="flex items-center gap-2 hover:text-white transition-colors">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.402 0 .01 5.393.008 12.043c0 2.126.54 4.197 1.566 6.06L0 24l6.102-1.6c1.805.984 3.83 1.503 5.893 1.505h.005c6.648 0 12.04-5.393 12.042-12.043a11.77 11.77 0 00-3.517-8.525z" />
                        </svg>
                        WhatsApp
                    </a>
                    <a href="https://t.me/gaminzdigital" target="_blank"
                        class="flex items-center gap-2 hover:text-white transition-colors">
                        <i data-lucide="send" class="w-4 h-4"></i>
                        Telegram
                    </a>
                </div>

                <p class="text-gray-600 text-[10px] uppercase font-bold tracking-[0.2em]">
                    &copy; <?php echo date('Y'); ?> Gaminza —
                    <?= $t['rights_reserved'] ?>
                </p>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/intlTelInput.min.js"></script>
    <script src="assets/js/script.js"></script>
</body>

</html>