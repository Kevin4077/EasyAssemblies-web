"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["src_components_StatusBar_tsx-src_templates_index_ts"], {
"./src/components/StatusBar.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877873
        var cssReload = (__webpack_require__("./node_modules/.pnpm/@rspack+core@2.0.0-beta.2_@swc+helpers@0.5.20/node_modules/@rspack/core/dist/cssExtractHmr.js")/* .cssReload */.cssReload)(module.id, {});
        // only invalidate when locals change
        if (
          module.hot.data &&
          module.hot.data.value &&
          module.hot.data.value !== localsJsonString
        ) {
          module.hot.invalidate();
        } else {
          module.hot.accept();
        }
        module.hot.dispose(function(data) {
          data.value = localsJsonString;
          cssReload();
        });
      })();
    }
  

},
"./src/components/StatusBar.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  StatusBar: () => (StatusBar)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var _mysten_dapp_kit__rspack_import_3 = __webpack_require__("./node_modules/.pnpm/@mysten+dapp-kit@1.0.4_@mysten+sui@2.13.0_typescript@5.7.3__@tanstack+react-query@5.95._0c718cd7797ee153410553553a8854de/node_modules/@mysten/dapp-kit/dist/index.mjs");
/* import */ var _config_constants__rspack_import_1 = __webpack_require__("./src/config/constants.ts");
/* import */ var _StatusBar_css__rspack_import_2 = __webpack_require__("./src/components/StatusBar.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();



function StatusBar(param) {
    let { buildStatus, deployStatus } = param;
    _s();
    const { network, selectNetwork } = (0,_mysten_dapp_kit__rspack_import_3.useSuiClientContext)();
    const target = _config_constants__rspack_import_1.DEPLOYMENT_TARGET_CONFIGS[network];
    const handleToggle = ()=>{
        const ids = _config_constants__rspack_import_1.DEPLOYMENT_TARGET_OPTIONS.map((t)=>t.id);
        const idx = ids.indexOf(network);
        const next = ids[(idx + 1) % ids.length];
        selectNetwork(next);
        localStorage.setItem('playmove_network', next);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("footer", {
        className: "ev-statusbar",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "ev-statusbar__left",
                children: [
                    buildStatus && buildStatus !== 'idle' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: `ev-statusbar__ind ev-statusbar__ind--${buildStatus}`,
                        children: buildStatus === 'building' ? "\u23F3 Building" : buildStatus === 'success' ? "\u2713 Built" : "\u2717 Error"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this),
                    deployStatus && deployStatus !== 'idle' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: `ev-statusbar__ind ev-statusbar__ind--${deployStatus === 'deploying' ? 'building' : deployStatus}`,
                        children: deployStatus === 'deploying' ? "\u23F3 Deploying" : deployStatus === 'success' ? "\u2713 Deployed" : "\u2717 Error"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "ev-statusbar__right",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: "ev-statusbar__net-toggle",
                        onClick: handleToggle,
                        title: "Switch network",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "ev-statusbar__dot"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                children: (target === null || target === void 0 ? void 0 : target.environmentLabel) ?? network
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "ev-statusbar__swap",
                                children: "\u21C4"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "ev-statusbar__item ev-statusbar__item--dim",
                        children: "v0.1.0"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/StatusBar.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(StatusBar, "4h0lWYxubpBhI/6NphTmtFsMWRI=", false, function() {
    return [
        _mysten_dapp_kit__rspack_import_3.useSuiClientContext
    ];
});
_c = StatusBar;
var _c;
$RefreshReg$(_c, "StatusBar");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/chips.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  GATE_CHIPS: () => (GATE_CHIPS),
  chipsForTemplate: () => (chipsForTemplate)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate chip definitions — shared across all Gate templates.
 *
 * Categories:
 *   access  (A1–A3): Tribe-based access control       → Tribe Permit, Multi-Rule
 *   payment (P1–P3): Token payment logic               → Toll Gate, Multi-Rule
 *   revenue (R1):    Revenue handling                  → Toll Gate, Multi-Rule
 *   item    (I1–I3): Item/bounty validation            → Bounty Gate
 *   config  (C1):    Permit expiry                     → All templates
 *
 * Each chip's `codeSnippet` produces Move code injected into the main
 * function body by the gate code generator.
 */ // ---------------------------------------------------------------------------
// Access Chips (A1–A3) — tribe-based access control
// ---------------------------------------------------------------------------
const A1_SINGLE_TRIBE = {
    id: 'A1',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'access_mode',
    label: 'Single Tribe',
    description: 'Only characters belonging to the configured tribe may pass.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'tribeId',
            label: 'Allowed Tribe ID',
            type: 'number',
            defaultValue: 100,
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>`
    // [A1] Single Tribe Check
    assert!(extension_config.has_rule<TribeConfigKey>(TribeConfigKey {}), ENoTribeConfig);
    let tribe_cfg = extension_config.borrow_rule<TribeConfigKey, TribeConfig>(TribeConfigKey {});
    assert!(character.tribe() == tribe_cfg.tribe, ENotAllowedTribe);`
};
const A2_MULTI_TRIBE = {
    id: 'A2',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'access_mode',
    label: 'Multi-Tribe Whitelist',
    description: 'Allow characters from any of the listed ally tribes.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'allowedTribes',
            label: 'Allowed Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100,200,300',
            placeholder: 'e.g. 100,200,300',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.allowedTribes) ?? '100,200,300');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [A2] Multi-Tribe Whitelist
    {
        let allowed_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe = character.tribe();
        let mut allowed = false;
        let mut i = 0u64;
        while (i < allowed_tribes.length()) {
            if (char_tribe == allowed_tribes[i]) { allowed = true; };
            i = i + 1;
        };
        assert!(allowed, ENotAllowedTribe);
    };`;
    }
};
const A3_TRIBE_BLACKLIST = {
    id: 'A3',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'access_mode',
    label: 'Tribe Blacklist',
    description: 'Block characters from the listed tribes; everyone else may pass.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'blockedTribes',
            label: 'Blocked Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '500,600',
            placeholder: 'e.g. 500,600',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.blockedTribes) ?? '500,600');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [A3] Tribe Blacklist
    {
        let blocked_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe = character.tribe();
        let mut j = 0u64;
        while (j < blocked_tribes.length()) {
            assert!(char_tribe != blocked_tribes[j], EBlockedTribe);
            j = j + 1;
        };
    };`;
    }
};
// ---------------------------------------------------------------------------
// Payment Chips (P1–P3) — token payment logic
// ---------------------------------------------------------------------------
const P1_FIXED_PRICE = {
    id: 'P1',
    category: 'payment',
    selectionMode: 'checkbox',
    label: 'Fixed Price',
    description: 'Require a fixed SUI payment to pass through the gate.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'price',
            label: 'Price (MIST)',
            type: 'number',
            defaultValue: 100000000,
            placeholder: '100000000 = 0.1 SUI',
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>`
    // [P1] Fixed Price
    assert!(extension_config.has_rule<TollConfigKey>(TollConfigKey {}), ENoTollConfig);
    let toll_cfg = extension_config.borrow_rule<TollConfigKey, TollConfig>(TollConfigKey {});
    let mut required_price = toll_cfg.price;`
};
const P2_TRIBE_DISCOUNT = {
    id: 'P2',
    category: 'payment',
    selectionMode: 'checkbox',
    label: 'Tribe Discount',
    description: 'Members of specified tribes pay a discounted price.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'discountTribes',
            label: 'Discount Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100,200',
            placeholder: 'e.g. 100,200',
            phase: 'compile'
        },
        {
            key: 'discountPct',
            label: 'Discount percentage (0-99)',
            type: 'number',
            defaultValue: 50,
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.discountTribes) ?? '100,200');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        const pct = Number((params === null || params === void 0 ? void 0 : params.discountPct) ?? 50);
        return `
    // [P2] Tribe Discount
    {
        let discount_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe_d = character.tribe();
        let mut d = 0u64;
        while (d < discount_tribes.length()) {
            if (char_tribe_d == discount_tribes[d]) {
                required_price = required_price * ${100 - pct} / 100;
            };
            d = d + 1;
        };
    };`;
    }
};
const P3_FREE_FOR_TRIBE = {
    id: 'P3',
    category: 'payment',
    selectionMode: 'checkbox',
    label: 'Free for Tribe',
    description: 'Members of specified tribes pass for free.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'freeTribes',
            label: 'Free Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100',
            placeholder: 'e.g. 100',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.freeTribes) ?? '100');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [P3] Free for Tribe
    {
        let free_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe_f = character.tribe();
        let mut f = 0u64;
        while (f < free_tribes.length()) {
            if (char_tribe_f == free_tribes[f]) {
                required_price = 0;
            };
            f = f + 1;
        };
    };`;
    }
};
// ---------------------------------------------------------------------------
// Revenue Chips (R1) — how collected fees are handled
// ---------------------------------------------------------------------------
const R1_OWNER_COLLECT = {
    id: 'R1',
    category: 'revenue',
    selectionMode: 'checkbox',
    label: 'Owner Collect',
    description: 'Transfer the payment directly to the gate owner.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'ownerAddress',
            label: 'Owner address',
            type: 'string',
            defaultValue: '',
            placeholder: 'Leave blank to use deployer wallet',
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>`
    // [R1] Owner Collect \u{2014} validate payment amount, handle change, transfer to owner
    if (required_price > 0) {
        assert!(coin::value(&payment) >= required_price, EInsufficientPayment);
        let paid = coin::value(&payment);
        if (paid > required_price) {
            let change = payment.split(paid - required_price, ctx);
            transfer::public_transfer(change, ctx.sender());
        };
        transfer::public_transfer(payment, toll_cfg.owner_address);
    } else {
        transfer::public_transfer(payment, ctx.sender());
    };`
};
// ---------------------------------------------------------------------------
// Item Chips (I1–I3) — bounty / item validation
// ---------------------------------------------------------------------------
const I1_SINGLE_ITEM = {
    id: 'I1',
    category: 'item',
    selectionMode: 'radio',
    radioGroup: 'item_mode',
    label: 'Single Item Type',
    description: 'Accept only one specific item type as bounty.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'bountyTypeId',
            label: 'Required Item Type ID',
            type: 'number',
            defaultValue: 1001,
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>`
    // [I1] Single Item Type
    assert!(extension_config.has_rule<BountyConfigKey>(BountyConfigKey {}), ENoBountyConfig);
    let bounty_cfg = extension_config.borrow_rule<BountyConfigKey, BountyConfig>(BountyConfigKey {});
    assert!(corpse.type_id() == bounty_cfg.bounty_type_id, EItemTypeMismatch);`
};
const I2_MULTI_ITEM = {
    id: 'I2',
    category: 'item',
    selectionMode: 'radio',
    radioGroup: 'item_mode',
    label: 'Multi-Item Accept',
    description: 'Accept any of several item types as bounty.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'acceptedTypes',
            label: 'Accepted Item Type IDs (comma-separated)',
            type: 'string',
            defaultValue: '1001,1002,1003',
            placeholder: 'e.g. 1001,1002,1003',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.acceptedTypes) ?? '1001,1002,1003');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [I2] Multi-Item Accept
    {
        let accepted_types: vector<u64> = vector[${ids.join(', ')}];
        let submitted_type = corpse.type_id();
        let mut accepted = false;
        let mut m = 0u64;
        while (m < accepted_types.length()) {
            if (submitted_type == accepted_types[m]) { accepted = true; };
            m = m + 1;
        };
        assert!(accepted, EItemTypeNotAccepted);
    };`;
    }
};
const I3_MIN_QUANTITY = {
    id: 'I3',
    category: 'item',
    selectionMode: 'checkbox',
    label: 'Minimum Quantity',
    description: 'Require a minimum number of items to be submitted.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'minQuantity',
            label: 'Minimum quantity',
            type: 'number',
            defaultValue: 5,
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const qty = Number((params === null || params === void 0 ? void 0 : params.minQuantity) ?? 5);
        return `
    // [I3] Minimum Quantity
    assert!(quantity >= ${qty}, EInsufficientQuantity);`;
    }
};
// ---------------------------------------------------------------------------
// Config Chips (C1) — permit expiry
// ---------------------------------------------------------------------------
const C1_FIXED_EXPIRY = {
    id: 'C1',
    category: 'config',
    selectionMode: 'checkbox',
    label: 'Fixed Expiry',
    description: 'Permit expiry duration (milliseconds). Default: 1 hour.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'expiryDurationMs',
            label: 'Permit expiry (ms)',
            type: 'number',
            defaultValue: 3600000,
            placeholder: '3600000 = 1 hour',
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------
const GATE_CHIPS = [
    A1_SINGLE_TRIBE,
    A2_MULTI_TRIBE,
    A3_TRIBE_BLACKLIST,
    P1_FIXED_PRICE,
    P2_TRIBE_DISCOUNT,
    P3_FREE_FOR_TRIBE,
    R1_OWNER_COLLECT,
    I1_SINGLE_ITEM,
    I2_MULTI_ITEM,
    I3_MIN_QUANTITY,
    C1_FIXED_EXPIRY
];
/** Filter chips available for a specific gate template. */ function chipsForTemplate(templateTag) {
    const chipSets = {
        tribe_permit: [
            'A1',
            'A2',
            'A3',
            'C1'
        ],
        toll_gate: [
            'P1',
            'P2',
            'P3',
            'R1',
            'C1'
        ],
        bounty_gate: [
            'I1',
            'I2',
            'I3',
            'C1'
        ],
        open_permit: [
            'C1'
        ],
        multi_rule: [
            'A1',
            'A2',
            'A3',
            'P1',
            'P2',
            'P3',
            'R1',
            'C1'
        ]
    };
    const allowed = new Set(chipSets[templateTag] ?? []);
    return GATE_CHIPS.filter((c)=>allowed.has(c.id));
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/gate_code_generator.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  generateGateFiles: () => (generateGateFiles)
});
/* import */ var _chips__rspack_import_0 = __webpack_require__("./src/templates/gate/chips.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate code generator — assembles Move source files from template + chip selections.
 *
 * Produces:
 *   Move.toml              — package manifest
 *   sources/config.move    — shared ExtensionConfig + AdminCap + XAuth (all templates)
 *   sources/<main>.move    — template-specific main module with chip code injected
 */ 
const DEFAULT_MODULE = 'smart_gate_extension';
function replaceModuleName(source, moduleName) {
    if (moduleName === DEFAULT_MODULE) return source;
    return source.replaceAll(DEFAULT_MODULE, moduleName);
}
function collectSnippets(category, selection) {
    const enabled = _chips__rspack_import_0.GATE_CHIPS.filter((c)=>c.category === category && selection.enabledChips.includes(c.id));
    if (enabled.length === 0) return '';
    return enabled.map((chip)=>chip.codeSnippet(selection.chipConfigs[chip.id])).join('\n');
}
function hasChip(id, selection) {
    return selection.enabledChips.includes(id);
}
/** Read the C1 expiry duration from chip config, with fallback. */ function getExpiryMs(selection) {
    var _selection_chipConfigs_C1;
    const val = (_selection_chipConfigs_C1 = selection.chipConfigs.C1) === null || _selection_chipConfigs_C1 === void 0 ? void 0 : _selection_chipConfigs_C1.expiryDurationMs;
    const n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : 3600000;
}
// ---------------------------------------------------------------------------
// Move.toml
// ---------------------------------------------------------------------------
function generateMoveToml(moduleName) {
    return `[package]
name = "${moduleName}"
edition = "2024"

[dependencies]
world = { git = "https://github.com/evefrontier/world-contracts.git", subdir = "contracts/world", rev = "v0.0.21" }

[environments]
testnet = "4c78adac"
testnet_internal = "4c78adac"
testnet_utopia = "4c78adac"
testnet_stillness = "4c78adac"
`;
}
// ---------------------------------------------------------------------------
// sources/config.move (shared by all Gate templates)
// ---------------------------------------------------------------------------
function generateConfigMove() {
    return `/// Shared configuration for gate extensions \u{2014} generated by EasyAssemblies.
module smart_gate_extension::config;

use sui::dynamic_field as df;

public struct ExtensionConfig has key {
    id: UID,
}

public struct AdminCap has key, store {
    id: UID,
}

public struct XAuth has drop {}

fun init(ctx: &mut TxContext) {
    let admin_cap = AdminCap { id: object::new(ctx) };
    transfer::transfer(admin_cap, ctx.sender());

    let config = ExtensionConfig { id: object::new(ctx) };
    transfer::share_object(config);
}

public fun has_rule<K: copy + drop + store>(config: &ExtensionConfig, key: K): bool {
    df::exists_(&config.id, key)
}

public fun borrow_rule<K: copy + drop + store, V: store>(config: &ExtensionConfig, key: K): &V {
    df::borrow(&config.id, key)
}

public fun set_rule<K: copy + drop + store, V: store + drop>(
    config: &mut ExtensionConfig,
    _: &AdminCap,
    key: K,
    value: V,
) {
    if (df::exists_(&config.id, copy key)) {
        let _old: V = df::remove(&mut config.id, copy key);
    };
    df::add(&mut config.id, key, value);
}

public fun remove_rule<K: copy + drop + store, V: store>(
    config: &mut ExtensionConfig,
    _: &AdminCap,
    key: K,
): V {
    df::remove(&mut config.id, key)
}

public(package) fun x_auth(): XAuth {
    XAuth {}
}
`;
}
// ---------------------------------------------------------------------------
// Template A: Tribe Permit
// ---------------------------------------------------------------------------
function generateTribePermitMove(selection) {
    const accessSnippets = collectSnippets('access', selection);
    const expiryMs = getExpiryMs(selection);
    const needsTribeConfig = hasChip('A1', selection);
    const tribeConfigBlock = needsTribeConfig ? `
public struct TribeConfig has drop, store {
    tribe: u32,
    expiry_duration_ms: u64,
}

public struct TribeConfigKey has copy, drop, store {}
` : '';
    const adminBlock = needsTribeConfig ? `
// === Admin Functions ===
public fun set_tribe_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    tribe: u32,
    expiry_duration_ms: u64,
) {
    extension_config.set_rule<TribeConfigKey, TribeConfig>(
        admin_cap,
        TribeConfigKey {},
        TribeConfig { tribe, expiry_duration_ms },
    );
}
` : '';
    // A1 reads expiry from on-chain config; A2/A3 use compile-time constant from C1
    const expiryLine = needsTribeConfig ? `let expiry_ms = tribe_cfg.expiry_duration_ms;` : `let expiry_ms: u64 = ${expiryMs};`;
    return `/// Tribe Permit Gate \u{2014} generated by EasyAssemblies.
///
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use)]
module smart_gate_extension::tribe_permit;

use smart_gate_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use sui::clock::Clock;
use world::{character::Character, gate::{Self, Gate}};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const ENoTribeConfig: vector<u8> = b"Missing TribeConfig on ExtensionConfig";
#[error(code = 2)]
const EExpiryOverflow: vector<u8> = b"Expiry timestamp overflow";
#[error(code = 3)]
const EBlockedTribe: vector<u8> = b"Character tribe is blocked";
${tribeConfigBlock}
public fun issue_jump_permit(
    extension_config: &ExtensionConfig,
    source_gate: &Gate,
    destination_gate: &Gate,
    character: &Character,
    clock: &Clock,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Issue permit \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    ${expiryLine}
    let ts = clock.timestamp_ms();
    assert!(ts <= (0xFFFFFFFFFFFFFFFFu64 - expiry_ms), EExpiryOverflow);
    let expires_at_timestamp_ms = ts + expiry_ms;
    gate::issue_jump_permit<XAuth>(
        source_gate,
        destination_gate,
        character,
        config::x_auth(),
        expires_at_timestamp_ms,
        ctx,
    );
}
${adminBlock}`;
}
// ---------------------------------------------------------------------------
// Template B: Toll Gate
// ---------------------------------------------------------------------------
function generateTollGateMove(selection) {
    const paymentSnippets = collectSnippets('payment', selection);
    const revenueSnippets = collectSnippets('revenue', selection);
    const expiryMs = getExpiryMs(selection);
    return `/// Toll Gate \u{2014} generated by EasyAssemblies.
///
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable, unused_mut_parameter)]
module smart_gate_extension::toll_gate;

use smart_gate_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use sui::clock::Clock;
use sui::coin::{Self, Coin};
use sui::sui::SUI;
use world::{character::Character, gate::{Self, Gate}};

// === Errors ===
#[error(code = 0)]
const ENoTollConfig: vector<u8> = b"Missing TollConfig on ExtensionConfig";
#[error(code = 1)]
const EInsufficientPayment: vector<u8> = b"Insufficient payment amount";
#[error(code = 2)]
const EExpiryOverflow: vector<u8> = b"Expiry timestamp overflow";

public struct TollConfig has drop, store {
    price: u64,
    owner_address: address,
    expiry_duration_ms: u64,
}

public struct TollConfigKey has copy, drop, store {}

public fun buy_pass(
    extension_config: &ExtensionConfig,
    source_gate: &Gate,
    destination_gate: &Gate,
    character: &Character,
    mut payment: Coin<SUI>,
    clock: &Clock,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Payment chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${paymentSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Revenue chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${revenueSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Issue permit \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    let expiry_ms = toll_cfg.expiry_duration_ms;
    let ts = clock.timestamp_ms();
    assert!(ts <= (0xFFFFFFFFFFFFFFFFu64 - expiry_ms), EExpiryOverflow);
    let expires_at_timestamp_ms = ts + expiry_ms;
    gate::issue_jump_permit<XAuth>(
        source_gate,
        destination_gate,
        character,
        config::x_auth(),
        expires_at_timestamp_ms,
        ctx,
    );
}

// === Admin Functions ===
public fun set_toll_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    price: u64,
    owner_address: address,
    expiry_duration_ms: u64,
) {
    extension_config.set_rule<TollConfigKey, TollConfig>(
        admin_cap,
        TollConfigKey {},
        TollConfig { price, owner_address, expiry_duration_ms },
    );
}
`;
}
// ---------------------------------------------------------------------------
// Template C: Bounty Gate
// ---------------------------------------------------------------------------
function generateBountyGateMove(selection) {
    const itemSnippets = collectSnippets('item', selection);
    const expiryMs = getExpiryMs(selection);
    return `/// Bounty Gate \u{2014} generated by EasyAssemblies.
///
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable)]
module smart_gate_extension::bounty_gate;

use smart_gate_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use sui::clock::Clock;
use world::{
    access::OwnerCap,
    character::Character,
    gate::{Self, Gate},
    storage_unit::StorageUnit,
};

// === Errors ===
#[error(code = 0)]
const ENoBountyConfig: vector<u8> = b"Missing BountyConfig on ExtensionConfig";
#[error(code = 1)]
const EItemTypeMismatch: vector<u8> = b"Item type mismatch";
#[error(code = 2)]
const EItemTypeNotAccepted: vector<u8> = b"Item type not accepted";
#[error(code = 3)]
const EInsufficientQuantity: vector<u8> = b"Insufficient item quantity";
#[error(code = 4)]
const EExpiryOverflow: vector<u8> = b"Expiry timestamp overflow";

public struct BountyConfig has drop, store {
    bounty_type_id: u64,
    expiry_duration_ms: u64,
}

public struct BountyConfigKey has copy, drop, store {}

public fun collect_bounty<T: key>(
    extension_config: &ExtensionConfig,
    storage_unit: &mut StorageUnit,
    source_gate: &Gate,
    destination_gate: &Gate,
    character: &Character,
    player_inventory_owner_cap: &OwnerCap<T>,
    item_type_id: u64,
    quantity: u32,
    clock: &Clock,
    ctx: &mut TxContext,
) {
    let corpse = storage_unit.withdraw_by_owner<T>(
        character,
        player_inventory_owner_cap,
        item_type_id,
        quantity,
        ctx,
    );

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Item chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${itemSnippets || `
    // (none selected)`}

    storage_unit.deposit_item<XAuth>(
        character,
        corpse,
        config::x_auth(),
        ctx,
    );

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Issue permit \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    let bounty_cfg = extension_config.borrow_rule<BountyConfigKey, BountyConfig>(BountyConfigKey {});
    let expiry_ms = bounty_cfg.expiry_duration_ms;
    let ts = clock.timestamp_ms();
    assert!(ts <= (0xFFFFFFFFFFFFFFFFu64 - expiry_ms), EExpiryOverflow);
    let expires_at_timestamp_ms = ts + expiry_ms;
    gate::issue_jump_permit<XAuth>(
        source_gate,
        destination_gate,
        character,
        config::x_auth(),
        expires_at_timestamp_ms,
        ctx,
    );
}

// === Admin Functions ===
public fun set_bounty_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    bounty_type_id: u64,
    expiry_duration_ms: u64,
) {
    extension_config.set_rule<BountyConfigKey, BountyConfig>(
        admin_cap,
        BountyConfigKey {},
        BountyConfig { bounty_type_id, expiry_duration_ms },
    );
}
`;
}
// ---------------------------------------------------------------------------
// Template D: Open Permit
// ---------------------------------------------------------------------------
function generateOpenPermitMove(selection) {
    const expiryMs = getExpiryMs(selection);
    return `/// Open Permit Gate \u{2014} generated by EasyAssemblies.
