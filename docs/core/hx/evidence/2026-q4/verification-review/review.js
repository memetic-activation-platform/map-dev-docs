// host/conductora/visualizer-src/node-presentation.js
var APPLY_NODE_PRESENTATION = "ApplyNodePresentationV2.VisualizerOperator";
var PRESENTATION_REQUESTS = ["inspect", "collection-context", "relationship", "compact"];
function participationProfile(fontSize = 16) {
  const scale = Math.max(1, fontSize / 16);
  const axis = (minimum, preferred, channel) => ({ minimum: minimum.map((n) => n * scale), preferred: preferred.map((n) => n * scale), channel: { minimum: channel[0] * scale, preferred: channel[1] * scale } });
  return { horizontal: axis([80, 180, 360], [96, 240, 800], [48, 144]), vertical: axis([64, 320, 480], [64, 400, 720], [48, 64]) };
}
function validateNodePresentation(input, mode = "properties") {
  if (!input || "requiredCapabilities" in input || input.presentation !== void 0 && !PRESENTATION_REQUESTS.includes(input.presentation)) throw new Error("Invalid Node presentation assignment");
  const effective = input.presentation === "compact" || input.presentation === "relationship" ? input.presentation : input.presentation ? "properties" : mode;
  const profile = participationProfile();
  const minimum = {
    width: profile.horizontal.minimum[effective === "compact" ? 0 : effective === "relationship" ? 1 : 2],
    height: profile.vertical.minimum[effective === "compact" ? 0 : 1]
  };
  if (!Number.isInteger(input.width) || !Number.isInteger(input.height) || input.width < minimum.width || input.height < minimum.height) throw new Error("Node presentation is outside the supported participation range");
  return { width: input.width, height: input.height, ...input.presentation === void 0 ? {} : { presentation: input.presentation } };
}
var accepted = /* @__PURE__ */ Symbol.for("map.dahn.node-presentation-v2");
function assignedNodePresentation(element) {
  const input = element[accepted];
  return input && { ...input };
}
function applyNodePresentation(element, input) {
  const binding = element.visualizerOperations?.[APPLY_NODE_PRESENTATION];
  if (typeof binding !== "function") throw new Error("Missing ApplyNodePresentation binding");
  validateNodePresentation(input, input.presentation === void 0 ? "compact" : void 0);
  const prior = element[accepted];
  try {
    const result = binding(input);
    if (!result || result.status !== "applied") throw new Error(result?.reason || "Node refused its contracted presentation");
    element[accepted] = { ...input, presentation: input.presentation ?? prior?.presentation ?? "inspect" };
    return result;
  } catch (error) {
    if (prior) {
      try {
        binding(prior);
      } catch {
      }
    }
    throw error;
  }
}

// host/ui/src/dahn/runtime/visualizer-information-control.ts
var VISUALIZER_INFORMATION_EVENT = "dahn-visualizer-information";
var selections = /* @__PURE__ */ new WeakMap();
var regionIdentities = /* @__PURE__ */ new WeakMap();
function registerVisualizerInspection(element, target) {
  selections.set(element, target);
}
function selectedVisualizerInspection(element) {
  return selections.get(element)?.();
}
function visualizerInspectionEntries(target, regions) {
  return regions.filter((region) => region.element.isConnected && target.element.contains(region.element)).map((region) => {
    const selected2 = selectedVisualizerInspection(region.element);
    if (!regionIdentities.has(region.element)) regionIdentities.set(region.element, crypto.randomUUID());
    return {
      label: region.label,
      ownership: selected2 ? "selected" : "implementation",
      displayName: selected2?.displayName,
      inspect: () => {
        if (!target.isLive() || !region.element.isConnected || !target.element.contains(region.element)) return;
        if (selected2) return selected2.isLive() ? withVisualizerComposition(selected2) : void 0;
        const owned = {
          ...target,
          occurrenceId: `${target.occurrenceId}/region-${regionIdentities.get(region.element)}`,
          element: region.element,
          regionLabel: region.label,
          choices: void 0,
          isLive: () => target.isLive() && region.element.isConnected && target.element.contains(region.element),
          composition: () => visualizerInspectionEntries(owned, region.children ?? region.element.getVisualizerComposition?.() ?? [])
        };
        return owned;
      }
    };
  });
}
function withVisualizerComposition(target) {
  if (target.composition || !target.element.getVisualizerComposition) return target;
  return { ...target, composition: () => visualizerInspectionEntries(
    target,
    target.element.getVisualizerComposition?.() ?? []
  ) };
}
function revokeVisualizerInformationControls(element) {
  selections.delete(element);
  for (const control of element.querySelectorAll("[data-visualizer-information-control]")) control.remove();
}
async function bindVisualizerInformationControl(element, transaction, subject2, owner, slot, selectedVisualizer, placement = "end", regionLabel, suppliedDisplayName) {
  const value = suppliedDisplayName === void 0 ? await selectedVisualizer.propertyValue("DisplayName") : { StringValue: suppliedDisplayName };
  const displayName = value && "StringValue" in value ? value.StringValue : await selectedVisualizer.key() ?? await selectedVisualizer.versionedKey();
  const container = document.createElement("span");
  container.dataset["visualizerInformationControl"] = "true";
  container.style.cssText = `position:absolute;top:2px;${placement === "start" ? "left" : "right"}:2px;display:inline-flex;z-index:2;`;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "v";
  button.setAttribute("aria-label", `Visualizer information: ${displayName}`);
  button.style.cssText = "box-sizing:border-box;width:18px;height:18px;min-width:18px;padding:0;border:1px solid currentColor;border-radius:50%;font:12px/16px sans-serif;text-transform:none;color:var(--dahn-action-text-color);background:var(--dahn-action-surface-background);cursor:pointer;";
  const tooltip = document.createElement("span");
  tooltip.textContent = displayName;
  tooltip.id = `visualizer-name-${crypto.randomUUID()}`;
  tooltip.setAttribute("role", "tooltip");
  button.setAttribute("aria-describedby", tooltip.id);
  tooltip.hidden = true;
  tooltip.setAttribute("popover", "manual");
  tooltip.style.cssText = "position:absolute;bottom:calc(100% + 4px);right:0;white-space:nowrap;max-width:90vw;padding:6px 8px;border:1px solid var(--dahn-slot-border-color);background:var(--dahn-panel-surface-background);color:var(--dahn-canvas-text-color);font:14px/1.4 sans-serif;pointer-events:none;";
  const show = (visible) => {
    tooltip.hidden = !visible;
    if (visible && tooltip.showPopover) {
      tooltip.showPopover();
      const rect = button.getBoundingClientRect();
      Object.assign(tooltip.style, { position: "fixed", margin: "0", right: "auto", left: `${Math.max(4, Math.min(rect.left, window.innerWidth - tooltip.offsetWidth - 4))}px`, top: "auto", bottom: `${window.innerHeight - rect.top + 4}px` });
    } else if (!visible && tooltip.hidePopover) tooltip.hidePopover();
  };
  for (const name of ["mouseenter", "focus"]) button.addEventListener(name, () => show(true));
  for (const name of ["mouseleave", "blur"]) button.addEventListener(name, () => show(false));
  button.addEventListener("keydown", (event) => {
    if (event.key === "Escape") show(false);
  });
  const occurrenceId = `visualizer-slot-${crypto.randomUUID()}`;
  const target = () => ({
    occurrenceId,
    context: transaction,
    owner,
    slot,
    subject: subject2,
    selectedVisualizer,
    displayName,
    regionLabel,
    element,
    invoker: button,
    isLive: () => element.isConnected && element.contains(button)
  });
  selections.set(element, target);
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    show(false);
    if (!element.isConnected) return;
    element.dispatchEvent(new CustomEvent(VISUALIZER_INFORMATION_EVENT, { bubbles: true, composed: true, detail: withVisualizerComposition(target()) }));
  });
  container.append(button, tooltip);
  const position = getComputedStyle(element).position;
  if (!position || position === "static") element.style.position = "relative";
  if (placement === "start") element.style.paddingInlineStart = "24px";
  else element.style.paddingInlineEnd = "24px";
  element.append(container);
}

// host/ui/src/dahn/runtime/traversal-layout.ts
function placeTraversal(cells, target, established = false) {
  const source = cells.find((cell) => cell.id === target.parent);
  const forward = target.axis === "horizontal" ? "column" : "row";
  const cross = target.axis === "horizontal" ? "row" : "column";
  const siblings = cells.filter((cell) => cell !== target && cell.parent === source.id && cell.axis === target.axis);
  if (!siblings.length && !established) {
    for (const cell of cells) if (cell !== target && cell[forward] > source[forward]) cell[forward]++;
  }
  target[forward] = source[forward] + 1;
  target[cross] = source[cross];
  const canonical = siblings.find((cell) => cell[cross] === source[cross]);
  if (canonical) {
    const moving = siblings.filter((cell) => cell[cross] >= canonical[cross]);
    for (const root of moving) for (const cell of descendants(cells, root.id)) cell[cross]++;
  }
  resolveCollisions(cells, target.id, true);
}
function promoteTraversal(cells, incomingId, outgoingId) {
  const incoming = cells.find((cell) => cell.id === incomingId);
  const source = cells.find((cell) => cell.id === incoming.parent);
  const outgoing = cells.find((cell) => cell.id === outgoingId);
  const old = { row: incoming.row, column: incoming.column };
  const canonical = { row: source.row + (incoming.axis === "vertical" ? 1 : 0), column: source.column + (incoming.axis === "horizontal" ? 1 : 0) };
  const translate = (root, position) => {
    const dr = position.row - root.row, dc = position.column - root.column;
    for (const cell of descendants(cells, root.id)) {
      cell.row += dr;
      cell.column += dc;
    }
  };
  if (outgoing && outgoing !== incoming) translate(outgoing, old);
  translate(incoming, canonical);
  resolveCollisions(cells, incoming.id, true);
}
function descendants(cells, root) {
  const ids = /* @__PURE__ */ new Set([root]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const cell of cells) if (cell.parent && ids.has(cell.parent) && !ids.has(cell.id)) {
      ids.add(cell.id);
      changed = true;
    }
  }
  return cells.filter((cell) => ids.has(cell.id));
}
function compactTraversal(cells, _parent, _axis, _preferred) {
  const rows = [...new Set(cells.map((cell) => cell.row))].sort((a, b) => a - b);
  const columns = [...new Set(cells.map((cell) => cell.column))].sort((a, b) => a - b);
  for (const cell of cells) {
    cell.row = rows.indexOf(cell.row);
    cell.column = columns.indexOf(cell.column) + 1;
  }
}
function resolveCollisions(cells, protectedId, outwardOnly = false) {
  const byId = new Map(cells.map((cell) => [cell.id, cell]));
  const ancestry = (cell) => {
    const path = [cell];
    while (path[0].parent) path.unshift(byId.get(path[0].parent));
    return path;
  };
  for (let pass = 0; pass < cells.length * cells.length * 4; pass++) {
    const occupied = /* @__PURE__ */ new Map();
    let pair;
    for (const cell of cells) {
      const key = `${cell.row}:${cell.column}`;
      if (occupied.has(key)) {
        pair = [occupied.get(key), cell];
        break;
      }
      occupied.set(key, cell);
    }
    if (!pair) return;
    const [left, right] = pair.map(ancestry);
    let split = 0;
    while (left[split]?.id === right[split]?.id) split++;
    const protectedParent = byId.get(protectedId)?.parent;
    const branches = [...left.slice(split), ...right.slice(split)].sort((a, b) => a.order - b.order);
    let translated = false;
    for (const branch of branches) {
      const subtree = descendants(cells, branch.id);
      const obstacle = pair.find((cell) => !subtree.includes(cell));
      if (!obstacle) continue;
      const axis = branch.axis === "horizontal" ? "row" : "column";
      const siblings = cells.filter((cell) => cell.parent === branch.parent && cell.axis === branch.axis).sort((a, b) => a[axis] - b[axis]);
      const index = siblings.indexOf(branch);
      const preferred = branch[axis] <= obstacle[axis] ? -1 : 1;
      for (const direction of outwardOnly ? [1] : [preferred, -preferred]) {
        const roots = direction < 0 ? siblings.slice(0, index + 1) : siblings.slice(index);
        const moving = new Set(roots.flatMap((root) => descendants(cells, root.id)));
        if (moving.has(obstacle)) continue;
        if (moving.has(byId.get(protectedId)) !== moving.has(byId.get(protectedParent))) continue;
        const boundary = direction < 0 ? Math.max(...[...moving].map((cell) => cell[axis])) : Math.min(...[...moving].map((cell) => cell[axis]));
        const shift = obstacle[axis] + direction - boundary;
        if (Math.sign(shift) !== direction) continue;
        for (const cell of moving) cell[axis] += shift;
        translated = true;
        break;
      }
      if (translated) break;
    }
    if (!translated) throw new Error("Traversal projection cannot separate retained branches.");
  }
  throw new Error("Traversal projection did not converge.");
}

// host/ui/src/dahn/runtime/destination-paint.ts
function destinationPaint() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

// host/ui/src/dahn/runtime/navigation-profile.ts
var NavigationProfile = class _NavigationProfile {
  started = performance.now();
  run = (/* @__PURE__ */ new Date()).toISOString();
  phase = "queue wait";
  phaseStarted = this.started;
  phases = [];
  finished = false;
  static start() {
    try {
      return localStorage.getItem("map.profileNavigation") === "1" ? new _NavigationProfile() : void 0;
    } catch {
      return void 0;
    }
  }
  /** Begin command capture only after this operation owns the transaction queue. */
  begin(initialPhase = "relationship name") {
    performance.mark("map.navigation.active", { detail: this.run });
    this.next(initialPhase);
  }
  next(phase) {
    const now = performance.now();
    this.phases.push({ phase: this.phase, start: this.phaseStarted, ms: now - this.phaseStarted });
    this.phase = phase;
    this.phaseStarted = now;
  }
  finish(outcome) {
    if (this.finished) return;
    this.finished = true;
    this.next("finished");
    const commands = performance.getEntriesByName("map.navigation.ipc", "measure").filter((entry) => entry.detail.run === this.run).map((entry) => ({
      ...entry.detail,
      ms: entry.duration,
      phase: [...this.phases].reverse().find((phase) => phase.start <= entry.startTime)?.phase
    }));
    const modules = performance.getEntriesByName("map.navigation.module", "measure").filter((entry) => entry.detail.run === this.run).map((entry) => ({ ...entry.detail, ms: entry.duration }));
    const totals = /* @__PURE__ */ new Map();
    for (const entry of commands) {
      const row = totals.get(entry.command) ?? { command: entry.command, count: 0, totalMs: 0, maxMs: 0 };
      row.count++;
      row.totalMs += entry.ms;
      row.maxMs = Math.max(row.maxMs, entry.ms);
      totals.set(entry.command, row);
    }
    const report = {
      run: this.run,
      outcome,
      totalMs: performance.now() - this.started,
      phases: this.phases.map(({ phase, ms }) => ({ phase, ms })),
      commands,
      modules,
      commandTotals: [...totals.values()].sort((a, b) => b.totalMs - a.totalMs)
    };
    performance.clearMarks("map.navigation.active");
    performance.clearMeasures("map.navigation.ipc");
    performance.clearMeasures("map.navigation.module");
    console.info("[MAP navigation profile]", JSON.stringify(report));
    console.table(report.phases);
    console.table(report.commandTotals);
    try {
      const previous = JSON.parse(localStorage.getItem("map.navigationProfiles") ?? "[]");
      localStorage.setItem("map.navigationProfiles", JSON.stringify([...previous.slice(-4), report]));
    } catch {
    }
  }
};

// host/ui/src/dahn/runtime/successful-visualizer-use.ts
var sequences = /* @__PURE__ */ new Map();
function reportSuccessfulVisualizerUse(transaction, request, selected2, prepared, occurrenceId) {
  let previous = sequences.get(prepared.reportSession) ?? 0;
  const clockKey = "dahn-visualizer-publication-clock";
  try {
    const stored = JSON.parse(sessionStorage.getItem(clockKey) ?? "null");
    if (stored?.session === prepared.reportSession && Number.isSafeInteger(stored.sequence)) previous = Math.max(previous, stored.sequence);
  } catch {
  }
  const sequence = Math.max(previous + 1, Date.now() * 1e3);
  try {
    sessionStorage.setItem(clockKey, JSON.stringify({ session: prepared.reportSession, sequence }));
  } catch {
  }
  sequences.set(prepared.reportSession, sequence);
  const report = { session: prepared.reportSession, occurrenceId, sequence };
  void transaction.recordVisualizerUse(request, selected2, prepared.usage, "explicit", report).catch((error) => console.warn("[DAHN] Unable to capture Visualizer defaults", error));
}

