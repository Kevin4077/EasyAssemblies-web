"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["src_components_CodeEditor_tsx-src_components_Console_tsx-src_components_FileTree_tsx"], {
"./src/components/Console.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877909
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
"./src/components/CodeEditor.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  CodeEditor: () => (CodeEditor)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _uiw_react_codemirror__rspack_import_2 = __webpack_require__("./node_modules/.pnpm/@uiw+react-codemirror@4.25.9_@babel+runtime@7.29.2_@codemirror+autocomplete@6.20.1_@cod_bbd473f62bbd629a089c60823cb6c258/node_modules/@uiw/react-codemirror/esm/index.js");
/* import */ var _codemirror_lang_rust__rspack_import_5 = __webpack_require__("./node_modules/.pnpm/@codemirror+lang-rust@6.0.2/node_modules/@codemirror/lang-rust/dist/index.js");
/* import */ var _codemirror_lang_yaml__rspack_import_4 = __webpack_require__("./node_modules/.pnpm/@codemirror+lang-yaml@6.1.3/node_modules/@codemirror/lang-yaml/dist/index.js");
/* import */ var _codemirror_view__rspack_import_3 = __webpack_require__("./node_modules/.pnpm/@codemirror+view@6.40.0/node_modules/@codemirror/view/dist/index.js");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();