///
/// Anyone can request a permit. No access restrictions.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use)]
module smart_gate_extension::open_permit;

use smart_gate_extension::config::{Self, XAuth};
use sui::clock::Clock;
use world::{character::Character, gate::{Self, Gate}};

// === Errors ===
#[error(code = 0)]
const EExpiryOverflow: vector<u8> = b"Expiry timestamp overflow";

const PERMIT_DURATION_MS: u64 = ${expiryMs};

public fun request_permit(
    source_gate: &Gate,
    destination_gate: &Gate,
    character: &Character,
    clock: &Clock,
    ctx: &mut TxContext,
) {
    let ts = clock.timestamp_ms();
    assert!(ts <= (0xFFFFFFFFFFFFFFFFu64 - PERMIT_DURATION_MS), EExpiryOverflow);
    let expires_at = ts + PERMIT_DURATION_MS;
    gate::issue_jump_permit<XAuth>(
        source_gate,
        destination_gate,
        character,
        config::x_auth(),
        expires_at,
        ctx,
    );
}
`;
}
// ---------------------------------------------------------------------------
// Template E: Multi-Rule Gate
// ---------------------------------------------------------------------------
function generateMultiRuleMove(selection) {
    const accessSnippets = collectSnippets('access', selection);
    const paymentSnippets = collectSnippets('payment', selection);
    const revenueSnippets = collectSnippets('revenue', selection);
    const expiryMs = getExpiryMs(selection);
    const needsPayment = hasChip('P1', selection);
    const needsTribeConfig = hasChip('A1', selection);
    const tribeConfigBlock = needsTribeConfig ? `
public struct TribeConfig has drop, store {
    tribe: u32,
}

public struct TribeConfigKey has copy, drop, store {}
` : '';
    const tollConfigBlock = needsPayment ? `
public struct TollConfig has drop, store {
    price: u64,
    owner_address: address,
}

public struct TollConfigKey has copy, drop, store {}
` : '';
    const paymentParam = needsPayment ? `\n    mut payment: Coin<SUI>,` : '';
    const coinImport = needsPayment ? `\nuse sui::coin::{Self, Coin};\nuse sui::sui::SUI;` : '';
    const adminFunctions = [];
    if (needsTribeConfig) {
        adminFunctions.push(`
public fun set_tribe_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    tribe: u32,
) {
    extension_config.set_rule<TribeConfigKey, TribeConfig>(
        admin_cap,
        TribeConfigKey {},
        TribeConfig { tribe },
    );
}`);
    }
    if (needsPayment) {
        adminFunctions.push(`
public fun set_toll_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    price: u64,
    owner_address: address,
) {
    extension_config.set_rule<TollConfigKey, TollConfig>(
        admin_cap,
        TollConfigKey {},
        TollConfig { price, owner_address },
    );
}`);
    }
    return `/// Multi-Rule Gate \u{2014} generated by EasyAssemblies.
///
/// Combines access control and payment rules in a single gate.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable, unused_mut_parameter)]
module smart_gate_extension::multi_rule;

