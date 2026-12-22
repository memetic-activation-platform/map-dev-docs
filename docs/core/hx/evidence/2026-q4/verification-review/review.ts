import { PathNavigator } from 'map-holons/host/ui/src/dahn/runtime/path-navigator';
import { realizeNode } from 'map-holons/host/ui/src/dahn/runtime/realize-node';
import { MaterializedVisualizerRuntime } from 'map-holons/host/ui/src/dahn/runtime/materialized-visualizer-runtime';
import { MaterializedVisualizerCache } from 'map-holons/host/ui/src/dahn/runtime/materialized-visualizer-cache';
import { defineCustomElementOnce } from 'map-holons/host/ui/src/dahn/visualizers/define-custom-element-once';
import { resolvedCollectionComposition, resolvedValueComposition } from 'map-holons/host/ui/test-fixtures/resolved-composition';
const vi = { fn(implementation = (..._args:any[]) => undefined) { const f:any = (...args:any[])=> {f.mock.calls.push(args);return implementation(...args);}; f.mock={calls:[]};f.mockResolvedValue=(value:any)=>{implementation=async()=>value;return f;}; f.mockImplementation=(fn:any)=>{implementation=fn;return f;};return f; } };
const importer = (source: string) => import(URL.createObjectURL(new Blob([source], {type:'text/javascript'})));
const artifacts = Object.fromEntries(await Promise.all(['node-title-bar','presentation-action','holon-inspector','path-inspector','table-collection','properties','property','scalar-value','actions'].map(async name => [name, await (await fetch('/map-holons/host/conductora/resources/dahn-visualizers/'+name+'.js')).text()])));
const titleActions = new Map([['Explore', 'ExploreOccurrence'], ['Close', 'CloseOccurrence'], ['ExpandRestore', 'ExpandRestoreOccurrence'], ['Inspect', 'InspectOccurrence']]);
const slotRoles: Record<string, string> = { 'HolonInspector.VisualizerControlsSlot': 'visualizerActions', 'HolonInspector.TitleBarSlot': 'titleBar', 'HolonInspector.PropertyMapSlot': 'propertyMap', 'HolonInspector.ActionsSlot': 'action', 'HolonInspector.CollectionsSlot': 'collection', 'DefaultPropertyMapVisualizer.PropertySlot': 'property', 'GenericProperty.ValueSlot': 'value', 'PathInspector.RootNodeSlot': 'node', 'TableCollection.ValueSlot': 'value' };
const referenceCollection = (members: any[]) => Object.assign(members, { members });
const selected = (key: string) => ({ equals: (other: any) => other.identity === key, identity: key, propertyValue: async (name: string) => ({ StringValue: name === 'CompositionRole' ? slotRoles[key] ?? key : key }), versionedKey: async () => key, key: async () => key, relatedHolons: async (relation: string) => {
  if (relation === 'DescribedBy') return referenceCollection([selected(`${key}-type`)]);
  if (relation === 'HasSlot') return referenceCollection( ['HolonInspector.VisualizerControlsSlot', 'HolonInspector.TitleBarSlot', 'HolonInspector.PropertyMapSlot', 'HolonInspector.ActionsSlot', 'HolonInspector.CollectionsSlot', 'DefaultPropertyMapVisualizer.PropertySlot', 'GenericProperty.ValueSlot', 'PathInspector.RootNodeSlot', 'TableCollection.ValueSlot'].filter(slot => slot !== (key.startsWith('table-collection') ? 'GenericProperty.ValueSlot' : 'TableCollection.ValueSlot')).map(selected));
  if (relation === 'UsesNodeActionsContract') return [selected('NodeActions.Contract')];
  if (relation === 'StandardNodeActions') return [...titleActions.keys()].map(key => selected(`${key}PresentationAction.HolonType`));
  if (relation === 'PresentationOperator') return [selected(`${titleActions.get(key.split('Presentation')[0])}.VisualizerOperator`)];
  return referenceCollection([]);
} }) as unknown as HolonReference;
const visualizers = { node: selected('holon-inspector'), propertyMap: selected('properties'), titleBar: selected('node-title-bar'), actionBar: selected('actions'), property: selected('property'), value: selected('scalar-value'), collection: selected('table-collection') };
const selectFixture = async (request: any) => ({ selected: visualizers[request.requestedKind as keyof typeof visualizers] });
artifacts['alternative-node'] = artifacts['holon-inspector'].replace('this.dataset.visualizerId = "holon-inspector";', 'this.dataset.visualizerId = "alternative-node"; this.dataset.alternateNode = "true";');
const property = { propertyName: async () => 'Name', displayName: async () => 'Name', isArray: async () => false, valueKind: async () => 'StringValue' };
const relationship = (name: string, maximum: number | null = null) => ({ direction: 'declared', descriptor: { isOrdered: async () => false, description: async () => 'Relationship description', identity: async () => name, relationshipName: async () => name, displayName: async () => name, effectiveCardinality: async () => ({ minimum: 0, maximum }) } });
function subject(name: string) {
  return {
    holonId: async () => ({ Local: [...name].map(char => char.charCodeAt(0)) }),
    testIdentity: name,
    equals(other: unknown): boolean { return this.testIdentity === (other as { testIdentity: string }).testIdentity; },
    key: async () => name,
    versionedKey: async () => name,
    propertyValue: vi.fn(async () => ({ StringValue: name })),
    holonDescriptor: async () => ({ hasInstanceKey: async () => false, displayName: async () => 'Example' }),
    async effectiveDescriptor() { return { instanceProperties: () => this.availableProperties(), affordedDances: () => this.availableDances() }; },
    availableProperties: async () => [property],
    availableRelationships: async (_effective?: unknown, multiplicity?: string) => multiplicity === 'singular'
      ? [relationship('First', 1), relationship('Second', 1), relationship('Third', 1)]
      : multiplicity === 'plural' ? [relationship('Members'), relationship('Other')]
      : [relationship('Members'), relationship('Other'), relationship('First', 1), relationship('Second', 1), relationship('Third', 1)],
    availableDances: async () => [],
    describedRelatedHolons: vi.fn(),
    relatedHolons: vi.fn(),
  };
}
function collection(members: ReturnType<typeof subject>[]) {
  return { length: members.length, elementType: {}, propertyDescriptors: async () => [property], [Symbol.iterator]: () => members[Symbol.iterator]() };
}
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(complete => { resolve = complete; });
  return { promise, resolve };
}