// host/ui/src/dahn/runtime/semantic-work.ts
var schedulers = /* @__PURE__ */ new WeakMap();
var SemanticWork = class {
  constructor(limit = 4, backgroundLimit = 2, onSemanticChange) {
    this.limit = limit;
    this.backgroundLimit = backgroundLimit;
    this.onSemanticChange = onSemanticChange;
    if (!Number.isInteger(limit) || !Number.isInteger(backgroundLimit) || backgroundLimit < 1 || limit <= backgroundLimit) throw new Error("Reserve capacity for interactive work");
  }
  limit;
  backgroundLimit;
  onSemanticChange;
  queue = [];
  active = 0;
  exclusiveActive = false;
  backgroundActive = 0;
  pauses = 0;
  drained = /* @__PURE__ */ new Set();
  refresh = /* @__PURE__ */ new Set();
  epoch = 0;
  /** Captured by consumers to reject results from an obsolete semantic context. */
  get revision() {
    return this.epoch;
  }
  get paused() {
    return this.pauses > 0;
  }
  /** Work must not await another job on this scheduler while occupying a slot. */
  run(work, background = false) {
    return this.enqueue(work, background, false);
  }
  /** Guest responses replace transaction pools. A materialization creates transient
   * invocation/projection holons, so an older read response must not cross it.
   * Keep read discovery concurrent; isolate realization until that protocol changes.
   */
  realize(work) {
    return this.enqueue(work, false, true);
  }
  enqueue(work, background, exclusive) {
    return new Promise((resolve, reject) => {
      this.queue.push({ background, exclusive, run: async () => {
        try {
          resolve(await work());
        } catch (error) {
          reject(error);
        }
      } });
      this.pump();
    });
  }
  /** Refresh every occurrence in this transaction after a semantic change. */
  invalidate() {
    ++this.epoch;
    this.onSemanticChange?.();
    for (const refresh of this.refresh) refresh();
  }
  onInvalidate(refresh) {
    this.refresh.add(refresh);
    return () => {
      this.refresh.delete(refresh);
    };
  }
  /** Future editors await this before their first staged mutation, not just Submit.
   * Release after Submit or Cancel; both may have changed staged state.
   */
  async pauseAndDrain() {
    ++this.pauses;
    this.invalidate();
    if (this.active) await new Promise((resolve) => this.drained.add(resolve));
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.invalidate();
      --this.pauses;
      this.pump();
    };
  }
  pump() {
    while (!this.pauses && !this.exclusiveActive && this.active < this.limit) {
      let index = this.queue.findIndex((item) => !item.background);
      if (index < 0 && this.backgroundActive < this.backgroundLimit) index = this.queue.findIndex((item) => item.background);
      if (index < 0) return;
      if (this.queue[index].exclusive && this.active) return;
      const [job] = this.queue.splice(index, 1);
      this.exclusiveActive = job.exclusive;
      ++this.active;
      if (job.background) ++this.backgroundActive;
      void job.run().finally(() => {
        --this.active;
        if (job.exclusive) this.exclusiveActive = false;
        if (job.background) --this.backgroundActive;
        if (!this.active) {
          for (const resolve of this.drained) resolve();
          this.drained.clear();
        }
        this.pump();
      });
    }
  }
};
function semanticWork(transaction) {
  let scheduler = schedulers.get(transaction);
  if (!scheduler) {
    scheduler = new SemanticWork(4, 2, () => transaction.invalidateVisualizerBindings?.());
    schedulers.set(transaction, scheduler);
  }
  return scheduler;
}