use smart_gate_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use sui::clock::Clock;${coinImport}
use world::{character::Character, gate::{Self, Gate}};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const ENoTribeConfig: vector<u8> = b"Missing TribeConfig on ExtensionConfig";
#[error(code = 2)]
const EBlockedTribe: vector<u8> = b"Character tribe is blocked";
#[error(code = 3)]
const ENoTollConfig: vector<u8> = b"Missing TollConfig on ExtensionConfig";
#[error(code = 4)]
const EInsufficientPayment: vector<u8> = b"Insufficient payment amount";
#[error(code = 5)]
const EExpiryOverflow: vector<u8> = b"Expiry timestamp overflow";
${tribeConfigBlock}${tollConfigBlock}
public fun issue_jump_permit(
    extension_config: &ExtensionConfig,
    source_gate: &Gate,
    destination_gate: &Gate,
    character: &Character,${paymentParam}
    clock: &Clock,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Payment chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${paymentSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Revenue chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${revenueSnippets || `
    // (none selected)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Issue permit \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    let expiry_ms: u64 = ${expiryMs};
    let ts = clock.timestamp_ms();
    assert!(ts <= (0xFFFFFFFFFFFFFFFFu64 - expiry_ms), EExpiryOverflow);
    let expires_at_timestamp_ms = ts + expiry_ms;
    gate::issue_jump_permit<XAuth>(
        source_gate,
        destination_gate,
        character,
        config::x_auth(),
        expires_at_timestamp_ms,
        ctx,
    );
}

// === Admin Functions ===
${adminFunctions.join('\n')}
`;
}
const mainFileGenerators = {
    tribe_permit: (s)=>({
            filename: 'sources/tribe_permit.move',
            content: generateTribePermitMove(s)
        }),
    toll_gate: (s)=>({
            filename: 'sources/toll_gate.move',
            content: generateTollGateMove(s)
        }),
    bounty_gate: (s)=>({
            filename: 'sources/bounty_gate.move',
            content: generateBountyGateMove(s)
        }),
    open_permit: (s)=>({
            filename: 'sources/open_permit.move',
            content: generateOpenPermitMove(s)
        }),
    multi_rule: (s)=>({
            filename: 'sources/multi_rule.move',
            content: generateMultiRuleMove(s)
        })
};
function generateGateFiles(input) {
    const moduleName = input.moduleName || DEFAULT_MODULE;
    const gen = mainFileGenerators[input.templateTag];
    const main = gen(input.selection);
    return {
        'Move.toml': generateMoveToml(moduleName),
        'sources/config.move': replaceModuleName(generateConfigMove(), moduleName),
        [main.filename]: replaceModuleName(main.content, moduleName)
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/presets.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  BOUNTY_GATE_PRESETS: () => (BOUNTY_GATE_PRESETS),
  MULTI_RULE_PRESETS: () => (MULTI_RULE_PRESETS),
  OPEN_PERMIT_PRESETS: () => (OPEN_PERMIT_PRESETS),
  TOLL_GATE_PRESETS: () => (TOLL_GATE_PRESETS),
  TRIBE_PERMIT_PRESETS: () => (TRIBE_PERMIT_PRESETS)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate preset definitions — curated chip combinations for each Gate template.
 */ // ---------------------------------------------------------------------------
// Tribe Permit presets
// ---------------------------------------------------------------------------
const TRIBE_PERMIT_PRESETS = [
    {
        id: 'single_tribe',
        label: 'Single Tribe',
        description: 'Only one tribe may pass through.',
        chips: [
            'A1',
            'C1'
        ]
    },
    {
        id: 'alliance',
        label: 'Alliance',
        description: 'Multiple allied tribes may pass through.',
        chips: [
            'A2',
            'C1'
        ],
        chipConfigs: {
            A2: {
                allowedTribes: '100,200,300'
            }
        }
    },
    {
        id: 'embargo',
        label: 'Embargo',
        description: 'Block specific tribes; everyone else passes.',
        chips: [
            'A3',
            'C1'
        ],
        chipConfigs: {
            A3: {
                blockedTribes: '500,600'
            }
        }
    }
];
// ---------------------------------------------------------------------------
// Toll Gate presets
// ---------------------------------------------------------------------------
const TOLL_GATE_PRESETS = [
    {
        id: 'simple_toll',
        label: 'Simple Toll',
        description: 'Fixed price, fees go to the gate owner.',
        chips: [
            'P1',
            'R1',
            'C1'
        ]
    },
    {
        id: 'alliance_discount',
        label: 'Alliance Discount',
        description: 'Allied tribes get a discounted fare.',
        chips: [
            'P1',
            'P2',
            'R1',
            'C1'
        ],
        chipConfigs: {
            P2: {
                discountTribes: '100,200',
                discountPct: 50
            }
        }
    },
    {
        id: 'friendly_gate',
        label: 'Friendly Gate',
        description: 'Allied tribes pass free; others pay.',
        chips: [
            'P1',
            'P3',
            'R1',
            'C1'
        ],
        chipConfigs: {
            P3: {
                freeTribes: '100'
            }
        }
    },
    {
        id: 'toll_with_change',
        label: 'Toll + Change',
        description: 'Fixed price with automatic change returned to the traveler.',
        chips: [
            'P1',
            'R1',
            'C1'
        ]
    }
];
// ---------------------------------------------------------------------------
// Bounty Gate presets
// ---------------------------------------------------------------------------
const BOUNTY_GATE_PRESETS = [
    {
        id: 'simple_bounty',
        label: 'Simple Bounty',
        description: 'Submit a single item type to gain passage.',
        chips: [
            'I1',
            'C1'
        ]
    },
    {
        id: 'multi_bounty',
        label: 'Multi-Bounty',
        description: 'Accept any of several item types.',
        chips: [
            'I2',
            'C1'
        ],
        chipConfigs: {
            I2: {
                acceptedTypes: '1001,1002,1003'
            }
        }
    },
    {
        id: 'bulk_bounty',
        label: 'Bulk Bounty',
        description: 'Require a minimum quantity of items.',
        chips: [
            'I1',
            'I3',
            'C1'
        ],
        chipConfigs: {
            I3: {
                minQuantity: 5
            }
        }
    }
];
// ---------------------------------------------------------------------------
// Open Permit presets
// ---------------------------------------------------------------------------
const OPEN_PERMIT_PRESETS = [
    {
        id: 'open_default',
        label: 'Open Gate',
        description: "Anyone can request a permit \u2014 no restrictions.",
        chips: [
            'C1'
        ]
    }
];
// ---------------------------------------------------------------------------
// Multi-Rule Gate presets
// ---------------------------------------------------------------------------
const MULTI_RULE_PRESETS = [
    {
        id: 'tribe_toll',
        label: 'Tribe + Toll',
        description: 'Only the configured tribe may pass, and they must pay.',
        chips: [
            'A1',
            'P1',
            'R1',
            'C1'
        ]
    },
    {
        id: 'vip_gate',
        label: 'VIP Gate',
        description: 'Whitelisted tribes pass free; everyone else pays.',
        chips: [
            'A2',
            'P1',
            'P3',
            'R1',
            'C1'
        ],
        chipConfigs: {
            A2: {
                allowedTribes: '100,200,300'
            },
            P3: {
                freeTribes: '100,200,300'
            }
        }
    },
    {
        id: 'embargo_toll',
        label: 'Embargo + Toll',
        description: 'Blacklisted tribes are blocked; everyone else pays.',
        chips: [
            'A3',
            'P1',
            'R1',
            'C1'
        ],
        chipConfigs: {
            A3: {
                blockedTribes: '500,600'
            }
        }
    }
];

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/smart_gate_bounty.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  gateBounty: () => (gateBounty)
});
/* import */ var _gate_code_generator__rspack_import_0 = __webpack_require__("./src/templates/gate/gate_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/gate/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/gate/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate Template C: Bounty Gate — AssemblyTemplate registration.
 *
 * Travelers must submit items (e.g. corpse bounties) to receive a jump permit.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.BOUNTY_GATE_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_gate_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_gate_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const gateBounty = {
    id: 'gate_bounty',
    label: 'Bounty Gate',
    assemblyType: 'gate',
    description: 'Submit items to earn passage; supports multi-item and bulk bounties.',
    detail: 'Deploy a gate extension where travelers deposit items into the gate owner\'s ' + 'storage unit in exchange for a jump permit. Configure accepted item types and quantities.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('bounty_gate'),
        presets: _presets__rspack_import_2.BOUNTY_GATE_PRESETS,
        categories: [
            {
                key: 'item',
                label: 'Item Validation',
                icon: "\uD83D\uDCE6"
            },
            {
                key: 'config',
                label: 'Configuration',
                icon: "\u2699\uFE0F"
            }
        ],
        defaultModuleName: 'smart_gate_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_gate_code_generator__rspack_import_0.generateGateFiles)({
            templateTag: 'bounty_gate',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/smart_gate_multi_rule.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  gateMultiRule: () => (gateMultiRule)
});
/* import */ var _gate_code_generator__rspack_import_0 = __webpack_require__("./src/templates/gate/gate_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/gate/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/gate/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate Template E: Multi-Rule Gate — AssemblyTemplate registration.
 *
 * Combines access control (tribe checks) with payment rules in one gate.
 * The most flexible Gate template.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.MULTI_RULE_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_gate_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_gate_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const gateMultiRule = {
    id: 'gate_multi_rule',
    label: 'Multi-Rule Gate',
    assemblyType: 'gate',
    description: 'Combine tribe access control with payment rules in one gate.',
    detail: 'Deploy an advanced gate extension that chains access checks (tribe whitelist/blacklist) ' + 'with payment rules (toll, discounts, free passage). The most flexible Gate template.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('multi_rule'),
        presets: _presets__rspack_import_2.MULTI_RULE_PRESETS,
        categories: [
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            },
            {
                key: 'payment',
                label: 'Payment Rules',
                icon: "\uD83D\uDCB0"
            },
            {
                key: 'revenue',
                label: 'Revenue',
                icon: "\uD83C\uDFE6"
            },
            {
                key: 'config',
                label: 'Configuration',
                icon: "\u2699\uFE0F"
            }
        ],
        defaultModuleName: 'smart_gate_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_gate_code_generator__rspack_import_0.generateGateFiles)({
            templateTag: 'multi_rule',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/smart_gate_open_permit.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  gateOpenPermit: () => (gateOpenPermit)
});
/* import */ var _chips__rspack_import_0 = __webpack_require__("./src/templates/gate/chips.ts");
/* import */ var _gate_code_generator__rspack_import_1 = __webpack_require__("./src/templates/gate/gate_code_generator.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/gate/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate Template D: Open Permit — AssemblyTemplate registration.
 *
 * No restrictions — anyone can request a jump permit.
 * Useful for logging gate usage or as a placeholder extension.
 */ 


function defaultSelection() {
    return {
        enabledChips: [
            'C1'
        ],
        chipConfigs: {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_gate_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_gate_extension';
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips: [
                'C1'
            ],
            chipConfigs
        }
    };
}
const gateOpenPermit = {
    id: 'gate_open_permit',
    label: 'Open Permit Gate',
    assemblyType: 'gate',
    description: "Anyone can request a permit \u2014 no access restrictions.",
    detail: 'Deploy a gate extension that issues jump permits to anyone who requests one. ' + 'Useful for tracking gate usage via on-chain events, or as a placeholder before adding rules later.',
    chipConfig: {
        chips: (0,_chips__rspack_import_0.chipsForTemplate)('open_permit'),
        presets: _presets__rspack_import_2.OPEN_PERMIT_PRESETS,
        categories: [
            {
                key: 'config',
                label: 'Configuration',
                icon: "\u2699\uFE0F"
            }
        ],
        defaultModuleName: 'smart_gate_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_gate_code_generator__rspack_import_1.generateGateFiles)({
            templateTag: 'open_permit',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/smart_gate_toll.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  gateToll: () => (gateToll)
});
/* import */ var _gate_code_generator__rspack_import_0 = __webpack_require__("./src/templates/gate/gate_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/gate/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/gate/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate Template B: Toll Gate — AssemblyTemplate registration.
 *
 * Travelers must pay SUI tokens to receive a jump permit.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.TOLL_GATE_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_gate_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_gate_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const gateToll = {
    id: 'gate_toll',
    label: 'Toll Gate',
    assemblyType: 'gate',
    description: 'Charge SUI tokens for passage; supports discounts and free tribes.',
    detail: 'Deploy a gate extension that requires travelers to pay a configurable SUI fee. ' + 'Optionally grant discounts or free passage to allied tribes.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('toll_gate'),
        presets: _presets__rspack_import_2.TOLL_GATE_PRESETS,
        categories: [
            {
                key: 'payment',
                label: 'Payment Rules',
                icon: "\uD83D\uDCB0"
            },
            {
                key: 'revenue',
                label: 'Revenue',
                icon: "\uD83C\uDFE6"
            },
            {
                key: 'config',
                label: 'Configuration',
                icon: "\u2699\uFE0F"
            }
        ],
        defaultModuleName: 'smart_gate_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_gate_code_generator__rspack_import_0.generateGateFiles)({
            templateTag: 'toll_gate',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/gate/smart_gate_tribe_permit.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  gateTribePermit: () => (gateTribePermit)
});
/* import */ var _gate_code_generator__rspack_import_0 = __webpack_require__("./src/templates/gate/gate_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/gate/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/gate/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Gate Template A: Tribe Permit — AssemblyTemplate registration.
 *
 * Restricts gate access to members of a specific tribe (or tribe whitelist/blacklist).
 * Refactored in Phase 7 to use the chip system via gate_code_generator.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.TRIBE_PERMIT_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_gate_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_gate_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const gateTribePermit = {
    id: 'gate_tribe_permit',
    label: 'Tribe Permit Gate',
    assemblyType: 'gate',
    description: 'Only characters from a configured tribe can jump through.',
    detail: 'Deploy a gate extension that checks the traveler\'s tribe before issuing ' + 'a jump permit. Choose single-tribe, multi-tribe whitelist, or blacklist mode.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('tribe_permit'),
        presets: _presets__rspack_import_2.TRIBE_PERMIT_PRESETS,
        categories: [
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            },
            {
                key: 'config',
                label: 'Configuration',
                icon: "\u2699\uFE0F"
            }
        ],
        defaultModuleName: 'smart_gate_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_gate_code_generator__rspack_import_0.generateGateFiles)({
            templateTag: 'tribe_permit',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/index.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ALL_TEMPLATES: () => (ALL_TEMPLATES),
  GATE_TEMPLATES: () => (GATE_TEMPLATES),
  SSU_TEMPLATES: () => (SSU_TEMPLATES),
  TEST_TEMPLATES: () => (TEST_TEMPLATES),
  TURRET_TEMPLATES: () => (TURRET_TEMPLATES),
  getTemplate: () => (getTemplate)
});
/* import */ var _gate_smart_gate_tribe_permit__rspack_import_0 = __webpack_require__("./src/templates/gate/smart_gate_tribe_permit.ts");
/* import */ var _gate_smart_gate_toll__rspack_import_1 = __webpack_require__("./src/templates/gate/smart_gate_toll.ts");
/* import */ var _gate_smart_gate_bounty__rspack_import_2 = __webpack_require__("./src/templates/gate/smart_gate_bounty.ts");
/* import */ var _gate_smart_gate_open_permit__rspack_import_3 = __webpack_require__("./src/templates/gate/smart_gate_open_permit.ts");
/* import */ var _gate_smart_gate_multi_rule__rspack_import_4 = __webpack_require__("./src/templates/gate/smart_gate_multi_rule.ts");
/* import */ var _turret_turret_targeting__rspack_import_5 = __webpack_require__("./src/templates/turret/turret_targeting.ts");
/* import */ var _test_hello_world__rspack_import_6 = __webpack_require__("./src/templates/test/hello_world.ts");
/* import */ var _storage_unit_ssu_open_storage__rspack_import_7 = __webpack_require__("./src/templates/storage-unit/ssu_open_storage.ts");
/* import */ var _storage_unit_ssu_gated_locker__rspack_import_8 = __webpack_require__("./src/templates/storage-unit/ssu_gated_locker.ts");
/* import */ var _storage_unit_ssu_vending_machine__rspack_import_9 = __webpack_require__("./src/templates/storage-unit/ssu_vending_machine.ts");
/* import */ var _storage_unit_ssu_item_swap__rspack_import_10 = __webpack_require__("./src/templates/storage-unit/ssu_item_swap.ts");
/* import */ var _storage_unit_ssu_airdrop_hub__rspack_import_11 = __webpack_require__("./src/templates/storage-unit/ssu_airdrop_hub.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");












// --- Template Groups by Assembly Type ---
const GATE_TEMPLATES = [
    _gate_smart_gate_tribe_permit__rspack_import_0.gateTribePermit,
    _gate_smart_gate_toll__rspack_import_1.gateToll,
    _gate_smart_gate_bounty__rspack_import_2.gateBounty,
    _gate_smart_gate_open_permit__rspack_import_3.gateOpenPermit,
    _gate_smart_gate_multi_rule__rspack_import_4.gateMultiRule
];
const SSU_TEMPLATES = [
    _storage_unit_ssu_vending_machine__rspack_import_9.ssuVendingMachine,
    _storage_unit_ssu_item_swap__rspack_import_10.ssuItemSwap,
    _storage_unit_ssu_gated_locker__rspack_import_8.ssuGatedLocker,
    _storage_unit_ssu_airdrop_hub__rspack_import_11.ssuAirdropHub,
    _storage_unit_ssu_open_storage__rspack_import_7.ssuOpenStorage
];
const TURRET_TEMPLATES = [
    _turret_turret_targeting__rspack_import_5.turretTargeting
];
const TEST_TEMPLATES = [
    _test_hello_world__rspack_import_6.helloWorldTest
];
const ALL_TEMPLATES = [
    ...GATE_TEMPLATES,
    ...SSU_TEMPLATES,
    ...TURRET_TEMPLATES,
    ...TEST_TEMPLATES
];
function getTemplate(id) {
    return ALL_TEMPLATES.find((t)=>t.id === id);
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/chips.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  SSU_CHIPS: () => (SSU_CHIPS),
  chipsForTemplate: () => (chipsForTemplate)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU chip definitions — shared across all Storage Unit templates.
 *
 * Categories:
 *   access  (A0–A2): Open / Tribe whitelist / Tribe blacklist
 *   pricing (V1–V4): Fixed price / Tribe discount / Free / Bulk discount
 *   revenue (R1):    Owner collect
 *   stock   (S1–S2): Single-item / Multi-item catalog
 *   item    (I0–I2): Any item / Item whitelist / Deposit only
 *   swap    (W1–W2): Fixed ratio / Multi-pair
 *   airdrop (D1–D3): Fixed airdrop / Claim once / Unlimited
 *
 * Chips whose `codeSnippet` returns '' are "structural" — their presence
 * is checked by `hasChip()` in the code generator to control struct
 * definitions, function signatures, and admin functions.
 */ // ---------------------------------------------------------------------------
// Access Chips (A0–A2) — shared across multiple SSU templates
// ---------------------------------------------------------------------------
const A0_OPEN_ACCESS = {
    id: 'A0',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'ssu_access',
    label: 'Open Access',
    description: "Anyone can interact \u2014 no restrictions.",
    defaultEnabled: true,
    codeSnippet: ()=>''
};
const A1_TRIBE_WHITELIST = {
    id: 'A1',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'ssu_access',
    label: 'Tribe Whitelist',
    description: 'Only characters from listed tribes may interact.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'allowedTribes',
            label: 'Allowed Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100,200',
            placeholder: 'e.g. 100,200',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.allowedTribes) ?? '100,200');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [A1] Tribe Whitelist
    {
        let allowed_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe = character.tribe();
        let mut allowed = false;
        let mut i = 0u64;
        while (i < allowed_tribes.length()) {
            if (char_tribe == allowed_tribes[i]) { allowed = true; };
            i = i + 1;
        };
        assert!(allowed, ENotAllowedTribe);
    };`;
    }
};
const A2_TRIBE_BLACKLIST = {
    id: 'A2',
    category: 'access',
    selectionMode: 'radio',
    radioGroup: 'ssu_access',
    label: 'Tribe Blacklist',
    description: 'Block characters from listed tribes; everyone else may interact.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'blockedTribes',
            label: 'Blocked Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '500,600',
            placeholder: 'e.g. 500,600',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.blockedTribes) ?? '500,600');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [A2] Tribe Blacklist
    {
        let blocked_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe = character.tribe();
        let mut j = 0u64;
        while (j < blocked_tribes.length()) {
            assert!(char_tribe != blocked_tribes[j], EBlockedTribe);
            j = j + 1;
        };
    };`;
    }
};
// ---------------------------------------------------------------------------
// Pricing Chips (V1–V4) — Vending Machine
// ---------------------------------------------------------------------------
const V1_FIXED_PRICE = {
    id: 'V1',
    category: 'pricing',
    selectionMode: 'checkbox',
    label: 'Fixed Price',
    description: 'Each item has a fixed per-unit price in SUI.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'pricePerUnit',
            label: 'Price per unit (MIST)',
            type: 'number',
            defaultValue: 100000000,
            placeholder: '100000000 = 0.1 SUI',
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>''
};
const V2_TRIBE_DISCOUNT = {
    id: 'V2',
    category: 'pricing',
    selectionMode: 'checkbox',
    label: 'Tribe Discount',
    description: 'Members of specified tribes pay a discounted price.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'discountTribes',
            label: 'Discount Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100,200',
            placeholder: 'e.g. 100,200',
            phase: 'compile'
        },
        {
            key: 'discountRate',
            label: "Discounted price percentage (1\u201399)",
            type: 'number',
            defaultValue: 80,
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.discountTribes) ?? '100,200');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        const rate = Number((params === null || params === void 0 ? void 0 : params.discountRate) ?? 80);
        return `
    // [V2] Tribe Discount
    {
        let discount_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe_d = character.tribe();
        let mut d = 0u64;
        while (d < discount_tribes.length()) {
            if (char_tribe_d == discount_tribes[d]) {
                total_price = total_price * ${rate} / 100;
            };
            d = d + 1;
        };
    };`;
    }
};
const V3_FREE_FOR_TRIBE = {
    id: 'V3',
    category: 'pricing',
    selectionMode: 'checkbox',
    label: 'Free for Tribe',
    description: 'Members of specified tribes get items for free.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'freeTribes',
            label: 'Free Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100',
            placeholder: 'e.g. 100',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.freeTribes) ?? '100');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [V3] Free for Tribe
    {
        let free_tribes: vector<u32> = vector[${ids.join(', ')}];
        let char_tribe_f = character.tribe();
        let mut f = 0u64;
        while (f < free_tribes.length()) {
            if (char_tribe_f == free_tribes[f]) {
                total_price = 0;
            };
            f = f + 1;
        };
    };`;
    }
};
const V4_BULK_DISCOUNT = {
    id: 'V4',
    category: 'pricing',
    selectionMode: 'checkbox',
    label: 'Bulk Discount',
    description: 'Discount applied when buying above a quantity threshold.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'bulkThreshold',
            label: 'Minimum quantity for discount',
            type: 'number',
            defaultValue: 10,
            phase: 'compile'
        },
        {
            key: 'bulkRate',
            label: "Discounted price percentage (1\u201399)",
            type: 'number',
            defaultValue: 90,
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const threshold = Number((params === null || params === void 0 ? void 0 : params.bulkThreshold) ?? 10);
        const rate = Number((params === null || params === void 0 ? void 0 : params.bulkRate) ?? 90);
        return `
    // [V4] Bulk Discount
    if (quantity >= ${threshold}) {
        total_price = total_price * ${rate} / 100;
    };`;
    }
};
// ---------------------------------------------------------------------------
// Revenue Chips (R1) — Vending Machine
// ---------------------------------------------------------------------------
const R1_OWNER_COLLECT = {
    id: 'R1',
    category: 'revenue',
    selectionMode: 'checkbox',
    label: 'Owner Collect',
    description: 'Transfer payment directly to the SSU owner.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'ownerAddress',
            label: 'Owner address',
            type: 'string',
            defaultValue: '',
            placeholder: 'Leave blank to use deployer wallet',
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Stock Chips (S1–S2) — Vending Machine
// ---------------------------------------------------------------------------
const S1_SINGLE_ITEM = {
    id: 'S1',
    category: 'stock',
    selectionMode: 'radio',
    radioGroup: 'stock_mode',
    label: 'Single Item Type',
    description: 'Vending machine sells one item type at a single price.',
    defaultEnabled: true,
    codeSnippet: ()=>''
};
const S2_MULTI_ITEM = {
    id: 'S2',
    category: 'stock',
    selectionMode: 'radio',
    radioGroup: 'stock_mode',
    label: 'Multi-Item Catalog',
    description: 'Vending machine sells multiple item types with independent pricing.',
    defaultEnabled: false,
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Item Restriction Chips (I0–I2) — Gated Locker
// ---------------------------------------------------------------------------
const I0_ANY_ITEM = {
    id: 'I0',
    category: 'item',
    selectionMode: 'radio',
    radioGroup: 'item_mode',
    label: 'Any Item',
    description: 'No item type restrictions.',
    defaultEnabled: true,
    codeSnippet: ()=>''
};
const I1_ITEM_WHITELIST = {
    id: 'I1',
    category: 'item',
    selectionMode: 'radio',
    radioGroup: 'item_mode',
    label: 'Item Whitelist',
    description: 'Only allow specific item types to be stored.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'allowedItems',
            label: 'Allowed Item Type IDs (comma-separated)',
            type: 'string',
            defaultValue: '1001,1002,1003',
            placeholder: 'e.g. 1001,1002',
            phase: 'compile'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.allowedItems) ?? '1001,1002,1003');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
    // [I1] Item Whitelist
    {
        let allowed_items: vector<u64> = vector[${ids.join(', ')}];
        let mut item_allowed = false;
        let mut k = 0u64;
        while (k < allowed_items.length()) {
            if (item_type_id == allowed_items[k]) { item_allowed = true; };
            k = k + 1;
        };
        assert!(item_allowed, EItemTypeNotAllowed);
    };`;
    }
};
const I2_DEPOSIT_ONLY = {
    id: 'I2',
    category: 'item',
    selectionMode: 'checkbox',
    label: 'Deposit Only',
    description: "Only deposits are allowed \u2014 withdrawals are blocked.",
    defaultEnabled: false,
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Swap Chips (W1–W2) — Item Swap
// ---------------------------------------------------------------------------
const W1_FIXED_RATIO = {
    id: 'W1',
    category: 'swap',
    selectionMode: 'radio',
    radioGroup: 'swap_mode',
    label: 'Fixed Ratio Swap',
    description: "Exchange items at a fixed ratio (e.g. 3 ore \u2192 1 metal).",
    defaultEnabled: true,
    configFields: [
        {
            key: 'inputTypeId',
            label: 'Input Item Type ID',
            type: 'number',
            defaultValue: 1001,
            phase: 'post-deploy'
        },
        {
            key: 'outputTypeId',
            label: 'Output Item Type ID',
            type: 'number',
            defaultValue: 2001,
            phase: 'post-deploy'
        },
        {
            key: 'ratioNum',
            label: 'Output ratio numerator',
            type: 'number',
            defaultValue: 1,
            phase: 'post-deploy'
        },
        {
            key: 'ratioDen',
            label: 'Output ratio denominator',
            type: 'number',
            defaultValue: 3,
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>''
};
const W2_MULTI_PAIR = {
    id: 'W2',
    category: 'swap',
    selectionMode: 'radio',
    radioGroup: 'swap_mode',
    label: 'Multi-Pair Swap',
    description: 'Support multiple swap pairs with independent ratios.',
    defaultEnabled: false,
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Airdrop Chips (D1–D3) — Airdrop Hub
// ---------------------------------------------------------------------------
const D1_FIXED_AIRDROP = {
    id: 'D1',
    category: 'airdrop',
    selectionMode: 'checkbox',
    label: 'Fixed Airdrop',
    description: 'Each claimant receives a fixed quantity of one item type.',
    defaultEnabled: true,
    configFields: [
        {
            key: 'itemTypeId',
            label: 'Airdrop Item Type ID',
            type: 'number',
            defaultValue: 1001,
            phase: 'post-deploy'
        },
        {
            key: 'quantity',
            label: 'Quantity per claim',
            type: 'number',
            defaultValue: 1,
            phase: 'post-deploy'
        }
    ],
    codeSnippet: ()=>''
};
const D2_CLAIM_ONCE = {
    id: 'D2',
    category: 'airdrop',
    selectionMode: 'radio',
    radioGroup: 'claim_mode',
    label: 'Claim Once',
    description: 'Each character can claim the airdrop only once.',
    defaultEnabled: true,
    codeSnippet: ()=>''
};
const D3_UNLIMITED = {
    id: 'D3',
    category: 'airdrop',
    selectionMode: 'radio',
    radioGroup: 'claim_mode',
    label: 'Unlimited Claims',
    description: 'Characters can claim the airdrop multiple times.',
    defaultEnabled: false,
    codeSnippet: ()=>''
};
// ---------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------
const SSU_CHIPS = [
    A0_OPEN_ACCESS,
    A1_TRIBE_WHITELIST,
    A2_TRIBE_BLACKLIST,
    V1_FIXED_PRICE,
    V2_TRIBE_DISCOUNT,
    V3_FREE_FOR_TRIBE,
    V4_BULK_DISCOUNT,
    R1_OWNER_COLLECT,
    S1_SINGLE_ITEM,
    S2_MULTI_ITEM,
    I0_ANY_ITEM,
    I1_ITEM_WHITELIST,
    I2_DEPOSIT_ONLY,
    W1_FIXED_RATIO,
    W2_MULTI_PAIR,
    D1_FIXED_AIRDROP,
    D2_CLAIM_ONCE,
    D3_UNLIMITED
];
/** Filter chips available for a specific SSU template. */ function chipsForTemplate(templateTag) {
    const chipSets = {
        vending_machine: [
            'V1',
            'V2',
            'V3',
            'V4',
            'R1',
            'S1',
            'S2',
            'A0',
            'A1'
        ],
        item_swap: [
            'W1',
            'W2',
            'A0',
            'A1'
        ],
        gated_locker: [
            'A1',
            'A2',
            'I0',
            'I1',
            'I2'
        ],
        airdrop_hub: [
            'D1',
            'D2',
            'D3',
            'A0',
            'A1'
        ],
        open_storage: []
    };
    const allowed = new Set(chipSets[templateTag] ?? []);
    return SSU_CHIPS.filter((c)=>allowed.has(c.id));
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/presets.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AIRDROP_HUB_PRESETS: () => (AIRDROP_HUB_PRESETS),
  GATED_LOCKER_PRESETS: () => (GATED_LOCKER_PRESETS),
  ITEM_SWAP_PRESETS: () => (ITEM_SWAP_PRESETS),
  VENDING_MACHINE_PRESETS: () => (VENDING_MACHINE_PRESETS)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU preset definitions — curated chip combinations for each SSU template.
 */ // ---------------------------------------------------------------------------
// Vending Machine presets
// ---------------------------------------------------------------------------
const VENDING_MACHINE_PRESETS = [
    {
        id: 'simple_vending',
        label: 'Simple Vending',
        description: 'Single item, fixed price, anyone can buy.',
        chips: [
            'V1',
            'R1',
            'S1',
            'A0'
        ]
    },
    {
        id: 'multi_item_shop',
        label: 'Multi-Item Shop',
        description: 'Multiple item types, each with an independent price.',
        chips: [
            'V1',
            'R1',
            'S2',
            'A0'
        ]
    },
    {
        id: 'tribal_shop',
        label: 'Tribal Shop',
        description: 'Only specific tribes can purchase, with a tribe discount.',
        chips: [
            'V1',
            'V2',
            'R1',
            'S2',
            'A1'
        ],
        chipConfigs: {
            V2: {
                discountTribes: '100,200',
                discountRate: 80
            },
            A1: {
                allowedTribes: '100,200,300'
            }
        }
    },
    {
        id: 'bulk_wholesale',
        label: 'Bulk Wholesale',
        description: 'Multi-item catalog with bulk purchase discounts.',
        chips: [
            'V1',
            'V4',
            'R1',
            'S2',
            'A0'
        ],
        chipConfigs: {
            V4: {
                bulkThreshold: 10,
                bulkRate: 90
            }
        }
    }
];
// ---------------------------------------------------------------------------
// Item Swap presets
// ---------------------------------------------------------------------------
const ITEM_SWAP_PRESETS = [
    {
        id: 'simple_swap',
        label: 'Simple Swap',
        description: 'Single swap pair at a fixed ratio.',
        chips: [
            'W1',
            'A0'
        ]
    },
    {
        id: 'multi_swap_station',
        label: 'Multi-Swap Station',
        description: 'Multiple swap pairs with independent ratios.',
        chips: [
            'W2',
            'A0'
        ]
    },
    {
        id: 'tribal_refinery',
        label: 'Tribal Refinery',
        description: 'Only specific tribes can swap items.',
        chips: [
            'W1',
            'A1'
        ],
        chipConfigs: {
            A1: {
                allowedTribes: '100,200'
            }
        }
    }
];
// ---------------------------------------------------------------------------
// Gated Locker presets
// ---------------------------------------------------------------------------
const GATED_LOCKER_PRESETS = [
    {
        id: 'guild_vault',
        label: 'Guild Vault',
        description: 'Shared warehouse for tribe members only.',
        chips: [
            'A1',
            'I0'
        ],
        chipConfigs: {
            A1: {
                allowedTribes: '100,200'
            }
        }
    },
    {
        id: 'collection_box',
        label: 'Collection Box',
        description: "Accept specific items only \u2014 no withdrawals (donation box).",
        chips: [
            'A1',
            'I1',
            'I2'
        ],
        chipConfigs: {
            A1: {
                allowedTribes: '100,200'
            },
            I1: {
                allowedItems: '1001,1002,1003'
            }
        }
    },
    {
        id: 'embargo_locker',
        label: 'Embargo Locker',
        description: 'Open to all except blacklisted tribes.',
        chips: [
            'A2',
            'I0'
        ],
        chipConfigs: {
            A2: {
                blockedTribes: '500,600'
            }
        }
    }
];
// ---------------------------------------------------------------------------
// Airdrop Hub presets
// ---------------------------------------------------------------------------
const AIRDROP_HUB_PRESETS = [
    {
        id: 'one_time_airdrop',
        label: 'One-Time Airdrop',
        description: "Each character can claim once \u2014 open to everyone.",
        chips: [
            'D1',
            'D2',
            'A0'
        ]
    },
    {
        id: 'tribal_airdrop',
        label: 'Tribal Airdrop',
        description: 'Only specific tribes can claim, once per character.',
        chips: [
            'D1',
            'D2',
            'A1'
        ],
        chipConfigs: {
            A1: {
                allowedTribes: '100,200'
            }
        }
    },
    {
        id: 'unlimited_supply',
        label: 'Unlimited Supply',
        description: "No claim limit \u2014 suitable for renewable resources.",
        chips: [
            'D1',
            'D3',
            'A0'
        ]
    }
];

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_airdrop_hub.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ssuAirdropHub: () => (ssuAirdropHub)
});
/* import */ var _ssu_code_generator__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/ssu_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/storage-unit/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/storage-unit/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU Template D: Airdrop Hub — AssemblyTemplate registration.
 *
 * SSU owner stocks items; players claim a fixed quantity per visit.
 * Supports optional claim-once guard and tribe restrictions.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.AIRDROP_HUB_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_storage_unit_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_storage_unit_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const ssuAirdropHub = {
    id: 'ssu_airdrop_hub',
    label: 'Airdrop Hub',
    assemblyType: 'storage_unit',
    description: "Claim airdrops \u2014 starter packs, event rewards, resource distribution.",
    detail: 'Deploy an airdrop distribution center. The SSU owner stocks items and ' + 'players claim a fixed quantity. Supports one-time claims, unlimited ' + 'supply, and tribe restrictions.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('airdrop_hub'),
        presets: _presets__rspack_import_2.AIRDROP_HUB_PRESETS,
        categories: [
            {
                key: 'airdrop',
                label: 'Airdrop Config',
                icon: "\uD83C\uDF81"
            },
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            }
        ],
        defaultModuleName: 'smart_storage_unit_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_ssu_code_generator__rspack_import_0.generateSSUFiles)({
            templateTag: 'airdrop_hub',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_code_generator.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  generateSSUFiles: () => (generateSSUFiles)
});
/* import */ var _chips__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/chips.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU code generator — assembles Move source files from template + chip selections.
 *
 * Produces:
 *   Move.toml              — package manifest
 *   sources/config.move    — shared ExtensionConfig + AdminCap + XAuth (all templates)
 *   sources/<main>.move    — template-specific main module with chip code injected
 */ 
const DEFAULT_MODULE = 'smart_storage_unit_extension';
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function replaceModuleName(source, moduleName) {
    if (moduleName === DEFAULT_MODULE) return source;
    return source.replaceAll(DEFAULT_MODULE, moduleName);
}
function collectSnippets(category, selection) {
    const enabled = _chips__rspack_import_0.SSU_CHIPS.filter((c)=>c.category === category && selection.enabledChips.includes(c.id));
    if (enabled.length === 0) return '';
    return enabled.map((chip)=>chip.codeSnippet(selection.chipConfigs[chip.id])).join('\n');
}
function hasChip(id, selection) {
    return selection.enabledChips.includes(id);
}
// ---------------------------------------------------------------------------
// Move.toml
// ---------------------------------------------------------------------------
function generateMoveToml(moduleName) {
    return `[package]
name = "${moduleName}"
edition = "2024"

[dependencies]
world = { git = "https://github.com/evefrontier/world-contracts.git", subdir = "contracts/world", rev = "v0.0.21" }

[environments]
testnet = "4c78adac"
testnet_internal = "4c78adac"
testnet_utopia = "4c78adac"
testnet_stillness = "4c78adac"
`;
}
// ---------------------------------------------------------------------------
// sources/config.move  (shared by all SSU templates)
// ---------------------------------------------------------------------------
function generateConfigMove() {
    return `/// Shared configuration for SSU extensions \u{2014} generated by EasyAssemblies.
module smart_storage_unit_extension::config;

use sui::dynamic_field as df;

public struct ExtensionConfig has key {
    id: UID,
}

public struct AdminCap has key, store {
    id: UID,
}

public struct XAuth has drop {}

fun init(ctx: &mut TxContext) {
    let admin_cap = AdminCap { id: object::new(ctx) };
    transfer::transfer(admin_cap, ctx.sender());

    let config = ExtensionConfig { id: object::new(ctx) };
    transfer::share_object(config);
}

public fun has_rule<K: copy + drop + store>(config: &ExtensionConfig, key: K): bool {
    df::exists_(&config.id, key)
}

public fun borrow_rule<K: copy + drop + store, V: store>(config: &ExtensionConfig, key: K): &V {
    df::borrow(&config.id, key)
}

public fun set_rule<K: copy + drop + store, V: store + drop>(
    config: &mut ExtensionConfig,
    _: &AdminCap,
    key: K,
    value: V,
) {
    if (df::exists_(&config.id, copy key)) {
        let _old: V = df::remove(&mut config.id, copy key);
    };
    df::add(&mut config.id, key, value);
}

public fun remove_rule<K: copy + drop + store, V: store>(
    config: &mut ExtensionConfig,
    _: &AdminCap,
    key: K,
): V {
    df::remove(&mut config.id, key)
}

/// Package-visible flag writer \u{2014} used by airdrop claim-once tracking.
public(package) fun set_flag<K: copy + drop + store>(config: &mut ExtensionConfig, key: K) {
    if (!df::exists_(&config.id, copy key)) {
        df::add(&mut config.id, key, true);
    };
}

public(package) fun x_auth(): XAuth {
    XAuth {}
}
`;
}
// ---------------------------------------------------------------------------
// Template E: Open Storage  (simplest — no chips)
// ---------------------------------------------------------------------------
function generateOpenStorageMove() {
    return `/// Open Storage \u{2014} generated by EasyAssemblies.
///
/// Unrestricted shared warehouse. Anyone can deposit to and withdraw from the
/// open inventory via this extension's witness type.
module smart_storage_unit_extension::open_storage;

use smart_storage_unit_extension::config::{Self, XAuth};
use world::{character::Character, inventory::Item, storage_unit::StorageUnit};

/// Deposit an item into the SSU's open inventory.
/// The caller obtains \`item\` from a preceding \`withdraw_by_owner\` in the PTB.
public fun open_deposit(
    storage_unit: &mut StorageUnit,
    character: &Character,
    item: Item,
    ctx: &mut TxContext,
) {
    storage_unit.deposit_to_open_inventory<XAuth>(character, item, config::x_auth(), ctx);
}

/// Withdraw an item from the SSU's open inventory.
/// The caller should \`deposit_by_owner\` the returned Item in the same PTB.
public fun open_withdraw(
    storage_unit: &mut StorageUnit,
    character: &Character,
    type_id: u64,
    quantity: u32,
    ctx: &mut TxContext,
): Item {
    storage_unit.withdraw_from_open_inventory<XAuth>(character, config::x_auth(), type_id, quantity, ctx)
}
`;
}
// ---------------------------------------------------------------------------
// Template C: Gated Locker
// ---------------------------------------------------------------------------
function generateGatedLockerMove(selection) {
    const accessSnippets = collectSnippets('access', selection);
    const itemSnippets = collectSnippets('item', selection);
    const depositOnly = hasChip('I2', selection);
    const depositOnlyGuard = depositOnly ? `
    // [I2] Deposit Only \u{2014} withdrawals are blocked
    abort EWithdrawNotAllowed` : '';
    return `/// Gated Locker \u{2014} generated by EasyAssemblies.
///
/// A shared warehouse with access restrictions. Players deposit to / withdraw
/// from the open inventory, gated by tribe and item-type checks.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable)]
module smart_storage_unit_extension::locker;

use smart_storage_unit_extension::config::{Self, XAuth, ExtensionConfig};
use world::{access::OwnerCap, character::Character, storage_unit::StorageUnit};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const EBlockedTribe: vector<u8> = b"Character tribe is blocked";
#[error(code = 2)]
const EItemTypeNotAllowed: vector<u8> = b"Item type not allowed";
#[error(code = 3)]
const EWithdrawNotAllowed: vector<u8> = b"Withdrawals are not allowed";

/// Deposit items from the caller's owned inventory into the shared open inventory.
public fun guarded_deposit<T: key>(
    extension_config: &ExtensionConfig,
    storage_unit: &mut StorageUnit,
    character: &Character,
    owner_cap: &OwnerCap<T>,
    item_type_id: u64,
    quantity: u32,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (open access)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Item chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${itemSnippets || `
    // (any item)`}

    let item = storage_unit.withdraw_by_owner<T>(character, owner_cap, item_type_id, quantity, ctx);
    storage_unit.deposit_to_open_inventory<XAuth>(character, item, config::x_auth(), ctx);
}

/// Withdraw items from the shared open inventory into the caller's owned inventory.
public fun guarded_withdraw(
    extension_config: &ExtensionConfig,
    storage_unit: &mut StorageUnit,
    character: &Character,
    item_type_id: u64,
    quantity: u32,
    ctx: &mut TxContext,
) {${depositOnlyGuard}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (open access)`}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Item chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${itemSnippets || `
    // (any item)`}

    let item = storage_unit.withdraw_from_open_inventory<XAuth>(character, config::x_auth(), item_type_id, quantity, ctx);
    storage_unit.deposit_to_owned<XAuth>(character, item, config::x_auth(), ctx);
}
`;
}
// ---------------------------------------------------------------------------
// Template A: Vending Machine
// ---------------------------------------------------------------------------
function generateVendingMachineMove(selection) {
    const needsPricing = hasChip('V1', selection);
    const multiItem = hasChip('S2', selection);
    const accessSnippets = collectSnippets('access', selection);
    const pricingModifiers = collectSnippets('pricing', selection); // V2, V3, V4
    // --- Imports ---
    const coinImport = needsPricing ? `\nuse sui::coin::{Self, Coin};\nuse sui::sui::SUI;` : '';
    // --- Config structs ---
    let configStructs;
    if (!needsPricing) {
        configStructs = ''; // No pricing — free dispenser
    } else if (multiItem) {
        configStructs = `
public struct VendingConfig has drop, store {
    owner_address: address,
}
public struct VendingConfigKey has copy, drop, store {}

public struct ItemPriceEntry has drop, store {
    price_per_unit: u64,
}
public struct ItemPriceKey has copy, drop, store { type_id: u64 }
`;
    } else {
        configStructs = `
public struct VendingConfig has drop, store {
    price_per_unit: u64,
    owner_address: address,
}
public struct VendingConfigKey has copy, drop, store {}
`;
    }
    // --- Price reading ---
    let priceBlock;
    if (!needsPricing) {
        priceBlock = `
    // (no pricing \u{2014} free dispenser)`;
    } else if (multiItem) {
        priceBlock = `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Pricing (multi-item) \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    assert!(extension_config.has_rule<VendingConfigKey>(VendingConfigKey {}), ENoPriceConfig);
    let vending_cfg = extension_config.borrow_rule<VendingConfigKey, VendingConfig>(VendingConfigKey {});
    assert!(extension_config.has_rule<ItemPriceKey>(ItemPriceKey { type_id: item_type_id }), ENoPriceConfig);
    let item_price = extension_config.borrow_rule<ItemPriceKey, ItemPriceEntry>(ItemPriceKey { type_id: item_type_id });
    let mut total_price = item_price.price_per_unit * (quantity as u64);`;
    } else {
        priceBlock = `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Pricing \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    assert!(extension_config.has_rule<VendingConfigKey>(VendingConfigKey {}), ENoPriceConfig);
    let vending_cfg = extension_config.borrow_rule<VendingConfigKey, VendingConfig>(VendingConfigKey {});
    let mut total_price = vending_cfg.price_per_unit * (quantity as u64);`;
    }
    // --- Revenue (payment handling) ---
    let revenueBlock;
    if (!needsPricing) {
        revenueBlock = '';
    } else {
        revenueBlock = `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Revenue \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    if (total_price > 0) {
        assert!(coin::value(&payment) >= total_price, EInsufficientPayment);
        let paid = coin::value(&payment);
        if (paid > total_price) {
            let change = payment.split(paid - total_price, ctx);
            transfer::public_transfer(change, ctx.sender());
        };
        transfer::public_transfer(payment, vending_cfg.owner_address);
    } else {
        transfer::public_transfer(payment, ctx.sender());
    };`;
    }
    // --- Function params ---
    const paymentParam = needsPricing ? `\n    mut payment: Coin<SUI>,` : '';
    // --- Admin functions ---
    const adminFunctions = [];
    if (needsPricing && !multiItem) {
        adminFunctions.push(`
public fun set_vending_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    price_per_unit: u64,
    owner_address: address,
) {
    extension_config.set_rule<VendingConfigKey, VendingConfig>(
        admin_cap,
        VendingConfigKey {},
        VendingConfig { price_per_unit, owner_address },
    );
}`);
    }
    if (needsPricing && multiItem) {
        adminFunctions.push(`
public fun set_vending_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    owner_address: address,
) {
    extension_config.set_rule<VendingConfigKey, VendingConfig>(
        admin_cap,
        VendingConfigKey {},
        VendingConfig { owner_address },
    );
}

public fun set_item_price(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    type_id: u64,
    price_per_unit: u64,
) {
    extension_config.set_rule<ItemPriceKey, ItemPriceEntry>(
        admin_cap,
        ItemPriceKey { type_id },
        ItemPriceEntry { price_per_unit },
    );
}`);
    }
    // --- Price modifier section ---
    const modifierSection = pricingModifiers ? `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Price modifiers \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${pricingModifiers}` : '';
    return `/// Vending Machine \u{2014} generated by EasyAssemblies.
///
/// Players pay SUI to purchase items from the SSU's main inventory.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable, unused_mut_parameter)]
module smart_storage_unit_extension::vending;

use smart_storage_unit_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};${coinImport}
use world::{character::Character, storage_unit::StorageUnit};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const ENoPriceConfig: vector<u8> = b"Missing price configuration";
#[error(code = 2)]
const EInsufficientPayment: vector<u8> = b"Insufficient payment amount";
${configStructs}
public fun buy_item(
    extension_config: &ExtensionConfig,
    storage_unit: &mut StorageUnit,
    character: &Character,${paymentParam}
    item_type_id: u64,
    quantity: u32,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (open access)`}
