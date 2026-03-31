"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["page"], {
"./src/components/ChipSelector.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877850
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
"./src/routes/page.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877676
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
"./src/components/ChipSelector.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ChipSelector: () => (ChipSelector)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _templates_chip_types__rspack_import_2 = __webpack_require__("./src/templates/chip-types.ts");
/* import */ var _ChipSelector_css__rspack_import_3 = __webpack_require__("./src/components/ChipSelector.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();



// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
function ChipSelector(param) {
    let { title, chips, presets, categories, showModuleName = true, defaultModuleName = '', onSubmit, onCancel } = param;
    _s();
    // ── State ──
    const [moduleName, setModuleName] = (0,react__rspack_import_1.useState)(defaultModuleName);
    const [moduleError, setModuleError] = (0,react__rspack_import_1.useState)(null);
    const [enabled, setEnabled] = (0,react__rspack_import_1.useState)(()=>{
        var _presets_;
        return ((_presets_ = presets[0]) === null || _presets_ === void 0 ? void 0 : _presets_.chips) ? [
            ...presets[0].chips
        ] : chips.filter((c)=>c.defaultEnabled).map((c)=>c.id);
    });
    const [chipConfigs, setChipConfigs] = (0,react__rspack_import_1.useState)(()=>{
        var _presets_;
        return ((_presets_ = presets[0]) === null || _presets_ === void 0 ? void 0 : _presets_.chipConfigs) ? structuredClone(presets[0].chipConfigs) : {};
    });
    const [conflictFlash, setConflictFlash] = (0,react__rspack_import_1.useState)([]);
    const [configErrors, setConfigErrors] = (0,react__rspack_import_1.useState)({});
    // ── Derived ──
    const activePreset = (0,react__rspack_import_1.useMemo)(()=>{
        var _presets_find;
        return ((_presets_find = presets.find((p)=>(0,_templates_chip_types__rspack_import_2.matchesPreset)(enabled, p))) === null || _presets_find === void 0 ? void 0 : _presets_find.id) ?? null;
    }, [
        enabled,
        presets
    ]);
    const chipById = (0,react__rspack_import_1.useMemo)(()=>{
        const map = new Map();
        for (const c of chips)map.set(c.id, c);
        return map;
    }, [
        chips
    ]);
    const conflictingIds = (0,react__rspack_import_1.useMemo)(()=>{
        const set = new Set();
        for (const id of enabled){
            const chip = chipById.get(id);
            if (chip === null || chip === void 0 ? void 0 : chip.conflictsWith) {
                for (const cid of chip.conflictsWith){
                    if (!enabled.includes(cid)) set.add(cid);
                }
            }
        }
        return set;
    }, [
        enabled,
        chipById
    ]);
    const enabledByCategory = (0,react__rspack_import_1.useMemo)(()=>{
        const counts = {};
        for (const id of enabled){
            var _chipById_get;
            const cat = (_chipById_get = chipById.get(id)) === null || _chipById_get === void 0 ? void 0 : _chipById_get.category;
            if (cat) counts[cat] = (counts[cat] ?? 0) + 1;
        }
        return counts;
    }, [
        enabled,
        chipById
    ]);
    // ── Handlers ──
    const toggleChip = (0,react__rspack_import_1.useCallback)((id)=>{
        setEnabled((prev)=>{
            if (prev.includes(id)) {
                return prev.filter((x)=>x !== id);
            }
            const toDisable = (0,_templates_chip_types__rspack_import_2.resolveConflicts)(id, chips, prev);
            if (toDisable.length > 0) {
                setConflictFlash(toDisable);
                setTimeout(()=>setConflictFlash([]), 600);
            }
            return [
                ...prev.filter((x)=>!toDisable.includes(x)),
                id
            ];
        });
    }, [
        chips
    ]);
    const applyPreset = (0,react__rspack_import_1.useCallback)((preset)=>{
        setEnabled([
            ...preset.chips
        ]);
        setChipConfigs(preset.chipConfigs ? structuredClone(preset.chipConfigs) : {});
    }, []);
    const setCustom = (0,react__rspack_import_1.useCallback)(()=>{
        setEnabled(chips.filter((c)=>c.defaultEnabled).map((c)=>c.id));
        setChipConfigs({});
    }, [
        chips
    ]);
    const updateChipConfig = (0,react__rspack_import_1.useCallback)((chipId, key, value)=>{
        setChipConfigs((prev)=>({
                ...prev,
                [chipId]: {
                    ...prev[chipId],
                    [key]: value
                }
            }));
    }, []);
    const validateModuleName = (0,react__rspack_import_1.useCallback)((v)=>{
        if (!v) return 'Required.';
        if (!/^[a-z_][a-z0-9_]*$/.test(v)) return 'Lowercase letters, digits, underscores only.';
        if (v.length > 64) return 'Max 64 characters.';
        return null;
    }, []);
    const handleModuleChange = (0,react__rspack_import_1.useCallback)((v)=>{
        setModuleName(v);
        setModuleError(validateModuleName(v));
    }, [
        validateModuleName
    ]);
    const handleSubmit = (0,react__rspack_import_1.useCallback)(()=>{
        const err = validateModuleName(moduleName);
        if (err) {
            setModuleError(err);
            return;
        }
        // Validate compile-time config fields
        const nextConfigErrors = {};
        let hasConfigError = false;
        for (const chipId of enabled){
            const chip = chipById.get(chipId);
            if (!(chip === null || chip === void 0 ? void 0 : chip.configFields)) continue;
            const compileFields = chip.configFields.filter((f)=>f.phase === 'compile' || !f.phase);
            if (compileFields.length === 0) continue;
            const cfg = chipConfigs[chipId] ?? {};
            for (const f of compileFields){
                const val = cfg[f.key] ?? f.defaultValue;
                const strVal = String(val ?? '').trim();
                if (!strVal) {
                    if (!nextConfigErrors[chipId]) nextConfigErrors[chipId] = {};
                    nextConfigErrors[chipId][f.key] = 'Required';
                    hasConfigError = true;
                }
            }
        }
        setConfigErrors(nextConfigErrors);
        if (hasConfigError) return;
        onSubmit({
            moduleName,
            selection: {
                enabledChips: enabled,
                chipConfigs
            }
        });
    }, [
        moduleName,
        enabled,
        chipConfigs,
        chipById,
        onSubmit,
        validateModuleName
    ]);
    // ── Render helpers ──
    const renderChipConfig = (chip)=>{
        if (!chip.configFields || !enabled.includes(chip.id)) return null;
        const cfg = chipConfigs[chip.id] ?? {};
        const errs = configErrors[chip.id] ?? {};
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            className: `chip-config-panel ${enabled.includes(chip.id) ? 'open' : ''}`,
            children: chip.configFields.map((f)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-config-field",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("label", {
                            className: "chip-config-field-label",
                            children: f.label
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, this),
                        f.type === 'enum' && f.options ? /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("select", {
                            className: "chip-config-field-select",
                            value: String(cfg[f.key] ?? f.defaultValue),
                            onChange: (e)=>updateChipConfig(chip.id, f.key, e.target.value),
                            onClick: (e)=>e.stopPropagation(),
                            children: f.options.map((o)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("option", {
                                    value: String(o.value),
                                    children: o.label
                                }, String(o.value), false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 192,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 185,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                            className: `chip-config-field-input ${errs[f.key] ? 'has-error' : ''}`,
                            type: f.type === 'number' ? 'number' : 'text',
                            value: String(cfg[f.key] ?? f.defaultValue),
                            placeholder: f.placeholder,
                            onClick: (e)=>e.stopPropagation(),
                            onChange: (e)=>{
                                const val = f.type === 'number' ? Number(e.target.value) : e.target.value;
                                updateChipConfig(chip.id, f.key, val);
                                if (errs[f.key]) {
                                    setConfigErrors((prev)=>{
                                        const next = {
                                            ...prev
                                        };
                                        if (next[chip.id]) {
                                            const { [f.key]: _, ...rest } = next[chip.id];
                                            next[chip.id] = rest;
                                        }
                                        return next;
                                    });
                                }
                            }
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 198,
                            columnNumber: 15
                        }, this),
                        errs[f.key] && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "chip-config-field-error",
                            children: [
                                "\u26A0 ",
                                errs[f.key]
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 220,
                            columnNumber: 29
                        }, this)
                    ]
                }, f.key, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 182,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
            lineNumber: 180,
            columnNumber: 7
        }, this);
    };
    const renderChipCard = (chip)=>{
        const isEnabled = enabled.includes(chip.id);
        const isConflict = conflictingIds.has(chip.id);
        const isFlashing = conflictFlash.includes(chip.id);
        const cat = chip.category;
        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            className: [
                'chip-card',
                isEnabled ? 'enabled' : '',
                cat,
                isConflict ? 'conflict' : '',
                isFlashing ? 'flash' : ''
            ].filter(Boolean).join(' '),
            onClick: ()=>!isConflict && toggleChip(chip.id),
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-card-main",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-card-toggle",
                            children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                className: "chip-card-toggle-check",
                                children: "\u2713"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                lineNumber: 247,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-card-info",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "chip-card-name",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: `chip-card-id ${cat}`,
                                            children: chip.id
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                            lineNumber: 251,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "chip-card-label",
                                            children: chip.label
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                            lineNumber: 252,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 250,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "chip-card-desc",
                                    children: chip.description
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 254,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this),
                        isConflict && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "chip-card-conflict",
                            children: "conflict"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 257,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 245,
                    columnNumber: 9
                }, this),
                renderChipConfig(chip)
            ]
        }, chip.id, true, {
            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
            lineNumber: 234,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "chip-overlay",
        onClick: onCancel,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            className: "chip-modal",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-header",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-header-title",
                            children: title
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 270,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-header-sub",
                            children: "Select chips to compose your targeting strategy, or pick a preset."
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 271,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 269,
                    columnNumber: 9
                }, this),
                showModuleName && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-module-row",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "chip-module-label",
                            children: "Package"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 279,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                            className: `chip-module-input ${moduleError ? 'has-error' : ''}`,
                            type: "text",
                            value: moduleName,
                            placeholder: "e.g. my_turret_extension",
                            onChange: (e)=>handleModuleChange(e.target.value)
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 280,
                            columnNumber: 13
                        }, this),
                        moduleError && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "chip-module-error",
                            children: moduleError
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 287,
                            columnNumber: 29
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 278,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-presets",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "chip-preset-label",
                            children: "Presets"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 293,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                            type: "button",
                            className: `chip-preset-btn custom ${activePreset === null ? 'active' : ''}`,
                            onClick: setCustom,
                            children: "Custom"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 294,
                            columnNumber: 11
                        }, this),
                        presets.map((p)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                type: "button",
                                className: `chip-preset-btn ${activePreset === p.id ? 'active' : ''}`,
                                onClick: ()=>applyPreset(p),
                                title: p.description,
                                children: p.label
                            }, p.id, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                lineNumber: 302,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 292,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-body",
                    children: categories.map((cat)=>{
                        const catChips = chips.filter((c)=>c.category === cat.key);
                        if (catChips.length === 0) return null;
                        const count = catChips.filter((c)=>enabled.includes(c.id)).length;
                        return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-category",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "chip-category-header",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "chip-category-icon",
                                            children: cat.icon
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                            lineNumber: 323,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: `chip-category-label ${cat.key}`,
                                            children: cat.label
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                            lineNumber: 324,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "chip-category-count",
                                            children: [
                                                count,
                                                "/",
                                                catChips.length
                                            ]
                                        }, void 0, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                            lineNumber: 325,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 322,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "chip-grid",
                                    children: catChips.map(renderChipCard)
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 327,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, cat.key, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 321,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 315,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "chip-footer",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-footer-summary",
                            children: [
                                categories.filter((cat)=>(enabledByCategory[cat.key] ?? 0) > 0).map((cat, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                        children: [
                                            i > 0 && ' + ',
                                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                children: enabledByCategory[cat.key]
                                            }, void 0, false, {
                                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                                lineNumber: 343,
                                                columnNumber: 19
                                            }, this),
                                            " ",
                                            cat.label.toLowerCase()
                                        ]
                                    }, cat.key, true, {
                                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                        lineNumber: 341,
                                        columnNumber: 17
                                    }, this)),
                                ' = ',
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                    children: enabled.length
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 347,
                                    columnNumber: 13
                                }, this),
                                " chips"
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 337,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "chip-footer-actions",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: "chip-btn-cancel",
                                    onClick: onCancel,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 350,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: "chip-btn-submit",
                                    onClick: handleSubmit,
                                    children: "Confirm Selection"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                                    lineNumber: 353,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                            lineNumber: 349,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
                    lineNumber: 336,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
            lineNumber: 267,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ChipSelector.tsx",
        lineNumber: 266,
        columnNumber: 5
    }, this);
}
_s(ChipSelector, "Fmo9RnMnlkxbKxMwSus8dL9hEm8=");
_c = ChipSelector;
var _c;
$RefreshReg$(_c, "ChipSelector");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/components/ConfigForm.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ConfigForm: () => (ConfigForm)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();