// host/ui/src/dahn/runtime/path-navigator.ts
var nextOccurrence = 0;
var identity = () => `dahn-occurrence-${++nextOccurrence}`;
var PathNavigator = class {
  constructor(transaction, parentVisualizer, root, subject2, selectedVisualizer, nodeSlot, selectionTheme, realize, openExploration, contextFor = () => transaction, inspectVisualizer, replacementPublished) {
    this.transaction = transaction;
    this.parentVisualizer = parentVisualizer;
    this.nodeSlot = nodeSlot;
    this.selectionTheme = selectionTheme;
    this.realize = realize;
    this.openExploration = openExploration;
    this.contextFor = contextFor;
    this.inspectVisualizer = inspectVisualizer;
    this.replacementPublished = replacementPublished;
    this.root = this.occurrence(root, subject2, selectedVisualizer, 0, 1);
    this.focus = { occurrenceId: this.root.id, mode: "restore" };
    this.unsubscribeInvalidation = semanticWork(transaction).onInvalidate(() => {
      this.cancelCheck();
      this.cancelAttempt(false);
      for (const occurrence of this.path()) {
        occurrence.choiceAbort?.abort();
        ++occurrence.generation;
        occurrence.pending = false;
        occurrence.message = void 0;
        occurrence.retry = void 0;
        this.singularState(occurrence, { state: "unresolved", active: occurrence.singular.active });
      }
      this.publish();
    });
  }
  transaction;
  parentVisualizer;
  nodeSlot;
  selectionTheme;
  realize;
  openExploration;
  contextFor;
  inspectVisualizer;
  replacementPublished;
  root;
  listeners = /* @__PURE__ */ new Set();
  focus;
  disposed = false;
  attempt;
  check;
  reservation;
  unsubscribeInvalidation;
  subscribe(render) {
    if (this.disposed) return () => {
    };
    this.listeners.add(render);
    render(this.projection(), this.focus, this.reservation?.destination);
    return () => this.listeners.delete(render);
  }
  continuations(owner) {
    return [
      ...owner.child ? [owner.child] : [],
      ...owner.alternatives,
      ...owner.right ? [owner.right] : [],
      ...owner.horizontalAlternatives
    ];
  }
  subtree(root) {
    return [root, ...this.continuations(root).flatMap((child) => this.subtree(child))];
  }
  path() {
    return (this.root ? this.subtree(this.root) : []).sort((a, b) => a.row - b.row || a.column - b.column);
  }
  publish() {
    if (!this.disposed) for (const render of this.listeners) render(this.projection(), this.focus, this.reservation?.destination);
  }
  /** Restores an existing occurrence without moving it or changing its provenance. */
  restore(occurrenceId) {
    if (this.disposed || !this.path().some((item) => item.id === occurrenceId)) return;
    this.cancelCheck();
    this.cancelAttempt(false);
    this.focus = { occurrenceId, mode: "restore" };
    this.publish();
  }
  /** Resolve a live occurrence without changing its topology or sharing its identity. */
  reRoot(occurrenceId) {
    if (this.disposed || semanticWork(this.transaction).paused) return;
    const occurrence = this.path().find((item) => item.id === occurrenceId);
    if (occurrence) this.openExploration?.(occurrence.subject);
  }
  /** Remove a branch by occurrence identity; repeated/stale closes are harmless. */
  close(occurrenceId) {
    if (this.disposed) return;
    const occurrence = this.path().find((item) => item.id === occurrenceId);
    if (occurrence) this.removeBranches([occurrence]);
  }
  /** Collections are mediation identities on the owner, not additional grid cells. */
  closeCollection(ownerId, affordance) {
    if (this.disposed) return;
    const owner = this.path().find((item) => item.id === ownerId);
    if (!owner) return;
    const collectionId = owner.collections.get(affordance);
    const roots = this.continuations(owner).filter((item) => item.provenance?.kind === "collection-member" && item.provenance.collectionOccurrenceId === collectionId);
    if (!roots.every((root) => this.subtree(root).every((item) => this.dismissible(item)))) return;
    this.removeBranches(roots, collectionId);
    owner.collections.delete(affordance);
    owner.node.collectionActivation.close(affordance);
  }
  removeBranches(roots, collectionId) {
    if (!roots.every((root) => this.subtree(root).every((item) => this.dismissible(item)))) return;
    const before = this.path();
    const removed = new Set(roots.flatMap((root) => this.subtree(root)).map((item) => item.id));
    const destination = this.reservation?.destination;
    const cancelPending = !!this.attempt && (removed.has(this.attempt.owner.id) || collectionId !== void 0 && this.attempt.collectionOccurrenceId === collectionId);
    if (cancelPending && destination) removed.add(destination.id);
    const parents = new Map(before.map((item) => [item.id, item.provenance?.parentOccurrenceId]));
    if (destination) parents.set(destination.id, destination.parentOccurrenceId);
    const recover = (focus2) => {
      if (!focus2 || !removed.has(focus2.occurrenceId)) return focus2;
      let id = focus2.occurrenceId;
      while (id && removed.has(id)) id = parents.get(id);
      return id ? { occurrenceId: id, mode: "restore" } : void 0;
    };
    const focus = recover(this.focus);
    if (this.check && removed.has(this.check.owner.id)) this.cancelCheck();
    if (cancelPending) this.cancelAttempt(false);
    this.focus = focus;
    if (this.reservation) {
      this.reservation.previousFocus = recover(this.reservation.previousFocus);
      for (const id of removed) this.reservation.projections.delete(id);
    }
    for (const owner of before) {
      if (removed.has(owner.id)) continue;
      if (owner.child && removed.has(owner.child.id)) owner.child = void 0;
      if (owner.right && removed.has(owner.right.id)) owner.right = void 0;
      owner.alternatives = owner.alternatives.filter((item) => !removed.has(item.id));
      owner.horizontalAlternatives = owner.horizontalAlternatives.filter((item) => !removed.has(item.id));
      this.pruneTraversalGroups(owner);
      if (owner.singular.active && ![owner.right, ...owner.horizontalAlternatives].some((item) => item?.provenance?.affordance === owner.singular.active)) {
        const pending = this.check?.owner === owner || this.attempt?.owner === owner && this.attempt.axis === "horizontal";
        this.singularState(owner, pending ? { ...owner.singular, active: void 0 } : { state: "unresolved" });
      }
    }
    const affected = /* @__PURE__ */ new Map();
    for (const root of roots) if (root.provenance && !removed.has(root.provenance.parentOccurrenceId)) {
      const axes = affected.get(root.provenance.parentOccurrenceId) ?? /* @__PURE__ */ new Set();
      axes.add(root.provenance.kind === "singular-relationship" ? "horizontal" : "vertical");
      affected.set(root.provenance.parentOccurrenceId, axes);
    }
    for (const root of roots) this.release(root);
    if (this.root && removed.has(this.root.id)) this.root = void 0;
    for (const [id, axes] of affected) {
      const owner = this.path().find((item) => item.id === id);
      for (const axis of axes) {
        const children = axis === "horizontal" ? owner.horizontalAlternatives : owner.alternatives;
        if (axis === "horizontal" && !owner.right) owner.right = children.pop();
        if (axis === "vertical" && !owner.child) owner.child = children.pop();
        const preferred = axis === "horizontal" ? owner.right : owner.child;
        const cells = this.layoutCells();
        compactTraversal(cells, id, axis, preferred?.id);
        this.applyCells(cells);
        if (this.reservation) {
          const projected = this.layoutCells(true);
          compactTraversal(projected, id, axis, preferred?.id);
          this.applyCells(projected, true);
        }
      }
    }
    if (this.check) this.check.owner.pending = true;
    this.publish();
  }
  /** A cancelled or removed group's first attempt must not reserve future group order. */
  pruneTraversalGroups(owner) {
    const live = new Set(this.continuations(owner).map((item) => item.provenance?.traversal?.groupId));
    if (this.attempt?.owner === owner && this.reservation) live.add(this.reservation.target.group);
    for (const [affordance, group] of owner.traversalGroups) if (!live.has(group.groupId)) owner.traversalGroups.delete(affordance);
  }
  traversal(owner, affordance) {
    let group = owner.traversalGroups.get(affordance);
    if (!group) {
      group = { groupId: identity(), groupOrder: nextOccurrence, label: affordance.label };
      owner.traversalGroups.set(affordance, group);
    }
    return group;
  }
  layoutCells(projected = false) {
    const cells = this.path().filter((item) => !projected || !this.reservation?.projections.get(item.id)?.occluded).map((item) => ({
      id: item.id,
      parent: item.provenance?.parentOccurrenceId,
      axis: item.provenance?.kind === "singular-relationship" ? "horizontal" : "vertical",
      group: item.provenance?.traversal?.groupId ?? item.provenance?.affordance,
      groupOrder: item.provenance?.traversal?.groupOrder,
      order: item.order,
      row: item.row,
      column: item.column,
      ...projected ? this.reservation?.projections.get(item.id) : void 0
    }));
    if (projected && this.reservation) {
      const destination = this.reservation.destination;
      cells.push({ ...this.reservation.target, ...destination });
    }
    return cells;
  }
  /** Band identities follow translation; a split band shares its prior allocation basis. */
  applyCells(cells, projected = false) {
    const positions = projected && this.reservation ? new Map([...this.reservation.projections, [this.reservation.destination.id, this.reservation.destination]]) : new Map(this.path().map((item) => [item.id, item]));
    const bands = (axis, field) => {
      const ids = /* @__PURE__ */ new Map();
      for (const cell of [...cells].sort((a, b) => a.order - b.order)) {
        if (!ids.has(cell[axis])) ids.set(cell[axis], positions.get(cell.id)?.[field] ?? identity());
      }
      const used = /* @__PURE__ */ new Set();
      for (const [coordinate, id] of ids) {
        if (used.has(id)) ids.set(coordinate, identity());
        used.add(ids.get(coordinate));
      }
      return ids;
    };
    const rows = bands("row", "rowId"), columns = bands("column", "columnId");
    for (const cell of cells) {
      const position = positions.get(cell.id);
      if (position) Object.assign(position, { row: cell.row, column: cell.column, rowId: rows.get(cell.row), columnId: columns.get(cell.column) });
    }
  }
  occurrence(node, subject2, selectedVisualizer, row, column, provenance) {
    const occurrence = {
      id: identity(),
      rowId: `row-${row}`,
      columnId: `column-${column}`,
      row,
      column,
      subject: subject2,
      order: nextOccurrence,
      traversalGroups: /* @__PURE__ */ new Map(),
      selectedVisualizer,
      provenance,
      element: node.element,
      node,
      pending: false,
      generation: 0,
      traversed: false,
      alternatives: [],
      horizontalAlternatives: [],
      singular: { state: "unresolved" },
      collections: /* @__PURE__ */ new Map()
    };
    this.bindOccurrence(occurrence);
    return occurrence;
  }
  bindOccurrence(occurrence) {
    const { node, subject: subject2, selectedVisualizer } = occurrence;
    node.relationshipDiscovery?.startAfterDisplay(node.element);
    const control = node.element;
    if (this.inspectVisualizer && control.setVisualizerInformationHandler) {
      let displayName = "Visualizer";
      const target = (invoker) => ({
        occurrenceId: occurrence.id,
        context: this,
        owner: this.parentVisualizer,
        slot: this.nodeSlot,
        subject: subject2,
        selectedVisualizer,
        displayName,
        element: node.element,
        invoker,
        choices: {
          discover: () => semanticWork(this.contextFor(subject2)).run(() => this.contextFor(subject2).discoverVisualizers({
            subject: subject2,
            requestedKind: "node",
            owner: { visualizer: this.parentVisualizer },
            slot: this.nodeSlot,
            theme: this.selectionTheme()
          }, selectedVisualizer, true)),
          choose: node.supportsReplacement ? (candidate, current2, signal) => this.replaceVisualizer(occurrence, node, candidate, current2, signal) : void 0,
          replacementUnavailableReason: node.supportsReplacement ? void 0 : "This result view can be inspected, but changing its Visualizer is not yet supported. Its owner must preserve the result and collection state."
        },
        isLive: () => !this.disposed && this.path().includes(occurrence) && occurrence.node === node && node.element.isConnected
      });
      const invoke2 = (invoker) => {
        if (this.disposed || !this.path().includes(occurrence) || !node.element.isConnected) return;
        this.inspectVisualizer(target(invoker));
      };
      occurrence.inspectVisualizer = invoke2;
      control.setVisualizerInformationHandler(invoke2, "Visualizer");
      registerVisualizerInspection(node.element, () => target(node.element.querySelector("[data-visualizer-information]") ?? node.element));
      void semanticWork(this.contextFor(subject2)).run(async () => {
        const name = await selectedVisualizer.propertyValue("DisplayName");
        return name && "StringValue" in name ? name.StringValue : await selectedVisualizer.key() ?? await selectedVisualizer.versionedKey();
      }).then((name) => {
        displayName = name;
        if (!this.disposed && this.path().includes(occurrence) && occurrence.node === node) control.setVisualizerInformationHandler?.(invoke2, name);
      }).catch(() => {
      });
    }
    node.collectionActivation.setBeforeChange(() => {
      if (this.disposed) return false;
      if (this.attempt?.owner === occurrence && this.attempt.axis === "vertical") {
        this.cancelAttempt(false);
        occurrence.pending = this.check?.owner === occurrence;
        this.publish();
      }
      if (this.check?.owner === occurrence || this.attempt?.owner === occurrence && this.attempt.axis === "horizontal") return true;
      ++occurrence.generation;
      occurrence.pending = false;
      occurrence.message = void 0;
      occurrence.retry = void 0;
      this.publish();
      return true;
    });
  }
  /** Preparation never mutates the live occurrence; publication retains its owner identity. */
  replaceVisualizer(occurrence, prior, candidate, sessionCurrent, signal) {
    const transaction = this.contextFor(occurrence.subject);
    const profile = NavigationProfile.start();
    occurrence.choiceAbort?.abort();
    return transaction.withVisualizerUsageBatch(() => this.replaceVisualizerInBatch(occurrence, prior, candidate, sessionCurrent, signal, profile));
  }
  async replaceVisualizerInBatch(occurrence, prior, candidate, sessionCurrent, signal, profile) {
    occurrence.choiceAbort?.abort();
    const cancellation = occurrence.choiceAbort = new AbortController();
    const abort = () => cancellation.abort();
    signal?.addEventListener("abort", abort, { once: true });
    if (signal?.aborted) abort();
    const choice = occurrence.choiceGeneration = (occurrence.choiceGeneration ?? 0) + 1;
    const generation = occurrence.generation;
    const transaction = this.contextFor(occurrence.subject);
    const work = semanticWork(transaction), revision = work.revision;
    const invalidateChoice = work.onInvalidate(abort);
    const current2 = () => !cancellation.signal.aborted && sessionCurrent() && !this.disposed && !work.paused && revision === work.revision && this.path().includes(occurrence) && occurrence.node === prior && prior.element.isConnected && choice === occurrence.choiceGeneration && generation === occurrence.generation;
    const requireCurrent = () => {
      if (!current2()) throw new Error("This Visualizer choice was cancelled or superseded.");
    };
    const request = {
      subject: occurrence.subject,
      requestedKind: "node",
      owner: { visualizer: this.parentVisualizer },
      slot: this.nodeSlot,
      theme: this.selectionTheme()
    };
    let prepared;
    let published = false;
    let outcome = "visualizer replacement failed";
    const clearPreparation = () => {
      if (occurrence.choiceAbort !== cancellation || !occurrence.visualizerReplacement) return;
      delete occurrence.visualizerReplacement;
      this.publish();
    };
    cancellation.signal.addEventListener("abort", clearPreparation, { once: true });
    try {
      requireCurrent();
      if (!this.dismissible(occurrence)) throw new Error("Finish the active interaction before changing this Visualizer.");
      if (this.check?.owner === occurrence || this.attempt?.owner === occurrence) throw new Error("Finish navigation before changing this Visualizer.");
      occurrence.visualizerReplacement = { message: "Preparing visualizer\u2026", cancel: abort };
      this.publish();
      const selection = await work.realize(async () => {
        requireCurrent();
        profile?.begin("authorize visualizer choice");
        const selected2 = await transaction.chooseVisualizer(request, candidate);
        requireCurrent();
        profile?.next("select visualizer usage");
        const usage = await transaction.selectVisualizerUsage(request, selected2.selected);
        requireCurrent();
        profile?.next("realize replacement node");
        prepared = await this.realize(occurrence.subject, selected2.selected, (stage) => profile?.next(stage), usage.usage);
        if (!prepared.ready) throw new Error("Selected Node has no explicit initialization promise.");
        profile?.next("initialize replacement node");
        await untilCancelled(prepared.ready, cancellation.signal);
        requireCurrent();
        if (prepared.element.querySelector('[data-dahn-region-state="unavailable"]')) throw new Error("A required Node region could not be initialized.");
        return { selected: selected2.selected, usage };
      });
      requireCurrent();
      profile?.next("capture collection state");
      const state = await prior.collectionActivation.captureViewState?.();
      if (state) {
        profile?.next("restore collection state");
        if (state.active && !prepared.collectionActivation.restoreViewState) throw new Error("Selected Node cannot preserve the active collection.");
        const active = await prepared.collectionActivation.restoreViewState?.(state);
        requireCurrent();
        if (active) {
          const element = prepared.element;
          if (!element.restoreNodeCollectionSelection) throw new Error("Selected Node cannot restore the active collection.");
          element.restoreNodeCollectionSelection(active);
          await untilCancelled(prepared.collectionActivation.settled?.() ?? Promise.resolve(), cancellation.signal);
        }
      }
      requireCurrent();
      profile?.next("validate allocation and rebind navigation");
      if (!this.dismissible(occurrence)) throw new Error("Finish the active interaction before changing this Visualizer.");
      const oldControl = prior.element, newControl = prepared.element;
      const allocation = assignedNodePresentation(oldControl) ?? oldControl.getNodeInspectorAllocation?.();
      if (!allocation || !newControl.visualizerOperations || !newControl.setVisualizerInformationHandler) throw new Error("Node allocation participation is unavailable.");
      applyNodePresentation(newControl, allocation);
      const rebind = async (old) => {
        if (!old) return void 0;
        const identity2 = await old.relationship.descriptor.identity();
        for (const item of prepared.singularRelationships) if (await item.relationship.descriptor.identity() === identity2) return item;
        throw new Error("Selected Node cannot preserve the active relationship.");
      };
      const singular = { ...occurrence.singular, active: await rebind(occurrence.singular.active), attempted: await rebind(occurrence.singular.attempted) };
      const affordances = /* @__PURE__ */ new Map();
      const collections = /* @__PURE__ */ new Map();
      for (const [old, identity2] of occurrence.collections) {
        if (old.kind === "result" && prior.ownedCollectionContext && prior.ownedCollectionContext === prepared.ownedCollectionContext) {
          affordances.set(old, old);
          collections.set(old, identity2);
          continue;
        }
        if (old.kind !== "relationship") throw new Error("Collection selection cannot be transferred.");
        const relationshipIdentity = await old.relationship.descriptor.identity();
        let replacement;
        for (const item of prepared.collectionAffordances ?? []) if (item.kind === "relationship" && await item.relationship.descriptor.identity() === relationshipIdentity) replacement = item;
        if (!replacement) throw new Error("Selected Node cannot preserve a retained collection target.");
        affordances.set(old, replacement);
        collections.set(replacement, identity2);
      }
      for (const child of this.continuations(occurrence)) if (child.provenance?.kind === "singular-relationship") {
        affordances.set(child.provenance.affordance, await rebind(child.provenance.affordance));
      }
      const provenance = this.continuations(occurrence).map((child) => ({
        child,
        prior: child.provenance,
        next: child.provenance && { ...child.provenance, affordance: affordances.get(child.provenance.affordance) ?? child.provenance.affordance }
      }));
      const groups = new Map([...occurrence.traversalGroups].map(([item, group]) => [affordances.get(item) ?? item, group]));
      requireCurrent();
      if (!this.dismissible(occurrence)) throw new Error("Finish the active interaction before changing this Visualizer.");
      if (this.check?.owner === occurrence || this.attempt?.owner === occurrence) throw new Error("Finish navigation before changing this Visualizer.");
      applyNodePresentation(newControl, oldControl.getNodeInspectorAllocation());
      prepared.collectionActivation.restoreCurrentViewState?.(prior.collectionActivation.captureCurrentViewState?.());
      const previous = {
        node: prior,
        element: occurrence.element,
        selectedVisualizer: occurrence.selectedVisualizer,
        visualizerUsage: occurrence.visualizerUsage,
        singular: occurrence.singular,
        collections: occurrence.collections,
        traversalGroups: occurrence.traversalGroups
      };
      Object.assign(occurrence, {
        node: prepared,
        element: prepared.element,
        selectedVisualizer: selection.selected,
        visualizerUsage: selection.usage.usage,
        singular,
        collections,
        traversalGroups: groups
      });
      for (const item of provenance) item.child.provenance = item.next;
      let undoAdoption;
      try {
        profile?.next("publish replacement");
        this.bindOccurrence(occurrence);
        newControl.setSingularNavigationState?.(singular);
        undoAdoption = prepared.adoptOwnedPresentation?.();
        delete occurrence.visualizerReplacement;
        this.publish();
      } catch (error) {
        undoAdoption?.();
        Object.assign(occurrence, previous);
        for (const item of provenance) item.child.provenance = item.prior;
        this.bindOccurrence(occurrence);
        this.publish();
        throw error;
      }
      published = true;
      transaction.confirmVisualizerUsagePresentation();
      outcome = "visualizer replaced";
      ++occurrence.generation;
      this.replacementPublished?.(prepared, occurrence === this.root);
      try {
        this.disposeNode(prior);
      } catch (error) {
        console.error("[DAHN] Retired Node cleanup failed", error);
      }
      reportSuccessfulVisualizerUse(transaction, request, selection.selected, selection.usage, occurrence.id);
      const target = selectedVisualizerInspection(prepared.element);
      if (!target) throw new Error("Replacement has no Visualizer information binding.");
      return target;
    } finally {
      profile?.finish(cancellation.signal.aborted ? "visualizer replacement cancelled" : outcome);
      cancellation.signal.removeEventListener("abort", clearPreparation);
      clearPreparation();
      invalidateChoice();
      signal?.removeEventListener("abort", abort);
      if (occurrence.choiceAbort === cancellation) occurrence.choiceAbort = void 0;
      if (prepared && !published) {
        this.disposeNode(prepared);
        prepared.element.remove();
      }
    }
  }
  projection() {
    const projections = this.reservation?.projections;
    return this.path().map((item) => projections?.has(item.id) ? { ...item, ...projections.get(item.id) } : item).sort((a, b) => a.row - b.row || a.column - b.column);
  }
  cancelCheck() {
    if (!this.check) return;
    const { owner } = this.check;
    this.check.restoreDestination?.();
    this.check = void 0;
    owner.pending = this.attempt?.owner === owner && !!this.reservation?.destination.pending;
    if (this.attempt?.owner !== owner) {
      owner.message = void 0;
      owner.retry = void 0;
      this.singularState(owner, { state: owner.singular.active ? "loaded" : "unresolved", active: owner.singular.active });
    }
  }
  cancelAttempt(publish = true) {
    if (!this.attempt) return;
    const { owner, axis } = this.attempt;
    ++owner.generation;
    owner.pending = false;
    owner.message = void 0;
    owner.retry = void 0;
    if (axis === "horizontal") this.singularState(owner, { state: owner.singular.active ? "loaded" : "unresolved", active: owner.singular.active });
    if (this.reservation) this.focus = this.reservation.previousFocus;
    this.reservation = void 0;
    this.attempt = void 0;
    this.pruneTraversalGroups(owner);
    if (publish) this.publish();
  }
  /** Project retention rules without releasing a leaf or publishing a semantic edge. */
  reserveDestination(owner, axis, message, traversal) {
    const projections = new Map(this.path().map((item) => [item.id, {
      row: item.row,
      rowId: item.rowId,
      column: item.column,
      columnId: item.columnId,
      occluded: false
    }]));
    const previous = axis === "horizontal" ? owner.right : owner.child;
    if (previous && !previous.traversed) projections.get(previous.id).occluded = true;
    const cells = this.layoutCells().filter((cell) => cell.id !== (previous && !previous.traversed ? previous.id : void 0));
    const target = {
      id: identity(),
      parent: owner.id,
      axis,
      group: traversal.groupId,
      groupOrder: traversal.groupOrder,
      order: nextOccurrence,
      row: owner.row,
      column: owner.column
    };
    cells.push(target);
    placeTraversal(cells, target, !!previous);
    const destination = {
      id: target.id,
      row: target.row,
      rowId: identity(),
      column: target.column,
      columnId: identity(),
      parentOccurrenceId: owner.id,
      axis,
      element: document.createElement("div"),
      pending: true,
      message,
      traversal,
      cancel: () => {
        if (this.reservation?.destination === destination) {
          this.cancelCheck();
          this.cancelAttempt();
        }
      }
    };
    this.reservation = { destination, target, projections, previousFocus: this.focus };
    this.applyCells(cells, true);
    this.focus = { occurrenceId: destination.id, mode: "traverse" };
    this.publish();
    return destination;
  }
  commitDestination(owner, candidate, destination) {
    const prior = destination.axis === "horizontal" ? owner.right : owner.child;
    if (prior && !prior.traversed && !this.subtree(prior).every((item) => this.dismissible(item))) {
      throw new Error("An action is executing in the destination being replaced.");
    }
    const reservation = this.reservation;
    for (const item of this.path()) {
      const position = reservation.projections.get(item.id);
      item.row = position.row;
      item.rowId = position.rowId;
      item.column = position.column;
      item.columnId = position.columnId;
    }
    const horizontal = destination.axis === "horizontal";
    const previous = horizontal ? owner.right : owner.child;
    if (previous?.traversed) (horizontal ? owner.horizontalAlternatives : owner.alternatives).push(previous);
    else if (previous) this.release(previous);
    candidate.id = destination.id;
    candidate.order = reservation.target.order;
    candidate.rowId = destination.rowId;
    candidate.columnId = destination.columnId;
    if (horizontal) owner.right = candidate;
    else owner.child = candidate;
    owner.traversed = true;
    this.reservation = void 0;
    this.attempt = void 0;
    this.pruneTraversalGroups(owner);
  }
  /** Accepts a newer member intent even while obsolete host work is draining. */
  inspect(intent, retryDestination) {
    if (this.disposed || semanticWork(this.transaction).paused || !intent.source.isConnected) return;
    if (retryDestination && this.reservation?.destination !== retryDestination) return;
    const path = this.path();
    const owner = path.find((item) => item.node.collectionActivation.sourceAffordance(intent.source));
    if (!owner) return;
    if (this.attempt?.owner === owner && this.attempt.reference === intent.reference && owner.pending) return;
    this.cancelCheck();
    if (!retryDestination) this.cancelAttempt(false);
    const affordance = owner.node.collectionActivation.sourceAffordance(intent.source);
    let collectionOccurrenceId = owner.collections.get(affordance);
    if (!collectionOccurrenceId) {
      collectionOccurrenceId = identity();
      owner.collections.set(affordance, collectionOccurrenceId);
    }
    this.attempt = { owner, axis: "vertical", reference: intent.reference, collectionOccurrenceId };
    const provenance = { kind: "collection-member", parentOccurrenceId: owner.id, collectionOccurrenceId, affordance, traversal: this.traversal(owner, affordance) };
    const generation = ++owner.generation;
    const work = semanticWork(this.transaction);
    const revision = work.revision;
    const current2 = () => !this.disposed && revision === work.revision && owner.generation === generation && intent.source.isConnected && owner.node.collectionActivation.sourceAffordance(intent.source) === affordance;
    owner.pending = true;
    owner.requestAxis = "vertical";
    owner.message = void 0;
    owner.retry = void 0;
    const known = this.continuations(owner).find((item) => item.subject.equals(intent.reference) && item.provenance?.kind === "collection-member" && item.provenance.collectionOccurrenceId === collectionOccurrenceId);
    if (known) {
      this.cancelAttempt(false);
      if (!this.promote(owner, known, "vertical")) return;
      this.focus = { occurrenceId: known.id, mode: "traverse" };
      this.publish();
      return;
    }
    const destination = retryDestination ?? this.reserveDestination(owner, "vertical", "Opening selected holon\u2026", provenance.traversal);
    destination.pending = true;
    destination.message = "Opening selected holon\u2026";
    destination.retry = void 0;
    this.publish();
    const painted = destinationPaint();
    void (async () => {
      let candidate;
      try {
        await painted;
        if (!current2()) return;
        await this.contextFor(intent.reference).withVisualizerUsageBatch(() => work.realize(async () => {
          if (!current2()) return;
          const selection = await this.contextFor(intent.reference).selectVisualizer({ subject: intent.reference, requestedKind: "node", slot: this.nodeSlot, owner: { visualizer: this.parentVisualizer }, theme: this.selectionTheme() });
          if (!current2()) return;
          candidate = await this.realize(intent.reference, selection.selected);
          if (!current2()) {
            candidate.collectionActivation.dispose();
            return;
          }
          this.commitDestination(owner, this.occurrence(candidate, intent.reference, selection.selected, destination.row, destination.column, provenance), destination);
          await this.contextFor(intent.reference).recordSelectedVisualizerUse(selection.selected, `node-${destination.row}-${destination.column}`);
          this.contextFor(intent.reference).confirmVisualizerUsagePresentation();
        }));
      } catch (error) {
        candidate?.collectionActivation.dispose();
        if (!current2()) return;
        const message = `Unable to open holon: ${error instanceof Error ? error.message : String(error)}`;
        destination.pending = false;
        destination.message = message;
        destination.retry = () => {
          if (current2()) this.inspect(intent, destination);
        };
        if (affordance.kind === "relationship") owner.node.relationshipDiscovery?.retry(affordance);
      } finally {
        if (current2()) {
          owner.pending = false;
          this.publish();
        }
      }
    })();
  }
  /** Publish a retained continuation without reconstructing its bound state. */
  promote(owner, incoming, axis) {
    const outgoing = axis === "horizontal" ? owner.right : owner.child;
    if (outgoing === incoming) return true;
    if (outgoing && !outgoing.traversed && !this.subtree(outgoing).every((item) => this.dismissible(item))) return false;
    const cells = this.layoutCells().filter((cell) => outgoing?.traversed || cell.id !== outgoing?.id);
    promoteTraversal(cells, incoming.id, outgoing?.traversed ? outgoing.id : void 0);
    const alternatives = (axis === "horizontal" ? owner.horizontalAlternatives : owner.alternatives).filter((item) => item !== incoming);
    if (outgoing?.traversed) alternatives.push(outgoing);
    else if (outgoing) this.release(outgoing);
    if (axis === "horizontal") {
      owner.right = incoming;
      owner.horizontalAlternatives = alternatives;
    } else {
      owner.child = incoming;
      owner.alternatives = alternatives;
    }
    this.applyCells(cells);
    return true;
  }
  singularState(owner, state) {
    owner.singular = state;
    owner.element.setSingularNavigationState?.(state);
  }
  /** Validate before reserving space; a failed check leaves the current destination intact. */
  traverseRelationship(intent, retryDestination) {
    if (this.disposed || semanticWork(this.transaction).paused || !intent.source.isConnected) return;
    if (retryDestination && this.reservation?.destination !== retryDestination) return;
    const owner = this.path().find((item) => item.element === intent.source);
    if (!owner || !owner.node.singularRelationships.includes(intent.affordance)) return;
    const { affordance } = intent;
    if (this.check?.owner === owner && this.check.affordance === affordance && owner.pending) return;
    if (!retryDestination && this.attempt?.owner === owner && this.attempt.affordance === affordance && owner.pending) return;
    this.cancelCheck();
    const check = { owner, affordance };
    this.check = check;
    const work = semanticWork(this.transaction);
    const revision = work.revision;
    let accepted2 = false;
    let generation = owner.generation;
    const current2 = () => !this.disposed && revision === work.revision && intent.source.isConnected && (accepted2 ? owner.generation === generation : this.check === check);
    owner.pending = true;
    owner.requestAxis = "horizontal";
    owner.message = void 0;
    owner.retry = void 0;
    this.singularState(owner, { ...owner.singular, state: "loading", attempted: affordance });
    if (retryDestination) {
      const { pending, message, retry } = retryDestination;
      check.restoreDestination = () => {
        if (this.reservation?.destination === retryDestination) {
          Object.assign(retryDestination, { pending, message, retry });
        }
      };
      retryDestination.pending = true;
      retryDestination.retry = void 0;
      retryDestination.message = `Opening ${affordance.label}\u2026`;
    }
    this.publish();
    const profile = NavigationProfile.start();
    let outcome = "cancelled";
    void (async () => {
      let candidate;
      let destination = retryDestination;
      try {
        const reference = await work.run(async () => {
          if (!current2()) return void 0;
          profile?.begin();
          const name = await affordance.relationship.descriptor.relationshipName();
          if (!current2()) return void 0;
          profile?.next("target retrieval");
          const members = await owner.subject.relatedHolons(name);
          if (!current2()) return void 0;
          owner.node.relationshipDiscovery?.record(affordance, members.length);
          if (members.length > 1) throw new Error(`Expected at most one target, received ${members.length}`);
          return [...members][0] ?? null;
        });
        if (!current2() || reference === void 0) return;
        if (reference === null) {
          outcome = "empty";
          if (destination) {
            destination.pending = false;
            destination.message = `${affordance.label}: No target remains.`;
            destination.retry = () => this.traverseRelationship(intent, destination);
          } else owner.message = `${affordance.label}: no target. Existing navigation is unchanged.`;
          this.singularState(owner, { ...owner.singular, state: "loaded-empty" });
          return;
        }
        const known = [owner.right, ...owner.horizontalAlternatives].find((item) => item?.subject.equals(reference) && item.provenance?.affordance === affordance);
        this.check = void 0;
        if (!destination) this.cancelAttempt(false);
        accepted2 = true;
        generation = ++owner.generation;
        this.attempt = { owner, axis: "horizontal", reference, affordance };
        owner.pending = true;
        owner.requestAxis = "horizontal";
        this.singularState(owner, { ...owner.singular, state: "loading", attempted: affordance });
        if (known) {
          this.cancelAttempt(false);
          if (!this.promote(owner, known, "horizontal")) return;
          this.focus = { occurrenceId: known.id, mode: "traverse" };
          this.singularState(owner, { state: "loaded", active: affordance, attempted: affordance });
          outcome = "retained";
          this.publish();
          return;
        }
        destination ??= this.reserveDestination(owner, "horizontal", `Opening ${affordance.label}\u2026`, this.traversal(owner, affordance));
        const painted = destinationPaint();
        await painted;
        if (!current2()) return;
        await this.contextFor(reference).withVisualizerUsageBatch(() => work.realize(async () => {
          if (!current2()) return;
          profile?.next("select node");
          const selection = await this.contextFor(reference).selectVisualizer({ subject: reference, requestedKind: "node", slot: this.nodeSlot, owner: { visualizer: this.parentVisualizer }, theme: this.selectionTheme() });
          if (!current2()) return;
          candidate = await this.realize(reference, selection.selected, (stage) => profile?.next(stage));
          if (!current2()) {
            candidate.collectionActivation.dispose();
            return;
          }
          outcome = "new node";
          profile?.next("install node");
          const provenance = { kind: "singular-relationship", parentOccurrenceId: owner.id, affordance, traversal: this.traversal(owner, affordance) };
          this.commitDestination(owner, this.occurrence(candidate, reference, selection.selected, destination.row, destination.column, provenance), destination);
          this.singularState(owner, { state: "loaded", active: affordance, attempted: affordance });
          await this.contextFor(reference).recordSelectedVisualizerUse(selection.selected, `node-${destination.row}-${destination.column}`);
          this.contextFor(reference).confirmVisualizerUsagePresentation();
        }));
      } catch (error) {
        outcome = "error";
        candidate?.collectionActivation.dispose();
        if (!current2()) return;
        const message = `${affordance.label}: ${error instanceof Error ? error.message : String(error)}`;
        if (destination) {
          destination.pending = false;
          destination.message = message;
          destination.retry = () => this.traverseRelationship(intent, destination);
          owner.node.relationshipDiscovery?.retry(affordance);
        } else {
          owner.message = `${message}. Existing navigation is unchanged.`;
          owner.retry = () => {
            if (current2()) this.traverseRelationship(intent);
          };
        }
        this.singularState(owner, { ...owner.singular, state: "error" });
      } finally {
        profile?.next("publish and synchronous mount");
        if (current2()) {
          check.restoreDestination = void 0;
          owner.pending = this.attempt?.owner === owner && !!this.reservation?.destination.pending;
          this.publish();
        }
        profile?.finish(outcome);
      }
    })();
  }
  dismissible(occurrence) {
    return occurrence.node.actionActivations?.every((action) => action.canDismiss()) ?? true;
  }
  canDismiss() {
    return this.path().every((item) => this.dismissible(item));
  }
  disposeNode(node) {
    node.element.setVisualizerInformationHandler?.(void 0, "Visualizer");
    revokeVisualizerInformationControls(node.element);
    if (node.dispose) node.dispose();
    else {
      node.collectionActivation.dispose();
      for (const action of node.actionActivations ?? []) void action.dispose().catch(console.error);
    }
  }
  release(occurrence) {
    occurrence.choiceAbort?.abort();
    ++occurrence.generation;
    this.disposeNode(occurrence.node);
    for (const child of this.continuations(occurrence)) this.release(child);
  }
  dispose() {
    if (this.disposed || !this.canDismiss()) return;
    this.cancelCheck();
    this.cancelAttempt(false);
    this.disposed = true;
    this.unsubscribeInvalidation();
    if (this.root) this.release(this.root);
    this.listeners.clear();
  }
};
function untilCancelled(promise, signal) {
  return new Promise((resolve, reject) => {
    const cancel = () => reject(new Error("This Visualizer choice was cancelled or superseded."));
    void promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", cancel));
    if (signal.aborted) {
      cancel();
      return;
    }
    signal.addEventListener("abort", cancel, { once: true });
  });
}