${priceBlock}${modifierSection}
${revenueBlock}
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Item Delivery \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    let item = storage_unit.withdraw_item<XAuth>(character, config::x_auth(), item_type_id, quantity, ctx);
    storage_unit.deposit_to_owned<XAuth>(character, item, config::x_auth(), ctx);
}

// === Admin Functions ===
${adminFunctions.join('\n')}
`;
}
// ---------------------------------------------------------------------------
// Template B: Item Swap
// ---------------------------------------------------------------------------
function generateItemSwapMove(selection) {
    const multiPair = hasChip('W2', selection);
    const accessSnippets = collectSnippets('access', selection);
    // --- Config structs ---
    const configStructs = multiPair ? `
public struct SwapPair has drop, store {
    output_type_id: u64,
    ratio_num: u64,
    ratio_den: u64,
}
public struct SwapPairKey has copy, drop, store { input_type_id: u64 }
` : `
public struct SwapRule has drop, store {
    input_type_id: u64,
    output_type_id: u64,
    ratio_num: u64,
    ratio_den: u64,
}
public struct SwapRuleKey has copy, drop, store {}
`;
    // --- Swap logic ---
    const swapLogic = multiPair ? `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Swap (multi-pair) \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    assert!(extension_config.has_rule<SwapPairKey>(SwapPairKey { input_type_id }), ENoSwapRule);
    let swap_pair = extension_config.borrow_rule<SwapPairKey, SwapPair>(SwapPairKey { input_type_id });
    let output_quantity = (input_quantity as u64) * swap_pair.ratio_num / swap_pair.ratio_den;
    assert!(output_quantity > 0, EZeroOutput);
    let output_type_id = swap_pair.output_type_id;` : `
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Swap (fixed ratio) \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    assert!(extension_config.has_rule<SwapRuleKey>(SwapRuleKey {}), ENoSwapRule);
    let swap_rule = extension_config.borrow_rule<SwapRuleKey, SwapRule>(SwapRuleKey {});
    assert!(input_type_id == swap_rule.input_type_id, EWrongInputType);
    let output_quantity = (input_quantity as u64) * swap_rule.ratio_num / swap_rule.ratio_den;
    assert!(output_quantity > 0, EZeroOutput);
    let output_type_id = swap_rule.output_type_id;`;
    // --- Admin functions ---
    const adminFn = multiPair ? `
