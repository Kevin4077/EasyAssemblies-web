"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["forge/page"], {
"./src/routes/forge/page.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877720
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
"./src/routes/forge/page.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (ForgePage)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var _modern_js_runtime_router__rspack_import_11 = __webpack_require__("./node_modules/.pnpm/react-router@7.13.1_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/react-router/dist/development/chunk-LFPYN7LY.mjs");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _templates__rspack_import_2 = __webpack_require__("./src/templates/index.ts");
/* import */ var _hooks_useMoveBuilder__rspack_import_3 = __webpack_require__("./src/hooks/useMoveBuilder.ts");
/* import */ var _components_Engine__rspack_import_4 = __webpack_require__("./src/components/Engine.tsx");
/* import */ var _components_StatusBar__rspack_import_5 = __webpack_require__("./src/components/StatusBar.tsx");
/* import */ var _components_FileTree__rspack_import_6 = __webpack_require__("./src/components/FileTree.tsx");
/* import */ var _components_CodeEditor__rspack_import_7 = __webpack_require__("./src/components/CodeEditor.tsx");
/* import */ var _components_Console__rspack_import_8 = __webpack_require__("./src/components/Console.tsx");
/* import */ var _config_dapp_kit__rspack_import_9 = __webpack_require__("./src/config/dapp-kit.ts");
/* import */ var _page_css__rspack_import_10 = __webpack_require__("./src/routes/forge/page.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();











/* ── Resize clamp constants ── */ const SIDEBAR_MIN = 140;
const SIDEBAR_MAX = 380;
const CONSOLE_MIN = 60;
const CONSOLE_MAX = 400;
function ForgePage() {
    _s();
    const navigate = (0,_modern_js_runtime_router__rspack_import_11.useNavigate)();
    const [searchParams] = (0,_modern_js_runtime_router__rspack_import_11.useSearchParams)();
    const templateId = searchParams.get('template');
    const explorerBaseUrl = (0,_config_dapp_kit__rspack_import_9.useNetworkVariable)('explorerBaseUrl');
    const template = templateId ? (0,_templates__rspack_import_2.getTemplate)(templateId) : undefined;
    const activeConfig = (0,react__rspack_import_1.useMemo)(()=>{
        try {
            const raw = searchParams.get('config');
            if (raw) return JSON.parse(raw);
        } catch  {}
        return undefined;
    }, [
        searchParams
    ]);
    (0,react__rspack_import_1.useEffect)(()=>{
        if (!templateId || !(0,_templates__rspack_import_2.getTemplate)(templateId)) navigate('/', {
            replace: true
        });
    }, [
        templateId,
        navigate
    ]);
    const [files, setFiles] = (0,react__rspack_import_1.useState)({});
    const [selectedPath, setSelectedPath] = (0,react__rspack_import_1.useState)('');
    (0,react__rspack_import_1.useEffect)(()=>{
        if (!templateId) return;
        let cancelled = false;
        const load = async ()=>{
            const tpl = (0,_templates__rspack_import_2.getTemplate)(templateId);
            if (!tpl) return;
            const raw = searchParams.get('config');
            const cfg = raw ? JSON.parse(raw) : undefined;
            const fm = await tpl.files(cfg);
            if (cancelled) return;
            setFiles(fm);
            const first = Object.keys(fm).find((f)=>f.endsWith('.move'));
            setSelectedPath(first ?? Object.keys(fm)[0] ?? '');
        };
        load();
        return ()=>{
            cancelled = true;
        };
    }, [
        templateId,
        searchParams
    ]);
    const { busy, logs, buildOk, compiled, packageId, txDigest, isPublishing, postDeployConfig, onBuild, onDeploy, onRetryPostDeployConfig, onRefreshPostDeployConfig } = (0,_hooks_useMoveBuilder__rspack_import_3.useMoveBuilder)(files, {
        templateId,
        config: activeConfig
    });
    const buildReady = (0,react__rspack_import_1.useMemo)(()=>typeof files['Move.toml'] === 'string' && Object.keys(files).some((p)=>p !== 'Move.toml' && p.endsWith('.move')), [
        files
    ]);
    /* Expert / iOS code window */ const [codeOpen, setCodeOpen] = (0,react__rspack_import_1.useState)(false);
    const [showLogs, setShowLogs] = (0,react__rspack_import_1.useState)(true);
    const fileTree = (0,react__rspack_import_1.useMemo)(()=>(0,_components_FileTree__rspack_import_6.buildFileTree)(Object.keys(files)), [
        files
    ]);
    const handleEditorChange = (0,react__rspack_import_1.useCallback)((value)=>{
        if (selectedPath) setFiles((prev)=>({
                ...prev,
                [selectedPath]: value
            }));
    }, [
        selectedPath
    ]);
    /* Engine chips */ const engineChips = (0,react__rspack_import_1.useMemo)(()=>{
        if (!activeConfig || !(template === null || template === void 0 ? void 0 : template.chipConfig)) return [];
        const enabledIds = activeConfig.enabledChips ?? [];
        const chipMap = new Map(template.chipConfig.chips.map((c)=>[
                c.id,
                c
            ]));
        return enabledIds.map((id)=>{
            const chip = chipMap.get(id);
            return chip ? {
                id: chip.id,
                category: chip.category,
                label: chip.label,
                color: (0,_components_Engine__rspack_import_4.chipColor)(chip.category)
            } : null;
        }).filter(Boolean);
    }, [
        activeConfig,
        template
    ]);
    const engineState = (0,react__rspack_import_1.useMemo)(()=>{
        if (busy) return 'forging';
        if (buildOk === false) return 'error';
        if (buildOk === true) return 'done';
        return 'armed';
    }, [
        busy,
        buildOk
    ]);
    const handleForge = (0,react__rspack_import_1.useCallback)(async ()=>{
        await onBuild();
    }, [
        onBuild
    ]);
    /* Save compiled data but do NOT auto-navigate */ (0,react__rspack_import_1.useEffect)(()=>{
        if (buildOk === true && compiled) {
            sessionStorage.setItem('forge_compiled', JSON.stringify(compiled));
            sessionStorage.setItem('forge_template', templateId ?? '');
            sessionStorage.setItem('forge_config', searchParams.get('config') ?? '');
        }
    }, [
        buildOk,
        compiled,
        templateId,
        searchParams
    ]);
    const handleDeploy = (0,react__rspack_import_1.useCallback)(()=>{
        navigate(`/deploy?template=${templateId}`);
    }, [
        navigate,
        templateId
    ]);
    /* ── Drag-resize sidebar ── */ const [sidebarW, setSidebarW] = (0,react__rspack_import_1.useState)(200);
    const [consoleH, setConsoleH] = (0,react__rspack_import_1.useState)(140);
    const dragRef = (0,react__rspack_import_1.useRef)(null);
    const onDragStart = (0,react__rspack_import_1.useCallback)((kind, e)=>{
        e.preventDefault();
        const start = kind === 'sidebar' ? e.clientX : e.clientY;
        const startVal = kind === 'sidebar' ? sidebarW : consoleH;
        dragRef.current = {
            kind,
            start,
            startVal
        };
        const onMove = (ev)=>{
            if (!dragRef.current) return;
            if (dragRef.current.kind === 'sidebar') {
                const delta = ev.clientX - dragRef.current.start;
                setSidebarW(Math.min(SIDEBAR_MAX, Math.max(SIDEBAR_MIN, dragRef.current.startVal + delta)));
            } else {
                const delta = dragRef.current.start - ev.clientY;
                setConsoleH(Math.min(CONSOLE_MAX, Math.max(CONSOLE_MIN, dragRef.current.startVal + delta)));
            }
        };
        const onUp = ()=>{
            dragRef.current = null;
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
    }, [
        sidebarW,
        consoleH
    ]);
    /* Chip label list */ const chipSummaryText = engineChips.map((c)=>c.id).join(', ') || (activeConfig ? 'Custom config' : "\u2014");
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "forge",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("header", {
                className: "forge__header",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                    type: "button",
                    className: "forge__back",
                    onClick: ()=>navigate(-1),
                    children: "\u2190 Back"
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                    lineNumber: 153,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "forge__body",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "forge__center",
                    children: !codeOpen ? /* ── Engine View ── */ /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "forge__engine-col",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h2", {
                                className: "forge__page-title",
                                children: "ASSEMBLY FORGE"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 164,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                className: "forge__page-desc",
                                children: "Compile and forge your Smart Assembly engine"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 165,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_Engine__rspack_import_4.Engine, {
                                state: engineState,
                                chips: engineChips,
                                size: 360
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 167,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__chip-list",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "forge__chip-list-label",
                                        children: "Chips:"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "forge__chip-list-value",
                                        children: chipSummaryText
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 171,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 169,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__status-text",
                                children: busy ? "Compiling modules\u2026" : buildOk === true ? "Forge complete \u2713" : buildOk === false ? 'Compilation failed' : `${engineChips.length} chip${engineChips.length !== 1 ? 's' : ''} loaded \u{2014} ready to forge`
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 174,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__actions",
                                children: buildOk === true ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: "forge__btn forge__btn--forge",
                                    onClick: handleDeploy,
                                    children: "Continue to Deploy \u25B6"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                    lineNumber: 183,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: "forge__btn forge__btn--forge",
                                    disabled: !buildReady || busy,
                                    onClick: handleForge,
                                    children: busy ? "\u23F3 Forging\u2026" : "\u2692 Forge Engine"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                    lineNumber: 187,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 181,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                type: "button",
                                className: "forge__expert-toggle",
                                onClick: ()=>setCodeOpen(true),
                                children: "\u25B8 Expert Mode \u2014 View Source Code"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 198,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                        lineNumber: 163,
                        columnNumber: 13
                    }, this) : /* ── iOS-style Code Window (replaces engine) ── */ /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "forge__ios-window",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__ios-titlebar",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "forge__ios-dots",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                className: "forge__ios-dot forge__ios-dot--red",
                                                onClick: ()=>setCodeOpen(false)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 212,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                className: "forge__ios-dot forge__ios-dot--yellow"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 213,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                className: "forge__ios-dot forge__ios-dot--green"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 214,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 211,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        className: "forge__ios-filename",
                                        children: selectedPath || 'No file selected'
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 216,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "forge__ios-close",
                                        onClick: ()=>setCodeOpen(false),
                                        title: "Close code editor",
                                        children: "\u2715"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 219,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 210,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__ios-body",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("aside", {
                                        className: "forge__ios-sidebar",
                                        style: {
                                            width: sidebarW
                                        },
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "forge__ios-sidebar-header",
                                                children: "EXPLORER"
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 232,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "forge__ios-sidebar-tree",
                                                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_FileTree__rspack_import_6.FileTree, {
                                                    tree: fileTree,
                                                    selectedPath: selectedPath,
                                                    onSelect: setSelectedPath
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                    lineNumber: 234,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 233,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 231,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "forge__resize-handle forge__resize-handle--v",
                                        onMouseDown: (e)=>onDragStart('sidebar', e)
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 239,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "forge__ios-code-area",
                                        children: [
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "forge__ios-editor",
                                                children: selectedPath ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_CodeEditor__rspack_import_7.CodeEditor, {
                                                    value: files[selectedPath] ?? '',
                                                    path: selectedPath,
                                                    onChange: handleEditorChange,
                                                    readOnly: busy || isPublishing
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                    lineNumber: 247,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                    className: "forge__ios-editor-placeholder",
                                                    children: "Select a file to edit"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 245,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                className: "forge__resize-handle forge__resize-handle--h",
                                                onMouseDown: (e)=>onDragStart('console', e)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 259,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                style: {
                                                    height: consoleH,
                                                    flexShrink: 0
                                                },
                                                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_Console__rspack_import_8.Console, {
                                                    isOpen: showLogs,
                                                    onToggle: ()=>setShowLogs(!showLogs),
                                                    logs: logs,
                                                    explorerBaseUrl: explorerBaseUrl
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                    lineNumber: 265,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 264,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 244,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 230,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                className: "forge__ios-bottombar",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "forge__btn forge__btn--back",
                                        onClick: ()=>setCodeOpen(false),
                                        children: "\u2190 Engine View"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 277,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                        className: "forge__ios-bottombar-info",
                                        children: [
                                            (template === null || template === void 0 ? void 0 : template.chipConfig) && activeConfig && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(ForgeChipSummary, {
                                                chipConfig: template.chipConfig,
                                                values: activeConfig
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 284,
                                                columnNumber: 21
                                            }, this),
                                            (template === null || template === void 0 ? void 0 : template.configFields) && activeConfig && !(template === null || template === void 0 ? void 0 : template.chipConfig) && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(ForgeConfigSummary, {
                                                fields: template.configFields,
                                                values: activeConfig
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                                lineNumber: 287,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 282,
                                        columnNumber: 17
                                    }, this),
                                    buildOk === true ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "forge__btn forge__btn--forge",
                                        onClick: handleDeploy,
                                        children: "Deploy \u25B6"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 292,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                        type: "button",
                                        className: "forge__btn forge__btn--forge",
                                        disabled: !buildReady || busy,
                                        onClick: handleForge,
                                        children: busy ? "\u23F3 Forging\u2026" : "\u2692 Forge"
                                    }, void 0, false, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                        lineNumber: 296,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                                lineNumber: 276,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                        lineNumber: 208,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                    lineNumber: 160,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_StatusBar__rspack_import_5.StatusBar, {
                buildStatus: busy ? 'building' : buildOk === true ? 'success' : buildOk === false ? 'error' : 'idle'
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 311,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
        lineNumber: 150,
        columnNumber: 5
    }, this);
}
_s(ForgePage, "lKzbXoamifi4UmOghgDeL5l3Kko=", false, function() {
    return [
        _modern_js_runtime_router__rspack_import_11.useNavigate,
        _modern_js_runtime_router__rspack_import_11.useSearchParams,
        _config_dapp_kit__rspack_import_9.useNetworkVariable,
        _hooks_useMoveBuilder__rspack_import_3.useMoveBuilder
    ];
});
_c = ForgePage;
/* ── Inline helper components ── */ function ForgeChipSummary(param) {
    let { chipConfig, values } = param;
    const enabledIds = values.enabledChips ?? [];
    const moduleName = typeof values.moduleName === 'string' ? values.moduleName : chipConfig.defaultModuleName;
    const chipMap = new Map(chipConfig.chips.map((c)=>[
            c.id,
            c
        ]));
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "forge__bottombar-chips",
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                className: "forge__bottombar-chips-label",
                children: moduleName
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 326,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                className: "forge__bottombar-chips-sep",
                children: "\xb7"
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 327,
                columnNumber: 7
            }, this),
            enabledIds.slice(0, 4).map((id)=>{
                const chip = chipMap.get(id);
                if (!chip) return null;
                const c = (0,_components_Engine__rspack_import_4.chipColor)(chip.category);
                return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                    className: "forge__bottombar-tag",
                    style: {
                        color: c
                    },
                    title: chip.label,
                    children: id
                }, id, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                    lineNumber: 333,
                    columnNumber: 11
                }, this);
            }),
            enabledIds.length > 4 && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                className: "forge__bottombar-tag",
                children: [
                    "+",
                    enabledIds.length - 4
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 338,
                columnNumber: 33
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
        lineNumber: 325,
        columnNumber: 5
    }, this);
}
_c1 = ForgeChipSummary;
function ForgeConfigSummary(param) {
    let { fields, values } = param;
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "forge__bottombar-chips",
        children: fields.slice(0, 3).map((f)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                className: "forge__bottombar-tag",
                title: f.label,
                children: [
                    f.label,
                    ": ",
                    String(values[f.key] ?? f.defaultValue ?? "\u2014")
                ]
            }, f.key, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
                lineNumber: 347,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/forge/page.tsx",
        lineNumber: 345,
        columnNumber: 5
    }, this);
}
_c2 = ForgeConfigSummary;
var _c, _c1, _c2;
$RefreshReg$(_c, "ForgePage");
$RefreshReg$(_c1, "ForgeChipSummary");
$RefreshReg$(_c2, "ForgeConfigSummary");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=page.js.map