// host/ui/src/dahn/visualizers/define-custom-element-once.ts
var registeredTags = /* @__PURE__ */ new WeakMap();
var nextImplementationId = 0;
function defineCustomElementOnce(tagName, constructor) {
  const registered = registeredTags.get(constructor);
  if (registered !== void 0) return registered;
  let implementationTag = tagName;
  while (customElements.get(implementationTag) !== void 0) {
    if (customElements.get(implementationTag) === constructor) {
      registeredTags.set(constructor, implementationTag);
      return implementationTag;
    }
    implementationTag = `${tagName}-${++nextImplementationId}`;
  }
  customElements.define(implementationTag, constructor);
  registeredTags.set(constructor, implementationTag);
  return implementationTag;
}

// host/ui/src/dahn/runtime/title-composition.ts
async function composeNodeTitle(transaction, runtime, owner, context, binding) {
  const subject2 = context.target.reference;
  const theme = context.theme;
  if (!binding || !binding.owner.equals(owner) || binding.role !== "titleBar") throw new Error("Title realization requires its resolved owner binding");
  const slot = binding.slot;
  const request = { subject: subject2, owner: { visualizer: owner }, slot, theme: theme.reference, requestedKind: "titleBar" };
  const host = document.createElement("div");
  host.style.cssText = "min-width:0;min-height:0;overflow:hidden;box-sizing:border-box;";
  host.tabIndex = -1;
  let current2, selected2;
  let invoke2 = () => {
    throw new Error("Title occurrence authority is not bound");
  };
  let lastInput;
  const ready = async (visualizer, usage) => {
    const implementation = await runtime.realize(visualizer);
    if (typeof implementation !== "function" || !(implementation.prototype instanceof HTMLElement)) throw new Error("Title Bar is not an HTMLElement constructor");
    const title = document.createElement(defineCustomElementOnce("map-selected-title", implementation));
    title.setContext({ ...context, visualizerUsage: usage, visualizerConfiguration: binding && visualizer.equals(binding.selected) ? binding.configuration : void 0, childVisualizers: /* @__PURE__ */ new Map() });
    title.setOwnerInvocation((key, invoker) => {
      if (current2 !== title || !host.contains(invoker) || !host.isConnected) throw new Error("Retired title invocation");
      return invoke2(key, invoker);
    });
    if (binding && visualizer.equals(binding.selected)) await runtime.admitBinding(title, binding);
    else {
      await runtime.admit(title, slot);
      await runtime.admitOffered(title, visualizer);
    }
    if (lastInput) title.visualizerOperations["ApplyTitlePresentation.VisualizerOperator"](lastInput);
    await title.ready;
    title.dispose = () => {
      revokeVisualizerInformationControls(title);
    };
    return title;
  };
  let generation = 0;
  const occurrenceId = `title-${crypto.randomUUID()}`;
  const target = (title, visualizer, displayName) => {
    const revision = generation;
    const isLive = () => current2 === title && generation === revision && title.isConnected && host.contains(title);
    return withVisualizerComposition({
      occurrenceId,
      context: transaction,
      owner,
      slot,
      subject: subject2,
      selectedVisualizer: visualizer,
      displayName,
      element: title,
      invoker: title,
      isLive,
      choices: {
        discover: () => transaction.discoverVisualizers(request, visualizer),
        choose: (candidate, stillCurrent, signal) => transaction.withVisualizerUsageBatch(() => semanticWork(transaction).realize(async () => {
          if (!isLive() || !stillCurrent()) throw new Error("Title Bar occurrence is stale");
          const ticket = generation;
          const choice = await transaction.chooseVisualizer(request, candidate);
          const usage = await transaction.selectVisualizerUsage(request, choice.selected);
          const prepared = await ready(choice.selected, usage.usage);
          if (signal?.aborted || !isLive() || !stillCurrent() || generation !== ticket) {
            prepared.dispose?.();
            throw new Error("Title replacement was superseded");
          }
          generation++;
          title.dispose?.();
          title.remove();
          current2 = prepared;
          selected2 = choice.selected;
          host.replaceChildren(prepared);
          const next = await register();
          reportSuccessfulVisualizerUse(transaction, request, choice.selected, usage, occurrenceId);
          return next;
        }))
      }
    });
  };
  const register = async () => {
    const name = runtime.metadata(selected2)?.properties["DisplayName"] ?? await selected2.propertyValue("DisplayName");
    const value = target(current2, selected2, name && "StringValue" in name ? name.StringValue : "Title Bar");
    registerVisualizerInspection(host, () => value);
    registerVisualizerInspection(current2, () => value);
    return value;
  };
  host.visualizerOperations = { "ApplyTitlePresentation.VisualizerOperator": (input) => {
    const result = current2.visualizerOperations["ApplyTitlePresentation.VisualizerOperator"](input);
    lastInput = input;
    return result;
  } };
  host.setOwnerInvocation = (handler) => {
    invoke2 = handler;
  };
  host.dispose = () => {
    generation++;
    current2?.dispose?.();
    invoke2 = () => {
      throw new Error("Title occurrence is retired");
    };
  };
  selected2 = binding.selected;
  current2 = await ready(selected2, binding.usage);
  host.append(current2);
  await register();
  await transaction.recordSelectedVisualizerUse(selected2, occurrenceId);
  return host;
}

// host/ui/src/dahn/runtime/composition-subject.ts
async function prepareCompositionSubject(owner, presentation, subject2) {
  if (owner === presentation) return subject2;
  const descriptors = await subject2.relatedHolons("DescribedBy");
  if (descriptors.length !== 1) throw new Error("Presentation composition requires one declared subject type");
  const descriptor = presentation.bindSavedReference([...descriptors][0]);
  const witness = await presentation.newHolon();
  await witness.withDescriptor(descriptor);
  return witness;
}

// host/ui/src/dahn/runtime/action-activation.ts
var ActionActivation = class {
  constructor(binding) {
    this.binding = binding;
  }
  binding;
  interaction;
  disposed = false;
  activate(open, invoker) {
    if (this.disposed) return;
    if (this.interaction) {
      this.interaction.focus();
      return;
    }
    const interaction = open(invoker ? { ...this.binding, invoker } : this.binding);
    this.interaction = interaction;
    void interaction.closed.then(() => {
      if (this.interaction === interaction) this.interaction = void 0;
    });
  }
  canDismiss() {
    return this.interaction?.canDismiss() ?? true;
  }
  async dispose() {
    if (!this.canDismiss()) throw new Error("An action is executing in this presentation.");
    this.disposed = true;
    await this.interaction?.dispose();
    this.interaction = void 0;
  }
};