public fun set_swap_pair(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    input_type_id: u64,
    output_type_id: u64,
    ratio_num: u64,
    ratio_den: u64,
) {
    extension_config.set_rule<SwapPairKey, SwapPair>(
        admin_cap,
        SwapPairKey { input_type_id },
        SwapPair { output_type_id, ratio_num, ratio_den },
    );
}` : `
public fun set_swap_rule(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    input_type_id: u64,
    output_type_id: u64,
    ratio_num: u64,
    ratio_den: u64,
) {
    extension_config.set_rule<SwapRuleKey, SwapRule>(
        admin_cap,
        SwapRuleKey {},
        SwapRule { input_type_id, output_type_id, ratio_num, ratio_den },
    );
}`;
    return `/// Item Swap \u{2014} generated by EasyAssemblies.
///
/// Players submit items of one type and receive items of another type
/// based on a configured swap ratio.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable)]
module smart_storage_unit_extension::swap;

use smart_storage_unit_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use world::{access::OwnerCap, character::Character, storage_unit::StorageUnit};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const ENoSwapRule: vector<u8> = b"Missing swap rule configuration";
#[error(code = 2)]
const EWrongInputType: vector<u8> = b"Input item type does not match swap rule";
#[error(code = 3)]
const EZeroOutput: vector<u8> = b"Swap output quantity is zero";
${configStructs}
public fun swap_items<T: key>(
    extension_config: &ExtensionConfig,
    storage_unit: &mut StorageUnit,
    character: &Character,
    owner_cap: &OwnerCap<T>,
    input_type_id: u64,
    input_quantity: u32,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (open access)`}
${swapLogic}

    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Execute swap \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    let input_item = storage_unit.withdraw_by_owner<T>(character, owner_cap, input_type_id, input_quantity, ctx);
    storage_unit.deposit_item<XAuth>(character, input_item, config::x_auth(), ctx);
    let output_item = storage_unit.withdraw_item<XAuth>(character, config::x_auth(), output_type_id, (output_quantity as u32), ctx);
    storage_unit.deposit_to_owned<XAuth>(character, output_item, config::x_auth(), ctx);
}

// === Admin Functions ===
${adminFn}
`;
}
// ---------------------------------------------------------------------------
// Template D: Airdrop Hub
// ---------------------------------------------------------------------------
function generateAirdropHubMove(selection) {
    const claimOnce = hasChip('D2', selection);
    const accessSnippets = collectSnippets('access', selection);
    // When D2 (claim once) is enabled, config needs &mut for set_flag
    const configRef = claimOnce ? '&mut ExtensionConfig' : '&ExtensionConfig';
    const claimOnceStructs = claimOnce ? `
public struct ClaimKey has copy, drop, store { character_id: ID }
` : '';
    const claimCheckBlock = claimOnce ? `
    // [D2] Claim Once \u{2014} check if already claimed
    let char_id = object::id(character);
    assert!(!config::has_rule<ClaimKey>(extension_config, ClaimKey { character_id: char_id }), EAlreadyClaimed);` : '';
    const claimMarkBlock = claimOnce ? `
    // [D2] Mark as claimed
    config::set_flag(extension_config, ClaimKey { character_id: char_id });` : '';
    return `/// Airdrop Hub \u{2014} generated by EasyAssemblies.
///
/// SSU owner stocks items; players claim a fixed quantity per visit.
/// Chips: [${selection.enabledChips.join(', ')}]
#[allow(unused_use, unused_variable)]
module smart_storage_unit_extension::airdrop;

use smart_storage_unit_extension::config::{Self, AdminCap, XAuth, ExtensionConfig};
use world::{character::Character, storage_unit::StorageUnit};

// === Errors ===
#[error(code = 0)]
const ENotAllowedTribe: vector<u8> = b"Character tribe not allowed";
#[error(code = 1)]
const ENoAirdropConfig: vector<u8> = b"Missing airdrop configuration";
#[error(code = 2)]
const EAlreadyClaimed: vector<u8> = b"Airdrop already claimed by this character";

public struct AirdropConfig has drop, store {
    item_type_id: u64,
    quantity: u32,
}
public struct AirdropConfigKey has copy, drop, store {}
${claimOnceStructs}
public fun claim_airdrop(
    extension_config: ${configRef},
    storage_unit: &mut StorageUnit,
    character: &Character,
    ctx: &mut TxContext,
) {
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Access chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${accessSnippets || `
    // (open access)`}
${claimCheckBlock}
    // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Airdrop \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}
    assert!(extension_config.has_rule<AirdropConfigKey>(AirdropConfigKey {}), ENoAirdropConfig);
    let airdrop_cfg = extension_config.borrow_rule<AirdropConfigKey, AirdropConfig>(AirdropConfigKey {});
    let airdrop_type_id = airdrop_cfg.item_type_id;
    let airdrop_quantity = airdrop_cfg.quantity;

    let item = storage_unit.withdraw_item<XAuth>(character, config::x_auth(), airdrop_type_id, airdrop_quantity, ctx);
    storage_unit.deposit_to_owned<XAuth>(character, item, config::x_auth(), ctx);
${claimMarkBlock}
}