function ConfigForm(param) {
    let { fields, onSubmit, onCancel, templateLabel } = param;
    _s();
    const [values, setValues] = (0,react__rspack_import_1.useState)(()=>{
        const init = {};
        for (const f of fields){
            init[f.key] = f.defaultValue;
        }
        return init;
    });
    const [errors, setErrors] = (0,react__rspack_import_1.useState)({});
    const handleChange = (key, raw, field)=>{
        const parsed = field.type === 'number' ? raw === '' ? '' : Number(raw) : raw;
        setValues((prev)=>({
                ...prev,
                [key]: parsed
            }));
        if (field.validate) {
            setErrors((prev)=>({
                    ...prev,
                    [key]: field.validate(parsed)
                }));
        }
    };
    const handleSubmit = ()=>{
        const nextErrors = {};
        let hasError = false;
        for (const f of fields){
            var _f_validate;
            const err = ((_f_validate = f.validate) === null || _f_validate === void 0 ? void 0 : _f_validate.call(f, values[f.key])) ?? null;
            nextErrors[f.key] = err;
            if (err) hasError = true;
        }
        setErrors(nextErrors);
        if (hasError) return;
        onSubmit(values);
    };
    const compileFields = fields.filter((f)=>f.phase === 'compile');
    const postDeployFields = fields.filter((f)=>f.phase === 'post-deploy');
    const ungroupedFields = fields.filter((f)=>!f.phase);
    const renderField = (field)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("label", {
            style: fieldWrapStyle,
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                    style: labelStyle,
                    children: field.label
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 55,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("input", {
                    type: field.type === 'number' ? 'number' : 'text',
                    value: values[field.key] ?? '',
                    placeholder: field.placeholder,
                    onChange: (e)=>handleChange(field.key, e.target.value, field),
                    style: {
                        ...inputStyle,
                        borderColor: errors[field.key] ? '#f87171' : '#444'
                    }
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 56,
                    columnNumber: 7
                }, this),
                errors[field.key] && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                    style: errorStyle,
                    children: errors[field.key]
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this)
            ]
        }, field.key, true, {
            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
            lineNumber: 54,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        style: overlayStyle,
        onClick: onCancel,
        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
            style: modalStyle,
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    style: headerStyle,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            style: {
                                fontSize: '15px',
                                fontWeight: 600,
                                color: '#e6edf3'
                            },
                            children: "Configure Template"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            style: {
                                fontSize: '12px',
                                color: '#8b949e'
                            },
                            children: templateLabel
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    style: bodyStyle,
                    children: [
                        compileFields.length > 0 && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            style: sectionStyle,
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    style: sectionHeaderStyle,
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            style: sectionTitleStyle,
                                            children: "Compile-time"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            style: sectionHintStyle,
                                            children: "Changes the generated Move source code"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                            lineNumber: 87,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this),
                                compileFields.map(renderField)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 84,
                            columnNumber: 13
                        }, this),
                        postDeployFields.length > 0 && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            style: sectionStyle,
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    style: sectionHeaderStyle,
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            style: sectionTitleStyle,
                                            children: "Post-deploy"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                            lineNumber: 96,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            style: sectionHintStyle,
                                            children: "Configured on-chain after deployment via admin transactions"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                            lineNumber: 97,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this),
                                postDeployFields.map(renderField)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 94,
                            columnNumber: 13
                        }, this),
                        ungroupedFields.length > 0 && ungroupedFields.map(renderField)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    style: footerStyle,
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                            type: "button",
                            onClick: onCancel,
                            style: cancelBtnStyle,
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                            type: "button",
                            onClick: handleSubmit,
                            style: submitBtnStyle,
                            children: "Open in Playground"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                            lineNumber: 112,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/ConfigForm.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_s(ConfigForm, "YunJY1dTm7XANd5iYTZ6oQR/VvU=");
