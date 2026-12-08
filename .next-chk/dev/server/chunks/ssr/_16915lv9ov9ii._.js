module.exports=[(()=>{"use strict";return["[project]/app/layout.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "generateMetadata",
    ()=>generateMetadata,
    "generateViewport",
    ()=>generateViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/seo.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/settings.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$RevealObserver$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/RevealObserver.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$SiteHeader$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/Header/SiteHeader.jsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
async function generateMetadata() {
    const { seo } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteSettings"])();
    return {
        title: seo.defaultTitle,
        description: seo.defaultDescription,
        icons: {
            icon: {
                url: '/images/favicon.svg',
                type: 'image/svg+xml'
            }
        }
    };
}
async function generateViewport() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildViewport"])('home');
}
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        "data-scroll-behavior": "smooth",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                        src: "/scripts/intro.js"
                    }, void 0, false, {
                        fileName: "[project]/app/layout.js",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "preload",
                        href: "/fonts/jost-normal-latin.woff2",
                        as: "font",
                        type: "font/woff2",
                        crossOrigin: ""
                    }, void 0, false, {
                        fileName: "[project]/app/layout.js",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/layout.js",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$SiteHeader$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteHeader"], {}, void 0, false, {
                        fileName: "[project]/app/layout.js",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$RevealObserver$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RevealObserver"], {}, void 0, false, {
                        fileName: "[project]/app/layout.js",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/app/layout.js",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/layout.js",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),"[project]/components/layout/Header/HeaderShell.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HeaderShell",
    ()=>HeaderShell
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const HeaderShell = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call HeaderShell() from the server but HeaderShell is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/layout/Header/HeaderShell.jsx", "HeaderShell");
}),"[project]/components/layout/Header/HeaderShell.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$HeaderShell$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/layout/Header/HeaderShell.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$HeaderShell$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/layout/Header/SiteHeader.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/settings.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$HeaderShell$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/Header/HeaderShell.jsx [app-rsc] (ecmascript)");
;
;
;
async function SiteHeader() {
    const settings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteSettings"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Header$2f$HeaderShell$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HeaderShell"], {
        settings: settings
    }, void 0, false, {
        fileName: "[project]/components/layout/Header/SiteHeader.jsx",
        lineNumber: 7,
        columnNumber: 10
    }, this);
}
}),"[project]/components/layout/RevealObserver.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RevealObserver",
    ()=>RevealObserver
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const RevealObserver = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call RevealObserver() from the server but RevealObserver is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/layout/RevealObserver.jsx", "RevealObserver");
}),"[project]/components/layout/RevealObserver.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$RevealObserver$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/layout/RevealObserver.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$RevealObserver$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/data/settings.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Site-wide settings: one Strapi single type ("site-setting"). Copied from the legacy footer, header
// and <head> (legacy/*.html). Every mailto/tel link and the footer read from here.
__turbopack_context__.s([
    "pageSeo",
    ()=>pageSeo,
    "siteSettings",
    ()=>siteSettings
]);
;
const siteSettings = {
    id: 1,
    name: 'Struggle Style Inc.',
    shortName: 'Struggle Style',
    tagline: 'Quality textiles and apparel, manufactured with efficiency and sustainability for brands worldwide.',
    copyright: '© 2026 Struggle Style Inc. All rights reserved.',
    logo: {
        onDark: {
            url: 'images/logo-gold-dark.svg',
            alt: 'Struggle Style',
            width: 3700,
            height: 1524
        },
        onLight: {
            url: 'images/logo-gold.svg',
            alt: '',
            width: 3700,
            height: 1524
        },
        // Article pages: the light logo alone, with alt text. Product pages: the older green PNG logo.
        single: {
            url: 'images/logo-gold.svg',
            alt: 'Struggle Style',
            width: 3700,
            height: 1524
        },
        product: {
            url: 'images/logo-new.png',
            alt: 'Struggle Style'
        }
    },
    contact: {
        email: 'info@strugglestyle.net',
        phone: '+1 (267) 536-8321',
        phoneHref: 'tel:+12675368321',
        whatsapp: '+1 (267) 536-8321',
        whatsappHref: 'https://wa.me/12675368321',
        // Footer contact block: two lines (legacy: "2221 Powel Avenue, 1st Floor,<br>Bronx, NY 10462").
        addressLines: [
            '2221 Powel Avenue, 1st Floor,',
            'Bronx, NY 10462'
        ]
    },
    offices: [
        {
            id: 1,
            name: 'Head office',
            address: '2221 Powel Avenue, 1st Floor, Bronx, NY 10462'
        },
        {
            id: 2,
            name: 'Hong Kong office',
            address: 'Kwong Yuen Building 2/F, Flat-P, 4 Kam Lam Street, Kowloon, Hong Kong'
        },
        {
            id: 3,
            name: 'Bangladesh office',
            address: 'Azhar Comfort Complex, Level 9, GA-130/A, Progati Sharani, Gulshan-1, Dhaka 1212'
        }
    ],
    social: [
        {
            id: 1,
            network: 'linkedin',
            label: 'LinkedIn',
            url: 'https://www.linkedin.com/in/struggle-style-wear-952125307'
        },
        {
            id: 2,
            network: 'instagram',
            label: 'Instagram',
            url: 'https://www.instagram.com/strugglestylewear'
        },
        {
            id: 3,
            network: 'facebook',
            label: 'Facebook',
            url: 'https://www.facebook.com/share/zWskqrghouEvd4Uw'
        },
        {
            id: 4,
            network: 'x',
            label: 'X',
            url: 'https://x.com/struggl86081532'
        }
    ],
    nav: [
        {
            id: 1,
            label: 'Home',
            href: '/'
        },
        {
            id: 2,
            label: 'Products',
            href: '/products'
        },
        {
            id: 3,
            label: 'Manufacturing',
            href: '/manufacturing'
        },
        {
            id: 4,
            label: 'Sustainability',
            href: '/sustainability'
        },
        {
            id: 5,
            label: 'About',
            href: '/about'
        },
        {
            id: 6,
            label: 'News',
            href: '/news'
        }
    ],
    cta: {
        label: 'Get a Quote',
        href: '/quote'
    },
    // Footer "Information" column. The legacy links go nowhere ("#"), except Contact (per-page target).
    infoLinks: [
        {
            id: 1,
            label: 'Terms & Conditions',
            href: '#'
        },
        {
            id: 2,
            label: 'Privacy Policy',
            href: '#'
        },
        {
            id: 3,
            label: 'Cookies',
            href: '#'
        },
        {
            id: 4,
            label: 'Contact',
            href: '#'
        }
    ],
    seo: {
        defaultTitle: 'Struggle Style | Responsible Apparel Manufacturing',
        titleTemplate: '%s | Struggle Style',
        defaultDescription: 'Struggle Style manufactures lingerie, denim, sweaters, wovens and knits for brands in the US, Canada, the UK, the EU and Latin America.',
        themeColor: '#2B241C',
        productThemeColor: '#11402A'
    }
};
const pageSeo = {
    home: {
        title: 'Struggle Style | Responsible Apparel Manufacturing',
        description: null
    },
    products: {
        title: 'Products | Struggle Style',
        description: null
    },
    manufacturing: {
        title: 'Manufacturing | Struggle Style',
        description: null
    },
    news: {
        title: 'News | Struggle Style',
        description: null
    },
    quote: {
        title: 'Get a Quote | Struggle Style',
        description: null
    },
    about: {
        title: 'About Us | Struggle Style',
        description: 'About Struggle Style Inc.: a message from our CEO on bringing together apparel and art, from Bangladesh to New York.'
    },
    sustainability: {
        title: 'Sustainability | Struggle Style',
        description: 'How Struggle Style reduces environmental impact, lowers emissions, minimises waste and uses resources efficiently across apparel manufacturing.'
    },
    article: {
        title: 'Article | Struggle Style',
        description: 'Stories and practical guides from Struggle Style on garment manufacturing, materials and quality.'
    },
    notFound: {
        title: 'Article not found | Struggle Style',
        description: null
    },
    // Both product pages share the woven description in legacy (denim.html is a copy of woven.html).
    productDenim: {
        title: 'Denim | Struggle Style',
        description: 'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.'
    },
    productWoven: {
        title: 'Woven | Struggle Style',
        description: 'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.'
    }
};
}),"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime;
}),"[project]/services/seo.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Page metadata for Next.js `metadata` / `viewport` exports (spec: content-data-layer, "Per-page metadata").
// Titles and descriptions come from the content layer (data/settings.js pageSeo), so Strapi can own them.
__turbopack_context__.s([
    "buildMetadata",
    ()=>buildMetadata,
    "buildViewport",
    ()=>buildViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/settings.js [app-rsc] (ecmascript)");
;
;
async function buildMetadata(key, overrides = {}) {
    const { title, description } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPageSeo"])(key);
    return {
        title,
        description,
        ...overrides
    };
}
async function buildViewport(key) {
    const { seo } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteSettings"])();
    const product = key === 'productDenim' || key === 'productWoven';
    return {
        width: 'device-width',
        initialScale: 1,
        themeColor: product ? seo.productThemeColor : seo.themeColor
    };
}
}),"[project]/services/settings.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Site settings service (spec: content-data-layer, "Single place for site settings").
// Strapi later: GET /api/site-setting?populate=* -> normalize to this shape.
__turbopack_context__.s([
    "getPageSeo",
    ()=>getPageSeo,
    "getSiteSettings",
    ()=>getSiteSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/settings.js [app-rsc] (ecmascript)");
;
;
;
const getSiteSettings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteSettings"]);
const getPageSeo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async (key)=>{
    const page = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pageSeo"][key];
    if (!page) throw new Error(`Unknown page SEO key: ${key}`);
    return {
        title: page.title,
        description: page.description ?? __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$settings$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteSettings"].seo.defaultDescription
    };
});
})]})(),"[project]/app/layout.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=_16915lv9ov9ii._.js.map