// === Admin Functions ===
public fun set_airdrop_config(
    extension_config: &mut ExtensionConfig,
    admin_cap: &AdminCap,
    item_type_id: u64,
    quantity: u32,
) {
    extension_config.set_rule<AirdropConfigKey, AirdropConfig>(
        admin_cap,
        AirdropConfigKey {},
        AirdropConfig { item_type_id, quantity },
    );
}
`;
}
const mainFileGenerators = {
    open_storage: ()=>({
            filename: 'sources/open_storage.move',
            content: generateOpenStorageMove()
        }),
    gated_locker: (s)=>({
            filename: 'sources/locker.move',
            content: generateGatedLockerMove(s)
        }),
    vending_machine: (s)=>({
            filename: 'sources/vending.move',
            content: generateVendingMachineMove(s)
        }),
    item_swap: (s)=>({
            filename: 'sources/swap.move',
            content: generateItemSwapMove(s)
        }),
    airdrop_hub: (s)=>({
            filename: 'sources/airdrop.move',
            content: generateAirdropHubMove(s)
        })
};
function generateSSUFiles(input) {
    const moduleName = input.moduleName || DEFAULT_MODULE;
    const gen = mainFileGenerators[input.templateTag];
    const main = gen(input.selection);
    return {
        'Move.toml': generateMoveToml(moduleName),
        'sources/config.move': replaceModuleName(generateConfigMove(), moduleName),
        [main.filename]: replaceModuleName(main.content, moduleName)
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_gated_locker.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ssuGatedLocker: () => (ssuGatedLocker)
});
/* import */ var _ssu_code_generator__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/ssu_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/storage-unit/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/storage-unit/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU Template C: Gated Locker — AssemblyTemplate registration.
 *
 * A shared warehouse with tribe and item-type access controls.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.GATED_LOCKER_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_storage_unit_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_storage_unit_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const ssuGatedLocker = {
    id: 'ssu_gated_locker',
    label: 'Gated Locker',
    assemblyType: 'storage_unit',
    description: 'Shared warehouse with tribe and item-type access restrictions.',
    detail: 'Deploy a gated storage locker. Only characters meeting tribe or item-type ' + 'conditions can deposit or withdraw. Ideal for guild vaults, collection ' + 'boxes, or embargo lockers.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('gated_locker'),
        presets: _presets__rspack_import_2.GATED_LOCKER_PRESETS,
        categories: [
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            },
            {
                key: 'item',
                label: 'Item Restrictions',
                icon: "\uD83D\uDCE6"
            }
        ],
        defaultModuleName: 'smart_storage_unit_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_ssu_code_generator__rspack_import_0.generateSSUFiles)({
            templateTag: 'gated_locker',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_item_swap.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ssuItemSwap: () => (ssuItemSwap)
});
/* import */ var _ssu_code_generator__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/ssu_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/storage-unit/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/storage-unit/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU Template B: Item Swap — AssemblyTemplate registration.
 *
 * Players submit items of one type and receive items of another type
 * based on a configured swap ratio.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.ITEM_SWAP_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_storage_unit_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_storage_unit_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const ssuItemSwap = {
    id: 'ssu_item_swap',
    label: 'Item Swap',
    assemblyType: 'storage_unit',
    description: "Trade items at a fixed ratio \u2014 resource refinery, recycling, upgrades.",
    detail: 'Deploy an item swap station. Players submit items of one type and receive ' + 'items of another type at a configured ratio. Supports single-pair or ' + 'multi-pair swap rules.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('item_swap'),
        presets: _presets__rspack_import_2.ITEM_SWAP_PRESETS,
        categories: [
            {
                key: 'swap',
                label: 'Swap Rules',
                icon: "\uD83D\uDD04"
            },
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            }
        ],
        defaultModuleName: 'smart_storage_unit_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_ssu_code_generator__rspack_import_0.generateSSUFiles)({
            templateTag: 'item_swap',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_open_storage.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ssuOpenStorage: () => (ssuOpenStorage)
});
/* import */ var _ssu_code_generator__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/ssu_code_generator.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU Template E: Open Storage — AssemblyTemplate registration.
 *
 * The simplest SSU extension — an unrestricted shared warehouse.
 * No chips; just a module name configuration.
 */ 
const ssuOpenStorage = {
    id: 'ssu_open_storage',
    label: 'Open Storage',
    assemblyType: 'storage_unit',
    description: "Unrestricted shared warehouse \u2014 anyone can deposit and withdraw.",
    detail: 'Deploy the simplest SSU extension. Items flow freely through the open ' + 'inventory with no access restrictions. Useful as a placeholder, ' + 'community warehouse, or testing scaffold.',
    configFields: [
        {
            key: 'moduleName',
            label: 'Package Name',
            type: 'string',
            defaultValue: 'smart_storage_unit_extension',
            placeholder: 'my_storage_extension',
            validate: (v)=>/^[a-z_][a-z0-9_]*$/.test(String(v)) ? null : 'Only lowercase letters, digits, and underscores',
            phase: 'compile'
        }
    ],
    files: (rawConfig)=>{
        const moduleName = typeof (rawConfig === null || rawConfig === void 0 ? void 0 : rawConfig.moduleName) === 'string' && rawConfig.moduleName ? rawConfig.moduleName : 'smart_storage_unit_extension';
        return (0,_ssu_code_generator__rspack_import_0.generateSSUFiles)({
            templateTag: 'open_storage',
            moduleName,
            selection: {
                enabledChips: [],
                chipConfigs: {}
            }
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/storage-unit/ssu_vending_machine.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ssuVendingMachine: () => (ssuVendingMachine)
});
/* import */ var _ssu_code_generator__rspack_import_0 = __webpack_require__("./src/templates/storage-unit/ssu_code_generator.ts");
/* import */ var _chips__rspack_import_1 = __webpack_require__("./src/templates/storage-unit/chips.ts");
/* import */ var _presets__rspack_import_2 = __webpack_require__("./src/templates/storage-unit/presets.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * SSU Template A: Vending Machine — AssemblyTemplate registration.
 *
 * Players pay SUI tokens to purchase items from the SSU's main inventory.
 */ 


function defaultSelection() {
    const preset = _presets__rspack_import_2.VENDING_MACHINE_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? structuredClone(preset.chipConfigs) : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_storage_unit_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_storage_unit_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const ssuVendingMachine = {
    id: 'ssu_vending_machine',
    label: 'Vending Machine',
    assemblyType: 'storage_unit',
    description: "Pay SUI to purchase items \u2014 classic coin-operated dispenser.",
    detail: 'Deploy a vending machine. The SSU owner stocks items and sets prices; ' + 'players pay SUI to receive items. Supports single or multi-item catalogs, ' + 'tribe discounts, and bulk pricing.',
    chipConfig: {
        chips: (0,_chips__rspack_import_1.chipsForTemplate)('vending_machine'),
        presets: _presets__rspack_import_2.VENDING_MACHINE_PRESETS,
        categories: [
            {
                key: 'pricing',
                label: 'Pricing',
                icon: "\uD83D\uDCB0"
            },
            {
                key: 'revenue',
                label: 'Revenue',
                icon: "\uD83D\uDC8E"
            },
            {
                key: 'stock',
                label: 'Stock Mode',
                icon: "\uD83D\uDCCB"
            },
            {
                key: 'access',
                label: 'Access Control',
                icon: "\uD83D\uDD10"
            }
        ],
        defaultModuleName: 'smart_storage_unit_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_ssu_code_generator__rspack_import_0.generateSSUFiles)({
            templateTag: 'vending_machine',
            moduleName,
            selection
        });
    }
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/test/hello_world.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  helloWorldTest: () => (helloWorldTest)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
const helloWorldTest = {
    id: 'test_hello_world',
    label: '[Test] Hello World',
    assemblyType: 'gate',
    description: "Simple Hello World \u2014 no dependencies, for pipeline testing only",
    detail: 'Mint a HelloWorldObject. Used to verify the compile + deploy pipeline works.',
    files: ()=>({
            'Move.toml': `[package]