// host/ui/src/dahn/runtime/node-actions.ts
async function composeNodeActions(transaction, runtime, owner, context, bindings, activations = [], interactions) {
  for (const role of ["action", "visualizerActions"]) {
    const binding = bindings[role];
    if (binding && (!binding.owner.equals(owner) || binding.role !== role)) throw new Error("ActionBar realization requires its resolved owner binding");
  }
  const descriptors = [];
  if (bindings.visualizerActions) {
    const contracts = [...await bindings.visualizerActions.slot.relatedHolons("UsesNodeActionsContract")];
    if (contracts.length !== 1) throw new Error("Node actions require one shared membership contract");
    const standards = [...await contracts[0].relatedHolons("StandardNodeActions")];
    if (!standards.length) throw new Error("Node actions contract has no standard actions");
    descriptors.push(...standards, ...await owner.relatedHolons("AdditionalNodeActions"));
  }
  const realizeBar = async (binding) => {
    if (!binding) return void 0;
    const Bar = await runtime.realize(binding.selected);
    if (typeof Bar !== "function" || !(Bar.prototype instanceof HTMLElement)) throw new Error("Selected ActionBar is not an HTMLElement constructor");
    const element = document.createElement(defineCustomElementOnce("map-node-actions", Bar));
    await runtime.admitBinding(element, binding);
    const present = element.visualizerOperations?.["PresentActions.VisualizerOperator"];
    if (!present) throw new Error("Selected ActionBar does not fulfill PresentActions");
    const displayName = runtime.metadata(binding.selected)?.properties["DisplayName"];
    await bindVisualizerInformationControl(
      element,
      transaction,
      context.target.reference,
      owner,
      binding.slot,
      binding.selected,
      "end",
      void 0,
      displayName && "StringValue" in displayName ? displayName.StringValue : void 0
    );
    await transaction.recordSelectedVisualizerUse(binding.selected, `actions-${crypto.randomUUID()}`);
    return { element, present };
  };
  const subjectBar = await realizeBar(bindings.action), controlsBar = await realizeBar(bindings.visualizerActions);
  const bar = subjectBar?.element, controls = controlsBar?.element;
  let live = true;
  let invoke2 = () => {
    throw new Error("Occurrence authority is not bound");
  };
  let occurrenceActions = [];
  const keys = /* @__PURE__ */ new Set();
  for (const descriptor of descriptors) {
    const operators = [...await descriptor.relatedHolons("PresentationOperator")];
    if (operators.length !== 1) throw new Error("Presentation Action must bind exactly one Operator");
    const key = await operators[0].key();
    if (!key || keys.has(key)) throw new Error("Additional action duplicates or redefines a standard Operator");
    keys.add(key);
    const display = await descriptor.propertyValue("DisplayName");
    const icon = await descriptor.propertyValue("ActionIcon");
    occurrenceActions.push({
      id: key,
      kind: "action",
      label: display && "StringValue" in display ? display.StringValue : key,
      icon: icon && "StringValue" in icon ? icon.StringValue : void 0,
      available: false,
      reason: "Occurrence authority is not bound",
      activate: (invoker) => {
        if (!live || !controls?.isConnected || !controls.contains(invoker)) throw new Error("Retired action binding");
        return invoke2(key, invoker);
      }
    });
  }
  const bind = async (actions) => Promise.all(actions.map(async (action) => {
    if (keys.has(action.id)) throw new Error(`Duplicate action identity: ${action.id}`);
    keys.add(action.id);
    if (action.kind === "group") return { id: action.id, kind: "group", label: action.label, children: await bind(action.children ?? []) };
    const supported = !!action.dance && await action.dance.key() === "LoadHolons.DanceType" && !!interactions;
    if (!action.dance) throw new Error("Action has no bound Dance descriptor");
    const activation = new ActionActivation({ subject: context.target.reference, dance: action.dance, visualizer: owner, occurrence: bar, label: action.label });
    activations.push(activation);
    return {
      id: action.id,
      kind: "action",
      label: action.label,
      available: supported,
      reason: supported ? void 0 : "No supported interaction is available for this action",
      activate: (invoker) => {
        if (!live || !bar?.isConnected || !bar.contains(invoker)) throw new Error("Retired action binding");
        if (supported) activation.activate((binding) => interactions.openLoadHolons(binding), invoker);
      }
    };
  }));
  const subjectActions = subjectBar ? await bind(context.actions) : [];
  let presentation = "all";
  const publish = () => {
    if (!controls || !controlsBar) return;
    const reduced = presentation === "close-only";
    const badge = controls.querySelector(":scope > [data-visualizer-information-control]");
    if (badge) {
      badge.style.display = reduced ? "none" : "inline-flex";
      badge.inert = reduced;
    }
    controls.style.paddingInlineEnd = reduced ? "0" : "24px";
    return controlsBar.present({ actions: reduced ? occurrenceActions.filter((action) => action.id === "CloseOccurrence.VisualizerOperator") : occurrenceActions, overflow: false });
  };
  subjectBar?.present({ actions: subjectActions });
  publish();
  if (controls) controls.setOccurrenceActions = (states, handler, requested = "all") => {
    if (typeof handler !== "function") throw new Error("Occurrence activation authority is not bound");
    for (const action of occurrenceActions) {
      const state = states[action.id];
      if (typeof state?.available !== "boolean" || !state.available && !state.reason) throw new Error(`Missing required action state: ${action.id}`);
    }
    invoke2 = handler;
    presentation = requested;
    occurrenceActions = occurrenceActions.map((action) => ({ ...action, ...states[action.id], label: states[action.id].label ?? action.label }));
    publish();
  };
  return {
    actions: bar,
    controls,
    dispose() {
      live = false;
      if (bar) {
        revokeVisualizerInformationControls(bar);
        bar.dispose?.();
      }
      if (controls) {
        revokeVisualizerInformationControls(controls);
        controls.dispose?.();
      }
    }
  };
}

// host/ui/src/dahn/runtime/relationship-discovery.ts
var NodeRelationshipDiscovery = class {
  constructor(transaction, owner, affordances) {
    this.owner = owner;
    this.affordances = affordances;
    this.work = semanticWork(transaction);
    this.unsubscribe = this.work.onInvalidate(() => this.refresh());
  }
  owner;
  affordances;
  states = /* @__PURE__ */ new Map();
  generations = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  work;
  unsubscribe;
  started = false;
  watching = false;
  disposed = false;
  frame;
  population(affordance) {
    return this.states.get(affordance) ?? { state: "unknown" };
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener();
    return () => {
      this.listeners.delete(listener);
    };
  }
  /** Start after the mounted Node has had an opportunity to paint its initial content. */
  startAfterDisplay(element) {
    if (this.watching || this.disposed) return;
    this.watching = true;
    const mounted = () => {
      if (this.disposed) return;
      this.frame = requestAnimationFrame(() => {
        if (!element.isConnected) {
          mounted();
          return;
        }
        this.frame = requestAnimationFrame(() => {
          if (!this.disposed) this.start();
        });
      });
    };
    mounted();
  }
  start() {
    if (this.started || this.disposed) return;
    this.started = true;
    this.refresh(false);
  }
  invalidate() {
    this.work.invalidate();
  }
  pauseAndDrain() {
    return this.work.pauseAndDrain();
  }
  retry(affordance) {
    if (!this.disposed && this.started && this.affordances.includes(affordance)) this.inspect(affordance);
  }
  /** Activation supplies authoritative evidence without changing classification. */
  record(affordance, count) {
    if (this.disposed || !this.affordances.includes(affordance)) return;
    this.generations.set(affordance, (this.generations.get(affordance) ?? 0) + 1);
    this.states.set(affordance, count === 0 ? { state: "empty", count: 0 } : { state: "populated", count });
    this.publish();
  }
  refresh(requireFresh = true) {
    if (this.disposed) return;
    for (const affordance of this.affordances) {
      this.generations.set(affordance, (this.generations.get(affordance) ?? 0) + 1);
      this.states.delete(affordance);
    }
    this.publish();
    if (this.started) for (const affordance of this.affordances) this.inspect(affordance, requireFresh);
  }
  inspect(affordance, requireFresh = true) {
    const generation = (this.generations.get(affordance) ?? 0) + 1;
    this.generations.set(affordance, generation);
    const revision = this.work.revision;
    const current2 = () => !this.disposed && revision === this.work.revision && generation === this.generations.get(affordance);
    void this.work.run(async () => {
      if (!current2()) return;
      this.states.set(affordance, { state: "pending" });
      this.publish();
      try {
        const name = await affordance.relationship.descriptor.relationshipName();
        if (!current2()) return;
        const members = await this.owner.relatedHolons(name, { requireFresh });
        if (!current2()) return;
        this.record(affordance, members.length);
      } catch (error) {
        if (!current2()) return;
        this.states.set(affordance, { state: "failed", message: error instanceof Error ? error.message : String(error) });
        this.publish();
      }
    }, true);
  }
  publish() {
    for (const listener of this.listeners) listener();
  }
  dispose() {
    this.disposed = true;
    if (this.frame !== void 0) cancelAnimationFrame(this.frame);
    this.unsubscribe();
    this.listeners.clear();
  }
};

// host/ui/src/dahn/map-adapter/dahn-holon-view.ts
var DahnHolonView = class {
  constructor(reference) {
    this.reference = reference;
  }
  reference;
  schema() {
    return this.reference.effectiveDescriptor();
  }
  holonId() {
    return this.reference.holonId();
  }
  key() {
    return this.reference.key();
  }
  versionedKey() {
    return this.reference.versionedKey();
  }
  propertyValue(name) {
    return this.reference.propertyValue(name);
  }
  descriptor() {
    return this.reference.holonDescriptor();
  }
  async availableDances() {
    return (await this.schema()).affordedDances();
  }
  async availableProperties() {
    return (await this.schema()).instanceProperties();
  }
  async availableRelationships(multiplicity) {
    const schema = await this.schema();
    return multiplicity === void 0 ? this.reference.availableRelationships(schema) : this.reference.availableRelationships(schema, multiplicity);
  }
  expandRelationship(name) {
    return this.reference.relatedHolons(name);
  }
};

// host/ui/src/dahn/runtime/column-value-visualizers.ts
function configureColumnValueVisualizers(element, transaction, subject2, selectedTable, materialized, current2, context) {
  let slot;
  const requireCurrent = () => {
    if (!current2()) throw new Error("Column presentation was superseded.");
  };
  element.setColumnValueVisualizerProvider?.(async (property2, name) => {
    const propertyName = await property2.propertyName();
    const valueSlot = await (slot ??= materialized.slot(selectedTable, "value"));
    requireCurrent();
    if (!context?.theme) throw new Error("Column selection requires the active semantic Theme.");
    const composition = await transaction.resolvePropertyComposition(property2, selectedTable, valueSlot, context.theme.reference);
    const bindings = composition.bindings.filter((binding) => binding.parent === null);
    if (bindings.length !== 1) throw new Error("Column demand must resolve exactly one Value binding.");
    const selection = bindings[0];
    const runtime = materialized.forComposition(composition);
    requireCurrent();
    const implementation = await runtime.realize(selection.selected);
    requireCurrent();
    if (typeof implementation !== "function" || !(implementation.prototype instanceof HTMLElement) || typeof implementation.prototype.setContext !== "function") throw new Error("Selected column Value Visualizer is not a Value presentation.");
    const displayName = runtime.metadata?.(selection.selected)?.properties["DisplayName"];
    const tag = defineCustomElementOnce("map-table-value", implementation);
    return {
      create: (value, member, missingValueLabel) => {
        const cell = document.createElement(tag);
        const reference = member ?? ("elementType" in subject2 ? void 0 : subject2);
        runtime.admitBinding(cell, selection);
        cell.setContext({
          ...context,
          visualizerUsage: selection.usage,
          visualizerConfiguration: selection.configuration,
          ...reference ? { target: { reference }, holon: new DahnHolonView(reference) } : {},
          actions: [],
          propertyPresentation: { propertyName, value, missingValueLabel }
        });
        return cell;
      },
      bindInformation: (heading) => bindVisualizerInformationControl(
        heading,
        transaction,
        subject2,
        selectedTable,
        valueSlot,
        selection.selected,
        "end",
        `Column: ${name} (all rows)`,
        displayName && "StringValue" in displayName ? displayName.StringValue : void 0
      )
    };
  }, () => transaction.getSavedPropertyDescriptorByBaseKey("Key.PropertyType"));
}

// host/ui/src/dahn/runtime/realize-collection.ts
var selectionBindings = /* @__PURE__ */ new WeakMap();
async function bindCollectionVisualizerInformation(element) {
  const binding = selectionBindings.get(element);
  if (binding) await bindVisualizerInformationControl(element, binding.transaction, binding.subject, binding.parent, binding.slot, binding.selected, "end", void 0, binding.displayName);
}
async function realizeCollection(transaction, collection2, parent, slot, materialized, current2, stage, presentation = transaction, context, demand, preparedBinding) {
  stage("Visualizer selection");
  let prepared = preparedBinding;
  if (demand) {
    if (!context?.theme) throw new Error("Collection demand requires the active semantic Theme.");
    const subject2 = await prepareCompositionSubject(transaction, presentation, demand.subject);
    const composition = await presentation.resolveRelationshipComposition(
      parent,
      subject2,
      context.theme.reference,
      slot,
      demand.source
    );
    const roots = composition.bindings.filter((binding) => binding.parent === null);
    if (roots.length !== 1 || roots[0].subjectBinding !== "SelectedCollection") {
      throw new Error("Collection demand must resolve exactly one collection binding.");
    }
    prepared = roots[0];
    materialized = materialized.forComposition(composition);
  }
  const selection = prepared ?? (presentation === transaction ? await transaction.selectCollectionVisualizer(collection2, parent, slot) : await presentation.selectProjectedCollectionVisualizer(
    collection2.elementType,
    presentation.bindSavedReference(parent),
    presentation.bindSavedReference(slot)
  ));
  if (!current2()) return;
  const element = await realizeSelectedCollection(selection.selected, materialized, current2, stage);
  if (element) {
    if (prepared) materialized.admitBinding(element, prepared);
    const displayName = materialized.metadata(selection.selected)?.properties["DisplayName"];
    selectionBindings.set(element, {
      transaction: presentation,
      subject: collection2,
      parent,
      slot,
      selected: selection.selected,
      displayName: displayName && "StringValue" in displayName ? displayName.StringValue : void 0
    });
    configureColumnValueVisualizers(element, presentation, collection2, selection.selected, materialized, current2, context);
  }
  return element;
}
async function realizeSelectedCollection(selected2, materialized, current2, stage) {
  stage("Artifact materialization");
  const implementation = await materialized.realize(selected2);
  if (!current2()) return;
  if (typeof implementation !== "function" || !(implementation.prototype instanceof HTMLElement)) {
    throw new Error("Selected Collection implementation is not an HTMLElement constructor");
  }
  const tag = defineCustomElementOnce("map-selected-collection", implementation);
  const element = document.createElement(tag);
  if (typeof element.setCollection !== "function") throw new Error("Selected implementation has no described-collection input");
  if (typeof element.setInspectHolonHandler !== "function") throw new Error("Selected implementation has no collection interaction binding");
  return element;
}

// host/ui/src/dahn/contracts/visualizers.ts
var TRAVERSE_RELATIONSHIP_EVENT = "dahn-traverse-relationship";
var INSPECT_HOLON_EVENT = "dahn-inspect-holon";

