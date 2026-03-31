"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["deploy/page"], {
"./src/routes/deploy/page.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877741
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
"./src/routes/deploy/page.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (DeployPage)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var _modern_js_runtime_router__rspack_import_8 = __webpack_require__("./node_modules/.pnpm/react-router@7.13.1_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/react-router/dist/development/chunk-LFPYN7LY.mjs");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _mysten_dapp_kit__rspack_import_9 = __webpack_require__("./node_modules/.pnpm/@mysten+dapp-kit@1.0.4_@mysten+sui@2.13.0_typescript@5.7.3__@tanstack+react-query@5.95._0c718cd7797ee153410553553a8854de/node_modules/@mysten/dapp-kit/dist/index.mjs");
/* import */ var _templates__rspack_import_2 = __webpack_require__("./src/templates/index.ts");
/* import */ var _hooks_useMoveBuilder__rspack_import_3 = __webpack_require__("./src/hooks/useMoveBuilder.ts");
/* import */ var _components_StatusBar__rspack_import_4 = __webpack_require__("./src/components/StatusBar.tsx");
/* import */ var _components_AuthorizePanel__rspack_import_5 = __webpack_require__("./src/components/AuthorizePanel.tsx");
/* import */ var _config_dapp_kit__rspack_import_6 = __webpack_require__("./src/config/dapp-kit.ts");
/* import */ var _page_css__rspack_import_7 = __webpack_require__("./src/routes/deploy/page.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$(), _s1 = $RefreshSig$();









function DeployPage() {
    _s();
    const navigate = (0,_modern_js_runtime_router__rspack_import_8.useNavigate)();
    const [searchParams] = (0,_modern_js_runtime_router__rspack_import_8.useSearchParams)();
    const templateId = searchParams.get('template');
    const explorerBaseUrl = (0,_config_dapp_kit__rspack_import_6.useNetworkVariable)('explorerBaseUrl');
    const account = (0,_mysten_dapp_kit__rspack_import_9.useCurrentAccount)();
    const template = templateId ? (0,_templates__rspack_import_2.getTemplate)(templateId) : undefined;
    (0,react__rspack_import_1.useEffect)(()=>{
        if (!templateId || !(0,_templates__rspack_import_2.getTemplate)(templateId)) navigate('/', {
            replace: true
        });
    }, [
        templateId,
        navigate
    ]);
    // Restore compiled data from forge
    const [files, setFiles] = (0,react__rspack_import_1.useState)({});
    const activeConfig = (0,react__rspack_import_1.useMemo)(()=>{
        try {
            const raw = sessionStorage.getItem('forge_config');
            if (raw) return JSON.parse(raw);
        } catch  {}
        return undefined;
    }, []);
    (0,react__rspack_import_1.useEffect)(()=>{
        if (!templateId) return;
        let cancelled = false;
        const load = async ()=>{
            const tpl = (0,_templates__rspack_import_2.getTemplate)(templateId);
            if (!tpl) return;
            const cfgRaw = sessionStorage.getItem('forge_config');
            const cfg = cfgRaw ? JSON.parse(cfgRaw) : undefined;
            const fm = await tpl.files(cfg);
            if (cancelled) return;
            setFiles(fm);
        };
        load();
        return ()=>{
            cancelled = true;
        };
    }, [
        templateId
    ]);
    const { busy, logs, buildOk, compiled, packageId, txDigest, isPublishing, postDeployConfig, onBuild, onDeploy, onRetryPostDeployConfig, onRefreshPostDeployConfig } = (0,_hooks_useMoveBuilder__rspack_import_3.useMoveBuilder)(files, {
        templateId,
        config: activeConfig
    });
    // Stage tracking
    const stage = (0,react__rspack_import_1.useMemo)(()=>{
        if (packageId && ((postDeployConfig === null || postDeployConfig === void 0 ? void 0 : postDeployConfig.status) === 'verified' || (postDeployConfig === null || postDeployConfig === void 0 ? void 0 : postDeployConfig.status) === 'applied')) return 'complete';
        if (packageId) return 'authorize';
        if (isPublishing) return 'publishing';
        if (!account) return 'connect';
        return 'publish';
    }, [
        account,
        packageId,
        isPublishing,
        postDeployConfig
    ]);
    // Auto-build if we have files but no compiled output
    (0,react__rspack_import_1.useEffect)(()=>{
        if (Object.keys(files).length > 0 && !compiled && !busy && buildOk === null) {
            onBuild();
        }
    }, [
        files,
        compiled,
        busy,
        buildOk,
        onBuild
    ]);
    const handleDeploy = (0,react__rspack_import_1.useCallback)(async ()=>{
        if (!buildOk && !compiled) {
            await onBuild();
        }
        await onDeploy();
    }, [
        buildOk,
        compiled,
        onBuild,
        onDeploy
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "deploy",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("header", {
                className: "deploy__header",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                    type: "button",
                    className: "deploy__back",
                    onClick: ()=>navigate(-1),
                    children: "\u2190 Back to Forge"
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                    lineNumber: 87,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "deploy__content",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h1", {
                        className: "deploy__page-title",
                        children: "DEPLOYMENT"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                        className: "deploy__page-desc",
                        children: (template === null || template === void 0 ? void 0 : template.label) ?? 'Smart Assembly'
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "deploy__pipeline",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: `deploy__step ${stage === 'connect' ? 'active' : account ? 'done' : ''}`,
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-indicator",
                                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "deploy__step-num",
                                            children: account ? "\u2713" : '1'
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                            lineNumber: 101,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 100,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-content",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h3", {
                                                className: "deploy__step-title",
                                                children: "Connect Wallet"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 104,
                                                columnNumber: 15
                                            }, this),
                                            !account ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_mysten_dapp_kit__rspack_import_9.ConnectModal, {
                                                trigger: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                                    type: "button",
                                                    className: "deploy__connect-btn",
                                                    children: "Connect Wallet"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 106,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                                className: "deploy__step-info",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                        className: "deploy__wallet-dot"
                                                    }, void 0, false, {
                                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                        lineNumber: 115,
                                                        columnNumber: 19
                                                    }, this),
                                                    account.address.slice(0, 8),
                                                    "\u2026",
                                                    account.address.slice(-6)
                                                ]
                                            }, void 0, true, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 114,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 103,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "deploy__step-line"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: `deploy__step ${stage === 'publish' || stage === 'publishing' ? 'active' : packageId ? 'done' : ''}`,
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-indicator",
                                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "deploy__step-num",
                                            children: packageId ? "\u2713" : '2'
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                            lineNumber: 127,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-content",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h3", {
                                                className: "deploy__step-title",
                                                children: "Publish Package"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 130,
                                                columnNumber: 15
                                            }, this),
                                            packageId ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "deploy__address-rows",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(AddressRow, {
                                                        label: "Package ID",
                                                        value: packageId,
                                                        explorerBaseUrl: explorerBaseUrl
                                                    }, void 0, false, {
                                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 19
                                                    }, this),
                                                    txDigest && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(AddressRow, {
                                                        label: "TX Digest",
                                                        value: txDigest,
                                                        explorerBaseUrl: explorerBaseUrl,
                                                        type: "tx"
                                                    }, void 0, false, {
                                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 32
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 132,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                                type: "button",
                                                className: "deploy__publish-btn",
                                                disabled: !account || !buildOk || isPublishing,
                                                onClick: handleDeploy,
                                                children: busy ? "\u23F3 Building\u2026" : isPublishing ? "\u23F3 Publishing\u2026" : buildOk ? "\u25B6 Publish to Chain" : "\u23F3 Preparing\u2026"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 137,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 129,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "deploy__step-line"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: `deploy__step ${stage === 'authorize' ? 'active' : stage === 'complete' ? 'done' : ''}`,
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-indicator",
                                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "deploy__step-num",
                                            children: stage === 'complete' ? "\u2713" : '3'
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                            lineNumber: 154,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 153,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "deploy__step-content",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h3", {
                                                className: "deploy__step-title",
                                                children: "Configure Extension"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 157,
                                                columnNumber: 15
                                            }, this),
                                            packageId && template && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_AuthorizePanel__rspack_import_5.AuthorizePanel, {
                                                componentType: template.assemblyType,
                                                extensionPackageId: packageId,
                                                explorerBaseUrl: explorerBaseUrl
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 159,
                                                columnNumber: 17
                                            }, this),
                                            (postDeployConfig === null || postDeployConfig === void 0 ? void 0 : postDeployConfig.status) === 'failed' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "deploy__retry-block",
                                                children: [
                                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                                        className: "deploy__retry-msg",
                                                        children: "\u26A0 Post-deploy configuration failed. The transaction may have been rejected."
                                                    }, void 0, false, {
                                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                        lineNumber: 169,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                                        type: "button",
                                                        className: "deploy__retry-btn",
                                                        onClick: onRetryPostDeployConfig,
                                                        children: "\u27F3 Retry Configuration Transaction"
                                                    }, void 0, false, {
                                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                        lineNumber: 170,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 168,
                                                columnNumber: 17
                                            }, this),
                                            (postDeployConfig === null || postDeployConfig === void 0 ? void 0 : postDeployConfig.status) === 'applying' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                                className: "deploy__retry-msg deploy__retry-msg--info",
                                                children: "\u23F3 Applying post-deploy configuration\u2026"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                                lineNumber: 180,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                        lineNumber: 156,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this),
                    packageId && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: "deploy__home-btn",
                        onClick: ()=>navigate('/'),
                        children: "\u27F3 Start New Forge"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 188,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_StatusBar__rspack_import_4.StatusBar, {
                buildStatus: busy ? 'building' : buildOk === true ? 'success' : buildOk === false ? 'error' : 'idle',
                deployStatus: isPublishing ? 'deploying' : packageId ? 'success' : 'idle'
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
_s(DeployPage, "UHXW6PjCt0QHrUSGCYaCyXFUgr8=", false, function() {
    return [
        _modern_js_runtime_router__rspack_import_8.useNavigate,
        _modern_js_runtime_router__rspack_import_8.useSearchParams,
        _config_dapp_kit__rspack_import_6.useNetworkVariable,
        _mysten_dapp_kit__rspack_import_9.useCurrentAccount,
        _hooks_useMoveBuilder__rspack_import_3.useMoveBuilder
    ];
});
_c = DeployPage;
/* ── Address Row Component ── */ function AddressRow(param) {
    let { label, value, explorerBaseUrl, type = 'object' } = param;
    _s1();
    const [copied, setCopied] = (0,react__rspack_import_1.useState)(false);
    const handleCopy = ()=>{
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(()=>setCopied(false), 1500);
    };
    const explorerUrl = explorerBaseUrl ? `${explorerBaseUrl}/${type === 'tx' ? 'txblock' : 'object'}/${value}` : undefined;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "deploy__addr-row",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                className: "deploy__addr-label",
                children: label
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "deploy__addr-value-wrap",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                        className: "deploy__addr-value",
                        children: [
                            value.slice(0, 10),
                            "\u2026",
                            value.slice(-8)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: "deploy__addr-btn",
                        onClick: handleCopy,
                        title: "Copy",
                        children: copied ? "\u2713" : "\u2398"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    explorerUrl && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                        className: "deploy__addr-btn",
                        href: explorerUrl,
                        target: "_blank",
                        rel: "noreferrer",
                        title: "Explorer",
                        children: "\u2197"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                        lineNumber: 237,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/deploy/page.tsx",
        lineNumber: 229,
        columnNumber: 5
    }, this);
}
_s1(AddressRow, "NE86rL3vg4NVcTTWDavsT0hUBJs=");
_c1 = AddressRow;
var _c, _c1;
$RefreshReg$(_c, "DeployPage");
$RefreshReg$(_c1, "AddressRow");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=page.js.map