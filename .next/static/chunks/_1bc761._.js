(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/_1bc761._.js", {

"[project]/lib/utils.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "cn": (()=>cn)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/data/products.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "DEMO_CUSTOMERS": (()=>DEMO_CUSTOMERS),
    "INITIAL_CATEGORIES": (()=>INITIAL_CATEGORIES),
    "INITIAL_ORDERS": (()=>INITIAL_ORDERS),
    "LKR_EXCHANGE_RATE": (()=>LKR_EXCHANGE_RATE),
    "ORDER_STATUS_STEPS": (()=>ORDER_STATUS_STEPS),
    "PRODUCTS": (()=>PRODUCTS),
    "PRODUCT_SIZES": (()=>PRODUCT_SIZES),
    "SHIPPING_THRESHOLD_USD": (()=>SHIPPING_THRESHOLD_USD),
    "STORY_HIGHLIGHTS": (()=>STORY_HIGHLIGHTS)
});
const PRODUCT_SIZES = [
    "XS",
    "S",
    "M",
    "L"
];
const ORDER_STATUS_STEPS = [
    "Order Placed",
    "Atelier Tailoring",
    "Packaging & QC",
    "Dispatched",
    "Delivered"
];
const SHIPPING_THRESHOLD_USD = 150;
const LKR_EXCHANGE_RATE = 300;
const INITIAL_CATEGORIES = [
    {
        id: "cat-evening",
        name: "Evening",
        slug: "evening",
        tag: "01 / Soirée",
        subtitle: "Floor-grazing satins & silk velvets crafted for candlelit soirées.",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=85",
        featured: true
    },
    {
        id: "cat-dresses",
        name: "Dresses",
        slug: "dresses",
        tag: "02 / Signature",
        subtitle: "Fluid bias-cut midis & bow-back dresses for effortless poise.",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
        featured: true
    },
    {
        id: "cat-silk-sets",
        name: "Silk Sets",
        slug: "silk-sets",
        tag: "03 / Resort",
        subtitle: "Breathable Belgian linen & washed sand-silk separates.",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85",
        featured: true
    }
];
const PRODUCTS = [
    {
        id: 1,
        name: "The Rosalie Silk Midi",
        category: "Dresses",
        price: 185,
        priceLKR: 55500,
        fabric: "100% Mulberry Silk Charmeuse",
        description: "Bias-cut for a fluid, luminous drape with delicate shoulder ties inspired by our signature ribbon bow motif.",
        image1: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 2,
        name: "Celeste Draped Gown",
        category: "Evening",
        price: 260,
        priceLKR: 78000,
        fabric: "Heavyweight Italian Satin Crepe",
        description: "Floor-grazing evening silhouette featuring an understated cowl neckline and softly contoured waist.",
        image1: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 3,
        name: "Amour Linen Lounge Set",
        mobileName: "Amour Linen Set",
        category: "Silk Sets",
        price: 155,
        priceLKR: 46500,
        fabric: "Belgian Flax Linen & Silk Blend",
        description: "Relaxed tailored vest paired with wide-leg pleated trousers for effortless daytime sophistication.",
        image1: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 4,
        name: "Camille Bow-Back Dress",
        mobileName: "Camille Bow Dress",
        category: "Dresses",
        price: 175,
        priceLKR: 52500,
        fabric: "Organic Cotton Poplin",
        description: "Crisp yet romantic A-line midi finished with an open back and hand-tied satin ribbon closure.",
        image1: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 5,
        name: "Velour Bordeaux Slip",
        category: "Evening",
        price: 210,
        priceLKR: 63000,
        fabric: "French Silk Velvet",
        description: "Rich wine-burgundy slip dress crafted to catch evening candlelight with every graceful movement.",
        image1: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 6,
        name: "Élan Pearl Co-Ord Set",
        mobileName: "Élan Pearl Co-Ord",
        category: "Silk Sets",
        price: 195,
        priceLKR: 58500,
        fabric: "Washed Sand-Silk Twill",
        description: "Fluid wrap blouse and bias-cut midi skirt designed to be worn together or styled separately.",
        image1: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 7,
        name: "Genevieve Pleated Midi",
        category: "Dresses",
        price: 190,
        priceLKR: 57000,
        fabric: "Chiffon Georgette",
        description: "Sunburst micro-pleats in warm blush tone with a delicate waist sash and flutter sleeves.",
        image1: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 8,
        name: "Margaux Opera Dress",
        category: "Evening",
        price: 245,
        priceLKR: 73500,
        fabric: "Structured Silk Organza",
        description: "Sculpted sweetheart bodice with sheer organza sleeves for unforgettable occasion poise.",
        image1: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
        image2: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85"
    }
];
const STORY_HIGHLIGHTS = [
    {
        id: "new-in",
        label: "New In",
        title: "New Arrivals",
        caption: "Autumn / Winter Capsule '26 — Fluid mulberry silks and romantic bow-back silhouettes.",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
        thumb: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=200&q=80",
        targetCategory: "All"
    },
    {
        id: "silk-edit",
        label: "Silk Edit",
        title: "Silk & Linen",
        caption: "Breathable Belgian flax linen & washed sand-silk sets for sunlit elegance.",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
        thumb: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=200&q=80",
        targetCategory: "Silk Sets"
    },
    {
        id: "evening",
        label: "Evening",
        title: "Evening Soirée",
        caption: "Candlelit wine-burgundy velvets and floor-grazing Italian satin gowns.",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
        thumb: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=200&q=80",
        targetCategory: "Evening"
    },
    {
        id: "dresses",
        label: "Dresses",
        title: "Everyday Dresses",
        caption: "Effortless A-line midis crafted with delicate shoulder ties.",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
        thumb: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=200&q=80",
        targetCategory: "Dresses"
    },
    {
        id: "atelier",
        label: "Atelier",
        title: "Atelier Craft",
        caption: "Small-batch artisanal tailoring with French seams & pearl buttons.",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
        thumb: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=200&q=80",
        targetCategory: "All"
    }
];
const DEMO_CUSTOMERS = [
    {
        id: "cust-amaya",
        name: "Amaya Perera",
        email: "amaya@oleeviya.com",
        phone: "+94 77 482 1903",
        address: "42 Ward Place, Cinnamon Gardens, Colombo 07"
    }
];
const INITIAL_ORDERS = [
    {
        id: "OLV-2026-1042",
        customerName: "Amaya Perera",
        customerEmail: "amaya@oleeviya.com",
        phone: "+94 77 482 1903",
        shippingAddress: "42 Ward Place, Cinnamon Gardens, Colombo 07",
        items: [
            {
                ...PRODUCTS[0],
                size: "S",
                qty: 1
            },
            {
                ...PRODUCTS[2],
                size: "M",
                qty: 1
            }
        ],
        totalUSD: 340,
        status: "Dispatched",
        trackingCode: "OLV-EXP-88421",
        estimatedDelivery: "Dec 18, 2026",
        createdAt: "2026-12-14 10:25 AM",
        timeline: [
            {
                status: "Order Placed",
                note: "Boutique parcel order confirmed.",
                timestamp: "Dec 14, 10:25 AM"
            },
            {
                status: "Atelier Tailoring",
                note: "Silk seams & ribbon finishes inspected.",
                timestamp: "Dec 14, 04:10 PM"
            },
            {
                status: "Packaging & QC",
                note: "Wrapped in signature blush silk tissue.",
                timestamp: "Dec 15, 11:00 AM"
            },
            {
                status: "Dispatched",
                note: "Handed over to Colombo Express Courier.",
                timestamp: "Dec 16, 09:15 AM"
            }
        ]
    },
    {
        id: "OLV-2026-1039",
        customerName: "Amaya Perera",
        customerEmail: "amaya@oleeviya.com",
        phone: "+94 77 482 1903",
        shippingAddress: "42 Ward Place, Cinnamon Gardens, Colombo 07",
        items: [
            {
                ...PRODUCTS[1],
                size: "S",
                qty: 1
            }
        ],
        totalUSD: 260,
        status: "Delivered",
        trackingCode: "OLV-EXP-87910",
        estimatedDelivery: "Dec 10, 2026",
        createdAt: "2026-12-06 03:40 PM",
        timeline: [
            {
                status: "Order Placed",
                note: "Boutique parcel order confirmed.",
                timestamp: "Dec 06, 03:40 PM"
            },
            {
                status: "Atelier Tailoring",
                note: "Final pressing and quality check completed.",
                timestamp: "Dec 07, 01:20 PM"
            },
            {
                status: "Packaging & QC",
                note: "Prepared in gift box.",
                timestamp: "Dec 08, 09:45 AM"
            },
            {
                status: "Dispatched",
                note: "Out for delivery.",
                timestamp: "Dec 09, 08:30 AM"
            },
            {
                status: "Delivered",
                note: "Signed & delivered to recipient.",
                timestamp: "Dec 10, 02:15 PM"
            }
        ]
    },
    {
        id: "OLV-2026-1045",
        customerName: "Nethmi Jayawardena",
        customerEmail: "nethmi.j@example.com",
        phone: "+94 71 290 5541",
        shippingAddress: "18 Flower Road, Colombo 03",
        items: [
            {
                ...PRODUCTS[4],
                size: "M",
                qty: 1
            }
        ],
        totalUSD: 210,
        status: "Atelier Tailoring",
        trackingCode: "Pending Dispatch",
        estimatedDelivery: "Dec 20, 2026",
        createdAt: "2026-12-16 09:10 AM",
        timeline: [
            {
                status: "Order Placed",
                note: "Boutique parcel order confirmed.",
                timestamp: "Dec 16, 09:10 AM"
            },
            {
                status: "Atelier Tailoring",
                note: "Garment assigned to tailoring studio.",
                timestamp: "Dec 16, 11:30 AM"
            }
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/store/storefrontStore.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "formatProductPrice": (()=>formatProductPrice),
    "formatRawAmount": (()=>formatRawAmount),
    "useStorefrontStore": (()=>useStorefrontStore)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/data/products.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
;
function formatProductPrice(product, currency) {
    if (currency === "LKR") {
        return `LKR ${product.priceLKR.toLocaleString()}`;
    }
    return `$${product.price}`;
}
function formatRawAmount(usdAmount, currency) {
    if (currency === "LKR") {
        return `LKR ${(usdAmount * __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LKR_EXCHANGE_RATE"]).toLocaleString()}`;
    }
    return `$${usdAmount.toFixed(2)}`;
}
function slugify(value) {
    return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function formatNowTimestamp() {
    return new Date().toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
const useStorefrontStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        categories: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_CATEGORIES"],
        products: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRODUCTS"],
        activeCategory: "All",
        searchQuery: "",
        currency: "USD",
        wishlistIds: [],
        cart: [],
        isCartOpen: false,
        isWishlistOpen: false,
        quickViewProductId: null,
        activeStory: null,
        toastMessage: null,
        toastKey: 0,
        customerUser: null,
        registeredCustomers: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_CUSTOMERS"],
        orders: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_ORDERS"],
        setActiveCategory: (category)=>set({
                activeCategory: category
            }),
        setSearchQuery: (query)=>set({
                searchQuery: query
            }),
        toggleCurrency: ()=>{
            const nextCurrency = get().currency === "USD" ? "LKR" : "USD";
            const label = nextCurrency === "USD" ? "USD ($)" : "LKR (Rs)";
            set({
                currency: nextCurrency
            });
            get().showToast(`Prices updated to ${label}`);
        },
        openCart: ()=>set({
                isCartOpen: true,
                isWishlistOpen: false
            }),
        closeCart: ()=>set({
                isCartOpen: false
            }),
        openWishlist: ()=>set({
                isWishlistOpen: true,
                isCartOpen: false
            }),
        closeWishlist: ()=>set({
                isWishlistOpen: false
            }),
        openQuickView: (productId)=>set({
                quickViewProductId: productId
            }),
        closeQuickView: ()=>set({
                quickViewProductId: null
            }),
        openStory: (story)=>set({
                activeStory: story
            }),
        closeStory: ()=>set({
                activeStory: null
            }),
        toggleWishlist: (productId)=>{
            const current = get().wishlistIds;
            const exists = current.includes(productId);
            if (exists) {
                set({
                    wishlistIds: current.filter((id)=>id !== productId)
                });
                get().showToast("Removed from your saved wishlist");
            } else {
                set({
                    wishlistIds: [
                        ...current,
                        productId
                    ]
                });
                get().showToast("Saved to your Oleeviya wishlist");
            }
        },
        addToCart: (productId, size)=>{
            const product = get().products.find((p)=>p.id === productId);
            if (!product) return;
            const currentCart = get().cart;
            const existingIndex = currentCart.findIndex((item)=>item.id === productId && item.size === size);
            if (existingIndex >= 0) {
                const updated = currentCart.map((item, idx)=>idx === existingIndex ? {
                        ...item,
                        qty: item.qty + 1
                    } : item);
                set({
                    cart: updated
                });
            } else {
                set({
                    cart: [
                        ...currentCart,
                        {
                            ...product,
                            size,
                            qty: 1
                        }
                    ]
                });
            }
            get().showToast(`Added ${product.name} (Size ${size}) to your bag`);
        },
        updateCartQty: (index, delta)=>{
            const updated = get().cart.map((item, idx)=>idx === index ? {
                    ...item,
                    qty: item.qty + delta
                } : item).filter((item)=>item.qty > 0);
            set({
                cart: updated
            });
        },
        clearCart: ()=>set({
                cart: []
            }),
        resetFilters: ()=>set({
                activeCategory: "All",
                searchQuery: ""
            }),
        showToast: (message)=>set((state)=>({
                    toastMessage: message,
                    toastKey: state.toastKey + 1
                })),
        hideToast: ()=>set({
                toastMessage: null
            }),
        // Customer Authentication (Optional)
        loginCustomer: (email, name)=>{
            const normalizedEmail = email.trim().toLowerCase();
            const existing = get().registeredCustomers.find((c)=>c.email.toLowerCase() === normalizedEmail);
            if (existing) {
                set({
                    customerUser: existing
                });
                get().showToast(`Welcome back, ${existing.name}`);
                return;
            }
            const fallbackName = name?.trim() || normalizedEmail.split("@")[0].replace(/[._-]/g, " ") || "Oleeviya Guest";
            const newAccount = {
                id: `cust-${Date.now()}`,
                name: fallbackName,
                email: normalizedEmail,
                phone: "",
                address: ""
            };
            set((state)=>({
                    customerUser: newAccount,
                    registeredCustomers: [
                        ...state.registeredCustomers,
                        newAccount
                    ]
                }));
            get().showToast(`Signed in as ${newAccount.name}`);
        },
        registerCustomer: (data)=>{
            const normalizedEmail = data.email.trim().toLowerCase();
            const newAccount = {
                id: `cust-${Date.now()}`,
                name: data.name.trim(),
                email: normalizedEmail,
                phone: data.phone.trim(),
                address: data.address.trim()
            };
            set((state)=>({
                    customerUser: newAccount,
                    registeredCustomers: [
                        ...state.registeredCustomers.filter((c)=>c.email.toLowerCase() !== normalizedEmail),
                        newAccount
                    ]
                }));
            get().showToast(`Welcome to Oleeviya, ${newAccount.name}!`);
        },
        logoutCustomer: ()=>{
            set({
                customerUser: null
            });
            get().showToast("Signed out of your account");
        },
        placeOrder: (input)=>{
            const currentCart = get().cart;
            if (currentCart.length === 0) return null;
            const totalUSD = currentCart.reduce((sum, item)=>sum + item.price * item.qty, 0);
            const orderNum = Math.floor(1050 + Math.random() * 8900);
            const now = formatNowTimestamp();
            const newOrder = {
                id: `OLV-2026-${orderNum}`,
                customerName: input.customerName.trim(),
                customerEmail: input.customerEmail.trim().toLowerCase(),
                phone: input.phone.trim(),
                shippingAddress: input.shippingAddress.trim(),
                items: currentCart,
                totalUSD,
                status: "Order Placed",
                trackingCode: "Pending Atelier Dispatch",
                estimatedDelivery: "In 3–5 business days",
                createdAt: now,
                timeline: [
                    {
                        status: "Order Placed",
                        note: "Boutique parcel order received and confirmed.",
                        timestamp: now
                    }
                ]
            };
            set((state)=>({
                    orders: [
                        newOrder,
                        ...state.orders
                    ],
                    cart: []
                }));
            get().showToast(`Order ${newOrder.id} placed successfully!`);
            return newOrder;
        },
        // Admin Category Management
        addCategory: (category)=>{
            const newCategory = {
                id: `cat-${Date.now()}`,
                slug: slugify(category.name),
                ...category
            };
            set((state)=>({
                    categories: [
                        ...state.categories,
                        newCategory
                    ]
                }));
        },
        updateCategory: (id, updates)=>{
            set((state)=>{
                const oldCat = state.categories.find((c)=>c.id === id);
                const nextCategories = state.categories.map((c)=>c.id === id ? {
                        ...c,
                        ...updates,
                        slug: updates.name ? slugify(updates.name) : c.slug
                    } : c);
                const nextProducts = oldCat && updates.name && updates.name !== oldCat.name ? state.products.map((p)=>p.category === oldCat.name ? {
                        ...p,
                        category: updates.name
                    } : p) : state.products;
                return {
                    categories: nextCategories,
                    products: nextProducts
                };
            });
        },
        deleteCategory: (id)=>{
            set((state)=>({
                    categories: state.categories.filter((c)=>c.id !== id)
                }));
        },
        // Admin Product Management
        addProduct: (product)=>{
            set((state)=>{
                const maxId = state.products.reduce((max, p)=>p.id > max ? p.id : max, 0);
                const newProduct = {
                    ...product,
                    id: maxId + 1
                };
                return {
                    products: [
                        newProduct,
                        ...state.products
                    ]
                };
            });
        },
        updateProduct: (id, updates)=>{
            set((state)=>({
                    products: state.products.map((p)=>p.id === id ? {
                            ...p,
                            ...updates
                        } : p)
                }));
        },
        deleteProduct: (id)=>{
            set((state)=>({
                    products: state.products.filter((p)=>p.id !== id),
                    wishlistIds: state.wishlistIds.filter((wid)=>wid !== id),
                    cart: state.cart.filter((item)=>item.id !== id)
                }));
        },
        // Admin Order Tracking Management
        updateOrderStatus: (orderId, status, trackingCode, note)=>{
            const now = formatNowTimestamp();
            set((state)=>({
                    orders: state.orders.map((order)=>{
                        if (order.id !== orderId) return order;
                        const statusChanged = order.status !== status;
                        const nextTimeline = statusChanged ? [
                            ...order.timeline,
                            {
                                status,
                                note: note?.trim() || `Order status updated to ${status}.`,
                                timestamp: now
                            }
                        ] : order.timeline;
                        return {
                            ...order,
                            status,
                            trackingCode: trackingCode !== undefined ? trackingCode : order.trackingCode,
                            timeline: nextTimeline
                        };
                    })
                }));
        }
    }), {
    name: "oleevia-storefront-v1",
    storage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createJSONStorage"])(()=>localStorage),
    partialize: (state)=>({
            categories: state.categories,
            products: state.products,
            currency: state.currency,
            wishlistIds: state.wishlistIds,
            cart: state.cart,
            customerUser: state.customerUser,
            registeredCustomers: state.registeredCustomers,
            orders: state.orders
        })
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/components/shared/SparkleIcon.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "SparkleIcon": (()=>SparkleIcon)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function SparkleIcon({ className = "w-4 h-4" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z"
        }, void 0, false, {
            fileName: "[project]/components/shared/SparkleIcon.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/shared/SparkleIcon.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = SparkleIcon;
var _c;
__turbopack_refresh__.register(_c, "SparkleIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/components/shared/StoreToast.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "StoreToast": (()=>StoreToast)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/store/storefrontStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$SparkleIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/shared/SparkleIcon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
function StoreToast() {
    _s();
    const toastMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "StoreToast.useStorefrontStore[toastMessage]": (s)=>s.toastMessage
    }["StoreToast.useStorefrontStore[toastMessage]"]);
    const toastKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "StoreToast.useStorefrontStore[toastKey]": (s)=>s.toastKey
    }["StoreToast.useStorefrontStore[toastKey]"]);
    const hideToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"])({
        "StoreToast.useStorefrontStore[hideToast]": (s)=>s.hideToast
    }["StoreToast.useStorefrontStore[hideToast]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreToast.useEffect": ()=>{
            if (!toastMessage) return;
            const timer = setTimeout({
                "StoreToast.useEffect.timer": ()=>{
                    hideToast();
                }
            }["StoreToast.useEffect.timer"], 3000);
            return ({
                "StoreToast.useEffect": ()=>clearTimeout(timer)
            })["StoreToast.useEffect"];
        }
    }["StoreToast.useEffect"], [
        toastKey,
        toastMessage,
        hideToast
    ]);
    const isVisible = Boolean(toastMessage);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-live": "polite",
        className: `fixed top-16 inset-x-4 md:top-auto md:inset-x-auto md:bottom-6 md:right-6 z-50 flex items-center gap-2.5 md:gap-3 bg-burgundy text-blush-100 px-4 py-3 md:px-5 md:py-3.5 rounded-2xl shadow-xl border border-blush-400/30 pointer-events-none transition-all duration-500 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-28 md:translate-y-24 opacity-0"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$SparkleIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SparkleIcon"], {
                className: "w-4 h-4 text-blush-400 shrink-0"
            }, void 0, false, {
                fileName: "[project]/components/shared/StoreToast.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs font-medium md:font-normal tracking-wide",
                children: toastMessage ?? ""
            }, void 0, false, {
                fileName: "[project]/components/shared/StoreToast.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/shared/StoreToast.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(StoreToast, "nJjwiHJJWC//gko71Oruayi9/WA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$storefrontStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStorefrontStore"]
    ];
});
_c = StoreToast;
var _c;
__turbopack_refresh__.register(_c, "StoreToast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/components/admin/AdminLayoutClient.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "AdminLayoutClient": (()=>AdminLayoutClient)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$StoreToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/shared/StoreToast.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-client] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$kanban$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderKanban$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/folder-kanban.js [app-client] (ecmascript) <export default as FolderKanban>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/store.js [app-client] (ecmascript) <export default as Store>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
;
;
function AdminLayoutClient({ children }) {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const navItems = [
        {
            label: "Dashboard",
            href: "/admin/dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"],
            active: pathname === "/admin/dashboard" || pathname === "/admin"
        },
        {
            label: "Categories",
            href: "/admin/categories",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$kanban$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderKanban$3e$__["FolderKanban"],
            active: pathname === "/admin/categories"
        },
        {
            label: "Products",
            href: "/admin/products",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"],
            active: pathname === "/admin/products"
        },
        {
            label: "Orders",
            href: "/admin/orders",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"],
            active: pathname === "/admin/orders"
        },
        {
            label: "Customer Storefront",
            href: "/customer",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__["Store"],
            active: false
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "oleevia-storefront fixed inset-0 flex w-full overflow-hidden bg-blush-50 text-burgundy",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "hidden w-64 shrink-0 border-r border-burgundy/10 bg-blush-100/60 lg:flex lg:flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-16 items-center border-b border-burgundy/10 px-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/admin/dashboard",
                            className: "flex items-center gap-2.5 font-semibold",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-serif text-2xl tracking-tight text-burgundy",
                                    children: "Oleeviya"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "rounded-full bg-burgundy px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-blush-100",
                                    children: "Admin"
                                }, void 0, false, {
                                    fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "flex-1 space-y-1.5 p-4",
                        children: navItems.map((item)=>{
                            const Icon = item.icon;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors", item.active ? "bg-burgundy text-blush-100 shadow-sm" : "text-burgundy/75 hover:bg-blush-100 hover:text-burgundy"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                        className: "h-4 w-4 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 96,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.href, true, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 85,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-burgundy/10 p-4 text-xs text-burgundy/60",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-serif italic text-sm text-burgundy/80",
                                children: "Oleeviya Boutique Studio"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5",
                                children: "Live synced with storefront"
                            }, void 0, false, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 lg:hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        onClick: ()=>setMobileMenuOpen(false),
                        className: "absolute inset-0 bg-burgundy/35 backdrop-blur-sm"
                    }, void 0, false, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 113,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "relative flex h-full w-72 flex-col border-r border-burgundy/10 bg-blush-100 shadow-2xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-16 items-center justify-between border-b border-burgundy/10 px-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/admin/dashboard",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex items-center gap-2 font-semibold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-serif text-2xl text-burgundy",
                                                children: "Oleeviya"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                                lineNumber: 124,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "rounded-full bg-burgundy px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-blush-100",
                                                children: "Admin"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                                lineNumber: 127,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMobileMenuOpen(false),
                                        "aria-label": "Close Admin Menu",
                                        className: "rounded-full p-1.5 text-burgundy hover:bg-burgundy/10",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                            lineNumber: 136,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                className: "flex-1 space-y-1.5 p-4",
                                children: navItems.map((item)=>{
                                    const Icon = item.icon;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors", item.active ? "bg-burgundy text-blush-100" : "text-burgundy/75 hover:bg-blush-50 hover:text-burgundy"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                className: "h-4 w-4 shrink-0"
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                                lineNumber: 156,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                                lineNumber: 157,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.href, true, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 145,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 140,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-1 flex-col overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-burgundy/10 bg-blush-100/75 backdrop-blur-md px-4 md:px-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMobileMenuOpen(true),
                                        "aria-label": "Open Admin Menu",
                                        className: "rounded-lg p-2 text-burgundy hover:bg-burgundy/10 lg:hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                            lineNumber: 175,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs uppercase tracking-[0.22em] font-semibold text-burgundy/80",
                                        children: "Oleeviya Admin Portal"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 177,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/customer",
                                className: "inline-flex items-center gap-1.5 rounded-full border border-burgundy/20 bg-blush-50 px-3.5 py-1.5 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Store$3e$__["Store"], {
                                        className: "h-3.5 w-3.5"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 186,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Storefront"
                                    }, void 0, false, {
                                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex-1 overflow-auto p-4 sm:p-6 lg:p-8",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$StoreToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StoreToast"], {}, void 0, false, {
                fileName: "[project]/components/admin/AdminLayoutClient.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/admin/AdminLayoutClient.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(AdminLayoutClient, "FIkGCiZnrKK5dgKLT9oC7ZzKVWM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = AdminLayoutClient;
var _c;
__turbopack_refresh__.register(_c, "AdminLayoutClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/app/(main)/admin/layout.tsx [app-rsc] (ecmascript, Next.js server component, client modules)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),
}]);

//# sourceMappingURL=_1bc761._.js.map