function CodeEditor(param) {
    let { value, path, onChange, readOnly = false } = param;
    _s();
    const extensions = (0,react__rspack_import_1.useMemo)(()=>{
        const baseExt = [
            _codemirror_view__rspack_import_3.EditorView.lineWrapping
        ];
        if (path.endsWith('.toml')) return [
            (0,_codemirror_lang_yaml__rspack_import_4.yaml)(),
            ...baseExt
        ];
        if (path.endsWith('.move')) return [
            (0,_codemirror_lang_rust__rspack_import_5.rust)(),
            ...baseExt
        ];
        return baseExt;
    }, [
        path
    ]);
    const editorTheme = (0,react__rspack_import_1.useMemo)(()=>_codemirror_view__rspack_import_3.EditorView.theme({
            '&.cm-editor': {
                backgroundColor: '#1E1E1E',
                color: '#D4D4D4',
                height: '100%'
            },
            '.cm-scroller': {
                backgroundColor: 'transparent'
            },
            '.cm-content': {
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Menlo', 'Monaco', monospace",
                fontSize: '13px',
                lineHeight: '1.6',
                padding: '12px 12px 12px 4px'
            },
            '.cm-gutters': {
                backgroundColor: 'transparent',
                borderRight: '1px solid #333333',
                color: '#858585',
                minWidth: '40px'
            },
            '.cm-activeLine': {
                backgroundColor: 'rgba(255, 255, 255, 0.04)'
            },
            '.cm-activeLineGutter': {
                backgroundColor: 'rgba(255, 255, 255, 0.04)'
            },
            '.cm-selectionBackground': {
                backgroundColor: 'rgba(97, 153, 255, 0.2) !important'
            },
            '.cm-selectionMatch': {
                backgroundColor: 'rgba(97, 153, 255, 0.2)'
            },
            '.cm-cursor': {
                borderLeftColor: '#007acc'
            }
        }, {
            dark: true
        }), []);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_uiw_react_codemirror__rspack_import_2["default"], {
        value: value,
        theme: editorTheme,
        extensions: extensions,
        onChange: onChange,
        readOnly: readOnly,
        height: "100%",
        style: {
            height: '100%',
            width: '100%',
            display: 'block'
        }
    }, void 0, false, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/CodeEditor.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(CodeEditor, "P2JTTyV/vB9nTA+w/N2jCK8yHpE=");
_c = CodeEditor;
var _c;
$RefreshReg$(_c, "CodeEditor");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/components/Console.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Console: () => (Console)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _Console_css__rspack_import_2 = __webpack_require__("./src/components/Console.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();


// biome-ignore lint/suspicious/noControlCharactersInRegex: ANSI escape parsing needs to match ESC-prefixed color codes.
const ANSI_REGEX = /\u001b\[[0-9;]*m/g;
const ANSI_COLORS = {
    30: '#e2e8f0',
    31: '#f87171',
    32: '#4ade80',
    33: '#fbbf24',
    34: '#60a5fa',
    35: '#c084fc',
    36: '#2dd4bf',
    37: '#cbd5f5',
    90: '#94a3b8',
    91: '#fca5a5',
    92: '#86efac',
    93: '#fde047',
    94: '#93c5fd',
    95: '#e9d5ff',
    96: '#5eead4',
    97: '#f8fafc'
};
/** Parse ANSI sequence and return react nodes */ function renderAnsi(text, colorMap) {
    const nodes = [];
    let currentColor = null;
    let isBold = false;
    let lastIndex = 0;
    let key = 0;
    const flush = (chunk)=>{
        if (!chunk) return;
        const style = {};
        if (currentColor) style.color = currentColor;
        if (isBold) style.fontWeight = 600;
        chunk.split('\n').forEach((part, i, arr)=>{
            if (part) {
                nodes.push(/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                    style: style,
                    children: part
                }, `a-${key++}`, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                    lineNumber: 46,
                    columnNumber: 11
                }, this));
            }
            if (i < arr.length - 1) nodes.push(/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("br", {}, `b-${key++}`, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                lineNumber: 51,
                columnNumber: 42
            }, this));
        });
    };
    for (const m of text.matchAll(ANSI_REGEX)){
        const idx = m.index ?? 0;
        flush(text.slice(lastIndex, idx));
        const codes = (m[0].slice(2, -1) || '0').split(';').map(Number);
        for (const c of codes){
            if (c === 0) {
                currentColor = null;
                isBold = false;
            } else if (c === 1) isBold = true;
            else if (c === 22) isBold = false;
            else if (c === 39) currentColor = null;
            else if (colorMap[c]) currentColor = colorMap[c];
        }
        lastIndex = idx + m[0].length;
    }
    flush(text.slice(lastIndex));
    return nodes;
}
function formatConfigStatus(status) {
    switch(status){
        case 'ready':
            return 'Pending';
        case 'applying':
            return 'Applying';
        case 'failed':
            return 'Needs Retry';
        case 'applied':
            return 'Applied';
        case 'verifying':
            return 'Verifying';
        case 'verified':
            return 'Verified';
        default:
            return 'Idle';
    }
}
function Console(param) {
    let { logs, isOpen, onToggle, packageId, txDigest, postDeployConfig, onRetryPostDeployConfig, onRefreshPostDeployConfig, explorerBaseUrl = 'https://suiscan.xyz/testnet' } = param;
    var _postDeployConfig_verification;
    _s();
    const logEndRef = (0,react__rspack_import_1.useRef)(null);
    const lastLog = logs[logs.length - 1];
    const canRetryConfig = postDeployConfig !== undefined && (postDeployConfig.status === 'failed' || postDeployConfig.status === 'ready');
    const canRefreshConfig = (postDeployConfig === null || postDeployConfig === void 0 ? void 0 : postDeployConfig.packageId) !== undefined && postDeployConfig.extensionConfigId !== undefined && postDeployConfig.requestedPlan !== undefined && postDeployConfig.status !== 'applying' && postDeployConfig.status !== 'verifying';
    // Auto-scroll logic
    (0,react__rspack_import_1.useEffect)(()=>{
        if (isOpen && lastLog !== undefined) {
            var _logEndRef_current;
            (_logEndRef_current = logEndRef.current) === null || _logEndRef_current === void 0 ? void 0 : _logEndRef_current.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }, [
        isOpen,
        lastLog
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: `playground-console ${isOpen ? 'playground-console--open' : ''}`,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "playground-console-header",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        children: "Terminal Console"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                        type: "button",
                        className: "playground-console-header-btn",
                        onClick: onToggle,
                        children: "\xd7"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "playground-console-body",
                children: [
                    logs.map((line)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "playground-console-line",
                            children: renderAnsi(line, ANSI_COLORS)
                        }, line, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        ref: logEndRef
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            (packageId || txDigest || postDeployConfig !== undefined && postDeployConfig.status !== 'idle') && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "playground-deploy-info",
                children: [
                    packageId && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "playground-deploy-row",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "playground-deploy-label",
                                children: "Package ID"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 167,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                className: "playground-deploy-value",
                                children: packageId
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 168,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                href: `${explorerBaseUrl}/object/${packageId}`,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "playground-deploy-link",
                                children: "View \u2197"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 169,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                        lineNumber: 166,
                        columnNumber: 13
                    }, this),
                    txDigest && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "playground-deploy-row",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "playground-deploy-label",
                                children: "Digest"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 181,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                className: "playground-deploy-value",
                                children: txDigest
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                href: `${explorerBaseUrl}/tx/${txDigest}`,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "playground-deploy-link",
                                children: "View \u2197"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 183,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                        lineNumber: 180,
                        columnNumber: 13
                    }, this),
                    postDeployConfig && postDeployConfig.status !== 'idle' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-row",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "playground-deploy-label",
                                        children: "Config"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                        className: "playground-deploy-value",
                                        children: formatConfigStatus(postDeployConfig.status)
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 195,
                                columnNumber: 15
                            }, this),
                            postDeployConfig.extensionConfigId && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-row",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "playground-deploy-label",
                                        children: "ExtConfig"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 203,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                        className: "playground-deploy-value",
                                        children: postDeployConfig.extensionConfigId
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 204,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                        href: `${explorerBaseUrl}/object/${postDeployConfig.extensionConfigId}`,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "playground-deploy-link",
                                        children: "View \u2197"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 207,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 202,
                                columnNumber: 17
                            }, this),
                            postDeployConfig.adminCapId && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-row",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "playground-deploy-label",
                                        children: "AdminCap"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 219,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                        className: "playground-deploy-value",
                                        children: postDeployConfig.adminCapId
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 220,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                        href: `${explorerBaseUrl}/object/${postDeployConfig.adminCapId}`,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "playground-deploy-link",
                                        children: "View \u2197"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 223,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 218,
                                columnNumber: 17
                            }, this),
                            postDeployConfig.configTxDigest && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-row",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "playground-deploy-label",
                                        children: "Config Tx"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 235,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                        className: "playground-deploy-value",
                                        children: postDeployConfig.configTxDigest
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 236,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                                        href: `${explorerBaseUrl}/tx/${postDeployConfig.configTxDigest}`,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "playground-deploy-link",
                                        children: "View \u2197"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 239,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 234,
                                columnNumber: 17
                            }, this),
                            (_postDeployConfig_verification = postDeployConfig.verification) === null || _postDeployConfig_verification === void 0 ? void 0 : _postDeployConfig_verification.rows.map((row)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "playground-deploy-row",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "playground-deploy-label",
                                            children: row.label
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                            lineNumber: 254,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                            className: "playground-deploy-value",
                                            children: row.value
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                            lineNumber: 255,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, `${row.label}:${row.value}`, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                    lineNumber: 250,
                                    columnNumber: 17
                                }, this)),
                            postDeployConfig.error && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-row",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "playground-deploy-label",
                                        children: "Config Err"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 260,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("code", {
                                        className: "playground-deploy-value",
                                        children: postDeployConfig.error
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 261,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 259,
                                columnNumber: 17
                            }, this),
                            (canRetryConfig || canRefreshConfig) && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "playground-deploy-actions",
                                children: [
                                    canRetryConfig && onRetryPostDeployConfig && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "playground-console-action",
                                        onClick: ()=>{
                                            void onRetryPostDeployConfig();
                                        },
                                        children: postDeployConfig.status === 'failed' ? 'Retry Config' : 'Apply Config'
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 269,
                                        columnNumber: 21
                                    }, this),
                                    canRefreshConfig && onRefreshPostDeployConfig && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "playground-console-action playground-console-action--secondary",
                                        onClick: ()=>{
                                            void onRefreshPostDeployConfig();
                                        },
                                        children: "Refresh Readback"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                        lineNumber: 282,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                                lineNumber: 267,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
                lineNumber: 164,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Console.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, this);
}
_s(Console, "gTkGfb/8NHx5Z+9MSi9tTK2rDuU=");
_c = Console;
var _c;
$RefreshReg$(_c, "Console");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/components/FileTree.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  FileTree: () => (FileTree),
  buildFileTree: () => (buildFileTree)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");


