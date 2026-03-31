"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["src_components_Engine_tsx-src_components_StatusBar_css"], {
"./src/components/Engine.css"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
// extracted by css-extract-rspack-plugin

    if(true) {
      (function() {
        var localsJsonString = undefined;
        // 1774984877883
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
"./src/components/Engine.tsx"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Engine: () => (Engine),
  chipColor: () => (chipColor)
});
/* import */ var react_jsx_dev_runtime__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/jsx-dev-runtime.js");
/* import */ var react__rspack_import_1 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_1);
/* import */ var _Engine_css__rspack_import_2 = __webpack_require__("./src/components/Engine.css");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");

var _s = $RefreshSig$();


/* Deterministic pseudo-random for stable particle positions */ function seeded(a, b) {
    return (Math.sin(a * 127.1 + b * 311.7) * 43758.5453 % 1 + 1) % 1;
}
const CATEGORY_COLORS = {
    exclude: '#FF4757',
    access: '#00F5D4',
    weight: '#00BBF9',
    payment: '#FEE440',
    revenue: '#9B5DE5',
    item: '#F15BB5',
    config: '#8AC4FF',
    pricing: '#00F5D4',
    stock: '#00BBF9',
    swap: '#F15BB5',
    airdrop: '#FEE440'
};
function chipColor(category) {
    return CATEGORY_COLORS[category] ?? '#778CA3';
}
/* Converge particle config — 32 particles from edges */ const CONVERGE_COUNT = 32;
const convergeParticles = Array.from({
    length: CONVERGE_COUNT
}, (_, i)=>{
    const angle = 360 / CONVERGE_COUNT * i + seeded(i, 13) * 8;
    const dist = 1.0 + seeded(i, 99) * 0.5;
    const delay = seeded(i, 42) * 1.0;
    const dur = 0.7 + seeded(i, 77) * 0.6;
    const brightness = 0.6 + seeded(i, 33) * 0.4;
    const size = 2 + seeded(i, 55) * 3;
    return {
        angle,
        dist,
        delay,
        dur,
        brightness,
        size
    };
});
/* Per-chip trailing particles — REMOVED, chips are now embedded in ring */ /* Victory burst config — radial particles on forge complete */ const BURST_COUNT = 24;
const burstParticles = Array.from({
    length: BURST_COUNT
}, (_, i)=>{
    const angle = 360 / BURST_COUNT * i + seeded(i, 17) * 10;
    const delay = seeded(i, 31) * 0.3;
    const dur = 0.8 + seeded(i, 61) * 0.8;
    const dist = 0.5 + seeded(i, 73) * 0.5;
    return {
        angle,
        delay,
        dur,
        dist
    };
});
function Engine(param) {
    let { state, chips = [], size = 380, className = '' } = param;
    _s();
    const slotCount = Math.max(chips.length, 6);
    const maxSlots = Math.min(slotCount, 8);
    const slots = (0,react__rspack_import_1.useMemo)(()=>{
        const arr = [];
        for(let i = 0; i < maxSlots; i++){
            arr.push({
                angle: 360 / maxSlots * i - 90,
                chip: chips[i]
            });
        }
        return arr;
    }, [
        chips,
        maxSlots
    ]);
    const orbitCount = state === 'forging' ? 14 : state === 'armed' ? 8 : 6;
    const orbitDuration = state === 'forging' ? 1.5 : state === 'armed' ? 4 : 6;
    const driftParticles = (0,react__rspack_import_1.useMemo)(()=>{
        if (state === 'idle') return [];
        const out = [];
        chips.forEach((chip, ci)=>{
            const count = state === 'forging' ? 6 : 4;
            const angle = 360 / maxSlots * ci - 90;
            for(let j = 0; j < count; j++){
                out.push({
                    key: `${chip.id}-${j}`,
                    angle,
                    color: chip.color,
                    dx: (seeded(ci, j * 2) - 0.5) * 60,
                    dy: (seeded(ci, j * 2 + 1) - 0.5) * 60,
                    delay: seeded(ci + 10, j) * 2,
                    dur: 1.2 + seeded(ci, j + 50) * 1.2
                });
            }
        });
        return out;
    }, [
        chips,
        state,
        maxSlots
    ]);
    const stateLabel = {
        idle: 'IDLE',
        armed: 'READY',
        forging: 'FORGING',
        done: 'FORGED',
        error: 'ERROR'
    };
    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
        className: `engine engine--${state} ${className}`,
        style: {
            '--engine-size': `${size}px`
        },
        children: [
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__converge-layer",
                "aria-hidden": "true",
                children: convergeParticles.map((p, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "engine__converge-dot",
                        style: {
                            '--cvg-angle': `${p.angle}deg`,
                            '--cvg-dist': `${p.dist}`,
                            '--cvg-delay': `${p.delay}s`,
                            '--cvg-dur': `${p.dur}s`,
                            '--cvg-bright': `${p.brightness}`,
                            '--cvg-size': `${p.size}px`
                        }
                    }, `cvg-${i}`, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__ambient"
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__ring engine__ring--outer",
                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                    className: "engine__ticks"
                }, void 0, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__ring engine__ring--mid",
                children: Array.from({
                    length: orbitCount
                }, (_, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "engine__orbit-dot",
                        style: {
                            '--orb-delay': `${i / orbitCount * orbitDuration}s`,
                            '--orb-dur': `${orbitDuration}s`
                        }
                    }, `orb-${i}`, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__ring engine__ring--inner"
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__slots",
                children: slots.map((param, i)=>{
                    let { angle, chip } = param;
                    return /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: `engine__slot ${chip ? 'engine__slot--filled' : ''}`,
                        style: {
                            '--slot-angle': `${angle}deg`,
                            '--chip-color': (chip === null || chip === void 0 ? void 0 : chip.color) ?? 'transparent'
                        },
                        title: chip === null || chip === void 0 ? void 0 : chip.label,
                        children: chip && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                            className: "engine__slot-glow"
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                            lineNumber: 160,
                            columnNumber: 22
                        }, this)
                    }, `slot-${i}`, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 151,
                        columnNumber: 11
                    }, this);
                })
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            state === 'done' && /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__burst-layer",
                "aria-hidden": "true",
                children: burstParticles.map((p, i)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                        className: "engine__burst-dot",
                        style: {
                            '--burst-angle': `${p.angle}deg`,
                            '--burst-delay': `${p.delay}s`,
                            '--burst-dur': `${p.dur}s`,
                            '--burst-dist': `${p.dist}`
                        }
                    }, `burst-${i}`, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 169,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 167,
                columnNumber: 9
            }, this),
            driftParticles.map((p)=>/*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                    className: "engine__drift",
                    style: {
                        '--da': `${p.angle}deg`,
                        '--dc': p.color,
                        '--dx': `${p.dx}px`,
                        '--dy': `${p.dy}px`,
                        '--dd': `${p.delay}s`,
                        '--ddur': `${p.dur}s`
                    }
                }, p.key, false, {
                    fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                    lineNumber: 185,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__core",
                children: [
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "engine__core-pulse"
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                        className: "engine__core-inner",
                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("span", {
                            className: "engine__core-label",
                            children: stateLabel[state]
                        }, void 0, false, {
                            fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                            lineNumber: 203,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0,react_jsx_dev_runtime__rspack_import_0.jsxDEV)("div", {
                className: "engine__scanner"
            }, void 0, false, {
                fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "/Users/kevin/kevin4077/eve-hackathon/EasyAssemblies/src/components/Engine.tsx",
        lineNumber: 101,
        columnNumber: 5
    }, this);
}
_s(Engine, "8RQ0ca26HLaqgxnQXsV/ZnHgLn8=");
_c = Engine;
var _c;
$RefreshReg$(_c, "Engine");

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=src_components_Engine_tsx-src_components_StatusBar_css.js.map