// host/ui/src/dahn/runtime/collection-activation.ts
async function affordanceKey(affordance) {
  if (affordance.kind !== "relationship") throw new Error("Only relationship collection state can be transferred.");
  return affordance.relationship.descriptor.identity();
}
var NodeCollectionActivation = class {
  constructor(transaction, owner, parentVisualizer, materialized, discovery, presentation = transaction, valueContext, collections = []) {
    this.transaction = transaction;
    this.owner = owner;
    this.parentVisualizer = parentVisualizer;
    this.materialized = materialized;
    this.discovery = discovery;
    this.presentation = presentation;
    this.valueContext = valueContext;
    this.collections = collections;
    this.unsubscribeInvalidation = semanticWork(transaction).onInvalidate(() => {
      const selected2 = this.selected;
      const slot = this.selectedSlot;
      const publish = this.presentationUpdate;
      ++this.generation;
      ++this.requestGeneration;
      this.pendingUpdate?.({ state: "error", message: "Semantic context changed. Select the collection again after editing." });
      this.pendingUpdate = void 0;
      if (this.selected && this.content?.getCollectionViewState) {
        this.viewStates.set(this.selected, this.content.getCollectionViewState());
      }
      this.content?.setInspectHolonHandler(null);
      this.content = void 0;
      this.selected = void 0;
      if (selected2?.kind === "relationship" && slot && publish) {
        queueMicrotask(() => {
          if (!this.disposed && !semanticWork(this.transaction).paused) this.load(selected2, slot, publish, true, true);
        });
      }
    });
  }
  transaction;
  owner;
  parentVisualizer;
  materialized;
  discovery;
  presentation;
  valueContext;
  collections;
  content;
  preparation = Promise.resolve();
  preparationError;
  viewStates = /* @__PURE__ */ new Map();
  generation = 0;
  // An unverified intent must not invalidate the destination already opening.
  requestGeneration = 0;
  activeRequest = 0;
  disposed = false;
  presentationUpdate;
  pendingUpdate;
  unsubscribeInvalidation;
  selected;
  selectedSlot;
  requested;
  beforeChange;
  /** Lets the navigation owner protect provenance before a source tab changes. */
  setBeforeChange(handler) {
    this.beforeChange = handler;
  }
  /** Resolves only the currently live Collection occurrence, never stale DOM. */
  sourceAffordance(source) {
    return !this.disposed && this.content === source ? this.selected : void 0;
  }
  /** Snapshot opaque collection state by its semantic relationship, not DOM/control identity. */
  async captureViewState() {
    if (this.selected && this.content?.getCollectionViewState) this.viewStates.set(this.selected, this.content.getCollectionViewState());
    return {
      active: this.selected ? await affordanceKey(this.selected) : void 0,
      views: await Promise.all([...this.viewStates].map(async ([item, state]) => ({ key: await affordanceKey(item), state })))
    };
  }
  /** Restore only shared navigation state; this activation remains bound to the new owner. */
  async restoreViewState(snapshot2) {
    const affordances = this.collections.filter((item) => item.kind === "relationship");
    let active;
    for (const item of affordances) {
      const collection2 = item;
      const key = await affordanceKey(collection2);
      const view = snapshot2.views.find((view2) => view2.key === key);
      if (view) this.viewStates.set(collection2, view.state);
      if (key === snapshot2.active) active = collection2;
    }
    if (snapshot2.active && !active) throw new Error("Selected Node cannot preserve the active collection.");
    return active;
  }
  captureCurrentViewState() {
    return this.content?.getCollectionViewState?.();
  }
  restoreCurrentViewState(state) {
    if (state === void 0) return;
    if (!this.content?.restoreCollectionViewState) throw new Error("Selected Collection cannot restore its view state.");
    this.content.restoreCollectionViewState(state);
    if (this.selected) this.viewStates.set(this.selected, state);
  }
  async settled() {
    await this.preparation;
    if (this.preparationError) throw this.preparationError;
  }
  /** Realize an owner's initial collection using the binding already resolved by Rust.
   * Runs inside the caller's realization work, without scheduling nested exclusive work.
   * The source identity must match a classified collection on this occurrence's subject.
   */
  async prepareInitial(binding) {
    if (this.content || this.selected || binding.subjectBinding !== "SelectedCollection" || !binding.owner.equals(this.parentVisualizer)) throw new Error("Invalid initial collection binding");
    const source = this.materialized.metadata(binding.subject)?.identity;
    if (!source) throw new Error("Initial collection binding has no source identity");
    const matches = [];
    for (const affordance2 of this.collections) {
      if (affordance2.kind === "relationship" && await affordance2.relationship.descriptor.identity() === source) matches.push(affordance2);
    }
    if (matches.length !== 1) throw new Error("Initial collection source must identify one available collection");
    const affordance = matches[0];
    const work = semanticWork(this.transaction);
    const revision = work.revision;
    const generation = ++this.generation;
    const current2 = () => !this.disposed && generation === this.generation && revision === work.revision;
    const requireCurrent = () => {
      if (!current2()) throw new Error("Initial collection realization was superseded");
    };
    const name = await affordance.relationship.descriptor.relationshipName();
    requireCurrent();
    const collection2 = await this.owner.describedRelatedHolons(name);
    requireCurrent();
    this.discovery?.record(affordance, collection2.length);
    const element = await realizeCollection(
      this.transaction,
      collection2,
      this.parentVisualizer,
      binding.slot,
      this.materialized,
      current2,
      () => {
      },
      this.presentation,
      this.valueContext,
      void 0,
      binding
    );
    requireCurrent();
    if (!element) throw new Error("Initial collection realization produced no element");
    const isOrdered = await affordance.relationship.descriptor.isOrdered();
    requireCurrent();
    await element.setCollection(collection2, affordance.label, { isOrdered });
    await bindCollectionVisualizerInformation(element);
    requireCurrent();
    this.bindInspectHandler(element, generation, revision);
    this.content = element;
    this.selected = affordance;
    this.selectedSlot = binding.role;
    return { affordance, element };
  }
  activate(affordance, slotRole, publish) {
    if (this.disposed || semanticWork(this.transaction).paused || affordance.kind !== "relationship") return false;
    if (this.selected === affordance && this.requested === affordance) return true;
    ++this.requestGeneration;
    this.requested = affordance;
    if (this.selected === affordance && this.content) {
      this.presentationUpdate = publish;
      publish({ state: "loaded", content: this.content });
      return true;
    }
    this.load(affordance, slotRole, publish);
    return true;
  }
  load(affordance, slotRole, publish, retry = false, refreshing = false) {
    const request = ++this.requestGeneration;
    const work = semanticWork(this.transaction);
    const revision = work.revision;
    let allocated = false;
    const current2 = () => !this.disposed && request === (allocated ? this.activeRequest : this.requestGeneration) && revision === work.revision;
    let bindingGeneration = this.generation;
    const allocate = () => {
      if (!current2() || !refreshing && this.beforeChange?.() === false) return false;
      if (this.selected && this.content?.getCollectionViewState) {
        this.viewStates.set(this.selected, this.content.getCollectionViewState());
      }
      this.content?.setInspectHolonHandler(null);
      this.content = void 0;
      this.selected = affordance;
      this.selectedSlot = slotRole;
      bindingGeneration = ++this.generation;
      allocated = true;
      this.activeRequest = request;
      this.pendingUpdate = publish;
      this.presentationUpdate = publish;
      publish({ state: "loading", placement: "destination", message: `Opening ${affordance.label}\u2026` });
      return true;
    };
    const population = retry && this.selected === affordance ? { state: "populated" } : this.discovery?.population(affordance);
    if (population?.state === "empty") {
      publish({ state: "empty", placement: "source", message: `${affordance.label}: No targets.` });
      return;
    }
    if (population?.state === "populated" && !allocate()) return;
    const painted = allocated ? destinationPaint() : void 0;
    if (!allocated) publish({ state: "checking", placement: "source", message: `Checking ${affordance.label}\u2026` });
    this.preparationError = void 0;
    this.preparation = (async () => {
      let stage = "Membership retrieval";
      try {
        if (!allocated) {
          const count = await work.run(async () => {
            if (!current2()) return void 0;
            const name = await affordance.relationship.descriptor.relationshipName();
            if (!current2()) return void 0;
            return (await this.owner.relatedHolons(name, { requireFresh: true })).length;
          });
          if (!current2() || count === void 0) return;
          this.discovery?.record(affordance, count);
          if (!count) {
            publish({ state: "empty", placement: "source", message: `${affordance.label}: No targets.` });
            return;
          }
          if (!allocate()) return;
          await destinationPaint();
        } else await painted;
        if (!current2()) return;
        const profile = NavigationProfile.start();
        await work.realize(async () => {
          profile?.begin();
          let outcome = "collection cancelled";
          try {
            if (!current2()) return;
            const name = await affordance.relationship.descriptor.relationshipName();
            if (!current2()) return;
            profile?.next("collection membership");
            if (refreshing) await this.owner.relatedHolons(name, { requireFresh: true });
            if (!current2()) return;
            const collection2 = await this.owner.describedRelatedHolons(name);
            if (!current2()) return;
            this.discovery?.record(affordance, collection2.length);
            if (!collection2.length) {
              this.pendingUpdate = void 0;
              outcome = "collection empty";
              publish({ state: "loaded-empty", placement: "destination", message: `${affordance.label}: No targets remain.`, retry: () => {
                if (current2()) this.load(affordance, slotRole, publish, true);
              } });
              return;
            }
            profile?.next("collection visualizer selection");
            stage = "Visualizer selection";
            const parent = this.presentation === this.transaction ? this.parentVisualizer : this.presentation.bindSavedReference(this.parentVisualizer);
            const slot = await this.materialized.slot(parent, slotRole);
            const element = await realizeCollection(
              this.transaction,
              collection2,
              this.parentVisualizer,
              slot,
              this.materialized,
              current2,
              (name2) => {
                stage = name2;
                if (name2 === "Artifact materialization") profile?.next("collection artifact materialization");
              },
              this.presentation,
              this.valueContext,
              { subject: this.owner, source: affordance.relationship.descriptor }
            );
            if (!element) return;
            profile?.next("collection ordering");
            stage = "Property retrieval / presentation";
            const isOrdered = await affordance.relationship.descriptor.isOrdered();
            if (!current2()) return;
            profile?.next("collection property retrieval and presentation");
            await element.setCollection(collection2, affordance.label, { isOrdered });
            await bindCollectionVisualizerInformation(element);
            if (!current2()) return;
            profile?.next("collection mount");
            element.restoreCollectionViewState?.(this.viewStates.get(affordance));
            if (!current2()) return;
            if (typeof element.setInspectHolonHandler !== "function") throw new Error("Selected implementation has no collection interaction binding");
            this.bindInspectHandler(element, bindingGeneration, revision);
            this.content = element;
            this.pendingUpdate = void 0;
            publish({ state: "loaded", content: element });
            outcome = "collection loaded";
          } catch (error) {
            outcome = "collection error";
            throw error;
          } finally {
            profile?.finish(outcome);
          }
        });
      } catch (error) {
        if (!current2()) return;
        this.preparationError = error;
        if (allocated) this.pendingUpdate = void 0;
        publish({
          state: "error",
          placement: allocated ? "destination" : "source",
          message: `${stage}: ${error instanceof Error ? error.message : String(error)}`,
          retry: () => {
            if (current2()) this.load(affordance, slotRole, publish, true);
          }
        });
      }
    })();
  }
  /** Bind member intent to this live occurrence and revoke it on disposal or semantic change. */
  bindInspectHandler(element, generation, revision) {
    element.setInspectHolonHandler((reference) => {
      if (this.disposed || generation !== this.generation || revision !== semanticWork(this.transaction).revision || !element.isConnected) return;
      element.dispatchEvent(new CustomEvent(INSPECT_HOLON_EVENT, {
        bubbles: true,
        composed: true,
        detail: { reference, source: element }
      }));
    });
  }
  /** Release the current slot without disposing its reusable activation/discovery.
   * Closing presentation invalidates pending slot work, not the transaction. */
  close(affordance) {
    this.viewStates.delete(affordance);
    if (this.selected !== affordance && this.requested !== affordance) return;
    if (this.selected && this.selected !== affordance) {
      ++this.requestGeneration;
      this.requested = this.selected;
      return;
    }
    ++this.generation;
    this.activeRequest = ++this.requestGeneration;
    this.requested = void 0;
    this.selected = void 0;
    this.pendingUpdate = void 0;
    this.content?.setInspectHolonHandler(null);
    this.content = void 0;
    const publish = this.presentationUpdate;
    this.presentationUpdate = void 0;
    publish?.({ state: "unresolved" });
  }
  dispose() {
    this.disposed = true;
    ++this.generation;
    ++this.requestGeneration;
    this.pendingUpdate = void 0;
    this.presentationUpdate = void 0;
    this.unsubscribeInvalidation();
    this.discovery?.dispose();
    this.beforeChange = void 0;
    this.viewStates.clear();
    this.content?.setInspectHolonHandler(null);
    this.content = void 0;
  }
};

// node_modules/@tauri-apps/api/external/tslib/tslib.es6.js
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}

// node_modules/@tauri-apps/api/core.js
var _Channel_instances;
var _Channel_onmessage;
var _Channel_nextMessageIndex;
var _Channel_pendingMessages;
var _Channel_messageEndIndex;
var _Channel_deliver;
var _Resource_rid;
var SERIALIZE_TO_IPC_FN = "__TAURI_TO_IPC_KEY__";
function transformCallback(callback, once = false) {
  return window.__TAURI_INTERNALS__.transformCallback(callback, once);
}
var Channel = class {
  constructor(onmessage) {
    _Channel_instances.add(this);
    _Channel_onmessage.set(this, void 0);
    _Channel_nextMessageIndex.set(this, 0);
    _Channel_pendingMessages.set(this, []);
    _Channel_messageEndIndex.set(this, void 0);
    __classPrivateFieldSet(this, _Channel_onmessage, onmessage || (() => {
    }), "f");
    this.id = transformCallback((rawMessage) => {
      const index = rawMessage.index;
      if ("end" in rawMessage) {
        if (index == __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")) {
          this.cleanupCallback();
        } else {
          __classPrivateFieldSet(this, _Channel_messageEndIndex, index, "f");
        }
        return;
      }
      const message = rawMessage.message;
      if (index == __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")) {
        __classPrivateFieldGet(this, _Channel_instances, "m", _Channel_deliver).call(this, message);
        __classPrivateFieldSet(this, _Channel_nextMessageIndex, __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") + 1, "f");
        while (__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") in __classPrivateFieldGet(this, _Channel_pendingMessages, "f")) {
          const message2 = __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")];
          __classPrivateFieldGet(this, _Channel_instances, "m", _Channel_deliver).call(this, message2);
          delete __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f")];
          __classPrivateFieldSet(this, _Channel_nextMessageIndex, __classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") + 1, "f");
        }
        if (__classPrivateFieldGet(this, _Channel_nextMessageIndex, "f") === __classPrivateFieldGet(this, _Channel_messageEndIndex, "f")) {
          this.cleanupCallback();
        }
      } else {
        __classPrivateFieldGet(this, _Channel_pendingMessages, "f")[index] = message;
      }
    });
  }
  cleanupCallback() {
    window.__TAURI_INTERNALS__.unregisterCallback(this.id);
  }
  /**
   * The handler called for every message sent by the Rust side of this channel.
   *
   * Assigning a new handler replaces the previous one; messages that arrived
   * before a handler was set are not replayed, so set it (or pass it to the
   * constructor) before sending the channel to the backend.
   */
  set onmessage(handler) {
    __classPrivateFieldSet(this, _Channel_onmessage, handler, "f");
  }
  get onmessage() {
    return __classPrivateFieldGet(this, _Channel_onmessage, "f");
  }
  [(_Channel_onmessage = /* @__PURE__ */ new WeakMap(), _Channel_nextMessageIndex = /* @__PURE__ */ new WeakMap(), _Channel_pendingMessages = /* @__PURE__ */ new WeakMap(), _Channel_messageEndIndex = /* @__PURE__ */ new WeakMap(), _Channel_instances = /* @__PURE__ */ new WeakSet(), _Channel_deliver = function _Channel_deliver2(message) {
    try {
      __classPrivateFieldGet(this, _Channel_onmessage, "f").call(this, message);
    } catch (error) {
      queueMicrotask(() => {
        throw error;
      });
    }
  }, SERIALIZE_TO_IPC_FN)]() {
    return `__CHANNEL__:${this.id}`;
  }
  toJSON() {
    return this[SERIALIZE_TO_IPC_FN]();
  }
};
async function invoke(cmd, args = {}, options) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args, options);
}
var Resource = class {
  get rid() {
    return __classPrivateFieldGet(this, _Resource_rid, "f");
  }
  constructor(rid) {
    _Resource_rid.set(this, void 0);
    __classPrivateFieldSet(this, _Resource_rid, rid, "f");
  }
  /**
   * Destroys and cleans up this resource from memory.
   * **You should not call any method on this object anymore and should drop any reference to it.**
   *
   * @remarks Uses the `core:resources:allow-close` permission, which is part of
   * the `core:resources:default` permission set enabled by default.
   */
  async close() {
    return invoke("plugin:resources|close", {
      rid: this.rid
    });
  }
  async [(_Resource_rid = /* @__PURE__ */ new WeakMap(), Symbol.asyncDispose)]() {
    await this.close();
  }
};

