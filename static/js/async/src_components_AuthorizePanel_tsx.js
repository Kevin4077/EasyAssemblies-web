"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["src_components_AuthorizePanel_tsx"], {
"./src/components/AuthorizePanel.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877766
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
"./src/components/AuthorizePanel.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  AuthorizePanel: () => (AuthorizePanel)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _hooks_useAuthorize__rspack_import_2 = __webpack_require__("./src/hooks/useAuthorize.ts");
/* import */ var _hooks_useWorldObjects__rspack_import_3 = __webpack_require__("./src/hooks/useWorldObjects.ts");
/* import */ var _AuthorizePanel_css__rspack_import_4 = __webpack_require__("./src/components/AuthorizePanel.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();
/**
 * AuthorizePanel — post-deploy extension authorization UI.
 *
 * Auto-fills where possible:
 *   - Character ID: fetched from the wallet's PlayerProfile on-chain object.
 *   - OwnerCap ID: read from the assembly's `owner_cap_id` view function.
 *   - Assembly ID: must be provided by the user (it's a shared in-game object).
 */ 



const ASSEMBLY_LABELS = {
    gate: 'Gate',
    storage_unit: 'Storage Unit',
    turret: 'Turret'
};
const ASSEMBLY_HINTS = {
    gate: 'Find your Gate ID on the EVE Frontier map or in the World API.',
    storage_unit: 'Find your Storage Unit ID on the EVE Frontier map or in the World API.',
    turret: 'Find your Turret ID on the EVE Frontier map or in the World API.'
};
function AuthorizePanel(param) {
    let { componentType, extensionPackageId, explorerBaseUrl = 'https://suiscan.xyz/testnet' } = param;
    _s();
    const [characterId, setCharacterId] = (0,react__rspack_import_1.useState)('');
    const [assemblyId, setAssemblyId] = (0,react__rspack_import_1.useState)('');
    const [ownerCapId, setOwnerCapId] = (0,react__rspack_import_1.useState)('');
    const [ownerCapStatus, setOwnerCapStatus] = (0,react__rspack_import_1.useState)('idle');
    const [ownerCapError, setOwnerCapError] = (0,react__rspack_import_1.useState)();
    const { authorizeState, authorize, resetAuthorize } = (0,_hooks_useAuthorize__rspack_import_2.useAuthorize)();
    const { characterId: autoCharacterId, characterStatus, characterError, lookupOwnerCap } = (0,_hooks_useWorldObjects__rspack_import_3.useWorldObjects)();
    const assemblyLabel = ASSEMBLY_LABELS[componentType];
    // ── Auto-fill Character ID ──
    const charAutoFilled = (0,react__rspack_import_1.useRef)(false);
    (0,react__rspack_import_1.useEffect)(()=>{
        if (autoCharacterId && !charAutoFilled.current) {
            setCharacterId(autoCharacterId);
            charAutoFilled.current = true;
        }
    }, [
        autoCharacterId
    ]);
    // ── Auto-lookup OwnerCap when Assembly ID looks valid ──
    const ownerCapTimer = (0,react__rspack_import_1.useRef)(undefined);
    (0,react__rspack_import_1.useEffect)(()=>{
        const trimmed = assemblyId.trim();
        if (!trimmed || !trimmed.startsWith('0x') || trimmed.length < 10) {
            setOwnerCapId('');
            setOwnerCapStatus('idle');
            setOwnerCapError(undefined);
            return;
        }
        // Debounce 600ms so we don't spam devInspect on every keystroke
        clearTimeout(ownerCapTimer.current);
        setOwnerCapStatus('loading');
        ownerCapTimer.current = setTimeout(async ()=>{
            const res = await lookupOwnerCap(trimmed, componentType);
            if (res.ownerCapId) {
                setOwnerCapId(res.ownerCapId);
                setOwnerCapStatus('success');
                setOwnerCapError(undefined);
            } else {
                setOwnerCapId('');
                setOwnerCapStatus('failed');
                setOwnerCapError(res.error);
            }
        }, 600);
        return ()=>clearTimeout(ownerCapTimer.current);
    }, [
        assemblyId,
        componentType,
        lookupOwnerCap
    ]);
    const canSubmit = characterId.trim().length > 0 && assemblyId.trim().length > 0 && ownerCapId.trim().length > 0 && authorizeState.status !== 'authorizing';
    const handleAuthorize = (0,react__rspack_import_1.useCallback)(async ()=>{
        if (!canSubmit) return;
        await authorize({
            componentType,
            characterId: characterId.trim(),
            assemblyId: assemblyId.trim(),
            ownerCapId: ownerCapId.trim(),
            extensionPackageId
        });
    }, [
        canSubmit,
        authorize,
        componentType,
        characterId,
        assemblyId,
        ownerCapId,
        extensionPackageId
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "authorize-panel",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "authorize-header",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "authorize-title",
                        children: "\uD83D\uDD10 Authorize Extension"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "authorize-desc",
                        children: [
                            "Grant your ",
                            assemblyLabel,
                            " permission to use this extension."
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            authorizeState.status === 'success' ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "authorize-success",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        children: "\u2705 Authorization successful!"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this),
                    authorizeState.txDigest && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                        href: `${explorerBaseUrl}/tx/${authorizeState.txDigest}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "authorize-link",
                        children: "View tx \u2197"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 137,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: "authorize-reset-btn",
                        onClick: resetAuthorize,
                        children: "Authorize Another"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                lineNumber: 134,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "authorize-form",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "authorize-field",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("label", {
                                className: "authorize-label",
                                children: [
                                    "Character Object ID",
                                    characterStatus === 'loading' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "authorize-badge authorize-badge--loading",
                                        children: "looking up\u2026"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                        lineNumber: 161,
                                        columnNumber: 17
                                    }, this),
                                    characterStatus === 'success' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "authorize-badge authorize-badge--ok",
                                        children: "auto-filled \u2713"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                        lineNumber: 166,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                                className: `authorize-input ${characterStatus === 'success' ? 'authorize-input--auto' : ''}`,
                                type: "text",
                                placeholder: "0x\u2026 (auto-detected from wallet)",
                                value: characterId,
                                onChange: (e)=>{
                                    setCharacterId(e.target.value);
                                    charAutoFilled.current = true; // user overrode
                                },
                                disabled: authorizeState.status === 'authorizing'
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            characterStatus === 'failed' && characterError && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "authorize-hint authorize-hint--warn",
                                children: [
                                    "\u26A0 ",
                                    characterError
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 183,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "authorize-hint",
                                children: "Your in-game character. Auto-detected from your connected wallet."
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 187,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 157,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "authorize-field",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("label", {
                                className: "authorize-label",
                                children: [
                                    assemblyLabel,
                                    " Object ID"
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                                className: "authorize-input",
                                type: "text",
                                placeholder: `0x\u{2026} (your ${assemblyLabel} object ID)`,
                                value: assemblyId,
                                onChange: (e)=>setAssemblyId(e.target.value),
                                disabled: authorizeState.status === 'authorizing'
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "authorize-hint",
                                children: ASSEMBLY_HINTS[componentType]
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 193,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "authorize-field",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("label", {
                                className: "authorize-label",
                                children: [
                                    "OwnerCap Object ID",
                                    ownerCapStatus === 'loading' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "authorize-badge authorize-badge--loading",
                                        children: "looking up\u2026"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                        lineNumber: 215,
                                        columnNumber: 17
                                    }, this),
                                    ownerCapStatus === 'success' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "authorize-badge authorize-badge--ok",
                                        children: "auto-filled \u2713"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                        lineNumber: 220,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                                className: `authorize-input ${ownerCapStatus === 'success' ? 'authorize-input--auto' : ''}`,
                                type: "text",
                                placeholder: ownerCapStatus === 'loading' ? "Fetching from chain\u2026" : `0x\u{2026} (auto-fetched when ${assemblyLabel} ID is provided)`,
                                value: ownerCapId,
                                onChange: (e)=>setOwnerCapId(e.target.value),
                                disabled: authorizeState.status === 'authorizing'
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 225,
                                columnNumber: 13
                            }, this),
                            ownerCapStatus === 'failed' && ownerCapError && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "authorize-hint authorize-hint--warn",
                                children: [
                                    "\u26A0 ",
                                    ownerCapError
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 238,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "authorize-hint",
                                children: [
                                    "Auto-fetched from the ",
                                    assemblyLabel,
                                    "'s on-chain data. You can also paste it manually."
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                                lineNumber: 242,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    authorizeState.status === 'failed' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "authorize-error",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            children: [
                                "\u274C ",
                                authorizeState.error
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                            lineNumber: 250,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 249,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: `authorize-submit-btn${authorizeState.status === 'failed' ? ' authorize-submit-btn--retry' : ''}`,
                        disabled: !canSubmit,
                        onClick: handleAuthorize,
                        children: authorizeState.status === 'authorizing' ? "Authorizing\u2026" : authorizeState.status === 'failed' ? `\u{27F3} Retry Authorization` : `Authorize ${assemblyLabel}`
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                        lineNumber: 254,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
                lineNumber: 155,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/AuthorizePanel.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(AuthorizePanel, "vpG9P2EPPU/J0uirMLk44r/HU9k=", false, function() {
    return [
        _hooks_useAuthorize__rspack_import_2.useAuthorize,
        _hooks_useWorldObjects__rspack_import_3.useWorldObjects
    ];
});
_c = AuthorizePanel;
var _c;
$RefreshReg$(_c, "AuthorizePanel");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/hooks/useAuthorize.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  useAuthorize: () => (useAuthorize)
});
/* import */ var react__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_0);
/* import */ var _mysten_dapp_kit__rspack_import_3 = __webpack_require__("./node_modules/.pnpm/@mysten+dapp-kit@1.0.4_@mysten+sui@2.13.0_typescript@5.7.3__@tanstack+react-query@5.95._0c718cd7797ee153410553553a8854de/node_modules/@mysten/dapp-kit/dist/index.mjs");
/* import */ var _mysten_sui_transactions__rspack_import_4 = __webpack_require__("./node_modules/.pnpm/@mysten+sui@2.13.0_typescript@5.7.3/node_modules/@mysten/sui/dist/transactions/Transaction.mjs");
/* import */ var _config_constants__rspack_import_1 = __webpack_require__("./src/config/constants.ts");
/* import */ var _config_dapp_kit__rspack_import_2 = __webpack_require__("./src/config/dapp-kit.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * useAuthorize — generic extension authorization hook.
 *
 * Constructs and executes a PTB:
 *   borrow_owner_cap<T> → authorize_extension<XAuth> → return_owner_cap<T>
 *
 * Works for all three assembly types: Gate, StorageUnit, Turret.
 */ 




// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
function useAuthorize() {
    const [state, setState] = (0,react__rspack_import_0.useState)({
        status: 'idle'
    });
    const account = (0,_mysten_dapp_kit__rspack_import_3.useCurrentAccount)();
    const suiClient = (0,_mysten_dapp_kit__rspack_import_3.useSuiClient)();
    const { mutateAsync: signAndExecuteTransaction } = (0,_mysten_dapp_kit__rspack_import_3.useSignAndExecuteTransaction)();
    const { walletChain, worldPackageReference } = (0,_config_dapp_kit__rspack_import_2.useNetworkVariables)();
    const worldPackageId = worldPackageReference.originalId;
    const authorize = (0,react__rspack_import_0.useCallback)(async (params)=>{
        if (!account) {
            setState({
                status: 'failed',
                error: 'Wallet not connected'
            });
            return null;
        }
        setState({
            status: 'authorizing'
        });
        const worldModule = _config_constants__rspack_import_1.ASSEMBLY_MODULE[params.componentType];
        const worldStruct = _config_constants__rspack_import_1.ASSEMBLY_STRUCT[params.componentType];
        const assemblyType = `${worldPackageId}::${worldModule}::${worldStruct}`;
        const xAuthType = `${params.extensionPackageId}::config::XAuth`;
        try {
            const tx = new _mysten_sui_transactions__rspack_import_4.Transaction();
            // 1. Borrow OwnerCap from Character
            const [ownerCap, returnReceipt] = tx.moveCall({
                target: `${worldPackageId}::${_config_constants__rspack_import_1.WORLD_MODULES.CHARACTER}::borrow_owner_cap`,
                typeArguments: [
                    assemblyType
                ],
                arguments: [
                    tx.object(params.characterId),
                    tx.object(params.ownerCapId)
                ]
            });
            // 2. Authorize extension on the assembly
            tx.moveCall({
                target: `${worldPackageId}::${worldModule}::authorize_extension`,
                typeArguments: [
                    xAuthType
                ],
                arguments: [
                    tx.object(params.assemblyId),
                    ownerCap
                ]
            });
            // 3. Return OwnerCap
            tx.moveCall({
                target: `${worldPackageId}::${_config_constants__rspack_import_1.WORLD_MODULES.CHARACTER}::return_owner_cap`,
                typeArguments: [
                    assemblyType
                ],
                arguments: [
                    tx.object(params.characterId),
                    ownerCap,
                    returnReceipt
                ]
            });
            const res = await signAndExecuteTransaction({
                transaction: tx,
                chain: walletChain
            });
            if (res.digest) {
                await suiClient.waitForTransaction({
                    digest: res.digest,
                    options: {
                        showEffects: true
                    }
                });
            }
            setState({
                status: 'success',
                txDigest: res.digest
            });
            return res.digest ?? null;
        } catch (error) {
            setState({
                status: 'failed',
                error: String(error)
            });
            return null;
        }
    }, [
        account,
        signAndExecuteTransaction,
        suiClient,
        walletChain,
        worldPackageId
    ]);
    const reset = (0,react__rspack_import_0.useCallback)(()=>{
        setState({
            status: 'idle'
        });
    }, []);
    return {
        authorizeState: state,
        authorize,
        resetAuthorize: reset
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/hooks/useWorldObjects.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  useWorldObjects: () => (useWorldObjects)
});
/* import */ var react__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_0);
/* import */ var _mysten_dapp_kit__rspack_import_3 = __webpack_require__("./node_modules/.pnpm/@mysten+dapp-kit@1.0.4_@mysten+sui@2.13.0_typescript@5.7.3__@tanstack+react-query@5.95._0c718cd7797ee153410553553a8854de/node_modules/@mysten/dapp-kit/dist/index.mjs");
/* import */ var _mysten_sui_transactions__rspack_import_4 = __webpack_require__("./node_modules/.pnpm/@mysten+sui@2.13.0_typescript@5.7.3/node_modules/@mysten/sui/dist/transactions/Transaction.mjs");
/* import */ var _mysten_sui_bcs__rspack_import_5 = __webpack_require__("./node_modules/.pnpm/@mysten+sui@2.13.0_typescript@5.7.3/node_modules/@mysten/sui/dist/bcs/index.mjs");
/* import */ var _config_constants__rspack_import_1 = __webpack_require__("./src/config/constants.ts");
/* import */ var _config_dapp_kit__rspack_import_2 = __webpack_require__("./src/config/dapp-kit.ts");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * useWorldObjects — auto-fetch Character ID, OwnerCap ID, etc. from on-chain state.
 *
 * - **Character ID**: Queried from the wallet's owned `PlayerProfile` object.
 * - **OwnerCap ID**: Read from the assembly's `owner_cap_id` view function via `devInspect`.
 *
 * These lookups avoid making the user manually copy-paste opaque object IDs.
 */ 





// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
function useWorldObjects() {
    const account = (0,_mysten_dapp_kit__rspack_import_3.useCurrentAccount)();
    const suiClient = (0,_mysten_dapp_kit__rspack_import_3.useSuiClient)();
    const { worldPackageReference } = (0,_config_dapp_kit__rspack_import_2.useNetworkVariables)();
    const worldOriginalId = worldPackageReference.originalId;
    // ── Character auto-fetch ──
    const [charState, setCharState] = (0,react__rspack_import_0.useState)({
        characterId: null,
        characterStatus: 'idle'
    });
    // Track which wallet we last fetched for, to avoid re-fetching unnecessarily.
    const lastFetchedAddress = (0,react__rspack_import_0.useRef)(null);
    (0,react__rspack_import_0.useEffect)(()=>{
        const address = account === null || account === void 0 ? void 0 : account.address;
        if (!address) {
            setCharState({
                characterId: null,
                characterStatus: 'idle'
            });
            lastFetchedAddress.current = null;
            return;
        }
        if (address === lastFetchedAddress.current) return;
        lastFetchedAddress.current = address;
        let cancelled = false;
        setCharState({
            characterId: null,
            characterStatus: 'loading'
        });
        (async ()=>{
            try {
                var _result_data_, _result_data;
                const profileType = `${worldOriginalId}::character::PlayerProfile`;
                const result = await suiClient.getOwnedObjects({
                    owner: address,
                    filter: {
                        StructType: profileType
                    },
                    options: {
                        showContent: true
                    },
                    limit: 1
                });
                if (cancelled) return;
                const profileData = (_result_data = result.data) === null || _result_data === void 0 ? void 0 : (_result_data_ = _result_data[0]) === null || _result_data_ === void 0 ? void 0 : _result_data_.data;
                if (!profileData) {
                    setCharState({
                        characterId: null,
                        characterStatus: 'failed',
                        characterError: 'No PlayerProfile found. You may need to create a character in EVE Frontier first.'
                    });
                    return;
                }
                // Extract character_id from the PlayerProfile content
                const content = profileData.content;
                if ((content === null || content === void 0 ? void 0 : content.dataType) === 'moveObject') {
                    const fields = content.fields;
                    const characterId = fields === null || fields === void 0 ? void 0 : fields.character_id;
                    if (characterId) {
                        setCharState({
                            characterId,
                            characterStatus: 'success'
                        });
                        return;
                    }
                }
                // Fallback: if content parsing failed, report the profile ID with a hint
                setCharState({
                    characterId: null,
                    characterStatus: 'failed',
                    characterError: 'Found PlayerProfile but could not parse character_id.'
                });
            } catch (err) {
                if (cancelled) return;
                setCharState({
                    characterId: null,
                    characterStatus: 'failed',
                    characterError: `Lookup failed: ${String(err).slice(0, 120)}`
                });
            }
        })();
        return ()=>{
            cancelled = true;
        };
    }, [
        account === null || account === void 0 ? void 0 : account.address,
        suiClient,
        worldOriginalId
    ]);
    // ── OwnerCap lookup (on demand) ──
    const lookupOwnerCap = (0,react__rspack_import_0.useCallback)(async (assemblyId, componentType)=>{
        if (!assemblyId || !assemblyId.startsWith('0x')) {
            return {
                ownerCapId: null,
                error: 'Invalid object ID format'
            };
        }
        try {
            var _result_effects_status, _result_effects, _result_results_, _result_results;
            const moduleName = _config_constants__rspack_import_1.ASSEMBLY_MODULE[componentType];
            const target = `${worldOriginalId}::${moduleName}::owner_cap_id`;
            const tx = new _mysten_sui_transactions__rspack_import_4.Transaction();
            tx.moveCall({
                target,
                arguments: [
                    tx.object(assemblyId)
                ]
            });
            const result = await suiClient.devInspectTransactionBlock({
                sender: (account === null || account === void 0 ? void 0 : account.address) ?? '0x0000000000000000000000000000000000000000000000000000000000000000',
                transactionBlock: tx
            });
            if (((_result_effects = result.effects) === null || _result_effects === void 0 ? void 0 : (_result_effects_status = _result_effects.status) === null || _result_effects_status === void 0 ? void 0 : _result_effects_status.status) !== 'success') {
                return {
                    ownerCapId: null,
                    error: `Object not found or not a valid ${componentType}`
                };
            }
            const returnValues = (_result_results = result.results) === null || _result_results === void 0 ? void 0 : (_result_results_ = _result_results[0]) === null || _result_results_ === void 0 ? void 0 : _result_results_.returnValues;
            if (!(returnValues === null || returnValues === void 0 ? void 0 : returnValues.length)) {
                return {
                    ownerCapId: null,
                    error: 'No return value from view function'
                };
            }
            const [valueBytes] = returnValues[0];
            const bytes = new Uint8Array(valueBytes);
            // ID in Move is a 32-byte address
            const ownerCapId = `0x${_mysten_sui_bcs__rspack_import_5.bcs.Address.parse(bytes)}`;
            return {
                ownerCapId
            };
        } catch (err) {
            return {
                ownerCapId: null,
                error: `Lookup failed: ${String(err).slice(0, 120)}`
            };
        }
    }, [
        account === null || account === void 0 ? void 0 : account.address,
        suiClient,
        worldOriginalId
    ]);
    return {
        ...charState,
        lookupOwnerCap
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=src_components_AuthorizePanel_tsx.js.map