_c = ConfigForm;
const overlayStyle = {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 1000
};
const modalStyle = {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 16px 48px rgba(0,0,0,0.4)'
};
const headerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '20px 24px 16px',
    borderBottom: '1px solid #21262d'
};
const bodyStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    padding: '20px 24px',
    maxHeight: '60vh',
    overflowY: 'auto'
};
const sectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
};
const sectionHeaderStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
};
const sectionTitleStyle = {
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#6366f1'
};
const sectionHintStyle = {
    fontSize: '11px',
    color: '#6b7280',
    lineHeight: '1.4'
};
const fieldWrapStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
};
const labelStyle = {
    fontSize: '12px',
    fontWeight: 500,
    color: '#8b949e',
    letterSpacing: '0.3px'
};
const inputStyle = {
    height: '36px',
    padding: '0 12px',
    borderRadius: '6px',
    border: '1px solid #444',
    backgroundColor: '#0d1117',
    color: '#e6edf3',
    fontSize: '13px',
    fontFamily: "'JetBrains Mono', monospace",
    outline: 'none',
    transition: 'border-color 0.15s'
};
const errorStyle = {
    fontSize: '11px',
    color: '#f87171'
};
const footerStyle = {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    padding: '16px 24px',
    borderTop: '1px solid #21262d'
};
const cancelBtnStyle = {
    height: '34px',
    padding: '0 16px',
    borderRadius: '6px',
    border: '1px solid #30363d',
    backgroundColor: 'transparent',
    color: '#8b949e',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer'
};
const submitBtnStyle = {
    height: '34px',
    padding: '0 20px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#6366f1',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer'
};
var _c;
$RefreshReg$(_c, "ConfigForm");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/routes/page.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (IndexPage)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var _modern_js_runtime_router__rspack_import_9 = __webpack_require__("./node_modules/.pnpm/react-router@7.13.1_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/react-router/dist/development/chunk-LFPYN7LY.mjs");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _templates__rspack_import_2 = __webpack_require__("./src/templates/index.ts");
/* import */ var _components_ConfigForm__rspack_import_3 = __webpack_require__("./src/components/ConfigForm.tsx");
/* import */ var _components_ChipSelector__rspack_import_4 = __webpack_require__("./src/components/ChipSelector.tsx");
/* import */ var _components_StatusBar__rspack_import_5 = __webpack_require__("./src/components/StatusBar.tsx");
/* import */ var _components_Engine__rspack_import_6 = __webpack_require__("./src/components/Engine.tsx");
/* import */ var _assets_logo_svg__rspack_import_7 = __webpack_require__("./src/assets/logo.svg");
/* import */ var _page_css__rspack_import_8 = __webpack_require__("./src/routes/page.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();









/* ── Component Group Definitions ── */ const COMPONENT_GROUPS = [
    {
        key: 'gate',
        icon: "\u2B21",
        title: 'SMART GATE',
        subtitle: 'Access Control',
        desc: 'Control jump gate access with tribe permits, toll fees, and bounty checks',
        color: '#45AAF2',
        templates: _templates__rspack_import_2.GATE_TEMPLATES
    },
    {
        key: 'ssu',
        icon: "\u2B22",
        title: 'STORAGE UNIT',
        subtitle: 'Programmable Storage',
        desc: 'Programmable storage for vending, swap, airdrop, and gated access',
        color: '#2BCBBA',
        templates: _templates__rspack_import_2.SSU_TEMPLATES
    },
    {
        key: 'turret',
        icon: "\u25CE",
        title: 'TURRET',
        subtitle: 'Auto Defense',
        desc: 'Automated defense with target selection and threat response',
        color: '#FF6348',
        templates: _templates__rspack_import_2.TURRET_TEMPLATES
    }
];
function IndexPage() {
    _s();
    const navigate = (0,_modern_js_runtime_router__rspack_import_9.useNavigate)();
    /* Two-level card state */ const [selectedGroup, setSelectedGroup] = (0,react__rspack_import_1.useState)(null);
    /* Modal targets */ const [configTarget, setConfigTarget] = (0,react__rspack_import_1.useState)(null);
    const [chipTarget, setChipTarget] = (0,react__rspack_import_1.useState)(null);
    /* Post-selection state */ const [selectedTemplate, setSelectedTemplate] = (0,react__rspack_import_1.useState)(null);
    const [chipResult, setChipResult] = (0,react__rspack_import_1.useState)(null);
    const [configResult, setConfigResult] = (0,react__rspack_import_1.useState)(null);
    /* Engine state */ const engineChips = (0,react__rspack_import_1.useMemo)(()=>{
        if (!chipResult || !(selectedTemplate === null || selectedTemplate === void 0 ? void 0 : selectedTemplate.chipConfig)) return [];
        const chipMap = new Map(selectedTemplate.chipConfig.chips.map((c)=>[
                c.id,
                c
            ]));
        return chipResult.selection.enabledChips.map((id)=>{
            const chip = chipMap.get(id);
            if (!chip) return null;
            return {
                id: chip.id,
                category: chip.category,
                label: chip.label,
                color: (0,_components_Engine__rspack_import_6.chipColor)(chip.category)
            };
        }).filter(Boolean);
    }, [
        chipResult,
        selectedTemplate
    ]);
    const engineState = engineChips.length > 0 || configResult ? 'armed' : 'idle';
    const isConfigured = !!selectedTemplate;
    const activeGroup = COMPONENT_GROUPS.find((g)=>g.key === selectedGroup);
    /* Delay enabling scroll on template list to prevent scrollbar flash */ const [tplScrollable, setTplScrollable] = (0,react__rspack_import_1.useState)(false);
    const tplTimerRef = (0,react__rspack_import_1.useRef)(undefined);
    (0,react__rspack_import_1.useEffect)(()=>{
        if (selectedGroup) {
            setTplScrollable(false);
            tplTimerRef.current = setTimeout(()=>setTplScrollable(true), 400);
        }
        return ()=>{
            if (tplTimerRef.current) clearTimeout(tplTimerRef.current);
        };
    }, [
        selectedGroup
    ]);
    /* Handlers */ const handleTemplateClick = (0,react__rspack_import_1.useCallback)((tpl)=>{
        if (tpl.chipConfig) {
            setChipTarget(tpl);
        } else if (tpl.configFields && tpl.configFields.length > 0) {
            setConfigTarget(tpl);
        } else {
            navigate(`/forge?template=${tpl.id}`);
        }
    }, [
        navigate
    ]);
    const handleChipSubmit = (0,react__rspack_import_1.useCallback)((result)=>{
        if (!chipTarget) return;
        setSelectedTemplate(chipTarget);
        setChipResult(result);
        setConfigResult(null);
        setChipTarget(null);
        setSelectedGroup(null);
    }, [
        chipTarget
    ]);
    const handleConfigSubmit = (0,react__rspack_import_1.useCallback)((values)=>{
        if (!configTarget) return;
        setSelectedTemplate(configTarget);
        setConfigResult(values);
        setChipResult(null);
        setConfigTarget(null);
        setSelectedGroup(null);
    }, [
        configTarget
    ]);
    const handleReset = (0,react__rspack_import_1.useCallback)(()=>{
        setSelectedTemplate(null);
        setChipResult(null);
        setConfigResult(null);
        setSelectedGroup(null);
    }, []);
    const handleForge = (0,react__rspack_import_1.useCallback)(()=>{
        if (!selectedTemplate) return;
        const config = chipResult ? {
            moduleName: chipResult.moduleName,
            enabledChips: chipResult.selection.enabledChips,
            chipConfigs: chipResult.selection.chipConfigs
        } : configResult;
        const params = new URLSearchParams();
        params.set('template', selectedTemplate.id);
        if (config) params.set('config', JSON.stringify(config));
        navigate(`/forge?${params.toString()}`);
    }, [
        selectedTemplate,
        chipResult,
        configResult,
        navigate
    ]);
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: "home",
        children: [
            (chipTarget === null || chipTarget === void 0 ? void 0 : chipTarget.chipConfig) && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_ChipSelector__rspack_import_4.ChipSelector, {
                title: chipTarget.label,
                chips: chipTarget.chipConfig.chips,
                presets: chipTarget.chipConfig.presets,
                categories: chipTarget.chipConfig.categories,
                defaultModuleName: chipTarget.chipConfig.defaultModuleName,
                onSubmit: handleChipSubmit,
                onCancel: ()=>setChipTarget(null)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 148,
                columnNumber: 9
            }, this),
            (configTarget === null || configTarget === void 0 ? void 0 : configTarget.configFields) && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_ConfigForm__rspack_import_3.ConfigForm, {
                fields: configTarget.configFields,
                templateLabel: configTarget.label,
                onSubmit: handleConfigSubmit,
                onCancel: ()=>setConfigTarget(null)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 159,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("header", {
                className: "home__header",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "home__brand",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("img", {
                                src: _assets_logo_svg__rspack_import_7["default"],
                                alt: "EasyAssemblies",
                                className: "home__logo"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                lineNumber: 170,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h1", {
                                className: "home__title",
                                children: "EasyAssemblies"
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                lineNumber: 171,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                        className: "home__tagline",
                        children: "Build powerful EVE Frontier Smart Assemblies like building blocks"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "home__body",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "home__engine-area",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_Engine__rspack_import_6.Engine, {
                                state: engineState,
                                chips: engineChips,
                                size: 460
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                className: "home__engine-hint",
                                children: isConfigured ? `${engineChips.length || "\u2713"} chip${engineChips.length !== 1 ? 's' : ''} loaded` : 'Select a component to begin'
                            }, void 0, false, {
                                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "home__right",
                        children: !isConfigured ? !selectedGroup ? /* ─── Level 1: Component Selection ─── */ /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "home__cards",
                            children: COMPONENT_GROUPS.map((g, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: `glass-card glass-card--${g.key}`,
                                    style: {
                                        '--gc': g.color,
                                        animationDelay: `${i * 0.1}s`
                                    },
                                    onClick: ()=>setSelectedGroup(g.key),
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "glass-card__sheen"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 202,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "glass-card__icon",
                                            children: g.icon
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 203,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "glass-card__text",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h2", {
                                                    className: "glass-card__title",
                                                    children: g.title
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                                    className: "glass-card__subtitle",
                                                    children: g.subtitle
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 204,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "glass-card__count",
                                            children: g.templates.length
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 208,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "glass-card__arrow",
                                            children: "\u203A"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 209,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, g.key, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 195,
                                    columnNumber: 19
                                }, this))
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                            lineNumber: 193,
                            columnNumber: 15
                        }, this) : /* ─── Level 2: Template Selection ─── */ /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: `home__templates${tplScrollable ? ' home__templates--scrollable' : ''}`,
                            style: {
                                '--gc': activeGroup === null || activeGroup === void 0 ? void 0 : activeGroup.color
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                    type: "button",
                                    className: "home__templates-back",
                                    onClick: ()=>setSelectedGroup(null),
                                    children: "\u2190 Back"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 216,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "home__templates-header",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                            className: "home__templates-icon",
                                            children: activeGroup === null || activeGroup === void 0 ? void 0 : activeGroup.icon
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 224,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h2", {
                                            className: "home__templates-title",
                                            children: activeGroup === null || activeGroup === void 0 ? void 0 : activeGroup.title
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 225,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("p", {
                                    className: "home__templates-desc",
                                    children: activeGroup === null || activeGroup === void 0 ? void 0 : activeGroup.desc
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 227,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "home__templates-list",
                                    children: activeGroup === null || activeGroup === void 0 ? void 0 : activeGroup.templates.map((tpl, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                            type: "button",
                                            className: "tpl-card",
                                            style: {
                                                animationDelay: `${i * 0.06}s`
                                            },
                                            onClick: ()=>handleTemplateClick(tpl),
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                                    className: "tpl-card__sheen"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 237,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "tpl-card__label",
                                                    children: tpl.label
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 238,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "tpl-card__desc",
                                                    children: tpl.description
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 239,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "tpl-card__cta",
                                                    children: tpl.chipConfig ? "Configure chips \u2192" : "Select \u2192"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 240,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, tpl.id, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 230,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 228,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                            lineNumber: 215,
                            columnNumber: 15
                        }, this) : /* ─── Capability Summary ─── */ /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "cap-summary",
                            children: [
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "cap-summary__sheen"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 251,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("h3", {
                                    className: "cap-summary__title",
                                    children: "ENGINE CONFIGURATION"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 252,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "cap-summary__divider"
                                }, void 0, false, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 253,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "cap-summary__rows",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "cap-summary__row",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__label",
                                                    children: "Component"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__value",
                                                    children: selectedTemplate === null || selectedTemplate === void 0 ? void 0 : selectedTemplate.assemblyType
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 258,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 256,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "cap-summary__row",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__label",
                                                    children: "Template"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__value",
                                                    children: selectedTemplate === null || selectedTemplate === void 0 ? void 0 : selectedTemplate.label
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 260,
                                            columnNumber: 17
                                        }, this),
                                        chipResult && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "cap-summary__row",
                                            children: [
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__label",
                                                    children: "Module"
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 266,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__value cap-summary__value--mono",
                                                    children: chipResult.moduleName
                                                }, void 0, false, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 265,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 255,
                                    columnNumber: 15
                                }, this),
                                engineChips.length > 0 && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(react_jsx_dev_runtime__rspack_import_0.Fragment, {
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "cap-summary__section-label",
                                            children: "Active Chips"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 274,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                            className: "cap-summary__chips",
                                            children: engineChips.map((c)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                    className: "cap-summary__chip",
                                                    style: {
                                                        '--cc': c.color
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                                                            className: "cap-summary__chip-dot"
                                                        }, void 0, false, {
                                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 25
                                                        }, this),
                                                        c.id,
                                                        " \u2014 ",
                                                        c.label
                                                    ]
                                                }, c.id, true, {
                                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                                    lineNumber: 277,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 275,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true),
                                /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                                    className: "cap-summary__actions",
                                    children: [
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                            type: "button",
                                            className: "cap-summary__btn cap-summary__btn--back",
                                            onClick: handleReset,
                                            children: "\u2190 Back"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 291,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("button", {
                                            type: "button",
                                            className: "cap-summary__btn cap-summary__btn--forge",
                                            onClick: handleForge,
                                            children: "Forge Engine \u25B6"
                                        }, void 0, false, {
                                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                            lineNumber: 294,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                                    lineNumber: 290,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                            lineNumber: 250,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 189,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 177,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)(_components_StatusBar__rspack_import_5.StatusBar, {}, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 303,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("a", {
                className: "home__github",
                href: "https://github.com/SuperChainStage/EasyAssemblies",
                target: "_blank",
                rel: "noreferrer",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("svg", {
                        viewBox: "0 0 24 24",
                        width: "18",
                        height: "18",
                        fill: "currentColor",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("path", {
                            d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                            lineNumber: 313,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 312,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        children: "GitHub"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                        lineNumber: 315,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
                lineNumber: 306,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/routes/page.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
_s(IndexPage, "Ur0s54Mm4eSWOcsLOizolOpKmSA=", false, function() {
    return [
        _modern_js_runtime_router__rspack_import_9.useNavigate
    ];
});
_c = IndexPage;
var _c;
$RefreshReg$(_c, "IndexPage");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/templates/chip-types.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  matchesPreset: () => (matchesPreset),
  resolveConflicts: () => (resolveConflicts)
});
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");
/**
 * Universal chip architecture types.
 *
 * These types power the "pluggable chip" system across all assembly types
 * (Turret, Gate, SSU). A Chip is a code snippet that gets injected into
 * a Move function body at compile time. Presets are curated chip combinations.
 */ // ---------------------------------------------------------------------------
// Chip config field — parameters that a chip exposes to the user
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
/** Resolve conflicts: if `adding` conflicts with any currently enabled chip, return the IDs to disable. */ function resolveConflicts(adding, chips, currentlyEnabled) {
    const chip = chips.find((c)=>c.id === adding);
    if (!chip) return [];
    const toDisable = [];
    // Explicit conflicts
    if (chip.conflictsWith) {
        for (const cid of chip.conflictsWith){
            if (currentlyEnabled.includes(cid)) toDisable.push(cid);
        }
    }
    // Radio group exclusion
    if (chip.selectionMode === 'radio' && chip.radioGroup) {
        for (const other of chips){
            if (other.id !== adding && other.radioGroup === chip.radioGroup && currentlyEnabled.includes(other.id)) {
                toDisable.push(other.id);
            }
        }
    }
    return toDisable;
}
/** Check whether a chip selection matches a preset exactly. */ function matchesPreset(selection, preset) {
    if (selection.length !== preset.chips.length) return false;
    const sorted = [
        ...selection
    ].sort();
    const presetSorted = [
        ...preset.chips
    ].sort();
    return sorted.every((id, i)=>id === presetSorted[i]);
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},
"./src/assets/logo.svg"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  ReactComponent: () => (SvgLogo),
  "default": () => (__rspack_default_export)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);


const SvgLogo = (props)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: 256,
        height: 256,
        viewBox: "0 0 256 256",
        ...props,
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("defs", {
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("linearGradient", {
                    id: "logo_svg__a",
                    x1: "0%",
                    x2: "100%",
                    y1: "0%",
                    y2: "100%",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("stop", {
                            offset: "0%",
                            stopColor: "#14161C"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                            lineNumber: 2,
                            columnNumber: 199
                        }, undefined),
                        /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("stop", {
                            offset: "100%",
                            stopColor: "#08090C"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                            lineNumber: 2,
                            columnNumber: 239
                        }, undefined)
                    ]
                }, void 0, true, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                    lineNumber: 2,
                    columnNumber: 130
                }, undefined)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                lineNumber: 2,
                columnNumber: 124
            }, undefined),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("circle", {
                cx: 128,
                cy: 128,
                r: 128,
                fill: "url(#logo_svg__a)"
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                lineNumber: 2,
                columnNumber: 305
            }, undefined),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("circle", {
                cx: 128,
                cy: 128,
                r: 127,
                fill: "none",
                stroke: "#1C1E26",
                strokeWidth: 2
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                lineNumber: 2,
                columnNumber: 366
            }, undefined),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("g", {
                fill: "#FFF",
                stroke: "#FFF",
                strokeLinejoin: "round",
                strokeWidth: 3,
                transform: "translate(128 128)",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("path", {
                        d: "m0-8 55.43-32L0-72l-55.43 32Z"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                        lineNumber: 2,
                        columnNumber: 546
                    }, undefined),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("path", {
                        d: "m-6.93 4-55.43-32v64l55.43 32Z",
                        opacity: 0.45
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                        lineNumber: 2,
                        columnNumber: 588
                    }, undefined),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("path", {
                        d: "m6.93 4 55.43-32v64L6.93 68Z",
                        opacity: 0.15
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                        lineNumber: 2,
                        columnNumber: 646
                    }, undefined),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("circle", {
                        r: 4.5,
                        stroke: "none",
                        opacity: 0.9
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                        lineNumber: 2,
                        columnNumber: 702
                    }, undefined)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
                lineNumber: 2,
                columnNumber: 447
            }, undefined)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/assets/logo.svg",
        lineNumber: 2,
        columnNumber: 26
    }, undefined);

/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+CiAgPGRlZnM+CiAgICA8IS0tIFVsdHJhLXByZW1pdW0gc2xlZWsgbWluaW1hbGlzdCBiYWNrZ3JvdW5kIGdyYWRpZW50IC0tPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMxNDE2MUMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDgwOTBDIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KCiAgPCEtLSBEZWVwIFNwYWNlIENhbnZhcyBCYWRnZSAoRXhwYW5kZWQgdG8gdG91Y2ggdGhlIGVkZ2VzIGV4YWN0bHksIDAgbWFyZ2luKSAtLT4KICA8Y2lyY2xlIGN4PSIxMjgiIGN5PSIxMjgiIHI9IjEyOCIgZmlsbD0idXJsKCNiZykiIC8+CiAgPGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFDMUUyNiIgc3Ryb2tlLXdpZHRoPSIyIiAvPgoKICA8IS0tIFRoZSBBc3NlbWJseSAnTm9kZScgKE1hZ25ldGljIEV4cGxvZGVkIElzb21ldHJpYyBCb3gpIC0tPgogIDwhLS0gUmVtb3ZlZCB0aGUgZHJvcC1zaGFkb3cgZmlsdGVyIHRvIGVuc3VyZSAxMDAlIGNvbXBhdGliaWxpdHkgYWNyb3NzIGFsbCBQTkcgcmVuZGVyZXJzIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyOCwgMTI4KSIgc3Ryb2tlPSIjRkZGRkZGIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogICAgCiAgICA8IS0tIFRvcCBDYW5vcHkgKEZ1bGwgYnJpZ2h0LCByZXByZXNlbnRpbmcgdGhlIHRvcCBsb2dpYy9hc3NlbWJseSBsYXllcikgLS0+CiAgICA8cGF0aCBkPSJNIDAsLTggTCA1NS40MywtNDAgTCAwLC03MiBMIC01NS40MywtNDAgWiIgZmlsbD0iI0ZGRkZGRiIgb3BhY2l0eT0iMS4wIiAvPgoKICAgIDwhLS0gTGVmdCBXaW5nIChNaWQgdHJhbnNsdWNlbmN5LCBzdHJ1Y3R1cmFsIHdhbGwpIC0tPgogICAgPHBhdGggZD0iTSAtNi45Myw0IEwgLTYyLjM2LC0yOCBMIC02Mi4zNiwzNiBMIC02LjkzLDY4IFoiIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuNDUiIC8+CgogICAgPCEtLSBSaWdodCBCYXNlIChMb3dlc3QgdHJhbnNsdWNlbmN5LCBmb3VuZGF0aW9uKSAtLT4KICAgIDxwYXRoIGQ9Ik0gNi45Myw0IEwgNjIuMzYsLTI4IEwgNjIuMzYsMzYgTCA2LjkzLDY4IFoiIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuMTUiIC8+CgogICAgPCEtLSBUaGUgTWFnbmV0aWMgQ29yZSAvIFByb3RvY29sIENoaXAgLS0+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iNC41IiBmaWxsPSIjRkZGRkZGIiBzdHJva2U9Im5vbmUiIG9wYWNpdHk9IjAuOSIgLz4KICA8L2c+Cjwvc3ZnPgo=");


},

}]);
//# sourceMappingURL=page.js.map