// host/map-sdk/src/sdk/types.ts
function extractString(value) {
  if ("StringValue" in value) {
    return value.StringValue;
  }
  throw new TypeError(
    `Expected BaseValue.StringValue, received ${baseValueVariant(value)}`
  );
}
function baseValueVariant(value) {
  if ("StringValue" in value) {
    return "StringValue";
  }
  if ("BooleanValue" in value) {
    return "BooleanValue";
  }
  if ("IntegerValue" in value) {
    return "IntegerValue";
  }
  if ("BytesValue" in value) {
    return "BytesValue";
  }
  return "EnumValue";
}

// host/map-sdk/src/sdk/core-names.ts
var CorePropertyName = {
  TypeName: "TypeName",
  DisplayName: "DisplayName",
  Description: "Description",
  PropertyName: "PropertyName",
  RelationshipName: "RelationshipName"
};

// host/ui/src/dahn/map-adapter/classify-node-affordances.ts
async function classifyNodeAffordances(holon, preparedProperties) {
  const scalarProperties = [];
  const collections = [];
  const singularRelationships = [];
  const actions = [];
  if (preparedProperties) {
    for (const item of preparedProperties) {
      if (item.isArray) collections.push({ kind: "property", label: item.name, property: item.property });
      else scalarProperties.push(item.property);
    }
  } else {
    for (const property2 of await holon.availableProperties()) {
      if (await property2.isArray()) collections.push({ kind: "property", label: await property2.propertyName(), property: property2 });
      else scalarProperties.push(property2);
    }
  }
  for (const multiplicity of ["singular", "plural"]) {
    for (const relationship2 of await holon.availableRelationships(multiplicity)) {
      const label = await relationship2.descriptor.displayName();
      const description = (await relationship2.descriptor.description())?.trim() || void 0;
      if (multiplicity === "singular") singularRelationships.push({ label, description, relationship: relationship2 });
      else collections.push({ kind: "relationship", label, description, relationship: relationship2 });
    }
  }
  for (const dance of await holon.availableDances()) {
    const id = await dance.versionedKey();
    const value = await dance.propertyValue(CorePropertyName.DisplayName);
    if (value === null) throw new TypeError("Dance descriptor is missing DisplayName");
    actions.push({ id, kind: "action", label: extractString(value), dance });
  }
  return { scalarProperties, singularRelationships, collections, actions };
}

// host/ui/src/dahn/runtime/visualizer-region.ts
function unavailableVisualizerRegion(label, error) {
  console.error(`[DAHN] ${label} unavailable`, error);
  const region = document.createElement("div");
  region.dataset["dahnRegionState"] = "unavailable";
  region.setAttribute("role", "status");
  region.textContent = `${label} \u2014 unavailable`;
  region.title = error instanceof Error ? error.message : String(error);
  return region;
}
async function renderVisualizerRegion(label, render) {
  try {
    return await render();
  } catch (error) {
    return unavailableVisualizerRegion(label, error);
  }
}

// host/ui/src/dahn/runtime/realize-node.ts
async function realizeNode(transaction, materialized, subject2, selectedVisualizer, theme, canvas, onStage, actionInteractions, presentationTransaction = transaction, visualizerUsage) {
  onStage?.("materialize node");
  const nodeImplementation = await materialized.realize(selectedVisualizer);
  if (typeof nodeImplementation !== "function" || !(nodeImplementation.prototype instanceof HTMLElement)) {
    throw new Error("Selected Node implementation does not export an HTMLElement constructor.");
  }
  const nodeTag = defineCustomElementOnce(
    "map-selected-node-visualizer",
    nodeImplementation
  );
  const view = new DahnHolonView(subject2);
  const actionActivations = [];
  const usageSelections = [];
  let collectionActivation;
  try {
    onStage?.("resolve owner composition");
    const compositionSubject = await prepareCompositionSubject(transaction, presentationTransaction, subject2);
    const composition = await presentationTransaction.resolveComposition(
      selectedVisualizer,
      compositionSubject,
      theme.reference
    );
    materialized = materialized.forComposition(composition);
    const rootBinding = (role) => {
      const bindings = composition.bindings.filter((binding) => binding.parent === null && binding.owner.equals(selectedVisualizer) && binding.role === role);
      if (bindings.length > 1) throw new Error(`Duplicate presented Node role ${role}`);
      return bindings[0];
    };
    onStage?.("classify node affordances");
    const affordances = await classifyNodeAffordances(view, composition.subjectProperties.filter((p) => p.subject.equals(compositionSubject)));
    const propertiesBinding = rootBinding("propertyMap");
    const propertiesElement = propertiesBinding && await renderVisualizerRegion("Properties", async () => {
      onStage?.("materialize Properties");
      const propertiesSlot = propertiesBinding.slot;
      const propertiesSelection = propertiesBinding;
      const propertiesIndex = composition.bindings.indexOf(propertiesBinding);
      const propertiesImplementation = await materialized.realize(propertiesBinding.selected);
      if (typeof propertiesImplementation !== "function" || !(propertiesImplementation.prototype instanceof HTMLElement)) {
        throw new Error("Selected PropertyMap does not export an HTMLElement constructor");
      }
      const propertiesTag = defineCustomElementOnce("map-properties-visualizer", propertiesImplementation);
      const propertyChildren = /* @__PURE__ */ new Map();
      for (const binding of composition.bindings.filter((b) => b.parent === propertiesIndex)) {
        if (!binding.propertyName || !["ScalarPropertyLabel", "ScalarPropertyValue"].includes(binding.subjectBinding)) {
          throw new Error("PropertyMap child requires a scalar property binding");
        }
        const propertyName = binding.propertyName;
        const row = propertyChildren.get(propertyName) ?? { propertyName };
        const isLabel = binding.subjectBinding === "ScalarPropertyLabel";
        if (isLabel ? row.label : row.value) throw new Error(`Duplicate property presentation for ${propertyName}`);
        onStage?.(`property ${propertyName}: materialize ${isLabel ? "label" : "value"}`);
        const Child = await materialized.realize(binding.selected);
        if (typeof Child !== "function" || !(Child.prototype instanceof HTMLElement)) throw new Error("Value Visualizer is not an HTMLElement constructor");
        const element2 = document.createElement(defineCustomElementOnce("map-scalar-value-visualizer", Child));
        const value = isLabel ? { StringValue: binding.label ?? propertyName } : await subject2.propertyValue(propertyName);
        element2.setContext({
          title: binding.label ?? propertyName,
          target: { reference: subject2 },
          holon: view,
          actions: [],
          theme,
          canvas,
          visualizerUsage: binding.usage,
          visualizerConfiguration: binding.configuration,
          propertyPresentation: { propertyName, value }
        });
        await materialized.admitBinding(element2, binding);
        const display = materialized.metadata(binding.selected)?.properties["DisplayName"];
        await bindVisualizerInformationControl(
          element2,
          transaction,
          subject2,
          binding.owner,
          binding.slot,
          binding.selected,
          isLabel ? "start" : "end",
          void 0,
          display && "StringValue" in display ? display.StringValue : void 0
        );
        if (isLabel) row.label = element2;
        else row.value = element2;
        propertyChildren.set(propertyName, row);
      }
      const propertiesElement2 = document.createElement(propertiesTag);
      propertiesElement2.setContext({
        title: "Properties",
        target: { reference: subject2 },
        holon: view,
        actions: [],
        theme,
        canvas,
        visualizerUsage: propertiesBinding.usage,
        visualizerConfiguration: propertiesBinding.configuration,
        propertyChildren: [...propertyChildren.values()].map((row) => {
          if (!row.label || !row.value) throw new Error(`Incomplete label/value composition for ${row.propertyName}`);
          return { propertyName: row.propertyName, label: row.label, value: row.value };
        })
      });
      await materialized.admitBinding(propertiesElement2, propertiesBinding);
      const displayName = materialized.metadata(propertiesSelection.selected)?.properties["DisplayName"];
      await bindVisualizerInformationControl(
        propertiesElement2,
        transaction,
        subject2,
        selectedVisualizer,
        propertiesSlot,
        propertiesSelection.selected,
        "end",
        void 0,
        displayName && "StringValue" in displayName ? displayName.StringValue : void 0
      );
      usageSelections.push(propertiesSelection.selected);
      return propertiesElement2;
    });
    onStage?.("materialize Actions");
    const actionsElement = await composeNodeActions(transaction, materialized, selectedVisualizer, {
      target: { reference: subject2 },
      holon: view,
      actions: affordances.actions,
      theme,
      canvas
    }, { action: rootBinding("action"), visualizerActions: rootBinding("visualizerActions") }, actionActivations, actionInteractions);
    onStage?.("compose node");
    const element = document.createElement(nodeTag);
    const typeDisplayName = await (await subject2.holonDescriptor()).displayName();
    const holonKey = await subject2.key() ?? await subject2.versionedKey();
    const relationshipDiscovery = new NodeRelationshipDiscovery(transaction, subject2, [
      ...affordances.singularRelationships,
      ...affordances.collections.filter((item) => item.kind === "relationship")
    ]);
    collectionActivation = new NodeCollectionActivation(transaction, subject2, selectedVisualizer, materialized, relationshipDiscovery, presentationTransaction, { theme, canvas }, affordances.collections);
    const initialCollectionBindings = composition.bindings.filter((binding) => binding.parent === null && binding.subjectBinding === "SelectedCollection");
    if (initialCollectionBindings.length > 1) throw new Error("Node presentation supports one initial collection");
    const initialCollection = initialCollectionBindings.length ? await collectionActivation.prepareInitial(initialCollectionBindings[0]) : void 0;
    const titleBinding = rootBinding("titleBar");
    const titleElement = titleBinding && await composeNodeTitle(transaction, materialized, selectedVisualizer, {
      title: `${typeDisplayName}: ${holonKey}`,
      holonKey,
      target: { reference: subject2 },
      holon: view,
      actions: [],
      theme,
      canvas
    }, titleBinding);
    const childVisualizers = /* @__PURE__ */ new Map();
    if (titleElement) childVisualizers.set("titleBar", titleElement);
    if (propertiesElement) childVisualizers.set("properties", propertiesElement);
    if (actionsElement.actions) childVisualizers.set("actions", actionsElement.actions);
    if (actionsElement.controls) childVisualizers.set("visualizerActions", actionsElement.controls);
    element.setContext({
      collectionActivation,
      visualizerUsage,
      retainRealizationOnDisconnect: true,
      relationshipDiscovery,
      activateRelationship: (affordance) => {
        if (element.isConnected) element.dispatchEvent(new CustomEvent(TRAVERSE_RELATIONSHIP_EVENT, {
          bubbles: true,
          composed: true,
          detail: { source: element, affordance }
        }));
      },
      title: `${typeDisplayName}: ${holonKey}`,
      holonKey,
      target: { reference: subject2 },
      holon: new DahnHolonView(subject2),
      actions: affordances.actions,
      theme,
      canvas,
      nodeAffordances: affordances,
      childVisualizers
    });
    if (initialCollection) {
      const restore = element.restoreNodeCollectionSelection;
      if (!restore) throw new Error("Selected Node cannot present its initial collection selection");
      restore.call(element, initialCollection.affordance);
    }
    await materialized.admitOffered(element, selectedVisualizer);
    for (const selected2 of usageSelections) await transaction.recordSelectedVisualizerUse(selected2, `component-${crypto.randomUUID()}`);
    const initialized = element.ready;
    const children = [...childVisualizers.values(), ...initialCollection ? [initialCollection.element] : []].flatMap((child) => [child, ...child.querySelectorAll("*")]);
    const ready = initialized && Promise.all([initialized, ...children.map((child) => child.ready)]).then(() => {
    });
    const dispose2 = () => {
      titleElement?.dispose?.();
      actionsElement.dispose();
      collectionActivation?.dispose();
      for (const action of actionActivations) void action.dispose().catch(console.error);
    };
    return { element, ready, supportsReplacement: true, dispose: dispose2, collectionActivation, collectionAffordances: affordances.collections, relationshipDiscovery, actionActivations, singularRelationships: affordances.singularRelationships };
  } catch (error) {
    collectionActivation?.dispose();
    for (const action of actionActivations) void action.dispose().catch(console.error);
    throw error;
  }
}

