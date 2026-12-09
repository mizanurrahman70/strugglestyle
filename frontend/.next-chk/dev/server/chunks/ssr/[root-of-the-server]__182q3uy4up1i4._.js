module.exports=[(()=>{"use strict";return["[project]/app/news/page.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NewsPage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostGrid$2f$PostGrid$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/news/PostGrid/PostGrid.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Footer$2f$SiteFooter$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout/Footer/SiteFooter.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$PageTitle$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/PageTitle/PageTitle.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/news.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/services/seo.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
const generateMetadata = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$seo$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildMetadata"])('news');
async function NewsPage() {
    const [intro, stories] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNewsIntro"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$services$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStories"])()
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$PageTitle$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PageTitle"], {
                        variant: "news",
                        title: intro.title,
                        lead: intro.lead,
                        titleId: "news-title"
                    }, void 0, false, {
                        fileName: "[project]/app/news/page.js",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostGrid$2f$PostGrid$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PostGrid"], {
                        stories: stories,
                        readMore: intro.readMore,
                        label: intro.ariaLabel
                    }, void 0, false, {
                        fileName: "[project]/app/news/page.js",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/news/page.js",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2f$Footer$2f$SiteFooter$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SiteFooter"], {}, void 0, false, {
                fileName: "[project]/app/news/page.js",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/news/page.js",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/components/news/PostCard/PostCard.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PostCard",
    ()=>PostCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Img$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/Img.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$icons$2f$ArrowRightIcon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/icons/ArrowRightIcon.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$classes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/news/PostCard/classes.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$newsClasses$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/news/PostCard/newsClasses.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
function PostCard({ story, index = 0, readMore = 'Read article', variant = 'home' }) {
    const news = variant === 'news';
    const c = news ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$newsClasses$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newsCardClasses"] : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$classes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["postCardClasses"];
    const image = news ? story.cardImage : story.homeImage;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: `/news/${story.slug}`,
        className: c.card,
        style: {
            '--d': `${(index * 0.08).toFixed(2)}s`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: c.image,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$Img$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Img"], {
                    media: image,
                    alt: news ? image.alt : '',
                    className: c.img
                }, void 0, false, {
                    fileName: "[project]/components/news/PostCard/PostCard.jsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: c.body,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: c.meta,
                        children: [
                            news ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: c.tag,
                                children: story.tag
                            }, void 0, false, {
                                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                                lineNumber: 21,
                                columnNumber: 19
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: c.tag,
                                children: story.tag
                            }, void 0, false, {
                                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                                lineNumber: 21,
                                columnNumber: 58
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                dateTime: story.date,
                                children: story.dateLabel
                            }, void 0, false, {
                                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/news/PostCard/PostCard.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: c.title,
                        children: story.title
                    }, void 0, false, {
                        fileName: "[project]/components/news/PostCard/PostCard.jsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: c.desc,
                        children: story.teaser
                    }, void 0, false, {
                        fileName: "[project]/components/news/PostCard/PostCard.jsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: c.link,
                        children: [
                            readMore,
                            ' ',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$icons$2f$ArrowRightIcon$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowRightIcon"], {
                                ...news ? {} : {
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round'
                                },
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/news/PostCard/PostCard.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/news/PostCard/PostCard.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/news/PostCard/PostCard.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),"[project]/components/news/PostCard/classes.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "postCardClasses",
    ()=>postCardClasses
]);
// News card (legacy .news-card on Home). `group/news` is the card; `group-[:is(:hover,:focus-visible)]/news:`
// reproduces the legacy `.news-card:hover X, .news-card:focus-visible X` pairs. The lift uses the CSS
// `translate` property so it doesn't fight the reveal's `transform`; on wide hover screens the card
// instead grows upward through a negative top margin (legacy comment, index.html "Desktop: the card grows").
const on = 'news-on:';
const postCardClasses = {
    card: 'news-card group/news rv relative block rounded-std border border-border bg-white p-2 text-text ' + '[transition:opacity_.8s_var(--ease)_var(--d,0s),transform_.8s_var(--ease)_var(--d,0s),translate_.3s_ease,box-shadow_.3s_ease,border-color_.3s_ease,margin-top_.55s_var(--ease),margin-bottom_.55s_var(--ease)]! ' + '[&:is(:hover,:focus-visible)]:z-[2] [&:is(:hover,:focus-visible)]:border-[#E3C98E] [&:is(:hover,:focus-visible)]:shadow-[0_18px_40px_rgba(0,0,0,.12)] ' + '[&:is(:hover,:focus-visible)]:[translate:0_-8px] ' + 'hover-desk:[&:is(:hover,:focus-visible)]:[translate:none] hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-46px)] ' + 'hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-46px]',
    image: 'relative h-0 overflow-hidden rounded-small bg-soft pt-[62.5%] [transition:padding-top_.55s_var(--ease)] ' + `hover-desk:${on}pt-[70%] hover-desk-short:${on}pt-[62.5%]`,
    img: `absolute inset-0 size-full object-cover [transition:transform_.55s_var(--ease)] ${on}[transform:scale(1.05)]`,
    body: 'px-4 pt-5 pb-[18px]',
    meta: 'mb-[14px] flex items-center gap-[10px] text-[13px] text-muted',
    tag: 'rounded-[999px] bg-[#F4EBD8] px-3 py-[5px] text-[12px] font-semibold text-green-700',
    title: 'mb-[18px] text-[18px] leading-[1.4] font-semibold [transition:color_.3s_ease,margin-bottom_.55s_var(--ease)] ' + `${on}mb-2 ${on}text-green-700 touch:mb-2`,
    desc: 'line-clamp-2 max-h-0 text-[14px] leading-[1.5] text-[#6E665A] opacity-0 [transform:translateY(6px)] ' + '[transition:opacity_.4s_ease,max-height_.55s_var(--ease),transform_.4s_ease,margin-bottom_.55s_var(--ease)] ' + `${on}mb-4 ${on}max-h-[60px] ${on}opacity-100 ${on}[transform:none] ` + 'touch:mb-4 touch:max-h-[60px] touch:opacity-100 touch:[transform:none]',
    link: 'inline-flex items-center gap-2 text-[14px] font-semibold text-green-700 [&_svg]:size-[14px] [&_svg]:[transition:transform_.3s_ease] ' + `${on}[&_svg]:[transform:translateX(4px)]`
};
}),"[project]/components/news/PostCard/newsClasses.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "newsCardClasses",
    ()=>newsCardClasses
]);
// News page card (legacy .post on news.html). Same behaviour as the Home card (classes.js) with
// the News page's own box: the card clips its photo, which has an 8px margin, and the body has
// its own padding. The lift uses `translate` so it doesn't fight the reveal's `transform`.
const on = 'news-on:';
const newsCardClasses = {
    card: 'group/news rv relative block overflow-hidden rounded-std border border-border bg-white text-text ' + '[transition:opacity_.8s_var(--ease)_var(--d,0s),transform_.8s_var(--ease)_var(--d,0s),translate_.3s_ease,box-shadow_.3s_ease,border-color_.3s_ease,margin-top_.55s_var(--ease),margin-bottom_.55s_var(--ease)]! ' + '[&:is(:hover,:focus-visible)]:z-[2] [&:is(:hover,:focus-visible)]:border-[#E3C98E] [&:is(:hover,:focus-visible)]:shadow-[0_18px_40px_rgba(0,0,0,.12)] ' + '[&:is(:hover,:focus-visible)]:[translate:0_-8px] ' + 'hover-desk:[&:is(:hover,:focus-visible)]:[translate:none] hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-50px)] ' + 'hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-50px]',
    image: 'relative mx-2 mt-2 h-0 overflow-hidden rounded-small pt-[62.5%] [transition:padding-top_.55s_var(--ease)] ' + `hover-desk:${on}pt-[70%] hover-desk-short:${on}pt-[62.5%]`,
    img: `absolute inset-0 size-full object-cover [transition:transform_.55s_var(--ease)] ${on}[transform:scale(1.05)]`,
    body: 'px-[22px] pt-5 pb-6',
    meta: 'flex items-center gap-[10px] text-[13px] text-muted',
    tag: 'rounded-[999px] bg-green-100 px-[10px] py-[3px] text-[12px] font-semibold text-green-700',
    title: 'mt-[14px] mb-4 text-[20px] leading-[1.3] [transition:color_.3s_ease,margin-bottom_.55s_var(--ease)] ' + `${on}mb-2 ${on}text-green-700 touch:mb-2`,
    desc: 'line-clamp-2 max-h-0 text-[14px] leading-[1.5] text-[#6E665A] opacity-0 [transform:translateY(6px)] ' + '[transition:opacity_.4s_ease,max-height_.55s_var(--ease),transform_.4s_ease,margin-bottom_.55s_var(--ease)] ' + `${on}mb-4 ${on}max-h-[60px] ${on}opacity-100 ${on}[transform:none] ` + 'touch:mb-4 touch:max-h-[60px] touch:opacity-100 touch:[transform:none]',
    link: 'inline-flex items-center gap-2 text-[15px] font-semibold text-green-700 [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] ' + `${on}[&_svg]:[transform:translateX(4px)]`
};
}),"[project]/components/news/PostGrid/PostGrid.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PostGrid",
    ()=>PostGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$PostCard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/news/PostCard/PostCard.jsx [app-rsc] (ecmascript)");