/* ── Build flat-path list into a tree ───────────────────── */ function buildFileTree(paths) {
    const root = [];
    for (const fullPath of paths){
        const parts = fullPath.split('/');
        let nodes = root;
        for(let i = 0; i < parts.length; i++){
            const name = parts[i];
            const isFile = i === parts.length - 1;
            let node = nodes.find((n)=>n.name === name);
            if (!node) {
                node = {
                    name,
                    ...isFile ? {
                        path: fullPath
                    } : {
                        children: []
                    }
                };
                nodes.push(node);
            }
            if (!isFile) nodes = node.children;
        }
    }
    // Sort: folders before files, then alphabetically
    const sortTree = (nodes)=>{
        nodes.sort((a, b)=>{
            const aFile = Boolean(a.path);
            const bFile = Boolean(b.path);
            if (aFile !== bFile) return aFile ? 1 : -1;
            return a.name.localeCompare(b.name);
        });
        nodes.forEach((n)=>n.children && sortTree(n.children));
    };
    sortTree(root);
    return root;
}
/* ── Recursive FileTree component ──────────────────────── */ function FileTree(param) {
    let { tree, selectedPath, onSelect, depth = 0 } = param;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
        children: tree.map((node)=>{
            const isFile = Boolean(node.path);
            const isSelected = node.path === selectedPath;
            const ext = isFile ? node.name.split('.').pop() : '';
            const icon = !isFile ? "\uD83D\uDCC1" : ext === 'move' ? "\u26A1" : ext === 'toml' ? "\u2699" : "\uD83D\uDCC4";
            return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        style: {
                            paddingLeft: 12 + depth * 14,
                            paddingTop: 4,
                            paddingBottom: 4,
                            paddingRight: 8,
                            cursor: isFile ? 'pointer' : 'default',
                            backgroundColor: isSelected ? 'rgba(0, 242, 255, 0.08)' : 'transparent',
                            borderLeft: isSelected ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                            color: isSelected ? 'var(--accent-cyan)' : isFile ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontSize: '13px',
                            fontFamily: 'var(--font-mono)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            userSelect: 'none',
                            transition: 'background-color 0.12s, color 0.12s'
                        },
                        onClick: ()=>isFile && node.path && onSelect(node.path),
                        onMouseEnter: (e)=>{
                            if (isFile && !isSelected) {
                                e.currentTarget.style.backgroundColor = 'rgba(0, 242, 255, 0.04)';
                            }
                        },
                        onMouseLeave: (e)=>{
                            if (!isSelected) {
                                e.currentTarget.style.backgroundColor = 'transparent';
                            }
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                style: {
                                    fontSize: '12px',
                                    flexShrink: 0
                                },
                                children: icon
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/FileTree.tsx",
                                lineNumber: 98,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                style: {
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                },
                                children: node.name
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/FileTree.tsx",
                                lineNumber: 99,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/FileTree.tsx",
                        lineNumber: 68,
                        columnNumber: 13
                    }, this),
                    node.children && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(FileTree, {
                        tree: node.children,
                        selectedPath: selectedPath,
                        onSelect: onSelect,
                        depth: depth + 1
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/FileTree.tsx",
                        lineNumber: 104,
                        columnNumber: 15
                    }, this)
                ]
            }, node.path ?? `dir-${node.name}-${depth}`, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/FileTree.tsx",
                lineNumber: 67,
                columnNumber: 11
            }, this);
        })
    }, void 0, false);
}
_c = FileTree;
var _c;
$RefreshReg$(_c, "FileTree");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=src_components_CodeEditor_tsx-src_components_Console_tsx-src_components_FileTree_tsx.js.map