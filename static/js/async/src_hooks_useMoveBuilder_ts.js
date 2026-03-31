"use strict";
(globalThis["rspackChunkeasy_assemblies"] = globalThis["rspackChunkeasy_assemblies"] || []).push([["src_hooks_useMoveBuilder_ts"], {
"./src/hooks/useMoveBuilder.ts"(module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  useMoveBuilder: () => (useMoveBuilder)
});
/* import */ var _mysten_dapp_kit__rspack_import_3 = __webpack_require__("./node_modules/.pnpm/@mysten+dapp-kit@1.0.4_@mysten+sui@2.13.0_typescript@5.7.3__@tanstack+react-query@5.95._0c718cd7797ee153410553553a8854de/node_modules/@mysten/dapp-kit/dist/index.mjs");
/* import */ var react__rspack_import_0 = __webpack_require__("./node_modules/.pnpm/react@19.2.4/node_modules/react/index.js");
/* import */ var react__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(react__rspack_import_0);
/* import */ var _mysten_sui_transactions__rspack_import_5 = __webpack_require__("./node_modules/.pnpm/@mysten+sui@2.13.0_typescript@5.7.3/node_modules/@mysten/sui/dist/transactions/Transaction.mjs");
/* import */ var _mysten_sui_utils__rspack_import_6 = __webpack_require__("./node_modules/.pnpm/@mysten+utils@0.3.1/node_modules/@mysten/utils/dist/b64.mjs");
/* import */ var _config_constants__rspack_import_1 = __webpack_require__("./src/config/constants.ts");
/* import */ var _config_dapp_kit__rspack_import_2 = __webpack_require__("./src/config/dapp-kit.ts");
/* import */ var _zktx_io_sui_move_builder_lite__rspack_import_4 = __webpack_require__("./node_modules/.pnpm/@zktx.io+sui-move-builder@0.2.8/node_modules/@zktx.io/sui-move-builder/dist/lite/index.js");
/* provided dependency */ var $ReactRefreshRuntime$ = __webpack_require__("./node_modules/.pnpm/@rspack+plugin-react-refresh@1.6.1_react-refresh@0.18.0/node_modules/@rspack/plugin-react-refresh/client/reactRefresh.js");







const MAX_LOG_LINES = 300;
const UNSUPPORTED_CHARACTER_TRANSFER_CHECK = /let is_character =[\s\S]*?assert!\(!is_character, ECharacterTransfer\);/;
const COMPATIBLE_CHARACTER_TRANSFER_CHECK = [
    'let is_character = false;',
    '    assert!(!is_character, ECharacterTransfer);'
].join('\n');
const DEFAULT_TRIBE_ID = 100;
const DEFAULT_EXPIRY_MS = 3600000;
const DEFAULT_PRICE_MIST = 100000000;
const DEFAULT_BOUNTY_TYPE_ID = 1001;
const WORLD_DEPENDENCY_LINE_PATTERN = /^\s*world\s*=\s*\{(?=.*git\s*=\s*"https:\/\/github\.com\/evefrontier\/world-contracts\.git")(?=.*subdir\s*=\s*"contracts\/world")(?=.*rev\s*=\s*"[^"]+").*\}\s*$/m;
function moveTomlDeclaresWorldDependency(moveToml) {
    return typeof moveToml === 'string' && /^\s*world\s*=\s*\{.*\}\s*$/m.test(moveToml);
}
function isSectionHeader(line) {
    return /^\[[^\]]+\]$/.test(line.trim());
}
function rewriteMoveTomlForTargetWorldDependency(moveToml, sourceVersionTag) {
    if (!WORLD_DEPENDENCY_LINE_PATTERN.test(moveToml)) {
        return moveToml;
    }
    return moveToml.replace(WORLD_DEPENDENCY_LINE_PATTERN, `world = { git = "${_config_constants__rspack_import_1.WORLD_CONTRACTS_GIT_URL}", subdir = "${_config_constants__rspack_import_1.WORLD_CONTRACTS_SUBDIRECTORY}", rev = "${sourceVersionTag}" }`);
}
function rewriteMoveTomlForLocalWorldDependency(moveToml, worldPackageId) {
    const lines = moveToml.split('\n');
    const result = [];
    let inAddresses = false;
    let inDependencies = false;
    let sawAddresses = false;
    let sawDependencies = false;
    let worldAddressSet = false;
    let worldDependencySet = false;
    for (const line of lines){
        const trimmed = line.trim();
        if (isSectionHeader(trimmed)) {
            if (inAddresses && !worldAddressSet) {
                result.push(`world = "${worldPackageId}"`);
                worldAddressSet = true;
            }
            if (inDependencies && !worldDependencySet) {
                result.push('world = { local = "deps/world" }');
                worldDependencySet = true;
            }
            inAddresses = /^\[addresses\]$/i.test(trimmed);
            inDependencies = /^\[dependencies\]$/i.test(trimmed);
            sawAddresses || (sawAddresses = inAddresses);
            sawDependencies || (sawDependencies = inDependencies);
            result.push(line);
            continue;
        }
        if (inAddresses && /^\s*world\s*=\s*"[^"]*"\s*$/.test(line)) {
            result.push(`world = "${worldPackageId}"`);
            worldAddressSet = true;
            continue;
        }
        if (inDependencies && /^\s*world\s*=\s*\{.*\}\s*$/.test(line)) {
            result.push('world = { local = "deps/world" }');
            worldDependencySet = true;
            continue;
        }
        result.push(line);
    }
    if (inAddresses && !worldAddressSet) {
        result.push(`world = "${worldPackageId}"`);
        worldAddressSet = true;
    }
    if (inDependencies && !worldDependencySet) {
        result.push('world = { local = "deps/world" }');
        worldDependencySet = true;
    }
    if (!sawAddresses) {
        if (result.length > 0 && result[result.length - 1] !== '') {
            result.push('');
        }
        result.push('[addresses]');
        result.push(`world = "${worldPackageId}"`);
    }
    if (!sawDependencies) {
        if (result.length > 0 && result[result.length - 1] !== '') {
            result.push('');
        }
        result.push('[dependencies]');
        result.push('world = { local = "deps/world" }');
    }
    return result.join('\n');
}
function createWorldDepMoveToml(worldPackageId) {
    return [
        '[package]',
        'name = "world"',
        'edition = "2024.beta"',
        `published-at = "${worldPackageId}"`,
        '',
        '[addresses]',
        `world = "${worldPackageId}"`,
        ''
    ].join('\n');
}
function extractWorldFilesFromResolvedDependencies(resolved, worldPackageId) {
    try {
        const dependencyPackages = JSON.parse(resolved.dependencies);
        if (!Array.isArray(dependencyPackages)) {
            return {};
        }
        for (const snapshot of dependencyPackages){
            var _snapshot_name;
            if (((_snapshot_name = snapshot.name) === null || _snapshot_name === void 0 ? void 0 : _snapshot_name.toLowerCase()) !== 'world' || snapshot.files === undefined) {
                continue;
            }
            const worldFiles = {};
            const packagePrefix = `dependencies/${snapshot.name}/`;
            for (const [filePath, content] of Object.entries(snapshot.files)){
                if (!filePath.startsWith(packagePrefix)) {
                    continue;
                }
                const relativePath = filePath.slice(packagePrefix.length);
                if (/^tests\//i.test(relativePath)) {
                    continue;
                }
                if (relativePath === 'Move.toml') {
                    worldFiles['deps/world/Move.toml'] = createWorldDepMoveToml(worldPackageId);
                    continue;
                }
                worldFiles[`deps/world/${relativePath}`] = content;
            }
            if (!('deps/world/Move.toml' in worldFiles)) {
                worldFiles['deps/world/Move.toml'] = createWorldDepMoveToml(worldPackageId);
            }
            return worldFiles;
        }
    } catch  {
        return {};
    }
    return {};
}
function createLocalWorldBuildFiles(rootFiles, worldFiles, worldPackageId) {
    const files = {
        'Move.toml': rewriteMoveTomlForLocalWorldDependency(rootFiles['Move.toml'] ?? '', worldPackageId)
    };
    for (const [filePath, content] of Object.entries(rootFiles)){
        if (filePath === 'Move.toml' || filePath.startsWith('deps/world/')) {
            continue;
        }
        files[filePath] = content;
    }
    for (const [filePath, content] of Object.entries(worldFiles)){
        files[filePath] = content;
    }
    return files;
}
function hasCompilableRootFiles(files) {
    return typeof files['Move.toml'] === 'string' && Object.keys(files).some((path)=>path !== 'Move.toml' && path.endsWith('.move'));
}
function createDependencyResolutionCacheKey(targetId, files) {
    const manifestFiles = Object.fromEntries(Object.entries(files).filter((param)=>{
        let [path] = param;
        return path === 'Move.toml' || path === 'Move.lock' || path === 'Published.toml' || /^Move\.[^.]+\.toml$/i.test(path);
    }).sort((param, param1)=>{
        let [a] = param, [b] = param1;
        return a.localeCompare(b);
    }));
    return JSON.stringify({
        targetId,
        manifestFiles
    });
}
function createWorldOnlyFileMap(localWorldFiles) {
    const files = {};
    for (const [filePath, content] of Object.entries(localWorldFiles)){
        if (!filePath.startsWith('deps/world/')) {
            continue;
        }
        files[filePath.replace('deps/world/', '')] = content;
    }
    return files;
}
function selectExtensionModules(modules, worldModuleSet, expectedRootModuleCount) {
    if (worldModuleSet !== null) {
        const filtered = modules.filter((module)=>!worldModuleSet.has(module));
        if (filtered.length > 0) {
            return {
                modules: filtered,
                usedFallback: false
            };
        }
    }
    if (expectedRootModuleCount > 0 && modules.length > expectedRootModuleCount) {
        return {
            modules: modules.slice(-expectedRootModuleCount),
            usedFallback: true
        };
    }
    return {
        modules,
        usedFallback: false
    };
}
function normalizePublishedDependencies(dependencies, worldPackageReference) {
    const dependencyLinkPackageId = worldPackageReference.originalId;
    const normalizedDependencies = (dependencies ?? []).map((dependency)=>{
        if (dependency === worldPackageReference.originalId || dependency === worldPackageReference.publishedAt) {
            return dependencyLinkPackageId;
        }
        return dependency;
    });
    if (!normalizedDependencies.includes(dependencyLinkPackageId)) {
        normalizedDependencies.push(dependencyLinkPackageId);
    }
    return Array.from(new Set(normalizedDependencies));
}
function sanitizeDependencySnapshot(snapshot) {
    if (!snapshot.name || snapshot.name.toLowerCase() !== 'world' || !snapshot.files) {
        return false;
    }
    const packagePrefix = `dependencies/${snapshot.name}/`;
    let changed = false;
    for (const [filePath, content] of Object.entries(snapshot.files)){
        if (!filePath.startsWith(packagePrefix)) {
            continue;
        }
        const relativePath = filePath.slice(packagePrefix.length);
        if (/^tests\//i.test(relativePath)) {
            delete snapshot.files[filePath];
            changed = true;
            continue;
        }
        if (/access_control\.move$/i.test(relativePath) && UNSUPPORTED_CHARACTER_TRANSFER_CHECK.test(content)) {
            snapshot.files[filePath] = content.replace(UNSUPPORTED_CHARACTER_TRANSFER_CHECK, COMPATIBLE_CHARACTER_TRANSFER_CHECK);
            changed = true;
        }
    }
    return changed;
}
function sanitizeResolvedDependencies(resolved, compilerVersion) {
    if (compilerVersion !== '1.63.3') {
        return {
            resolved,
            changed: false
        };
    }
    let changed = false;
    const sanitizeJsonArray = (value)=>{
        try {
            const parsed = JSON.parse(value);
            if (!Array.isArray(parsed)) {
                return value;
            }
            let localChanged = false;
            for (const snapshot of parsed){
                if (sanitizeDependencySnapshot(snapshot)) {
                    localChanged = true;
                }
            }
            if (!localChanged) {
                return value;
            }
            changed = true;
            return JSON.stringify(parsed);
        } catch  {
            return value;
        }
    };
    const nextResolved = {
        ...resolved,
        dependencies: sanitizeJsonArray(resolved.dependencies),
        lockfileDependencies: sanitizeJsonArray(resolved.lockfileDependencies)
    };
    return {
        resolved: nextResolved,
        changed
    };
}
function isRecord(value) {
    return typeof value === 'object' && value !== null;
}
function defaultGateEnabledChips(templateId) {
    switch(templateId){
        case 'gate_tribe_permit':
            return [
                'A1',
                'C1'
            ];
        case 'gate_toll':
            return [
                'P1',
                'R1',
                'C1'
            ];
        case 'gate_bounty':
            return [
                'I1',
                'C1'
            ];
        case 'gate_open_permit':
            return [
                'C1'
            ];
        case 'gate_multi_rule':
            return [
                'A1',
                'P1',
                'R1',
                'C1'
            ];
        default:
            return [];
    }
}
function resolveEnabledChips(templateId, rawConfig) {
    const enabled = Array.isArray(rawConfig === null || rawConfig === void 0 ? void 0 : rawConfig.enabledChips) ? rawConfig.enabledChips.filter((value)=>typeof value === 'string') : defaultGateEnabledChips(templateId);
    return new Set(enabled);
}
function resolveChipConfigs(rawConfig) {
    if (!isRecord(rawConfig === null || rawConfig === void 0 ? void 0 : rawConfig.chipConfigs)) {
        return {};
    }
    const chipConfigs = {};
    for (const [chipId, value] of Object.entries(rawConfig.chipConfigs)){
        if (isRecord(value)) {
            chipConfigs[chipId] = value;
        }
    }
    return chipConfigs;
}
function readNumericConfig(rawConfig, chipConfigs, chipId, key, fallback) {
    let allowZero = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false;
    var _chipConfigs_chipId;
    const rawValue = ((_chipConfigs_chipId = chipConfigs[chipId]) === null || _chipConfigs_chipId === void 0 ? void 0 : _chipConfigs_chipId[key]) ?? (rawConfig === null || rawConfig === void 0 ? void 0 : rawConfig[key]);
    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed)) {
        return fallback;
    }
    if (allowZero ? parsed >= 0 : parsed > 0) {
        return Math.trunc(parsed);
    }
    return fallback;
}
function readStringConfig(rawConfig, chipConfigs, chipId, key) {
    let fallback = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : '';
    var _chipConfigs_chipId;
    const rawValue = ((_chipConfigs_chipId = chipConfigs[chipId]) === null || _chipConfigs_chipId === void 0 ? void 0 : _chipConfigs_chipId[key]) ?? (rawConfig === null || rawConfig === void 0 ? void 0 : rawConfig[key]);
    return typeof rawValue === 'string' ? rawValue.trim() : fallback;
}
function resolveGateDeployPlan(templateId, rawConfig) {
    if (templateId !== 'gate_tribe_permit' && templateId !== 'gate_toll' && templateId !== 'gate_bounty' && templateId !== 'gate_open_permit' && templateId !== 'gate_multi_rule') {
        return null;
    }
    const enabledChips = resolveEnabledChips(templateId, rawConfig);
    const chipConfigs = resolveChipConfigs(rawConfig);
    const expiryDurationMs = readNumericConfig(rawConfig, chipConfigs, 'C1', 'expiryDurationMs', DEFAULT_EXPIRY_MS);
    const tribeId = readNumericConfig(rawConfig, chipConfigs, 'A1', 'tribeId', DEFAULT_TRIBE_ID);
    const price = readNumericConfig(rawConfig, chipConfigs, 'P1', 'price', DEFAULT_PRICE_MIST, true);
    const ownerAddress = readStringConfig(rawConfig, chipConfigs, 'R1', 'ownerAddress');
    const bountyTypeId = readNumericConfig(rawConfig, chipConfigs, 'I1', 'bountyTypeId', DEFAULT_BOUNTY_TYPE_ID, true);
    switch(templateId){
        case 'gate_tribe_permit':
            return enabledChips.has('A1') ? {
                templateId,
                rules: [
                    {
                        kind: 'tribe',
                        module: 'tribe_permit',
                        tribeId,
                        expiryDurationMs
                    }
                ]
            } : null;
        case 'gate_toll':
            return enabledChips.has('P1') ? {
                templateId,
                rules: [
                    {
                        kind: 'toll',
                        module: 'toll_gate',
                        price,
                        ownerAddress,
                        expiryDurationMs
                    }
                ]
            } : null;
        case 'gate_bounty':
            return {
                templateId,
                rules: [
                    {
                        kind: 'bounty',
                        module: 'bounty_gate',
                        bountyTypeId: enabledChips.has('I1') ? bountyTypeId : 0,
                        expiryDurationMs
                    }
                ]
            };
        case 'gate_open_permit':
            return null;
        case 'gate_multi_rule':
            {
                const rules = [];
                if (enabledChips.has('A1')) {
                    rules.push({
                        kind: 'tribe',
                        module: 'multi_rule',
                        tribeId
                    });
                }
                if (enabledChips.has('P1')) {
                    rules.push({
                        kind: 'toll',
                        module: 'multi_rule',
                        price,
                        ownerAddress
                    });
                }
                return rules.length > 0 ? {
                    templateId,
                    rules
                } : null;
            }
        default:
            return null;
    }
}
// ---------------------------------------------------------------------------
// SSU deploy plan resolver
// ---------------------------------------------------------------------------
function resolveSSUDeployPlan(templateId, rawConfig) {
    if (templateId !== 'ssu_vending_machine' && templateId !== 'ssu_item_swap' && templateId !== 'ssu_airdrop_hub' && templateId !== 'ssu_gated_locker' && templateId !== 'ssu_open_storage') {
        return null;
    }
    // No post-deploy rules for these templates
    if (templateId === 'ssu_gated_locker' || templateId === 'ssu_open_storage') {
        return null;
    }
    const enabledChips = resolveEnabledChips(templateId, rawConfig);
    const chipConfigs = resolveChipConfigs(rawConfig);
    const rules = [];
    switch(templateId){
        case 'ssu_vending_machine':
            {
                const pricePerUnit = readNumericConfig(rawConfig, chipConfigs, 'V1', 'pricePerUnit', DEFAULT_PRICE_MIST, true);
                const ownerAddress = readStringConfig(rawConfig, chipConfigs, 'R1', 'ownerAddress');
                if (enabledChips.has('S2')) {
                    rules.push({
                        kind: 'vending_s2',
                        moveModule: 'vending',
                        ownerAddress
                    });
                } else {
                    rules.push({
                        kind: 'vending_s1',
                        moveModule: 'vending',
                        pricePerUnit,
                        ownerAddress
                    });
                }
                break;
            }
        case 'ssu_item_swap':
            {
                const inputTypeId = readNumericConfig(rawConfig, chipConfigs, 'W1', 'inputTypeId', 1001, true);
                const outputTypeId = readNumericConfig(rawConfig, chipConfigs, 'W1', 'outputTypeId', 1002, true);
                const ratioNum = readNumericConfig(rawConfig, chipConfigs, 'W1', 'ratioNum', 1);
                const ratioDen = readNumericConfig(rawConfig, chipConfigs, 'W1', 'ratioDen', 1);
                rules.push({
                    kind: 'swap',
                    moveModule: 'swap',
                    inputTypeId,
                    outputTypeId,
                    ratioNum,
                    ratioDen
                });
                break;
            }
        case 'ssu_airdrop_hub':
            {
                const itemTypeId = readNumericConfig(rawConfig, chipConfigs, 'D1', 'itemTypeId', 1001, true);
                const quantity = readNumericConfig(rawConfig, chipConfigs, 'D1', 'quantity', 1);
                rules.push({
                    kind: 'airdrop',
                    moveModule: 'airdrop',
                    itemTypeId,
                    quantity
                });
                break;
            }
    }
    return rules.length > 0 ? {
        templateId,
        rules
    } : null;
}
// ---------------------------------------------------------------------------
// Unified deploy plan resolver
// ---------------------------------------------------------------------------
function resolveDeployPlan(templateId, rawConfig) {
    // Gate templates
    const gatePlan = resolveGateDeployPlan(templateId, rawConfig);
    if (gatePlan) return {
        component: 'gate',
        gate: gatePlan
    };
    // SSU templates
    const ssuPlan = resolveSSUDeployPlan(templateId, rawConfig);
    if (ssuPlan) return {
        component: 'storage_unit',
        ssu: ssuPlan
    };
    // Turret templates
    if (templateId === null || templateId === void 0 ? void 0 : templateId.startsWith('turret_')) {
        return {
            component: 'turret',
            templateId
        };
    }
    // SSU templates with no rules (gated locker, open storage)
    if (templateId === null || templateId === void 0 ? void 0 : templateId.startsWith('ssu_')) {
        return null;
    }
    return null;
}
function findChangedObjectIdByType(objectChanges, objectType) {
    const match = objectChanges.find((change)=>{
        return 'objectId' in change && 'objectType' in change && change.objectType === objectType;
    });
    return match !== undefined && 'objectId' in match ? match.objectId : undefined;
}
function coerceNumber(value) {
    if (typeof value === 'number' && Number.isFinite(value)) {
        return value;
    }
    if (typeof value === 'string' && /^\d+$/.test(value)) {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
}
function extractMoveStructFields(value) {
    if (typeof value !== 'object' || value === null) {
        return null;
    }
    if ('fields' in value && typeof value.fields === 'object' && value.fields !== null) {
        return value.fields;
    }
    return value;
}
function useMoveBuilder(files, options) {
    const [busy, setBusy] = (0,react__rspack_import_0.useState)(false);
    const [logs, setLogs] = (0,react__rspack_import_0.useState)([]);
    const [buildOk, setBuildOk] = (0,react__rspack_import_0.useState)(null);
    const [compiled, setCompiled] = (0,react__rspack_import_0.useState)(null);
    const [packageId, setPackageId] = (0,react__rspack_import_0.useState)('');
    const [txDigest, setTxDigest] = (0,react__rspack_import_0.useState)('');
    const [isPublishing, setIsPublishing] = (0,react__rspack_import_0.useState)(false);
    const [postDeployConfig, setPostDeployConfig] = (0,react__rspack_import_0.useState)({
        status: 'idle'
    });
    const compilerRef = (0,react__rspack_import_0.useRef)(null);
    const versionRef = (0,react__rspack_import_0.useRef)(null);
    const previousTargetRef = (0,react__rspack_import_0.useRef)(null);
    const dependencyCacheRef = (0,react__rspack_import_0.useRef)(new Map());
    const dependencyResolvePromiseRef = (0,react__rspack_import_0.useRef)(new Map());
    const account = (0,_mysten_dapp_kit__rspack_import_3.useCurrentAccount)();
    const suiClient = (0,_mysten_dapp_kit__rspack_import_3.useSuiClient)();
    const { mutateAsync: signAndExecuteTransaction } = (0,_mysten_dapp_kit__rspack_import_3.useSignAndExecuteTransaction)();
    const { targetId, environmentLabel, compileNetwork, walletChain, worldPackageReference } = (0,_config_dapp_kit__rspack_import_2.useNetworkVariables)();
    const deployPlan = resolveDeployPlan(options === null || options === void 0 ? void 0 : options.templateId, options === null || options === void 0 ? void 0 : options.config);
    const addLog = (0,react__rspack_import_0.useCallback)((msg)=>{
        const ts = new Date().toLocaleTimeString();
        setLogs((prev)=>{
            const next = [
                ...prev,
                `[${ts}] ${msg}`
            ];
            return next.length > MAX_LOG_LINES ? next.slice(next.length - MAX_LOG_LINES) : next;
        });
    }, []);
    const ensureCompilerVersion = (0,react__rspack_import_0.useCallback)(async ()=>{
        try {
            if (!compilerRef.current) {
                compilerRef.current = (0,_zktx_io_sui_move_builder_lite__rspack_import_4.initMoveCompiler)();
            }
            await compilerRef.current;
        } catch (error) {
            compilerRef.current = null;
            throw error;
        }
        const compilerVersion = versionRef.current ?? await (0,_zktx_io_sui_move_builder_lite__rspack_import_4.getSuiMoveVersion)();
        versionRef.current = compilerVersion;
        return compilerVersion;
    }, []);
    const prepareFilesForTarget = (0,react__rspack_import_0.useCallback)((inputFiles)=>{
        const moveToml = inputFiles['Move.toml'] ?? '';
        const targetMoveToml = rewriteMoveTomlForTargetWorldDependency(moveToml, worldPackageReference.sourceVersionTag);
        return targetMoveToml === moveToml ? inputFiles : {
            ...inputFiles,
            'Move.toml': targetMoveToml
        };
    }, [
        worldPackageReference.sourceVersionTag
    ]);
    const resolveBuildDependencies = (0,react__rspack_import_0.useCallback)(async (preparedFiles, compilerVersion)=>{
        const cacheKey = createDependencyResolutionCacheKey(targetId, preparedFiles);
        const cached = dependencyCacheRef.current.get(cacheKey);
        if (cached) {
            return {
                entry: cached,
                fromCache: true
            };
        }
        let pending = dependencyResolvePromiseRef.current.get(cacheKey);
        if (!pending) {
            pending = (async ()=>{
                const resolved = await (0,_zktx_io_sui_move_builder_lite__rspack_import_4.resolveDependencies)({
                    files: preparedFiles,
                    ansiColor: true,
                    network: compileNetwork
                });
                const sanitized = sanitizeResolvedDependencies(resolved, compilerVersion);
                const entry = {
                    resolved: sanitized.resolved,
                    worldFiles: moveTomlDeclaresWorldDependency(preparedFiles['Move.toml']) ? extractWorldFilesFromResolvedDependencies(sanitized.resolved, worldPackageReference.originalId) : {},
                    sanitizedChanged: sanitized.changed
                };
                dependencyCacheRef.current.set(cacheKey, entry);
                return entry;
            })().finally(()=>{
                dependencyResolvePromiseRef.current.delete(cacheKey);
            });
            dependencyResolvePromiseRef.current.set(cacheKey, pending);
        }
        return {
            entry: await pending,
            fromCache: false
        };
    }, [
        compileNetwork,
        targetId,
        worldPackageReference.originalId
    ]);
    (0,react__rspack_import_0.useEffect)(()=>{
        let canceled = false;
        (async ()=>{
            try {
                const v = await ensureCompilerVersion();
                if (canceled) return;
                const ts = new Date().toLocaleTimeString();
                setLogs((prev)=>[
                        ...prev,
                        `[${ts}] \u{1F4CC} Compiler ready \u{2014} ${v}`
                    ]);
            } catch  {
                return;
            }
        })();
        return ()=>{
            canceled = true;
        };
    }, [
        ensureCompilerVersion
    ]);
    (0,react__rspack_import_0.useEffect)(()=>{
        if (!hasCompilableRootFiles(files)) {
            return;
        }
        const preparedFiles = prepareFilesForTarget(files);
        const cacheKey = createDependencyResolutionCacheKey(targetId, preparedFiles);
        if (dependencyCacheRef.current.has(cacheKey) || dependencyResolvePromiseRef.current.has(cacheKey)) {
            return;
        }
        let canceled = false;
        void (async ()=>{
            try {
                const compilerVersion = await ensureCompilerVersion();
                await resolveBuildDependencies(preparedFiles, compilerVersion);
            } catch  {
                if (canceled) return;
            // Ignore warm-up failures; build will surface the actionable error.
            }
        })();
        return ()=>{
            canceled = true;
        };
    }, [
        files,
        targetId,
        ensureCompilerVersion,
        prepareFilesForTarget,
        resolveBuildDependencies
    ]);
    (0,react__rspack_import_0.useEffect)(()=>{
        if (previousTargetRef.current !== null && previousTargetRef.current !== targetId) {
            const ts = new Date().toLocaleTimeString();
            setLogs((prev)=>[
                    ...prev,
                    `[${ts}] \u{1F3AF} Target changed to ${environmentLabel} (${targetId}); rebuild required`
                ]);
            setBuildOk(null);
            setCompiled(null);
            setPackageId('');
            setTxDigest('');
            setPostDeployConfig({
                status: 'idle'
            });
        }
        previousTargetRef.current = targetId;
    }, [
        environmentLabel,
        targetId
    ]);
    const verifyGatePostDeployConfig = (0,react__rspack_import_0.useCallback)(async (input)=>{
        setPostDeployConfig((prev)=>({
                ...prev,
                status: 'verifying',
                error: undefined
            }));
        addLog("\uD83D\uDD0E Reading back on-chain gate config\u2026");
        try {
            const dynamicFields = await suiClient.getDynamicFields({
                parentId: input.extensionConfigId
            });
            const objectIdByFieldType = new Map(dynamicFields.data.map((field)=>[
                    field.name.type,
                    field.objectId
                ]));
            const readFieldValue = async (fieldType)=>{
                var _response_data;
                const fieldObjectId = objectIdByFieldType.get(fieldType);
                if (!fieldObjectId) {
                    return null;
                }
                const response = await suiClient.getObject({
                    id: fieldObjectId,
                    options: {
                        showContent: true
                    }
                });
                const content = (_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.content;
                if ((content === null || content === void 0 ? void 0 : content.dataType) !== 'moveObject') {
                    return null;
                }
                const dynamicField = extractMoveStructFields(content.fields);
                if (dynamicField === null) {
                    return null;
                }
                return extractMoveStructFields(dynamicField.value);
            };
            const rows = [];
            for (const rule of input.requestedPlan.rules){
                switch(rule.kind){
                    case 'tribe':
                        {
                            const tribeValue = await readFieldValue(`${input.packageId}::${rule.module}::TribeConfigKey`);
                            rows.push({
                                label: 'Tribe',
                                value: String(coerceNumber(tribeValue === null || tribeValue === void 0 ? void 0 : tribeValue.tribe) ?? '-')
                            });
                            if (rule.expiryDurationMs !== undefined) {
                                rows.push({
                                    label: 'Permit Ms',
                                    value: String(coerceNumber(tribeValue === null || tribeValue === void 0 ? void 0 : tribeValue.expiry_duration_ms) ?? '-')
                                });
                            }
                            break;
                        }
                    case 'toll':
                        {
                            const tollValue = await readFieldValue(`${input.packageId}::${rule.module}::TollConfigKey`);
                            rows.push({
                                label: 'Price',
                                value: String(coerceNumber(tollValue === null || tollValue === void 0 ? void 0 : tollValue.price) ?? '-')
                            });
                            rows.push({
                                label: 'Owner',
                                value: typeof (tollValue === null || tollValue === void 0 ? void 0 : tollValue.owner_address) === 'string' ? tollValue.owner_address : '-'
                            });
                            if (rule.expiryDurationMs !== undefined) {
                                rows.push({
                                    label: 'Permit Ms',
                                    value: String(coerceNumber(tollValue === null || tollValue === void 0 ? void 0 : tollValue.expiry_duration_ms) ?? '-')
                                });
                            }
                            break;
                        }
                    case 'bounty':
                        {
                            const bountyValue = await readFieldValue(`${input.packageId}::${rule.module}::BountyConfigKey`);
                            rows.push({
                                label: 'Bounty Type',
                                value: String(coerceNumber(bountyValue === null || bountyValue === void 0 ? void 0 : bountyValue.bounty_type_id) ?? '-')
                            });
                            rows.push({
                                label: 'Permit Ms',
                                value: String(coerceNumber(bountyValue === null || bountyValue === void 0 ? void 0 : bountyValue.expiry_duration_ms) ?? '-')
                            });
                            break;
                        }
                }
            }
            const verification = {
                rows,
                verifiedAt: new Date().toISOString()
            };
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'verified',
                    verification,
                    error: undefined
                }));
            if (verification.rows.length === 0) {
                addLog("\u2705 Readback verified no dynamic gate rules");
            } else {
                for (const row of verification.rows){
                    addLog(`\u{2705} Readback verified ${row.label}: ${row.value}`);
                }
            }
            return verification;
        } catch (error) {
            const message = String(error);
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: input.preserveStatusOnFailure ?? 'applied',
                    error: message
                }));
            addLog(`\u{26A0}\u{FE0F} Readback failed: ${message}`);
            return null;
        }
    }, [
        addLog,
        suiClient
    ]);
    const applyGatePostDeployConfig = (0,react__rspack_import_0.useCallback)(async (input)=>{
        setPostDeployConfig((prev)=>({
                ...prev,
                status: 'applying',
                packageId: input.packageId,
                extensionConfigId: input.extensionConfigId,
                adminCapId: input.adminCapId,
                requestedPlan: {
                    component: 'gate',
                    gate: input.requestedPlan
                },
                verification: undefined,
                error: undefined
            }));
        addLog("\u2699\uFE0F Applying post-deploy gate config\u2026");
        const configTx = new _mysten_sui_transactions__rspack_import_5.Transaction();
        const extensionConfigObject = configTx.object(input.extensionConfigId);
        const adminCapObject = configTx.object(input.adminCapId);
        for (const rule of input.requestedPlan.rules){
            switch(rule.kind){
                case 'tribe':
                    if (rule.module === 'tribe_permit') {
                        addLog(`  tribe_permit.tribe_id=${rule.tribeId}, permit_expiry_ms=${rule.expiryDurationMs ?? DEFAULT_EXPIRY_MS}`);
                        configTx.moveCall({
                            target: `${input.packageId}::tribe_permit::set_tribe_config`,
                            arguments: [
                                extensionConfigObject,
                                adminCapObject,
                                configTx.pure.u32(rule.tribeId),
                                configTx.pure.u64(rule.expiryDurationMs ?? DEFAULT_EXPIRY_MS)
                            ]
                        });
                    } else {
                        addLog(`  multi_rule.tribe_id=${rule.tribeId}`);
                        configTx.moveCall({
                            target: `${input.packageId}::multi_rule::set_tribe_config`,
                            arguments: [
                                extensionConfigObject,
                                adminCapObject,
                                configTx.pure.u32(rule.tribeId)
                            ]
                        });
                    }
                    break;
                case 'toll':
                    {
                        const ownerAddress = rule.ownerAddress && rule.ownerAddress.length > 0 ? rule.ownerAddress : account === null || account === void 0 ? void 0 : account.address;
                        if (!ownerAddress) {
                            throw new Error('Missing owner address for toll config; connect a wallet or provide one explicitly.');
                        }
                        if (rule.module === 'toll_gate') {
                            addLog(`  toll_gate.price=${rule.price}, owner=${ownerAddress}, permit_expiry_ms=${rule.expiryDurationMs ?? DEFAULT_EXPIRY_MS}`);
                            configTx.moveCall({
                                target: `${input.packageId}::toll_gate::set_toll_config`,
                                arguments: [
                                    extensionConfigObject,
                                    adminCapObject,
                                    configTx.pure.u64(rule.price),
                                    configTx.pure.address(ownerAddress),
                                    configTx.pure.u64(rule.expiryDurationMs ?? DEFAULT_EXPIRY_MS)
                                ]
                            });
                        } else {
                            addLog(`  multi_rule.price=${rule.price}, owner=${ownerAddress}`);
                            configTx.moveCall({
                                target: `${input.packageId}::multi_rule::set_toll_config`,
                                arguments: [
                                    extensionConfigObject,
                                    adminCapObject,
                                    configTx.pure.u64(rule.price),
                                    configTx.pure.address(ownerAddress)
                                ]
                            });
                        }
                        break;
                    }
                case 'bounty':
                    addLog(`  bounty_gate.bounty_type_id=${rule.bountyTypeId}, permit_expiry_ms=${rule.expiryDurationMs}`);
                    configTx.moveCall({
                        target: `${input.packageId}::bounty_gate::set_bounty_config`,
                        arguments: [
                            extensionConfigObject,
                            adminCapObject,
                            configTx.pure.u64(rule.bountyTypeId),
                            configTx.pure.u64(rule.expiryDurationMs)
                        ]
                    });
                    break;
            }
        }
        try {
            const configRes = await signAndExecuteTransaction({
                transaction: configTx,
                chain: walletChain
            });
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'applied',
                    configTxDigest: configRes.digest,
                    error: undefined
                }));
            if (configRes.digest) {
                addLog(`\u{1F4DC} Config tx digest: ${configRes.digest}`);
                await suiClient.waitForTransaction({
                    digest: configRes.digest,
                    options: {
                        showEffects: true
                    }
                });
            }
            addLog(`\u{2705} Post-deploy config applied to ${input.extensionConfigId}`);
            await verifyGatePostDeployConfig({
                packageId: input.packageId,
                extensionConfigId: input.extensionConfigId,
                requestedPlan: input.requestedPlan,
                preserveStatusOnFailure: 'applied'
            });
        } catch (error) {
            const message = String(error);
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'failed',
                    packageId: input.packageId,
                    extensionConfigId: input.extensionConfigId,
                    adminCapId: input.adminCapId,
                    requestedPlan: {
                        component: 'gate',
                        gate: input.requestedPlan
                    },
                    error: message
                }));
            addLog(`\u{26A0}\u{FE0F} Post-deploy config failed: ${message}`);
            addLog(`\u{26A0}\u{FE0F} You can retry later with AdminCap ${input.adminCapId} and ExtensionConfig ${input.extensionConfigId}`);
        }
    }, [
        account,
        addLog,
        signAndExecuteTransaction,
        suiClient,
        verifyGatePostDeployConfig,
        walletChain
    ]);
    // ── SSU post-deploy: verify ──
    const verifySSUPostDeployConfig = (0,react__rspack_import_0.useCallback)(async (input)=>{
        setPostDeployConfig((prev)=>({
                ...prev,
                status: 'verifying',
                error: undefined
            }));
        addLog("\uD83D\uDD0E Reading back on-chain SSU config\u2026");
        try {
            const dynamicFields = await suiClient.getDynamicFields({
                parentId: input.extensionConfigId
            });
            const objectIdByFieldType = new Map(dynamicFields.data.map((field)=>[
                    field.name.type,
                    field.objectId
                ]));
            const readFieldValue = async (fieldType)=>{
                var _response_data;
                const fieldObjectId = objectIdByFieldType.get(fieldType);
                if (!fieldObjectId) return null;
                const response = await suiClient.getObject({
                    id: fieldObjectId,
                    options: {
                        showContent: true
                    }
                });
                const content = (_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.content;
                if ((content === null || content === void 0 ? void 0 : content.dataType) !== 'moveObject') return null;
                const dynamicField = extractMoveStructFields(content.fields);
                if (dynamicField === null) return null;
                return extractMoveStructFields(dynamicField.value);
            };
            const rows = [];
            for (const rule of input.requestedPlan.rules){
                switch(rule.kind){
                    case 'vending_s1':
                        {
                            const val = await readFieldValue(`${input.packageId}::${rule.moveModule}::VendingConfigKey`);
                            rows.push({
                                label: 'Price/Unit',
                                value: String(coerceNumber(val === null || val === void 0 ? void 0 : val.price_per_unit) ?? '-')
                            });
                            rows.push({
                                label: 'Owner',
                                value: typeof (val === null || val === void 0 ? void 0 : val.owner_address) === 'string' ? val.owner_address : '-'
                            });
                            break;
                        }
                    case 'vending_s2':
                        {
                            const val = await readFieldValue(`${input.packageId}::${rule.moveModule}::VendingConfigKey`);
                            rows.push({
                                label: 'Owner',
                                value: typeof (val === null || val === void 0 ? void 0 : val.owner_address) === 'string' ? val.owner_address : '-'
                            });
                            break;
                        }
                    case 'swap':
                        {
                            const keyType = `${input.packageId}::${rule.moveModule}::SwapRuleKey`;
                            const val = await readFieldValue(keyType);
                            rows.push({
                                label: 'Input Type',
                                value: String(coerceNumber(val === null || val === void 0 ? void 0 : val.input_type_id) ?? '-')
                            });
                            rows.push({
                                label: 'Output Type',
                                value: String(coerceNumber(val === null || val === void 0 ? void 0 : val.output_type_id) ?? '-')
                            });
                            rows.push({
                                label: 'Ratio',
                                value: `${coerceNumber(val === null || val === void 0 ? void 0 : val.ratio_num) ?? '-'} / ${coerceNumber(val === null || val === void 0 ? void 0 : val.ratio_den) ?? '-'}`
                            });
                            break;
                        }
                    case 'airdrop':
                        {
                            const val = await readFieldValue(`${input.packageId}::${rule.moveModule}::AirdropConfigKey`);
                            rows.push({
                                label: 'Item Type',
                                value: String(coerceNumber(val === null || val === void 0 ? void 0 : val.item_type_id) ?? '-')
                            });
                            rows.push({
                                label: 'Quantity',
                                value: String(coerceNumber(val === null || val === void 0 ? void 0 : val.quantity) ?? '-')
                            });
                            break;
                        }
                }
            }
            const verification = {
                rows,
                verifiedAt: new Date().toISOString()
            };
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'verified',
                    verification,
                    error: undefined
                }));
            for (const row of verification.rows){
                addLog(`\u{2705} Readback verified ${row.label}: ${row.value}`);
            }
            return verification;
        } catch (error) {
            const message = String(error);
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: input.preserveStatusOnFailure ?? 'applied',
                    error: message
                }));
            addLog(`\u{26A0}\u{FE0F} Readback failed: ${message}`);
            return null;
        }
    }, [
        addLog,
        suiClient
    ]);
    // ── SSU post-deploy: apply ──
    const applySSUPostDeployConfig = (0,react__rspack_import_0.useCallback)(async (input)=>{
        setPostDeployConfig((prev)=>({
                ...prev,
                status: 'applying',
                packageId: input.packageId,
                extensionConfigId: input.extensionConfigId,
                adminCapId: input.adminCapId,
                requestedPlan: {
                    component: 'storage_unit',
                    ssu: input.requestedPlan
                },
                verification: undefined,
                error: undefined
            }));
        addLog("\u2699\uFE0F Applying post-deploy SSU config\u2026");
        const configTx = new _mysten_sui_transactions__rspack_import_5.Transaction();
        const extensionConfigObject = configTx.object(input.extensionConfigId);
        const adminCapObject = configTx.object(input.adminCapId);
        for (const rule of input.requestedPlan.rules){
            switch(rule.kind){
                case 'vending_s1':
                    {
                        const ownerAddress = rule.ownerAddress && rule.ownerAddress.length > 0 ? rule.ownerAddress : account === null || account === void 0 ? void 0 : account.address;
                        if (!ownerAddress) {
                            throw new Error('Missing owner address; connect a wallet.');
                        }
                        addLog(`  ${rule.moveModule}.set_vending_config: price=${rule.pricePerUnit}, owner=${ownerAddress}`);
                        configTx.moveCall({
                            target: `${input.packageId}::${rule.moveModule}::set_vending_config`,
                            arguments: [
                                extensionConfigObject,
                                adminCapObject,
                                configTx.pure.u64(rule.pricePerUnit),
                                configTx.pure.address(ownerAddress)
                            ]
                        });
                        break;
                    }
                case 'vending_s2':
                    {
                        const ownerAddress = rule.ownerAddress && rule.ownerAddress.length > 0 ? rule.ownerAddress : account === null || account === void 0 ? void 0 : account.address;
                        if (!ownerAddress) {
                            throw new Error('Missing owner address; connect a wallet.');
                        }
                        addLog(`  ${rule.moveModule}.set_vending_config: owner=${ownerAddress}`);
                        configTx.moveCall({
                            target: `${input.packageId}::${rule.moveModule}::set_vending_config`,
                            arguments: [
                                extensionConfigObject,
                                adminCapObject,
                                configTx.pure.address(ownerAddress)
                            ]
                        });
                        break;
                    }
                case 'swap':
                    addLog(`  ${rule.moveModule}.set_swap_rule: in=${rule.inputTypeId}, out=${rule.outputTypeId}, ratio=${rule.ratioNum}/${rule.ratioDen}`);
                    configTx.moveCall({
                        target: `${input.packageId}::${rule.moveModule}::set_swap_rule`,
                        arguments: [
                            extensionConfigObject,
                            adminCapObject,
                            configTx.pure.u64(rule.inputTypeId),
                            configTx.pure.u64(rule.outputTypeId),
                            configTx.pure.u64(rule.ratioNum),
                            configTx.pure.u64(rule.ratioDen)
                        ]
                    });
                    break;
                case 'airdrop':
                    addLog(`  ${rule.moveModule}.set_airdrop_config: type=${rule.itemTypeId}, qty=${rule.quantity}`);
                    configTx.moveCall({
                        target: `${input.packageId}::${rule.moveModule}::set_airdrop_config`,
                        arguments: [
                            extensionConfigObject,
                            adminCapObject,
                            configTx.pure.u64(rule.itemTypeId),
                            configTx.pure.u32(rule.quantity)
                        ]
                    });
                    break;
            }
        }
        try {
            const configRes = await signAndExecuteTransaction({
                transaction: configTx,
                chain: walletChain
            });
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'applied',
                    configTxDigest: configRes.digest,
                    error: undefined
                }));
            if (configRes.digest) {
                addLog(`\u{1F4DC} Config tx digest: ${configRes.digest}`);
                await suiClient.waitForTransaction({
                    digest: configRes.digest,
                    options: {
                        showEffects: true
                    }
                });
            }
            addLog(`\u{2705} Post-deploy SSU config applied to ${input.extensionConfigId}`);
            await verifySSUPostDeployConfig({
                packageId: input.packageId,
                extensionConfigId: input.extensionConfigId,
                requestedPlan: input.requestedPlan,
                preserveStatusOnFailure: 'applied'
            });
        } catch (error) {
            const message = String(error);
            setPostDeployConfig((prev)=>({
                    ...prev,
                    status: 'failed',
                    packageId: input.packageId,
                    extensionConfigId: input.extensionConfigId,
                    adminCapId: input.adminCapId,
                    requestedPlan: {
                        component: 'storage_unit',
                        ssu: input.requestedPlan
                    },
                    error: message
                }));
            addLog(`\u{26A0}\u{FE0F} SSU post-deploy config failed: ${message}`);
            addLog(`\u{26A0}\u{FE0F} You can retry later with AdminCap ${input.adminCapId} and ExtensionConfig ${input.extensionConfigId}`);
        }
    }, [
        account,
        addLog,
        signAndExecuteTransaction,
        suiClient,
        verifySSUPostDeployConfig,
        walletChain
    ]);
    const onRetryPostDeployConfig = (0,react__rspack_import_0.useCallback)(async ()=>{
        if (postDeployConfig.packageId === undefined || postDeployConfig.extensionConfigId === undefined || postDeployConfig.adminCapId === undefined || postDeployConfig.requestedPlan === undefined) {
            addLog("\u26A0\uFE0F No pending post-deploy config to retry");
            return;
        }
        const plan = postDeployConfig.requestedPlan;
        if (plan.component === 'gate') {
            await applyGatePostDeployConfig({
                packageId: postDeployConfig.packageId,
                extensionConfigId: postDeployConfig.extensionConfigId,
                adminCapId: postDeployConfig.adminCapId,
                requestedPlan: plan.gate
            });
        } else if (plan.component === 'storage_unit') {
            await applySSUPostDeployConfig({
                packageId: postDeployConfig.packageId,
                extensionConfigId: postDeployConfig.extensionConfigId,
                adminCapId: postDeployConfig.adminCapId,
                requestedPlan: plan.ssu
            });
        }
    }, [
        addLog,
        applyGatePostDeployConfig,
        applySSUPostDeployConfig,
        postDeployConfig
    ]);
    const onRefreshPostDeployConfig = (0,react__rspack_import_0.useCallback)(async ()=>{
        if (postDeployConfig.packageId === undefined || postDeployConfig.extensionConfigId === undefined || postDeployConfig.requestedPlan === undefined) {
            addLog("\u26A0\uFE0F No deployed config available to refresh");
            return;
        }
        const plan = postDeployConfig.requestedPlan;
        const preserveStatusOnFailure = postDeployConfig.status === 'failed' ? 'failed' : 'applied';
        if (plan.component === 'gate') {
            await verifyGatePostDeployConfig({
                packageId: postDeployConfig.packageId,
                extensionConfigId: postDeployConfig.extensionConfigId,
                requestedPlan: plan.gate,
                preserveStatusOnFailure
            });
        } else if (plan.component === 'storage_unit') {
            await verifySSUPostDeployConfig({
                packageId: postDeployConfig.packageId,
                extensionConfigId: postDeployConfig.extensionConfigId,
                requestedPlan: plan.ssu,
                preserveStatusOnFailure
            });
        }
    }, [
        addLog,
        postDeployConfig,
        verifyGatePostDeployConfig,
        verifySSUPostDeployConfig
    ]);
    const onBuild = async ()=>{
        addLog("\u2500\u2500 \u2500\u2500 \u2500\u2500 \u2500\u2500 \u2500\u2500");
        addLog("\uD83D\uDE80 Build started");
        addLog(`\u{1F3AF} Target: ${environmentLabel} (${targetId})`);
        setBuildOk(null);
        setCompiled(null);
        setPackageId('');
        setTxDigest('');
        setPostDeployConfig({
            status: 'idle'
        });
        setBusy(true);
        const start = performance.now();
        try {
            if (!hasCompilableRootFiles(files)) {
                addLog("\u23F3 Template files are still loading; retry in a moment");
                setBuildOk(false);
                return;
            }
            const compilerVersion = await ensureCompilerVersion();
            const preparedFiles = prepareFilesForTarget(files);
            if (preparedFiles !== files) {
                addLog(`\u{1F4E6} Target ${environmentLabel} uses world source ${worldPackageReference.sourceVersionTag}`);
            }
            addLog("\uD83D\uDCE6 Resolving dependencies\u2026");
            const dependencyResolution = await resolveBuildDependencies(preparedFiles, compilerVersion);
            if (dependencyResolution.fromCache) {
                addLog("\u267B\uFE0F Reused warmed dependency resolution");
            }
            if (dependencyResolution.entry.sanitizedChanged) {
                addLog(`\u{26A0}\u{FE0F} Applied world v0.0.18 compatibility patch for browser compiler ${compilerVersion}`);
            }
            const rootSourceFiles = Object.fromEntries(Object.entries(preparedFiles).filter((param)=>{
                let [p] = param;
                return p === 'Move.toml' || p.endsWith('.move');
            }));
            const rootModuleCount = Object.keys(rootSourceFiles).filter((path)=>path !== 'Move.toml' && path.endsWith('.move')).length;
            const shouldUseLocalWorldBuild = moveTomlDeclaresWorldDependency(preparedFiles['Move.toml']);
            let buildFiles = rootSourceFiles;
            let buildResolvedDependencies = dependencyResolution.entry.resolved;
            let localWorldBuildApplied = false;
            if (shouldUseLocalWorldBuild) {
                const worldFiles = dependencyResolution.entry.worldFiles;
                if (Object.keys(worldFiles).length > 0) {
                    buildFiles = createLocalWorldBuildFiles(rootSourceFiles, worldFiles, worldPackageReference.originalId);
                    buildResolvedDependencies = undefined;
                    localWorldBuildApplied = true;
                    addLog(`\u{1F4E6} Re-linked world dependency through local deps/world -> ${worldPackageReference.originalId}`);
                } else {
                    addLog("\u26A0\uFE0F Could not extract world source from resolved dependencies; falling back to direct dependency build");
                }
            }
            addLog("\uD83D\uDD28 Compiling\u2026");
            const result = await (0,_zktx_io_sui_move_builder_lite__rspack_import_4.buildMovePackage)({
                files: buildFiles,
                resolvedDependencies: buildResolvedDependencies,
                silenceWarnings: false,
                ansiColor: true,
                network: compileNetwork,
                onProgress: (ev)=>{
                    switch(ev.type){
                        case 'resolve_dep':
                            addLog(`  dep [${ev.current}/${ev.total}]: ${ev.name} (${ev.source})`);
                            break;
                        case 'resolve_complete':
                            addLog(`Dependencies resolved (${ev.count})`);
                            break;
                        case 'compile_complete':
                            addLog('Compilation complete');
                            break;
                    }
                }
            });
            const elapsed = ((performance.now() - start) / 1000).toFixed(1);
            if ('error' in result && result.error) {
                addLog("\u274C Build failed");
                addLog(result.error);
                setBuildOk(false);
            } else {
                var _normalizedSuccess_modules;
                const success = result;
                let modules = success.modules ?? [];
                let dependencies = success.dependencies ?? [];
                if (localWorldBuildApplied && worldPackageReference !== undefined) {
                    const worldOnlyFiles = createWorldOnlyFileMap(buildFiles);
                    let worldModuleSet = null;
                    try {
                        const worldOnlyResult = await (0,_zktx_io_sui_move_builder_lite__rspack_import_4.buildMovePackage)({
                            files: worldOnlyFiles,
                            silenceWarnings: true,
                            ansiColor: true,
                            network: compileNetwork
                        });
                        if (!('error' in worldOnlyResult)) {
                            worldModuleSet = new Set(worldOnlyResult.modules);
                        }
                    } catch  {
                        worldModuleSet = null;
                    }
                    const selectedModules = selectExtensionModules(modules, worldModuleSet, rootModuleCount);
                    modules = selectedModules.modules;
                    dependencies = normalizePublishedDependencies(dependencies, worldPackageReference);
                    if (worldModuleSet !== null) {
                        addLog(`\u{1F4E6} Filtered bundled world modules (${success.modules.length} -> ${modules.length})`);
                    } else if (selectedModules.usedFallback) {
                        addLog(`\u{26A0}\u{FE0F} World-only module detection failed; keeping the last ${modules.length} root modules`);
                    }
                }
                const normalizedSuccess = {
                    ...success,
                    modules,
                    dependencies
                };
                const warnings = normalizedSuccess.warnings;
                addLog(`\u{2705} Build succeeded in ${elapsed}s`);
                addLog(`Digest: ${normalizedSuccess.digest ?? '-'}`);
                addLog(`Modules: ${((_normalizedSuccess_modules = normalizedSuccess.modules) === null || _normalizedSuccess_modules === void 0 ? void 0 : _normalizedSuccess_modules.length) ?? 0}`);
                if (warnings) addLog(`\u{26A0}\u{FE0F} ${warnings}`);
                setBuildOk(true);
                setCompiled(normalizedSuccess);
            }
        } catch (e) {
            addLog(`\u{274C} ${String(e)}`);
            setBuildOk(false);
        } finally{
            setBusy(false);
        }
    };
    const onDeploy = async ()=>{
        var _comp_modules;
        if (!compiled || !account) return;
        const comp = compiled;
        if (!((_comp_modules = comp.modules) === null || _comp_modules === void 0 ? void 0 : _comp_modules.length)) return;
        setPackageId('');
        setTxDigest('');
        setIsPublishing(true);
        addLog(`\u{1F680} Publishing to ${environmentLabel} (${targetId})\u{2026}`);
        const tx = new _mysten_sui_transactions__rspack_import_5.Transaction();
        const modules = comp.modules.map((m)=>Array.from((0,_mysten_sui_utils__rspack_import_6.fromBase64)(m)));
        const [upgradeCap] = tx.publish({
            modules,
            dependencies: comp.dependencies ?? []
        });
        tx.transferObjects([
            upgradeCap
        ], tx.pure.address(account.address));
        try {
            const res = await signAndExecuteTransaction({
                transaction: tx,
                chain: walletChain
            });
            const digest = res.digest;
            if (!digest) {
                addLog("\u274C Transaction failed (no digest)");
                return;
            }
            addLog(`\u{1F4DC} Tx digest: ${digest}`);
            setTxDigest(digest);
            try {
                const txb = await suiClient.waitForTransaction({
                    digest,
                    options: {
                        showEffects: true,
                        showObjectChanges: true
                    }
                });
                const objectChanges = txb.objectChanges ?? [];
                const createdPkgInfo = objectChanges.find((change)=>change.type === 'published');
                const createdPkg = createdPkgInfo === null || createdPkgInfo === void 0 ? void 0 : createdPkgInfo.packageId;
                if (createdPkg) {
                    addLog(`\u{1F4E6} Package ID: ${createdPkg}`);
                    setPackageId(createdPkg);
                    if (deployPlan !== null) {
                        const extensionConfigId = findChangedObjectIdByType(objectChanges, `${createdPkg}::config::ExtensionConfig`);
                        const adminCapId = findChangedObjectIdByType(objectChanges, `${createdPkg}::config::AdminCap`);
                        if (deployPlan.component === 'turret') {
                            // Turret: no post-deploy rules, just log info
                            if (extensionConfigId && adminCapId) {
                                addLog(`\u{1F3AF} Turret ExtensionConfig: ${extensionConfigId}`);
                                addLog(`\u{1F3AF} Turret AdminCap: ${adminCapId}`);
                                setPostDeployConfig({
                                    status: 'verified',
                                    packageId: createdPkg,
                                    extensionConfigId,
                                    adminCapId,
                                    requestedPlan: deployPlan,
                                    verification: {
                                        rows: [],
                                        verifiedAt: new Date().toISOString()
                                    }
                                });
                            }
                            addLog("\u2139\uFE0F Turret extension is compile-time only; no post-deploy config needed");
                        } else if (extensionConfigId && adminCapId) {
                            setPostDeployConfig({
                                status: 'ready',
                                packageId: createdPkg,
                                extensionConfigId,
                                adminCapId,
                                requestedPlan: deployPlan
                            });
                            if (deployPlan.component === 'gate') {
                                await applyGatePostDeployConfig({
                                    packageId: createdPkg,
                                    extensionConfigId,
                                    adminCapId,
                                    requestedPlan: deployPlan.gate
                                });
                            } else if (deployPlan.component === 'storage_unit') {
                                await applySSUPostDeployConfig({
                                    packageId: createdPkg,
                                    extensionConfigId,
                                    adminCapId,
                                    requestedPlan: deployPlan.ssu
                                });
                            }
                        } else {
                            setPostDeployConfig({
                                status: 'failed',
                                packageId: createdPkg,
                                requestedPlan: deployPlan,
                                error: 'Could not locate AdminCap / ExtensionConfig object IDs in publish effects.'
                            });
                            addLog("\u26A0\uFE0F Could not locate AdminCap / ExtensionConfig object IDs in publish effects; post-deploy config skipped");
                        }
                    } else {
                        // Template without post-deploy rules
                        const tid = (options === null || options === void 0 ? void 0 : options.templateId) ?? '';
                        if (tid.startsWith('gate_') || tid.startsWith('ssu_')) {
                            addLog("\u2139\uFE0F This configuration is compile-time only; no post-deploy config transaction is required");
                        }
                    }
                } else {
                    addLog('Package ID no found in effects');
                }
            } catch (e) {
                addLog(`\u{26A0}\u{FE0F} Lookup failed: ${String(e)}`);
            }
        } catch (e) {
            const message = String(e);
            if (/PublishUpgradeMissingDependency/i.test(message)) {
                addLog(`\u{274C} Publish failed: world dependency linkage did not match the live ${environmentLabel} world package`);
            } else {
                addLog(`\u{274C} Publish failed: ${message}`);
            }
        } finally{
            setIsPublishing(false);
        }
    };
    return {
        busy,
        logs,
        buildOk,
        compiled,
        packageId,
        txDigest,
        isPublishing,
        postDeployConfig,
        onBuild,
        onDeploy,
        onRetryPostDeployConfig,
        onRefreshPostDeployConfig
    };
}

function $RefreshSig$() { return $ReactRefreshRuntime$.createSignatureFunctionForTransform() }
function $RefreshReg$(type, id) { $ReactRefreshRuntime$.register(type, module.id + "_" + id) }
Promise.resolve().then(() => { $ReactRefreshRuntime$.refresh(module.id, module.hot) });


},

}]);
//# sourceMappingURL=src_hooks_useMoveBuilder_ts.js.map