// host/ui/src/dahn/runtime/materialized-visualizer-runtime.ts
var MaterializedVisualizerRuntime = class _MaterializedVisualizerRuntime {
  constructor(cache, importModule = importEsModule, importedModules) {
    this.cache = cache;
    this.importModule = importModule;
    this.importedModules = importedModules ?? /* @__PURE__ */ new Map();
  }
  cache;
  importModule;
  importedModules;
  composition;
  forComposition(composition) {
    const runtime = new _MaterializedVisualizerRuntime(this.cache, this.importModule, this.importedModules);
    runtime.composition = composition;
    for (const metadata of composition.metadata) this.cache.seedIdentity(metadata.reference, metadata.identity);
    return runtime;
  }
  metadata(reference) {
    return this.composition?.metadata.find((m) => m.reference.equals(reference));
  }
  binding(owner, role, subject2) {
    const matches = this.composition?.bindings.filter((b) => b.owner.equals(owner) && b.role === role && (!subject2 || b.subject.equals(subject2))) ?? [];
    if (matches.length > 1) throw new Error(`Composition role ${role} requires an actual subject binding`);
    return matches[0];
  }
  admitBinding(element, binding) {
    const operations = element.visualizerOperations;
    for (const key of /* @__PURE__ */ new Set([...binding.requiredOperators, ...binding.offeredOperators])) {
      if (typeof operations?.[key] !== "function") throw new Error(`Missing Visualizer Operator binding: ${key}`);
    }
  }
  /** Resolve a semantic role from the selected Visualizer's TDL type definition. */
  async slot(parent, role) {
    const prepared = this.composition?.bindings.filter((b) => b.owner.equals(parent) && b.role === role) ?? [];
    if (prepared.length) {
      if (prepared.some((b) => !b.slot.equals(prepared[0].slot))) throw new Error(`Duplicate composition role ${role}`);
      return prepared[0].slot;
    }
    const descriptors = await parent.relatedHolons("DescribedBy");
    if (descriptors.length !== 1) throw new Error("Expected one Visualizer type");
    let descriptor = [...descriptors][0];
    const visited = [];
    while (descriptor !== void 0) {
      if (visited.some((item) => item.equals(descriptor))) throw new Error("Cycle in Visualizer type ancestry");
      visited.push(descriptor);
      const matches = [];
      for (const slot of await descriptor.relatedHolons("HasSlot")) {
        const value = await slot.propertyValue("CompositionRole");
        if (value !== null && extractString(value) === role) matches.push(slot);
      }
      if (matches.length > 1) throw new Error(`Duplicate composition role ${role}`);
      if (matches.length === 1) return matches[0];
      const parents = await descriptor.relatedHolons("Extends");
      if (parents.length > 1) throw new Error("Multiple Visualizer type parents");
      descriptor = [...parents][0];
    }
    throw new Error(`Selected Visualizer type does not declare composition slot ${role}`);
  }
  /** Admission checks actual callable bindings for the slot's complete contract. */
  async admit(element, slot) {
    const operations = element.visualizerOperations;
    for (const operator of await slot.relatedHolons("RequiresOperator")) {
      const key = await operator.key();
      if (!key || typeof operations?.[key] !== "function") throw new Error(`Missing required Visualizer Operator binding: ${key}`);
    }
  }
  /** Offered declarations must also have materialized callables, independent of slot use. */
  async admitOffered(element, selected2) {
    const bindings = element.visualizerOperations;
    for (const operator of await selected2.relatedHolons("OffersOperator")) {
      const key = await operator.key();
      if (!key || typeof bindings?.[key] !== "function") throw new Error(`Missing offered Visualizer Operator binding: ${key}`);
    }
  }
  /** A presentation may supply its own transaction-scoped materialization cache;
   * verified module identity remains shared across the experience's realizations. */
  async realize(selectedVisualizer, cache = this.cache) {
    const module = await cache.get(selectedVisualizer);
    let imported = this.importedModules.get(module.source);
    if (imported === void 0) {
      imported = this.importModule(module.source);
      this.importedModules.set(module.source, imported);
      imported.catch(() => this.importedModules.delete(module.source));
    }
    const exports = await imported;
    const entrypoint = exports[module.entrypoint];
    if (entrypoint === void 0) {
      throw new Error(
        `Materialized Visualizer module does not export '${module.entrypoint}'`
      );
    }
    return entrypoint;
  }
};
async function importEsModule(source) {
  const sourceUrl = URL.createObjectURL(
    new Blob([source], { type: "text/javascript" })
  );
  try {
    return await import(
      /* @vite-ignore */
      sourceUrl
    );
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}

// host/ui/src/dahn/runtime/materialized-visualizer-cache.ts
var MaterializedVisualizerCache = class {
  constructor(materializer) {
    this.materializer = materializer;
  }
  materializer;
  modules = /* @__PURE__ */ new Map();
  identities = /* @__PURE__ */ new WeakMap();
  seedIdentity(reference, versionIdentity) {
    this.identities.set(reference, versionIdentity);
  }
  async get(selectedVisualizer) {
    const active = performance.getEntriesByName("map.navigation.active", "mark").at(-1);
    const started = performance.now();
    const key = this.identities.get(selectedVisualizer) ?? await selectedVisualizer.versionedKey();
    if (key === null) {
      throw new Error("A materialized Visualizer must have a stable semantic key");
    }
    let pending = this.modules.get(key);
    const hit = pending !== void 0;
    if (pending === void 0) {
      pending = this.materializer.materialize(selectedVisualizer);
      this.modules.set(key, pending);
      pending.catch(() => this.modules.delete(key));
    }
    try {
      return await pending;
    } finally {
      if (active) performance.measure("map.navigation.module", {
        start: started,
        end: performance.now(),
        detail: { run: active.detail, key, hit }
      });
    }
  }
};

// host/ui/test-fixtures/resolved-composition.ts
function resolvedValueComposition(selected2, owner = selected2, slot = selected2) {
  return {
    theme: owner,
    populations: [],
    work: { selections: 1, bindingReuses: 0, metadataReuses: 0, personalPopulationRequests: 1, candidatePopulationRequests: 0 },
    subjectProperties: [],
    metadata: [],
    bindings: [{
      parent: null,
      owner,
      slot,
      subject: owner,
      subjectDescriptor: owner,
      subjectBinding: "OwnerSubject",
      role: "value",
      selected: selected2,
      implementation: selected2,
      reason: "Discovery",
      configuration: {},
      requiredOperators: [],
      offeredOperators: []
    }]
  };
}
function resolvedCollectionComposition(selected2, owner = selected2, slot = selected2) {
  const composition = resolvedValueComposition(selected2, owner, slot);
  composition.bindings[0].subjectBinding = "SelectedCollection";
  composition.bindings[0].role = "collection";
  return composition;
}

// ../../../../private/tmp/dahn-docs-asset-migration/verification-review/review.ts
var vi = { fn(implementation = (..._args) => void 0) {
  const f = (...args) => {
    f.mock.calls.push(args);
    return implementation(...args);
  };
  f.mock = { calls: [] };
  f.mockResolvedValue = (value) => {
    implementation = async () => value;
    return f;
  };
  f.mockImplementation = (fn) => {
    implementation = fn;
    return f;
  };
  return f;
} };
var importer = (source) => import(URL.createObjectURL(new Blob([source], { type: "text/javascript" })));
var artifacts = Object.fromEntries(await Promise.all(["node-title-bar", "presentation-action", "holon-inspector", "path-inspector", "table-collection", "properties", "property", "scalar-value", "actions"].map(async (name) => [name, await (await fetch("/map-holons/host/conductora/resources/dahn-visualizers/" + name + ".js")).text()])));
var titleActions = /* @__PURE__ */ new Map([["Explore", "ExploreOccurrence"], ["Close", "CloseOccurrence"], ["ExpandRestore", "ExpandRestoreOccurrence"], ["Inspect", "InspectOccurrence"]]);
var slotRoles = { "HolonInspector.VisualizerControlsSlot": "visualizerActions", "HolonInspector.TitleBarSlot": "titleBar", "HolonInspector.PropertyMapSlot": "propertyMap", "HolonInspector.ActionsSlot": "action", "HolonInspector.CollectionsSlot": "collection", "DefaultPropertyMapVisualizer.PropertySlot": "property", "GenericProperty.ValueSlot": "value", "PathInspector.RootNodeSlot": "node", "TableCollection.ValueSlot": "value" };
var referenceCollection = (members) => Object.assign(members, { members });
var selected = (key) => ({ equals: (other) => other.identity === key, identity: key, propertyValue: async (name) => ({ StringValue: name === "CompositionRole" ? slotRoles[key] ?? key : key }), versionedKey: async () => key, key: async () => key, relatedHolons: async (relation) => {
  if (relation === "DescribedBy") return referenceCollection([selected(`${key}-type`)]);
  if (relation === "HasSlot") return referenceCollection(["HolonInspector.VisualizerControlsSlot", "HolonInspector.TitleBarSlot", "HolonInspector.PropertyMapSlot", "HolonInspector.ActionsSlot", "HolonInspector.CollectionsSlot", "DefaultPropertyMapVisualizer.PropertySlot", "GenericProperty.ValueSlot", "PathInspector.RootNodeSlot", "TableCollection.ValueSlot"].filter((slot) => slot !== (key.startsWith("table-collection") ? "GenericProperty.ValueSlot" : "TableCollection.ValueSlot")).map(selected));
  if (relation === "UsesNodeActionsContract") return [selected("NodeActions.Contract")];
  if (relation === "StandardNodeActions") return [...titleActions.keys()].map((key2) => selected(`${key2}PresentationAction.HolonType`));
  if (relation === "PresentationOperator") return [selected(`${titleActions.get(key.split("Presentation")[0])}.VisualizerOperator`)];
  return referenceCollection([]);
} });
var visualizers = { node: selected("holon-inspector"), propertyMap: selected("properties"), titleBar: selected("node-title-bar"), actionBar: selected("actions"), property: selected("property"), value: selected("scalar-value"), collection: selected("table-collection") };
var selectFixture = async (request) => ({ selected: visualizers[request.requestedKind] });
artifacts["alternative-node"] = artifacts["holon-inspector"].replace('this.dataset.visualizerId = "holon-inspector";', 'this.dataset.visualizerId = "alternative-node"; this.dataset.alternateNode = "true";');
var property = { propertyName: async () => "Name", displayName: async () => "Name", isArray: async () => false, valueKind: async () => "StringValue" };
var relationship = (name, maximum = null) => ({ direction: "declared", descriptor: { isOrdered: async () => false, description: async () => "Relationship description", identity: async () => name, relationshipName: async () => name, displayName: async () => name, effectiveCardinality: async () => ({ minimum: 0, maximum }) } });
function subject(name) {
  return {
    holonId: async () => ({ Local: [...name].map((char) => char.charCodeAt(0)) }),
    testIdentity: name,
    equals(other) {
      return this.testIdentity === other.testIdentity;
    },
    key: async () => name,
    versionedKey: async () => name,
    propertyValue: vi.fn(async () => ({ StringValue: name })),
    holonDescriptor: async () => ({ hasInstanceKey: async () => false, displayName: async () => "Example" }),
    async effectiveDescriptor() {
      return { instanceProperties: () => this.availableProperties(), affordedDances: () => this.availableDances() };
    },
    availableProperties: async () => [property],
    availableRelationships: async (_effective, multiplicity) => multiplicity === "singular" ? [relationship("First", 1), relationship("Second", 1), relationship("Third", 1)] : multiplicity === "plural" ? [relationship("Members"), relationship("Other")] : [relationship("Members"), relationship("Other"), relationship("First", 1), relationship("Second", 1), relationship("Third", 1)],
    availableDances: async () => [],
    describedRelatedHolons: vi.fn(),
    relatedHolons: vi.fn()
  };
}
function collection(members) {
  return { length: members.length, elementType: {}, propertyDescriptors: async () => [property], [Symbol.iterator]: () => members[Symbol.iterator]() };
}
async function fixture(openExploration, inspectVisualizer, initialCollection = false) {
  const rootSubject = subject("root");
  const a = subject("A");
  const b = subject("B");
  const nodeVisualizer = initialCollection ? selected("PreferenceTestInitialInspector.NodeVisualizer") : visualizers.node;
  if (initialCollection) {
    rootSubject.availableRelationships = async (_effective, multiplicity) => multiplicity === "singular" ? [] : [relationship("Owns"), relationship("Other")];
  }
  for (const ref of [rootSubject, a, b]) {
    ref.describedRelatedHolons.mockResolvedValue(collection([a, b, rootSubject]));
    ref.relatedHolons.mockImplementation(async (name) => collection([name === "First" ? a : name === "Second" ? b : rootSubject]));
  }
  const selectVisualizer2 = vi.fn(selectFixture);
  const resolveComposition2 = vi.fn(async (owner, subject2, theme2) => {
    const create = (role, selectedVisualizer, parent2 = null, subjectBinding = "OwnerSubject") => ({
      parent: parent2,
      owner: parent2 === null ? owner : visualizers.propertyMap,
      slot: selected(`resolved-${role}-slot`),
      subject: subject2,
      subjectDescriptor: selected("fixture-type"),
      subjectBinding,
      role,
      propertyName: parent2 === null ? void 0 : "Name",
      label: "Name",
      selected: selectedVisualizer,
      implementation: selected("fixture-implementation"),
      usage: void 0,
      reason: "PrescribedDefault",
      configuration: {},
      requiredOperators: [],
      offeredOperators: []
    });
    const bindings = [
      create("propertyMap", visualizers.propertyMap),
      create("label", visualizers.value, 0, "ScalarPropertyLabel"),
      create("value", visualizers.value, 0, "ScalarPropertyValue"),
      create("titleBar", visualizers.titleBar),
      create("action", visualizers.actionBar),
      create("visualizerActions", visualizers.actionBar)
    ];
    if (initialCollection && owner.equals(nodeVisualizer)) bindings.push({
      ...create("collection", visualizers.collection, null, "SelectedCollection"),
      slot: selected("PreferenceTestInitialInspector.CollectionSlot"),
      subject: selected("Owns")
    });
    const refs = [...new Set(bindings.flatMap((b2) => [b2.owner, b2.slot, b2.selected, b2.subject]))];
    const metadata = await Promise.all(refs.map(async (reference) => ({ reference, identity: await reference.versionedKey(), key: await reference.key(), versionedKey: await reference.versionedKey(), properties: { DisplayName: { StringValue: await reference.key() } } })));
    return { bindings, metadata, subjectProperties: [{ subject: subject2, property, name: "Name", label: "Name", isArray: false }] };
  });
  const transaction = {
    chooseVisualizer: vi.fn(async (_request, candidate) => ({ selected: candidate })),
    discoverVisualizers: vi.fn(async () => ({ candidates: [], currentSelection: null, ancestry: [] })),
    selectVisualizerUsage: vi.fn(async () => ({ usage: selected("usage"), initialized: false, reportSession: "test-session" })),
    recordVisualizerUse: vi.fn(async () => {
    }),
    withVisualizerUsageBatch: async (work) => work(),
    recordSelectedVisualizerUse: async () => {
    },
    confirmVisualizerUsagePresentation: () => {
    },
    selectVisualizer: selectVisualizer2,
    resolveComposition: resolveComposition2,
    selectPropertyVisualizer: vi.fn(async () => ({ selected: visualizers.property })),
    resolvePropertyComposition: vi.fn(async (_property, owner, slot) => resolvedValueComposition(visualizers.value, owner, slot)),
    resolveRelationshipComposition: vi.fn(async (owner, _subject, _theme, slot) => resolvedCollectionComposition(visualizers.collection, owner, slot)),
    selectCollectionVisualizer: vi.fn(async () => ({ selected: visualizers.collection })),
    getSavedHolonByBaseKey: vi.fn(async () => ({})),
    getSavedPropertyDescriptorByBaseKey: vi.fn(async () => ({ ...property, propertyName: async () => "Key", displayName: async () => "Key" }))
  };
  const materialize = vi.fn(async (ref) => ({ source: artifacts[await ref.key() === "PreferenceTestInitialInspector.NodeVisualizer" ? "holon-inspector" : await ref.key()], format: "ESModule", entrypoint: "default" }));
  const runtime = new MaterializedVisualizerRuntime(new MaterializedVisualizerCache({ materialize }), importer);
  const theme = { reference: selected("Theme") };
  const realize = vi.fn(async (ref, selected2, stage, usage) => {
    const node = await realizeNode(transaction, runtime, ref, selected2, theme, {}, stage, void 0, transaction, usage);
    for (const affordance of node.singularRelationships) node.relationshipDiscovery?.record(affordance, 1);
    const element2 = node.element;
    for (const affordance of element2.relationshipControls.keys()) node.relationshipDiscovery?.record(affordance, 1);
    return node;
  });
  const root = await realize(rootSubject, nodeVisualizer);
  const parent = selected("path-inspector");
  const navigation = new PathNavigator(transaction, parent, root, rootSubject, nodeVisualizer, selected("PathInspector.RootNodeSlot"), () => theme.reference, realize, openExploration, void 0, inspectVisualizer);
  let occurrences = [];
  let destination;
  navigation.subscribe((path, _, pending) => {
    occurrences = [...path];
    destination = pending;
  });
  const Path = (await importer(artifacts["path-inspector"])).default;
  const element = document.createElement(defineCustomElementOnce("test-vertical-path", Path));
  element.setContext({ navigation, onInspectHolon: (intent) => navigation.inspect(intent), onTraverseRelationship: (intent) => navigation.traverseRelationship(intent), childVisualizers: /* @__PURE__ */ new Map([["root-node", root.element]]) });
  document.getElementById("review-viewport").replaceChildren(element);
  return { navigation, element, root, rootSubject, a, b, transaction, selectVisualizer: selectVisualizer2, runtime, materialize, realize, parent, theme, destination: () => destination, path: () => occurrences };
}
var current;
var evidence = [];
function snapshot(label) {
  const result = { label, viewport: { width: viewport.clientWidth, height: viewport.clientHeight }, path: current.path().map((x) => ({ id: x.id, subject: x.subject.testIdentity, row: x.row, column: x.column, provenance: x.provenance ? { kind: x.provenance.kind, parentOccurrenceId: x.provenance.parentOccurrenceId, affordance: x.provenance.affordance?.label } : null, presentation: x.element.presentation ?? x.element.dataset.nodePresentation })), view: { ...current.element.view }, errors: [...current.element.querySelectorAll('[data-contract-violation="true"]')].length };
  evidence.push(result);
  document.getElementById("evidence").textContent = JSON.stringify(result, null, 2);
  return result;
}
var viewport = document.getElementById("review-viewport");
async function reset() {
  current?.navigation.dispose();
  current = await fixture();
  window.review = current;
  snapshot("reset");
}
document.getElementById("reset").onclick = () => reset();
document.getElementById("capture").onclick = () => snapshot("manual checkpoint");
document.getElementById("fit").onclick = () => {
  current.element.requestView("zoom-to-fit");
  snapshot("fit");
};
document.getElementById("actual").onclick = () => {
  current.element.requestView("actual-size");
  snapshot("actual-size");
};
window.reviewEvidence = evidence;
window.captureReview = snapshot;
try {
  await reset();
  document.getElementById("state").textContent = "Ready: production PathNavigator + Node / Path / Table artifacts, deterministic SDK fixtures.";
} catch (e) {
  document.getElementById("state").textContent = String(e);
  console.error(e);
}