name = "hello_world"
version = "0.0.1"
edition = "2024.beta"

[dependencies]

[addresses]
hello_world = "0x0"
`,
            'sources/hello_world.move': `module hello_world::hello_world;

use std::string;

public struct HelloWorldObject has key, store {
    id: UID,
    text: string::String,
}

#[lint_allow(self_transfer)]
public fun mint(ctx: &mut TxContext) {
    let object = HelloWorldObject {
        id: object::new(ctx),
        text: b"Hello World!".to_string(),
    };
    transfer::public_transfer(object, ctx.sender());
}
`
        })
};

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/turret/chips.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  TURRET_CHIPS: () => (TURRET_CHIPS),
  TURRET_EXCLUDE_CHIPS: () => (TURRET_EXCLUDE_CHIPS),
  TURRET_WEIGHT_CHIPS: () => (TURRET_WEIGHT_CHIPS)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Turret chip definitions — 6 exclude chips (E1–E6) + 9 weight chips (W1–W9).
 *
 * Each chip produces a Move code snippet that is injected into the
 * `get_target_priority_list` function body by the code generator.
 *
 * Exclude chips run first (setting `excluded = true`).
 * Weight chips run inside `if (!excluded) { ... }`.
 */ // ---------------------------------------------------------------------------
// Exclude Chips
// ---------------------------------------------------------------------------
const E1_FRIENDLY_FIRE = {
    id: 'E1',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'Friendly Fire Protection',
    description: 'Do not shoot same-tribe members unless they are attacking.',
    defaultEnabled: true,
    codeSnippet: ()=>`
        // [E1] Friendly Fire Protection
        if (turret::character_tribe(candidate) == owner_tribe && !turret::is_aggressor(candidate)) {
            excluded = true;
        };`
};
const E2_OWNER_PROTECTION = {
    id: 'E2',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'Owner Protection',
    description: 'Never shoot the turret owner\'s own ship.',
    defaultEnabled: true,
    codeSnippet: ()=>`
        // [E2] Owner Protection
        if (turret::character_id(candidate) != 0 && turret::character_id(candidate) == owner_character_id) {
            excluded = true;
        };`
};
const E3_CEASEFIRE = {
    id: 'E3',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'Ceasefire Detection',
    description: 'Stop shooting targets that ceased attacking.',
    defaultEnabled: true,
    codeSnippet: ()=>`
        // [E3] Ceasefire Detection
        if (behaviour_to_u8(turret::behaviour_change(candidate)) == STOPPED_ATTACK) {
            excluded = true;
        };`
};
const E4_NPC_IGNORE = {
    id: 'E4',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'NPC Ignore',
    description: 'Ignore all NPCs, only engage player ships.',
    defaultEnabled: false,
    conflictsWith: [
        'E5',
        'W6'
    ],
    codeSnippet: ()=>`
        // [E4] NPC Ignore
        if (turret::character_id(candidate) == 0) {
            excluded = true;
        };`
};
const E5_PLAYER_IGNORE = {
    id: 'E5',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'Player Ignore',
    description: 'Ignore all player ships, only engage NPCs.',
    defaultEnabled: false,
    conflictsWith: [
        'E4'
    ],
    codeSnippet: ()=>`
        // [E5] Player Ignore
        if (turret::character_id(candidate) != 0) {
            excluded = true;
        };`
};
const E6_TRIBE_WHITELIST = {
    id: 'E6',
    category: 'exclude',
    selectionMode: 'checkbox',
    label: 'Tribe Whitelist',
    description: 'Protect ships belonging to listed ally tribes.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'protectedTribes',
            label: 'Protected Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '100,200',
            placeholder: 'e.g. 100,200,300'
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.protectedTribes) ?? '100,200');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        return `
        // [E6] Tribe Whitelist
        {
            let protected_tribes: vector<u32> = vector[${ids.join(', ')}];
            let target_tribe = turret::character_tribe(candidate);
            let mut j = 0u64;
            while (j < protected_tribes.length()) {
                if (target_tribe == protected_tribes[j]) {
                    excluded = true;
                };
                j = j + 1;
            };
        };`;
    }
};
// ---------------------------------------------------------------------------
// Weight Chips
// ---------------------------------------------------------------------------
const W1_AGGRESSOR = {
    id: 'W1',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Aggressor Priority',
    description: 'Targets that started attacking get +10 000 weight.',
    defaultEnabled: true,
    codeSnippet: ()=>`
            // [W1] Aggressor Priority
            if (behaviour_to_u8(turret::behaviour_change(candidate)) == STARTED_ATTACK) {
                weight = weight + 10000;
            };`
};
const W2_PROXIMITY = {
    id: 'W2',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Proximity Alert',
    description: 'Hostile ships entering range get +1 000 weight.',
    defaultEnabled: true,
    codeSnippet: ()=>`
            // [W2] Proximity Alert
            if (behaviour_to_u8(turret::behaviour_change(candidate)) == ENTERED) {
                if (turret::character_tribe(candidate) != owner_tribe || turret::is_aggressor(candidate)) {
                    weight = weight + 1000;
                };
            };`
};
const W3_SHIP_CLASS = {
    id: 'W3',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Ship Class Specialization',
    description: 'Prioritize ship classes your turret is specialized against.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'turretType',
            label: 'Turret Type',
            type: 'enum',
            defaultValue: 'autocannon',
            options: [
                {
                    label: 'Autocannon (Shuttle, Corvette)',
                    value: 'autocannon'
                },
                {
                    label: 'Plasma (Frigate, Destroyer)',
                    value: 'plasma'
                },
                {
                    label: 'Howitzer (Cruiser, Combat BC)',
                    value: 'howitzer'
                }
            ]
        },
        {
            key: 'specBonus',
            label: 'Specialization bonus weight',
            type: 'number',
            defaultValue: 5000
        }
    ],
    codeSnippet: (params)=>{
        const turretType = String((params === null || params === void 0 ? void 0 : params.turretType) ?? 'autocannon');
        const bonus = Number((params === null || params === void 0 ? void 0 : params.specBonus) ?? 5000);
        const groupMap = {
            autocannon: '31, 237',
            plasma: '25, 420',
            howitzer: '26, 419'
        };
        const groups = groupMap[turretType] ?? groupMap.autocannon;
        return `
            // [W3] Ship Class Specialization (${turretType})
            {
                let tgt_group = turret::group_id(candidate);
                let spec_groups: vector<u64> = vector[${groups}];
                let mut s = 0u64;
                while (s < spec_groups.length()) {
                    if (tgt_group == spec_groups[s]) {
                        weight = weight + ${bonus};
                    };
                    s = s + 1;
                };
            };`;
    }
};
const W4_WEAKEST = {
    id: 'W4',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Weakest First',
    description: 'Prioritize low-HP targets (higher weight for lower HP).',
    defaultEnabled: false,
    configFields: [
        {
            key: 'hpMultiplier',
            label: 'Weight per 1% missing HP',
            type: 'number',
            defaultValue: 50
        }
    ],
    codeSnippet: (params)=>{
        const mul = Number((params === null || params === void 0 ? void 0 : params.hpMultiplier) ?? 50);
        return `
            // [W4] Weakest First
            weight = weight + (100 - turret::hp_ratio(candidate)) * ${mul};`;
    }
};
const W5_SHIELDLESS = {
    id: 'W5',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Shieldless Priority',
    description: 'Prioritize targets with depleted shields.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'shieldMultiplier',
            label: 'Weight per 1% missing shield',
            type: 'number',
            defaultValue: 30
        }
    ],
    codeSnippet: (params)=>{
        const mul = Number((params === null || params === void 0 ? void 0 : params.shieldMultiplier) ?? 30);
        return `
            // [W5] Shieldless Priority
            weight = weight + (100 - turret::shield_ratio(candidate)) * ${mul};`;
    }
};
const W6_ANTI_NPC = {
    id: 'W6',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Anti-NPC Focus',
    description: 'NPC targets get +3 000 weight.',
    defaultEnabled: false,
    conflictsWith: [
        'E4'
    ],
    codeSnippet: ()=>`
            // [W6] Anti-NPC Focus
            if (turret::character_id(candidate) == 0) {
                weight = weight + 3000;
            };`
};
const W7_TRIBE_ENEMY = {
    id: 'W7',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Tribe Enemy Boost',
    description: 'Extra weight for ships from designated enemy tribes.',
    defaultEnabled: false,
    configFields: [
        {
            key: 'enemyTribes',
            label: 'Enemy Tribe IDs (comma-separated)',
            type: 'string',
            defaultValue: '500,600',
            placeholder: 'e.g. 500,600'
        },
        {
            key: 'enemyBoost',
            label: 'Enemy weight boost',
            type: 'number',
            defaultValue: 8000
        }
    ],
    codeSnippet: (params)=>{
        const raw = String((params === null || params === void 0 ? void 0 : params.enemyTribes) ?? '500,600');
        const ids = raw.split(',').map((s)=>s.trim()).filter(Boolean);
        const boost = Number((params === null || params === void 0 ? void 0 : params.enemyBoost) ?? 8000);
        return `
            // [W7] Tribe Enemy Boost
            {
                let enemy_tribes: vector<u32> = vector[${ids.join(', ')}];
                let tgt_tribe = turret::character_tribe(candidate);
                let mut k = 0u64;
                while (k < enemy_tribes.length()) {
                    if (tgt_tribe == enemy_tribes[k]) {
                        weight = weight + ${boost};
                    };
                    k = k + 1;
                };
            };`;
    }
};
const W8_BIG_FIRST = {
    id: 'W8',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Size Priority (Big First)',
    description: "Prioritize large ships \u2014 Combat BC > Cruiser > ... > Shuttle.",
    defaultEnabled: false,
    conflictsWith: [
        'W9'
    ],
    codeSnippet: ()=>`
            // [W8] Size Priority \u{2014} Big First
            {
                let g = turret::group_id(candidate);
                if (g == 419) { weight = weight + 6000; }       // Combat BC
                else if (g == 26) { weight = weight + 5000; }   // Cruiser
                else if (g == 420) { weight = weight + 4000; }  // Destroyer
                else if (g == 25) { weight = weight + 3000; }   // Frigate
                else if (g == 237) { weight = weight + 2000; }  // Corvette
                else if (g == 31) { weight = weight + 1000; };  // Shuttle
            };`
};
const W9_SMALL_FIRST = {
    id: 'W9',
    category: 'weight',
    selectionMode: 'checkbox',
    label: 'Size Priority (Small First)',
    description: "Prioritize small ships \u2014 Shuttle > Corvette > ... > Combat BC.",
    defaultEnabled: false,
    conflictsWith: [
        'W8'
    ],
    codeSnippet: ()=>`
            // [W9] Size Priority \u{2014} Small First
            {
                let g = turret::group_id(candidate);
                if (g == 31) { weight = weight + 6000; }       // Shuttle
                else if (g == 237) { weight = weight + 5000; }  // Corvette
                else if (g == 25) { weight = weight + 4000; }   // Frigate
                else if (g == 420) { weight = weight + 3000; }  // Destroyer
                else if (g == 26) { weight = weight + 2000; }   // Cruiser
                else if (g == 419) { weight = weight + 1000; };  // Combat BC
            };`
};
// ---------------------------------------------------------------------------
// Export
// ---------------------------------------------------------------------------
const TURRET_CHIPS = [
    E1_FRIENDLY_FIRE,
    E2_OWNER_PROTECTION,
    E3_CEASEFIRE,
    E4_NPC_IGNORE,
    E5_PLAYER_IGNORE,
    E6_TRIBE_WHITELIST,
    W1_AGGRESSOR,
    W2_PROXIMITY,
    W3_SHIP_CLASS,
    W4_WEAKEST,
    W5_SHIELDLESS,
    W6_ANTI_NPC,
    W7_TRIBE_ENEMY,
    W8_BIG_FIRST,
    W9_SMALL_FIRST
];
const TURRET_EXCLUDE_CHIPS = TURRET_CHIPS.filter((c)=>c.category === 'exclude');
const TURRET_WEIGHT_CHIPS = TURRET_CHIPS.filter((c)=>c.category === 'weight');

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/turret/presets.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  TURRET_PRESETS: () => (TURRET_PRESETS)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Turret preset definitions — curated chip combinations.
 *
 * Each preset auto-fills the chip selector. Users can further tweak
 * the selection after picking a preset (it then becomes "Custom").
 */ const TURRET_PRESETS = [
    {
        id: 'default_plus',
        label: 'Default Plus',
        description: "Matches world-contract defaults \u2014 a safe starting point.",
        chips: [
            'E1',
            'E2',
            'E3',
            'W1',
            'W2'
        ]
    },
    {
        id: 'tribal_defender',
        label: 'Tribal Defender',
        description: 'Protect allies, focus fire on enemy tribes.',
        chips: [
            'E1',
            'E2',
            'E3',
            'E6',
            'W1',
            'W2',
            'W7'
        ],
        chipConfigs: {
            E6: {
                protectedTribes: '100,200'
            },
            W7: {
                enemyTribes: '500,600',
                enemyBoost: 8000
            }
        }
    },
    {
        id: 'anti_ship',
        label: 'Anti-Ship Specialist',
        description: 'Prioritize ship classes your turret is specialized against.',
        chips: [
            'E1',
            'E2',
            'E3',
            'W1',
            'W2',
            'W3'
        ],
        chipConfigs: {
            W3: {
                turretType: 'autocannon',
                specBonus: 5000
            }
        }
    },
    {
        id: 'damage_finisher',
        label: 'Damage Finisher',
        description: 'Focus fire on wounded targets to maximize kills.',
        chips: [
            'E1',
            'E2',
            'E3',
            'W1',
            'W2',
            'W4',
            'W5'
        ],
        chipConfigs: {
            W4: {
                hpMultiplier: 50
            },
            W5: {
                shieldMultiplier: 30
            }
        }
    },
    {
        id: 'npc_hunter',
        label: 'NPC Hunter',
        description: 'Ignore players, engage only NPCs.',
        chips: [
            'E2',
            'E3',
            'E5',
            'W1',
            'W6'
        ]
    },
    {
        id: 'pacifist',
        label: 'Pacifist',
        description: "Only retaliate \u2014 shoot targets that attack you first.",
        chips: [
            'E1',
            'E2',
            'E3',
            'W1'
        ]
    }
];

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/turret/turret_code_generator.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  generateTurretFiles: () => (generateTurretFiles)
});
/* import */ var _chips__rspack_import_0 = __webpack_require__("./src/templates/turret/chips.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Turret code generator — assembles Move source files from chip selections.
 *
 * The generator produces:
 *   Move.toml              — package manifest with world dependency
 *   sources/turret.move    — the targeting extension with chip snippets injected
 *
 * This generator is Turret-specific, but follows a pattern that Gate/SSU
 * generators can mirror: skeleton + per-chip snippet injection.
 */ 
const DEFAULT_MODULE = 'smart_turret_extension';
function replaceModuleName(source, moduleName) {
    if (moduleName === DEFAULT_MODULE) return source;
    return source.replaceAll(DEFAULT_MODULE, moduleName);
}
// ---------------------------------------------------------------------------
// Move.toml
// ---------------------------------------------------------------------------
function generateMoveToml(moduleName) {
    return `[package]