;
;
function PostGrid({ stories, readMore, label }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "news",
        "aria-label": label,
        className: "pt-[72px] pb-28 phone:pt-14 phone:pb-20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-[repeat(4,1fr)] gap-5 lt-960:grid-cols-[1fr_1fr] phone:grid-cols-[1fr]",
                children: stories.map((story, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$news$2f$PostCard$2f$PostCard$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PostCard"], {
                        story: story,
                        index: i,
                        readMore: readMore,
                        variant: "news"
                    }, story.id, false, {
                        fileName: "[project]/components/news/PostGrid/PostGrid.jsx",
                        lineNumber: 10,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/news/PostGrid/PostGrid.jsx",
                lineNumber: 8,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/news/PostGrid/PostGrid.jsx",
            lineNumber: 7,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/news/PostGrid/PostGrid.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/PageTitle/ArticleEyebrow.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Category tag and publication date above an article title.
__turbopack_context__.s([
    "ArticleEyebrow",
    ()=>ArticleEyebrow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function ArticleEyebrow({ tag, date, dateLabel, classes }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: classes.eyebrow,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: classes.tag,
                children: tag
            }, void 0, false, {
                fileName: "[project]/components/shared/PageTitle/ArticleEyebrow.jsx",
                lineNumber: 5,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                className: classes.time,
                dateTime: date,
                children: dateLabel
            }, void 0, false, {
                fileName: "[project]/components/shared/PageTitle/ArticleEyebrow.jsx",
                lineNumber: 6,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/shared/PageTitle/ArticleEyebrow.jsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/PageTitle/PageTitle.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PageTitle",
    ()=>PageTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$ArticleEyebrow$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/PageTitle/ArticleEyebrow.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$TitleText$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/PageTitle/TitleText.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$classes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/PageTitle/classes.js [app-rsc] (ecmascript)");
;
;
;
;
function PageTitle({ variant, title, lead, titleId, eyebrow, reveal = true, children }) {
    const c = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$classes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["titleClasses"][variant];
    const rv = reveal ? 'rv' : '';
    if (variant === 'sustainability') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: `page-title ${c.section}`,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `${c.head} ${rv}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: c.h1,
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                                    lineNumber: 17,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                                lineNumber: 16,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: c.lead,
                                children: lead
                            }, void 0, false, {
                                fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                                lineNumber: 19,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                        lineNumber: 15,
                        columnNumber: 11
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                lineNumber: 14,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
            lineNumber: 13,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `page-title ${c.section}`,
        "aria-labelledby": titleId,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `wrap ${rv}`,
            children: [
                eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$ArticleEyebrow$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArticleEyebrow"], {
                    ...eyebrow,
                    classes: c
                }, void 0, false, {
                    fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                    lineNumber: 30,
                    columnNumber: 21
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    id: titleId,
                    className: c.h1,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$PageTitle$2f$TitleText$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TitleText"], {
                        title: title,
                        emClass: c.em
                    }, void 0, false, {
                        fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                lead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: c.lead,
                    children: lead
                }, void 0, false, {
                    fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                    lineNumber: 34,
                    columnNumber: 18
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: c.rule,
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/shared/PageTitle/PageTitle.jsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),"[project]/components/shared/PageTitle/TitleText.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


// A title that is a plain string or a list of parts ({ text, em }), where `em` words are emphasised.
__turbopack_context__.s([
    "TitleText",
    ()=>TitleText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function TitleText({ title, emClass }) {
    if (typeof title === 'string') return title;
    return title.map((part, i)=>part.em ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
            className: emClass,
            children: part.text
        }, i, false, {
            fileName: "[project]/components/shared/PageTitle/TitleText.jsx",
            lineNumber: 6,
            columnNumber: 7
        }, this) : part.text);
}
}),"[project]/components/shared/PageTitle/classes.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "titleClasses",
    ()=>titleClasses
]);
// Title band classes (legacy .page-title on About, Sustainability, News and Article; each page's own CSS).
const rule = 'mx-auto mt-7 block h-[6px] w-24 rounded-[3px] bg-orange';
const band = 'border-b border-border bg-soft text-center';
const titleClasses = {
    // About: title with an emphasised word, then the rule. Smaller h1 on tall desktop screens.
    about: {
        section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
        h1: 'mx-auto max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance desk-tall:text-[clamp(28px,3vw,40px)]',
        em: 'not-italic text-green-700',
        rule
    },
    // News list: title, lead, rule.
    news: {
        section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
        h1: 'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
        lead: 'lead mx-auto max-w-[640px]',
        rule
    },
    // Article: category tag and date above the title, a muted lead, rule.
    article: {
        section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
        eyebrow: 'mb-4 flex items-center justify-center gap-[14px] text-[13px] text-muted',
        tag: 'rounded-[999px] bg-green-100 px-[11px] py-1 text-[12px] font-semibold text-green-700',
        time: '[font-variant-numeric:tabular-nums]',
        h1: 'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
        lead: 'lead mx-auto max-w-[720px] text-[18px] text-muted text-pretty phone:text-[16px]',
        rule
    },
    // Sustainability: title + lead in a centred grid; the focus links follow as children.
    sustainability: {
        section: 'border-b border-border bg-soft pt-[84px] pb-24 phone:pt-[72px] phone:pb-16',
        head: 'grid grid-cols-1 justify-items-center gap-5 text-center lt-960:gap-4',
        h1: 'mt-4 text-[clamp(32px,3.6vw,48px)] tracking-[-.035em] desk-tall:text-[clamp(28px,3vw,40px)]',
        lead: 'lead mx-auto max-w-[720px] text-balance'
    }
};
}),"[project]/components/ui/Img.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Img",
    ()=>Img
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/media.js [app-rsc] (ecmascript)");
;
;
function Img({ media, src, alt, width, height, loading = 'lazy', ...props }) {
    const url = (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mediaUrl"])(media ?? src);
    if (!url) return null;
    return(// eslint-disable-next-line @next/next/no-img-element
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: url,
        alt: alt ?? media?.alt ?? '',
        width: width ?? media?.width ?? undefined,
        height: height ?? media?.height ?? undefined,
        loading: loading,
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/Img.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this));
}
}),"[project]/components/ui/icons/ArrowRightIcon.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Legacy icon: CTA arrow (header, buttons, card "go"). Default attributes match the legacy markup; pass props to override.
__turbopack_context__.s([
    "ArrowRightIcon",
    ()=>ArrowRightIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
function ArrowRightIcon(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M5 12h14M13 6l6 6-6 6"
        }, void 0, false, {
            fileName: "[project]/components/ui/icons/ArrowRightIcon.jsx",
            lineNumber: 5,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/icons/ArrowRightIcon.jsx",
        lineNumber: 4,
        columnNumber: 5
    }, this);
}
}),"[project]/data/news.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// News stories: Strapi collection "article". From legacy/article.html (bodies), legacy/news.html
// (news cards) and legacy/index.html (home "Latest" cards). Bodies use Strapi's Blocks rich-text
// shape: { type: 'heading' | 'paragraph', children: [{ text, bold? }] }.
__turbopack_context__.s([
    "newsIntro",
    ()=>newsIntro,
    "stories",
    ()=>stories
]);
;
const h2 = (text)=>({
        type: 'heading',
        level: 2,
        children: [
            {
                text
            }
        ]
    });
const p = (...children)=>({
        type: 'paragraph',
        children: children.map((c)=>typeof c === 'string' ? {
                text: c
            } : c)
    });
const b = (text)=>({
        text,
        bold: true
    });
const newsIntro = {
    title: 'Latest from Struggle Style',
    lead: 'Fresh updates from our factory floor: new fabrics, sustainability milestones and stories from the team behind your garments.',
    ariaLabel: 'News and insights',
    readMore: 'Read article',
    backLabel: 'Back to News',
    notFound: {
        title: 'Article not found',
        text: 'This story link is unavailable. Return to the news page to choose another article.'
    }
};
const stories = [
    {
        id: 1,
        slug: 'denim-finishing',
        tag: 'Denim',
        date: '2026-10-12',
        dateLabel: '12 Oct 2026',
        title: 'How low-water washing changes denim finishing',
        teaser: 'How ozone and laser finishing use far less water while keeping the worn-in look buyers ask for.',
        lead: 'Ozone and laser finishing can help create a worn-in look with fewer conventional wet-process steps. The best results still begin with the fabric and finish target.',
        cardImage: {
            url: 'images/denim-close.jpg',
            alt: 'Denim pocket stitching'
        },
        homeImage: {
            url: 'images/denim-close.jpg',
            alt: ''
        },
        figure: {
            image: {
                url: 'images/denim-close.jpg',
                alt: 'Close detail of denim pocket stitching'
            },
            caption: 'Denim finishing choices affect both the surface character and the process behind it.'
        },
        body: [
            h2('Start with the finish you need'),
            p('A worn-in denim look can come from several combinations of abrasion, washing and surface treatment. Before selecting a process, define what matters in the sample: shade, contrast, hand feel, placement and consistency across sizes.'),
            p('Laser equipment uses controlled light to mark or fade selected areas. Ozone treatment can alter indigo tone in a finishing process. They are different tools, and neither is a one-step substitute for every wash recipe.'),
            h2('Check the whole process'),
            p('Water and chemical use depend on the fabric, machine, recipe and the additional rinsing or softening needed to reach the approved result. A lower-water claim should be assessed against the complete finish, not a single operation in isolation.'),
            p('For a development sample, compare the look and feel against the original reference, then confirm durability and repeatability before placing a bulk order. Keep the approved sample and process notes together so the target is clear to the production team.')
        ]
    },
    {
        id: 2,
        slug: 'cotton-choices',
        tag: 'Materials',
        date: '2026-09-28',
        dateLabel: '28 Sep 2026',
        title: 'Choosing between organic, recycled and blended cotton',
        teaser: 'How each cotton option affects hand feel, cost, certification and lead time for your next collection.',
        lead: 'The fiber choice affects the fabric’s feel, performance, sourcing paperwork and end-of-life options. Start with the garment’s job, then compare the evidence behind each material claim.',
        cardImage: {
            url: 'images/fabric-rolls.jpg',
            alt: 'Stacked fabric rolls'
        },
        homeImage: {
            url: 'images/fabric-rolls.jpg',
            alt: ''
        },
        figure: {
            image: {
                url: 'images/fabric-rolls.jpg',
                alt: 'Fabric rolls stacked together in a textile workspace'
            },
            caption: 'Fabric selection is a balance of product requirements and verifiable sourcing information.'
        },
        body: [
            h2('What each option tells you'),
            p(b('Organic cotton'), ' refers to how the cotton is grown under a defined standard. Ask which certification or chain-of-custody documents support the claim, and confirm that the documents cover the material being ordered.'),
            p(b('Recycled cotton'), ' can come from different feedstocks, including textile waste. Ask what the recycled input is, how its share is documented and whether the resulting yarn meets the strength and appearance requirements of the product.'),
            p(b('Blended cotton'), ' combines cotton with another fiber to meet a particular hand feel, stretch, durability or cost target. The mix can affect care, recycling routes and the evidence needed to substantiate material claims.'),
            h2('Choose against the product brief'),
            p('Request a swatch or development sample, compare it against the garment’s performance needs and review the supporting paperwork before approving a material. Check shade, shrinkage, surface appearance and care instructions on the finished construction, not just on a fiber description.'),
            p('For a clear comparison, share one specification with each mill or supplier: fiber composition, weight, finish, color and required documents. That makes differences easier to assess without relying on broad labels alone.')
        ]
    },
    {
        id: 3,
        slug: 'buyer-guide',
        tag: 'Buyer Guide',
        date: '2026-09-09',
        dateLabel: '09 Sep 2026',
        title: 'MOQs, lead times and Incoterms explained for new importers',
        teaser: 'A plain-language guide to minimum orders, production timelines and who pays for shipping at each stage.',
        lead: 'Three terms shape an apparel order: the quantity a supplier can make, the time required to make it, and how shipping responsibilities are divided.',
        cardImage: {
            url: 'images/port.jpg',
            alt: 'Cargo port with freight containers ready for shipment'
        },
        homeImage: {
            url: 'images/port.jpg',
            alt: ''
        },
        figure: {
            image: {
                url: 'images/port.jpg',
                alt: 'Cargo port with freight containers ready for shipment'
            },
            caption: 'Production planning and shipping terms should be agreed before an order is confirmed.'
        },
        body: [
            h2('Minimum order quantity'),
            p('An MOQ is the smallest order a supplier or mill is prepared to accept. It can vary by garment style, fabric, color, trim and production setup. Ask whether the quantity applies per style, color or size range, and confirm any material minimums separately.'),
            h2('Lead time'),
            p('A useful timeline separates development and approvals from bulk production and shipment. Fabric availability, lab dips, sample sign-off, trim sourcing and inspection can all affect the calendar. Ask what event starts the quoted lead time and which approvals must be complete first.'),
            h2('Incoterms'),
            p('Incoterms set out which party arranges transport, handles specified costs and carries risk at defined points in the shipment. The named place or port matters. Put the exact rule and location in the purchase contract, and confirm the current edition with your freight or trade adviser.'),
            p('Before confirming an order, align the quantity basis, approval dates, production timeline, delivery location and shipping term in writing. This gives both sides a shared plan to work from.')
        ]
    },
    {
        id: 4,
        slug: 'quality-checks',
        tag: 'Quality',
        date: '2026-08-21',
        dateLabel: '21 Aug 2026',
        title: 'Inside our inline quality checks, from cutting to packing',
        teaser: 'The checkpoints our QC team runs on every line to catch defects before garments leave the factory.',
        lead: 'Checking quality during production gives a team a chance to catch a problem near the operation where it began, rather than finding it only at final inspection.',
        // Legacy: the News card uses sew-woman.jpg, the Home card sew-line.jpg.
        cardImage: {
            url: 'images/sew-woman.jpg',
            alt: 'Operator checking stitching on a sewing line'
        },
        homeImage: {
            url: 'images/sew-line.jpg',
            alt: ''
        },
        figure: {
            image: {
                url: 'images/sew-woman.jpg',
                alt: 'Garment operator checking stitching at a sewing line'
            },
            caption: 'Regular checks help teams compare work on the line with the approved specification.'
        },
        body: [
            h2('Check at the points that matter'),
            p('Inline checks happen while garments are being made. The exact checkpoints depend on the style and its specification, but teams commonly review cut panels, construction, measurements, stitching and workmanship as work moves through the line.'),
            p('Comparing early pieces with the approved sample can reveal a mismatch before it is repeated across a larger batch. A clear measurement method and agreed tolerances help make those checks consistent.'),
            h2('Record the finding and follow through'),
            p('When a defect appears, record what was found, where it occurred and what correction was agreed. Recheck the next pieces after the correction, and share recurring issues with the people responsible for the relevant operation.'),
            p('Finishing and packing checks still matter. Confirm the final appearance, labels, folding and packing details against the buyer’s specification so the inspection covers the complete garment, not only the sewing stage.')
        ]
    }
];
}),"[project]/services/news.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


// News service. Strapi later: GET /api/articles?sort=date:desc and /api/articles?filters[slug][$eq]=…
__turbopack_context__.s([
    "getNewsIntro",
    ()=>getNewsIntro,
    "getStories",
    ()=>getStories,
    "getStory",
    ()=>getStory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/news.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/utils/media.js [app-rsc] (ecmascript)");
;
;
;
;
const normalize = (s)=>({
        ...s,
        cardImage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMedia"])(s.cardImage),
        homeImage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMedia"])(s.homeImage),
        figure: {
            ...s.figure,
            image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$utils$2f$media$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toMedia"])(s.figure.image)
        }
    });
const getStories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>[
        ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stories"]
    ].sort((a, b)=>b.date.localeCompare(a.date)).map(normalize));
const getStory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async (slug)=>{
    const story = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stories"].find((s)=>s.slug === slug);
    return story ? normalize(story) : null;
});
const getNewsIntro = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$news$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newsIntro"]);
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/news/page.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/news/page.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__182q3uy4up1i4._.js.map