async function fixture(openExploration?: (anchor: HolonReference) => void, inspectVisualizer?: (target: VisualizerInspectionTarget) => void, initialCollection = false) {
  const rootSubject = subject('root'); const a = subject('A'); const b = subject('B');
  const nodeVisualizer = initialCollection ? selected('PreferenceTestInitialInspector.NodeVisualizer') : visualizers.node;
  if (initialCollection) {
    rootSubject.availableRelationships = async (_effective?: unknown, multiplicity?: string) => multiplicity === 'singular'
      ? [] : [relationship('Owns'), relationship('Other')];
  }
  for (const ref of [rootSubject, a, b]) {
    ref.describedRelatedHolons.mockResolvedValue(collection([a, b, rootSubject]));
    ref.relatedHolons.mockImplementation(async name => collection([name === 'First' ? a : name === 'Second' ? b : rootSubject]));
  }
  const selectVisualizer = vi.fn(selectFixture);
  const resolveComposition = vi.fn(async (owner: HolonReference, subject: HolonReference, theme: HolonReference) => {
    const create = (role: string, selectedVisualizer: HolonReference, parent: number | null = null, subjectBinding = 'OwnerSubject') => ({
      parent, owner: parent === null ? owner : visualizers.propertyMap,
      slot: selected(`resolved-${role}-slot`), subject, subjectDescriptor: selected('fixture-type'),
      subjectBinding, role, propertyName: parent === null ? undefined : 'Name', label: 'Name',
      selected: selectedVisualizer, implementation: selected('fixture-implementation'), usage: undefined,
      reason: 'PrescribedDefault', configuration: {}, requiredOperators: [], offeredOperators: [],
    });
    const bindings = [create('propertyMap', visualizers.propertyMap), create('label', visualizers.value, 0, 'ScalarPropertyLabel'),
      create('value', visualizers.value, 0, 'ScalarPropertyValue'), create('titleBar', visualizers.titleBar),
      create('action', visualizers.actionBar), create('visualizerActions', visualizers.actionBar)];
    // Model the guest result for the test-only Inspector declared in visualizer-preferences.tdl.
    if (initialCollection && owner.equals(nodeVisualizer)) bindings.push({
      ...create('collection', visualizers.collection, null, 'SelectedCollection'),
      slot: selected('PreferenceTestInitialInspector.CollectionSlot'), subject: selected('Owns'),
    });
    const refs = [...new Set(bindings.flatMap(b => [b.owner,b.slot,b.selected,b.subject]))];
    const metadata = await Promise.all(refs.map(async reference => ({ reference, identity: await reference.versionedKey(), key: await reference.key(), versionedKey: await reference.versionedKey(), properties: { DisplayName: { StringValue: await reference.key() } } })));
    return { bindings, metadata, subjectProperties: [{ subject, property, name: 'Name', label: 'Name', isArray: false }] };
  });
  const transaction = {
    chooseVisualizer: vi.fn(async (_request, candidate) => ({ selected: candidate })),
    discoverVisualizers: vi.fn(async () => ({ candidates: [], currentSelection: null, ancestry: [] })),
    selectVisualizerUsage: vi.fn(async () => ({ usage: selected('usage'), initialized: false, reportSession: 'test-session' })),
    recordVisualizerUse: vi.fn(async () => {}),
    withVisualizerUsageBatch: async (work: () => Promise<unknown>) => work(),
    recordSelectedVisualizerUse: async () => {}, confirmVisualizerUsagePresentation: () => {},
    selectVisualizer, resolveComposition,
    selectPropertyVisualizer: vi.fn(async () => ({ selected: visualizers.property })),
    resolvePropertyComposition: vi.fn(async (_property, owner, slot) => resolvedValueComposition(visualizers.value, owner, slot)),
    resolveRelationshipComposition: vi.fn(async (owner, _subject, _theme, slot) => resolvedCollectionComposition(visualizers.collection, owner, slot)),
    selectCollectionVisualizer: vi.fn(async () => ({ selected: visualizers.collection })),
    getSavedHolonByBaseKey: vi.fn(async () => ({})),
    getSavedPropertyDescriptorByBaseKey: vi.fn(async () => ({ ...property, propertyName: async () => 'Key', displayName: async () => 'Key' })),
  } as unknown as MapTransaction;
  const materialize = vi.fn(async (ref: HolonReference) => ({ source: artifacts[(await ref.key()) === 'PreferenceTestInitialInspector.NodeVisualizer' ? 'holon-inspector' : (await ref.key())!], format: 'ESModule' as const, entrypoint: 'default' }));
  const runtime = new MaterializedVisualizerRuntime(new MaterializedVisualizerCache({ materialize }), importer);
  const theme = { reference: selected("Theme") };
  const realize = vi.fn(async (ref: HolonReference, selected: HolonReference, stage?: (stage: string) => void, usage?: HolonReference) => {
    const node = await realizeNode(transaction, runtime, ref, selected, theme as never, {} as never, stage, undefined, transaction, usage);
    // These topology fixtures start after discovery; deferred population is covered separately.
    for (const affordance of node.singularRelationships) node.relationshipDiscovery?.record(affordance, 1);
    const element = node.element as typeof node.element & { relationshipControls: Map<any, unknown> };
    for (const affordance of element.relationshipControls.keys()) node.relationshipDiscovery?.record(affordance, 1);
    return node;
  });
  const root = await realize(rootSubject as never, nodeVisualizer);
  const parent = selected('path-inspector');
  const navigation = new PathNavigator(transaction, parent, root, rootSubject as never, nodeVisualizer, selected('PathInspector.RootNodeSlot'), () => theme.reference, realize, openExploration, undefined, inspectVisualizer);
  let occurrences: readonly PathOccurrence[] = [];
  let destination: import('../contracts/path-navigation').PathDestination | undefined;
  navigation.subscribe((path, _, pending) => { occurrences = [...path]; destination = pending; });
  const Path = (await importer(artifacts['path-inspector'])).default;
  const element = document.createElement(defineCustomElementOnce('test-vertical-path', Path)) as VisualizerElement;
  element.setContext({ navigation, onInspectHolon: intent => navigation.inspect(intent), onTraverseRelationship: intent => navigation.traverseRelationship(intent), childVisualizers: new Map([['root-node', root.element]]) } as never);
  document.getElementById("review-viewport")!.replaceChildren(element);
  return { navigation, element, root, rootSubject, a, b, transaction, selectVisualizer, runtime, materialize, realize, parent, theme, destination: () => destination, path: () => occurrences };
}

