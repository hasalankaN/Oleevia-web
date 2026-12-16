(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/_3a89e9._.js", {

"[project]/components/customer/products/ProductCard.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "ProductCard": (()=>ProductCard)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/data/products.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/store/storefrontStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
function ProductCard({ product }) {
    _s();
    const [isPopping, setIsPopping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const currency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "ProductCard.useStorefrontStore[currency]": (s)=>s.currency
    }["ProductCard.useStorefrontStore[currency]"]);
    const wishlistIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "ProductCard.useStorefrontStore[wishlistIds]": (s)=>s.wishlistIds
    }["ProductCard.useStorefrontStore[wishlistIds]"]);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "ProductCard.useStorefrontStore[toggleWishlist]": (s)=>s.toggleWishlist
    }["ProductCard.useStorefrontStore[toggleWishlist]"]);
    const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "ProductCard.useStorefrontStore[addToCart]": (s)=>s.addToCart
    }["ProductCard.useStorefrontStore[addToCart]"]);
    const openQuickView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "ProductCard.useStorefrontStore[openQuickView]": (s)=>s.openQuickView
    }["ProductCard.useStorefrontStore[openQuickView]"]);
    const isWishlisted = wishlistIds.includes(product.id);
    const handleToggleWishlist = ()=>{
        toggleWishlist(product.id);
        setIsPopping(true);
        setTimeout(()=>setIsPopping(false), 450);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "group flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative overflow-hidden rounded-2xl aspect-[3/4] bg-blush-200/60 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: product.image1,
                        onError: (e)=>{
                            e.currentTarget.src = `https://placehold.co/600x800/EAD0C8/59121C?text=${encodeURIComponent(product.name)}`;
                        },
                        alt: product.name,
                        onClick: ()=>openQuickView(product.id),
                        className: "cursor-pointer w-full h-full object-cover transition-all duration-700 ease-luxury lg:group-hover:scale-105 lg:group-hover:opacity-0"
                    }, void 0, false, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: product.image2,
                        onError: (e)=>{
                            e.currentTarget.src = `https://placehold.co/600x800/F5DFD8/59121C?text=${encodeURIComponent(product.name)}`;
                        },
                        alt: `${product.name} alternate view`,
                        onClick: ()=>openQuickView(product.id),
                        className: "hidden lg:block cursor-pointer absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-luxury group-hover:opacity-100 group-hover:scale-100"
                    }, void 0, false, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleToggleWishlist,
                        "aria-label": "Add to Wishlist",
                        className: `absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blush-50/85 backdrop-blur-md flex items-center justify-center text-burgundy hover:bg-blush-50 active:scale-90 transition shadow-sm ${isPopping ? "heart-pop" : ""}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: `w-4 h-4 ${isWishlisted ? "fill-burgundy text-burgundy" : "fill-none"}`,
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            viewBox: "0 0 24 24",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                d: "M12 20.5s-7.5-4.8-9.3-9.2C1.2 7.7 3.8 4.5 7.3 4.5c2 0 3.7 1 4.7 2.5 1-1.5 2.7-2.5 4.7-2.5 3.5 0 6.1 3.2 4.6 6.8-1.8 4.4-9.3 9.2-9.3 9.2z"
                            }, void 0, false, {
                                fileName: "[project]/components/customer/products/ProductCard.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/customer/products/ProductCard.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>openQuickView(product.id),
                        className: "lg:hidden absolute bottom-2.5 right-2.5 z-10 px-3 py-1.5 rounded-full bg-blush-50/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-burgundy border border-burgundy/10 shadow-sm active:bg-burgundy active:text-blush-100 transition",
                        children: "+ Quick Add"
                    }, void 0, false, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden lg:block absolute inset-x-3 bottom-3 z-10 p-2.5 rounded-xl bg-blush-50/90 backdrop-blur-md border border-burgundy/10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-luxury",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[9px] uppercase tracking-[0.22em] text-center text-burgundy/70 mb-1.5",
                                children: "Quick Add Size"
                            }, void 0, false, {
                                fileName: "[project]/components/customer/products/ProductCard.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-4 gap-1.5",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRODUCT_SIZES"].map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>addToCart(product.id, size),
                                        className: "py-1.5 rounded-lg text-[11px] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition",
                                        children: size
                                    }, size, false, {
                                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                                        lineNumber: 101,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/customer/products/ProductCard.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/customer/products/ProductCard.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-2.5 sm:pt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 sm:gap-2 px-0.5 sm:px-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-blush-400 font-medium block",
                                children: product.category
                            }, void 0, false, {
                                fileName: "[project]/components/customer/products/ProductCard.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/customer/products/${product.id}`,
                                className: "block font-serif text-lg sm:text-xl text-burgundy hover:italic transition mt-0.5 truncate sm:whitespace-normal",
                                children: product.name
                            }, void 0, false, {
                                fileName: "[project]/components/customer/products/ProductCard.tsx",
                                lineNumber: 119,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-serif text-sm sm:text-lg font-semibold sm:font-medium text-burgundy/90 sm:text-burgundy shrink-0",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatProductPrice"])(product, currency)
                    }, void 0, false, {
                        fileName: "[project]/components/customer/products/ProductCard.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/customer/products/ProductCard.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/customer/products/ProductCard.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(ProductCard, "a/n8m1blh/lFy1F5QCopWfiKi3U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"]
    ];
});
_c = ProductCard;
var _c;
__turbopack_refresh__.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/components/customer/sections/NewArrivalsSection.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "NewArrivalsSection": (()=>NewArrivalsSection)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/store/storefrontStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$customer$2f$products$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/customer/products/ProductCard.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
function NewArrivalsSection({ limit, isStandalonePage = false, initialCategory }) {
    _s();
    const categories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[categories]": (s)=>s.categories
    }["NewArrivalsSection.useStorefrontStore[categories]"]);
    const products = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[products]": (s)=>s.products
    }["NewArrivalsSection.useStorefrontStore[products]"]);
    const activeCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[activeCategory]": (s)=>s.activeCategory
    }["NewArrivalsSection.useStorefrontStore[activeCategory]"]);
    const searchQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[searchQuery]": (s)=>s.searchQuery
    }["NewArrivalsSection.useStorefrontStore[searchQuery]"]);
    const currency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[currency]": (s)=>s.currency
    }["NewArrivalsSection.useStorefrontStore[currency]"]);
    const setActiveCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[setActiveCategory]": (s)=>s.setActiveCategory
    }["NewArrivalsSection.useStorefrontStore[setActiveCategory]"]);
    const toggleCurrency = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[toggleCurrency]": (s)=>s.toggleCurrency
    }["NewArrivalsSection.useStorefrontStore[toggleCurrency]"]);
    const resetFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "NewArrivalsSection.useStorefrontStore[resetFilters]": (s)=>s.resetFilters
    }["NewArrivalsSection.useStorefrontStore[resetFilters]"]);
    const filterCategories = [
        "All",
        ...categories.map((c)=>c.name)
    ];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NewArrivalsSection.useEffect": ()=>{
            if (initialCategory && (initialCategory === "All" || categories.some({
                "NewArrivalsSection.useEffect": (c)=>c.name === initialCategory
            }["NewArrivalsSection.useEffect"]))) {
                setActiveCategory(initialCategory);
            }
        }
    }["NewArrivalsSection.useEffect"], [
        initialCategory,
        categories,
        setActiveCategory
    ]);
    const filteredProducts = products.filter((p)=>{
        const matchesCategory = activeCategory === "All" || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "new-arrivals",
        className: `bg-blush-100/45 border-t border-burgundy/10 ${isStandalonePage ? "pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28" : "py-16 sm:py-20 lg:py-28"}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-5 sm:gap-6 reveal-up",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-end justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium",
                                            children: "The Latest Edit"
                                        }, void 0, false, {
                                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                            lineNumber: 75,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "font-serif text-3xl sm:text-5xl text-burgundy mt-1 sm:mt-2",
                                            children: "New Arrivals"
                                        }, void 0, false, {
                                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                            lineNumber: 78,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: toggleCurrency,
                                    className: "sm:hidden px-3 py-1.5 rounded-full bg-blush-100 border border-burgundy/15 text-[10px] font-semibold uppercase tracking-wider text-burgundy",
                                    children: currency === "USD" ? "USD $" : "LKR Rs"
                                }, void 0, false, {
                                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                    lineNumber: 83,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap",
                            children: filterCategories.map((category)=>{
                                const isActive = activeCategory === category;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveCategory(category),
                                    className: `shrink-0 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.18em] font-medium transition ${isActive ? "bg-burgundy text-blush-100" : "bg-blush-50 text-burgundy border border-burgundy/15 hover:border-burgundy"}`,
                                    children: category
                                }, category, false, {
                                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                    lineNumber: 96,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                displayedProducts.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-x-7 lg:gap-y-12",
                            children: displayedProducts.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$customer$2f$products$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCard"], {
                                    product: product
                                }, product.id, false, {
                                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                    lineNumber: 117,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 115,
                            columnNumber: 13
                        }, this),
                        limit && filteredProducts.length > limit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-12 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/customer/new-arrivals",
                                className: "btn-liquid inline-block px-8 py-3.5 rounded-full border border-burgundy text-xs uppercase tracking-[0.22em] font-medium text-burgundy",
                                children: [
                                    "View All ",
                                    filteredProducts.length,
                                    " Pieces"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                                lineNumber: 123,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 122,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center py-14 sm:py-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-serif italic text-2xl text-burgundy",
                            children: "No garments matched your search."
                        }, void 0, false, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: resetFilters,
                            className: "mt-4 px-6 py-2.5 rounded-full border border-burgundy text-xs uppercase tracking-widest text-burgundy hover:bg-burgundy hover:text-blush-100 transition",
                            children: "View All Pieces"
                        }, void 0, false, {
                            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                            lineNumber: 137,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
                    lineNumber: 133,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
            lineNumber: 70,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/customer/sections/NewArrivalsSection.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(NewArrivalsSection, "9Azp4cr7rn3CCptrXCYeVHxEl1c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"]
    ];
});
_c = NewArrivalsSection;
var _c;
__turbopack_refresh__.register(_c, "NewArrivalsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/app/(main)/customer/new-arrivals/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),
}]);

//# sourceMappingURL=_3a89e9._.js.map