name = "${moduleName}"
edition = "2024"

[dependencies]
world = { git = "https://github.com/evefrontier/world-contracts.git", subdir = "contracts/world", rev = "v0.0.21" }

[environments]
testnet = "4c78adac"
testnet_internal = "4c78adac"
testnet_utopia = "4c78adac"
testnet_stillness = "4c78adac"
`;
}
// ---------------------------------------------------------------------------
// sources/turret.move
// ---------------------------------------------------------------------------
function collectSnippets(category, selection) {
    const enabled = _chips__rspack_import_0.TURRET_CHIPS.filter((c)=>c.category === category && selection.enabledChips.includes(c.id));
    if (enabled.length === 0) return '';
    return enabled.map((chip)=>{
        const params = selection.chipConfigs[chip.id];
        return chip.codeSnippet(params);
    }).join('\n');
}
/** Chips that compare BehaviourChangeReason via the u8 helper. */ const BEHAVIOUR_CHIPS = [
    'E3',
    'W1',
    'W2'
];
function generateTurretMove(moduleName, selection) {
    const excludeSnippets = collectSnippets('exclude', selection);
    const weightSnippets = collectSnippets('weight', selection);
    const needsBehaviour = selection.enabledChips.some((id)=>BEHAVIOUR_CHIPS.includes(id));
    // BCS-based helper to convert BehaviourChangeReason → u8 discriminant.
    // Move 2024 public enum variants cannot be instantiated outside their
    // defining module, so we serialize to BCS (single-byte tag) instead.
    const behaviourBlock = needsBehaviour ? `
// BehaviourChangeReason discriminants (via BCS tag byte)
const ENTERED: u8 = 1;
const STARTED_ATTACK: u8 = 2;
const STOPPED_ATTACK: u8 = 3;

fun behaviour_to_u8(reason: turret::BehaviourChangeReason): u8 {
    let bytes = bcs::to_bytes(&reason);
    bytes[0]
}
` : '';
    return replaceModuleName(`/// Turret Targeting Extension \u{2014} generated by EasyAssemblies.
///
/// Chips: [${selection.enabledChips.join(', ')}]
module smart_turret_extension::turret;

use sui::bcs;
use world::{
    character::{Self, Character},
    turret::{Self, Turret, OnlineReceipt},
};

#[error(code = 0)]
const EInvalidReceipt: vector<u8> = b"OnlineReceipt does not match turret";
${behaviourBlock}
public struct TurretAuth has drop {}

public fun get_target_priority_list(
    turret: &Turret,
    owner_character: &Character,
    target_candidate_list: vector<u8>,
    receipt: OnlineReceipt,
): vector<u8> {
    assert!(receipt.turret_id() == object::id(turret), EInvalidReceipt);

    let candidates = turret::unpack_candidate_list(target_candidate_list);
    let owner_character_id = character::key(owner_character).item_id() as u32;
    let owner_tribe = character::tribe(owner_character);

    let mut return_list = vector::empty<turret::ReturnTargetPriorityList>();

    let mut i = 0u64;
    let len = candidates.length();
    while (i < len) {
        let candidate = &candidates[i];
        let mut weight = turret::priority_weight(candidate);
        let mut excluded = false;

        // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Exclude chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${excludeSnippets || `
        // (none selected)`}

        if (!excluded) {
            // \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550} Weight chips \u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}\u{2550}${weightSnippets || `
            // (none selected)`}

            return_list.push_back(
                turret::new_return_target_priority_list(turret::item_id(candidate), weight),
            );
        };

        i = i + 1;
    };

    turret::destroy_online_receipt(receipt, TurretAuth {});
    bcs::to_bytes(&return_list)
}
`, moduleName);
}
function generateTurretFiles(input) {
    const moduleName = input.moduleName || DEFAULT_MODULE;
    return {
        'Move.toml': generateMoveToml(moduleName),
        'sources/turret.move': generateTurretMove(moduleName, input.selection)
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/turret/turret_targeting.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  TURRET_CHIPS: () => (/* reexport safe */ _chips__rspack_import_2.TURRET_CHIPS),
  TURRET_PRESETS: () => (/* reexport safe */ _presets__rspack_import_1.TURRET_PRESETS),
  turretTargeting: () => (turretTargeting)
});
/* import */ var _turret_code_generator__rspack_import_0 = __webpack_require__("./src/templates/turret/turret_code_generator.ts");
/* import */ var _presets__rspack_import_1 = __webpack_require__("./src/templates/turret/presets.ts");
/* import */ var _chips__rspack_import_2 = __webpack_require__("./src/templates/turret/chips.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Turret Targeting Extension — AssemblyTemplate registration.
 *
 * Unlike Gate (which has multiple templates), Turret has ONE template
 * with rich chip combinations. The chip selection is passed through
 * the config object from the UI → URL → Playground.
 */ 


/** Default chip selection — matches "Default Plus" preset. */ function defaultSelection() {
    const preset = _presets__rspack_import_1.TURRET_PRESETS["0"];
    return {
        enabledChips: [
            ...preset.chips
        ],
        chipConfigs: preset.chipConfigs ? {
            ...preset.chipConfigs
        } : {}
    };
}
function parseConfig(raw) {
    if (!raw) {
        return {
            moduleName: 'smart_turret_extension',
            selection: defaultSelection()
        };
    }
    const moduleName = typeof raw.moduleName === 'string' && raw.moduleName ? raw.moduleName : 'smart_turret_extension';
    const enabledChips = Array.isArray(raw.enabledChips) ? raw.enabledChips : defaultSelection().enabledChips;
    const chipConfigs = raw.chipConfigs && typeof raw.chipConfigs === 'object' ? raw.chipConfigs : {};
    return {
        moduleName,
        selection: {
            enabledChips,
            chipConfigs
        }
    };
}
const turretTargeting = {
    id: 'turret_targeting',
    label: "Turret \u2014 Targeting Extension",
    assemblyType: 'turret',
    description: 'Customize turret targeting priorities with pluggable chips.',
    detail: 'Deploy a turret extension that replaces the default targeting logic. ' + 'Choose from 15 chips (exclude + weight) to compose your ideal ' + 'targeting strategy, or pick a preset and tweak from there.',
    chipConfig: {
        chips: _chips__rspack_import_2.TURRET_CHIPS,
        presets: _presets__rspack_import_1.TURRET_PRESETS,
        categories: [
            {
                key: 'exclude',
                label: 'Exclude Chips',
                icon: "\uD83D\uDEE1"
            },
            {
                key: 'weight',
                label: 'Weight Chips',
                icon: "\u26A1"
            }
        ],
        defaultModuleName: 'smart_turret_extension'
    },
    files: (rawConfig)=>{
        const { moduleName, selection } = parseConfig(rawConfig);
        return (0,_turret_code_generator__rspack_import_0.generateTurretFiles)({
            moduleName,
            selection
        });
    }
};



function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=src_components_StatusBar_tsx-src_templates_index_ts.js.map