let current:any;
const evidence:any[]=[];
function snapshot(label:string) {
  const result={label, viewport:{width:viewport.clientWidth,height:viewport.clientHeight}, path: current.path().map((x:any)=>({id:x.id,subject:x.subject.testIdentity,row:x.row,column:x.column,provenance:x.provenance ? {kind:x.provenance.kind,parentOccurrenceId:x.provenance.parentOccurrenceId,affordance:x.provenance.affordance?.label}:null,presentation:x.element.presentation ?? x.element.dataset.nodePresentation})), view:{...current.element.view}, errors:[...current.element.querySelectorAll('[data-contract-violation="true"]')].length};
  evidence.push(result); document.getElementById('evidence')!.textContent=JSON.stringify(result,null,2); return result;
}
const viewport=document.getElementById('review-viewport')!;
async function reset() {current?.navigation.dispose();current=await fixture(); (window as any).review=current; snapshot('reset');}
document.getElementById('reset')!.onclick=()=>reset();
document.getElementById('capture')!.onclick=()=>snapshot('manual checkpoint');
document.getElementById('fit')!.onclick=()=>{current.element.requestView('zoom-to-fit');snapshot('fit');};
document.getElementById('actual')!.onclick=()=>{current.element.requestView('actual-size');snapshot('actual-size');};
(window as any).reviewEvidence=evidence;
(window as any).captureReview=snapshot;
try { await reset(); document.getElementById('state')!.textContent='Ready: production PathNavigator + Node / Path / Table artifacts, deterministic SDK fixtures.'; }
catch(e){document.getElementById('state')!.textContent=String(e);console.error(e);}
