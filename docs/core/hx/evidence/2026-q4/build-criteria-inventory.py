"""Extract authored criteria and apply recorded evidence; never split compound bullets.

Run from the map-dev-docs checkout with the recorded criterion-source snapshot.
The slice inventory is historical input, not the current scoring denominator.
"""
import hashlib
import os
import json
import re
from pathlib import Path

R=Path(__file__).resolve().parent
DOCS_ROOT=Path(os.environ['MAP_DEV_DOCS_ROOT']) if 'MAP_DEV_DOCS_ROOT' in os.environ else next(p for p in R.parents if (p/'mkdocs-core.yml').is_file())
SOURCE=DOCS_ROOT/'docs/core/space-navigator/space-navigator-impl-plan.md'
old=json.loads((R/'slice-completion-data.json').read_text())
source=SOURCE.read_text()
headers=list(re.finditer(r'^## (?:PR |Schema Task )([^ ]+) — (.+)\n',source,re.M))
sections={}
for i,h in enumerate(headers):
    end=headers[i+1].start() if i+1<len(headers) else len(source)
    body=source[h.end():end]
    m=re.search(r'^### Acceptance Criteria\n(.*?)(?=^#{1,3} |\Z)',body,re.M|re.S)
    if not m:continue
    criteria=[]
    start=h.end()+m.start(1)
    for line in m[1].splitlines(keepends=True):
        if line.startswith('- '):
            criteria.append({'text':line[2:].strip(),'line':source.count('\n',0,start)+1})
        elif line.startswith('  ') and criteria:
            criteria[-1]['text']+=' '+line.strip()
        start+=len(line)
    sections[h.group(1)]={'title':h.group(2),'criteria':criteria}

# Criterion-specific evidence overrides; never infer completion from an absent feature.
changes={
 ('9',6):('partial','Response descriptor support exists, but generic pre-invocation result-shape dispatch is absent in the audited action path. See dance-presentation-audit.md, PR 41.','dance-presentation-audit.md'),
 ('18',4):('partial','The accepted Restore contract preserves remembered local presentation, but the current artifact test explicitly compacts descendants. Retain the conformance gap here, rather than treating all surface/view criteria as incomplete.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/visualizers/path-inspector.artifact.test.ts'),
 ('23.d',3):('superseded','The later DAHN roadmap replaces automatic default-Usage creation and Usage-first resolution with retained evaluation and local-choice/preference/default precedence. This mixed historical bullet is retained verbatim but excluded; its valid subclauses are not independently recounted.','https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/hx/dahn-implementation-plan.md#established-bindings-and-sparse-personal-state-design-reconciliation'),
 ('23.d',5):('superseded','This compound historical bullet mixes retained background-save obligations with on-miss default-Usage initialization superseded by sparse personal state. Retained verbatim and excluded rather than treating intentional design replacement as unfinished work. Background persistence remains delivered evidence.','https://github.com/memetic-activation-platform/map-dev-docs/blob/f12031809f86e43cd779fc39fc6251d5d7a8cb6f/docs/core/hx/dahn-implementation-plan.md#established-bindings-and-sparse-personal-state-design-reconciliation'),
 ('25',4):('met','The implemented Node ActionBar binds subject Dances and presentation controls, with only LoadHolons enabled; it does not expose transaction Commit. This active Node contract is met even though the Dancer transaction experience is unfinished.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/runtime/node-actions.ts'),
 ('40',1):('met','Actions are classified from effective descriptor affordances, not a raw type hierarchy.','dance-presentation-audit.md'),
 ('40',2):('partial','Effective affordances drive action metadata; agent/role-filtered availability is not established by the audited path.','dance-presentation-audit.md'),
 ('40',3):('unmet','Node activation explicitly discriminates LoadHolons.DanceType and calls openLoadHolons.','dance-presentation-audit.md'),
 ('40',4):('met','Enabled LoadHolons builds the canonical DanceInvocation and executes through SDK danceV2. Generic activation remains a separate gap.','dance-presentation-audit.md'),
 ('41',1):('partial','Response descriptors exist, but generic presentation does not dispatch from their shape before invocation.','dance-presentation-audit.md'),
 ('41',2):('met','The actual loader response and inspected members reuse normal Node selection and realization.','dance-presentation-audit.md'),
 ('41',3):('met','Normal response rendering uses the selected Node/Path Inspector. Selection-error evidence fallback is not a separate normal result architecture.','dance-presentation-audit.md'),
 ('42',1):('met','ActionResultCollections uses shared selected Collection realization and the ordinary Table artifact.','dance-presentation-audit.md'),
 ('42',2):('partial','Sorting works and retains state; column filtering remains absent. The compound sorting/filtering criterion is not split or given fractional credit.','dance-presentation-audit.md'),
 ('42',3):('met','Result collections use selectCollectionVisualizer or selectProjectedCollectionVisualizer and normal materialization.','dance-presentation-audit.md'),
 ('42',4):('partial','Inspection callbacks retain origin ActionBinding and result role; generic Dance-result traversal provenance is incomplete.','dance-presentation-audit.md'),
 ('45',1):('met','The implemented Canvas retains its own chrome and standard action set independently of the hosted Dancer; personal action customization remains unfinished.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/ui/src/dahn/canvas/dom-canvas.ts'),
 ('47',1):('met','The existing candidate discovery/selection foundation uses semantic descriptor applicability; a federated Commons candidate source remains separate.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/crates/dahn_selection/src/selection.rs'),
 ('47',2):('met','Rust semantic references and descriptors determine applicability; TypeScript implementation classes are not that authority.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/crates/dahn_selection/src/selection.rs'),
 ('47',3):('met','Existing candidate discovery and selection retain explicit missing/ambiguous outcomes, with no hard-coded fallback. This does not claim federated Commons discovery.','https://github.com/evomimic/map-holons/blob/bdad4e15aa4733ac57a2ae642b7107d787bbc15a/host/crates/dahn_selection/src/selection.rs'),
}

# Associate historical delivered baseline with the recorded evidence, not a new test claim.
evidence={
 '1':[669],'S1':[672],'2':[693],'3':[697,846,880],'4':[699,846],
 '5':[705],'5.a':[709],'5.b':[714],'5.b.1':[714,880],'6':[722], '9':[724,752],
 '10':[733],'11':[735],'12':[735],'13':[737],'14':[743],'15':[743],'16':[737], '17':[743],'18':[743],
 '18.a':[763],'18.b':[771],'18.c':[771],'18.d':[763],'18.e':[773],
 '19':[747],'23.a':[800],'23.b':[800],'23.c':[805],'23.d':[806,846,880],'23.e':[810],'23.f':[818],'48':[880]
}
groups=[]
for g in old['groups']:
    entries=[]
    for u in g['units']:
        if u['id']=='40.a-replacement':continue
        sid=u['id']; section=sections[sid]
        for ordinal,item in enumerate(section['criteria'],1):
            if u['status']=='full' or sid=='18.a':
                status='met'
                basis='Carried forward from the recorded delivered-slice baseline and merged evidence; this recount is not a fresh individual acceptance audit.'
                support=['https://github.com/evomimic/map-holons/pull/'+str(n) for n in evidence.get(sid,[])] or ['delivery-assessment.md']
                confidence='recorded delivery baseline'
            else:
                status='unverified'
                basis='No criterion-level completion established by the available closeout evidence. An unfinished slice is not proof that every criterion is absent; this row stays open pending evidence.'
                support=['delivery-assessment.md']; confidence='not individually verified'
            if sid=='20':
                status='unmet';basis='Column filtering is absent in the audited Table implementation; sorting-only support does not complete this filtering requirement.';support=['dance-presentation-audit.md'];confidence='focused source audit'
            if (sid,ordinal) in changes:
                status,basis,link=changes[sid,ordinal]; support=[link];confidence='focused source/design evidence'
            entries.append({'id':f'SN-{sid}-AC{ordinal}','slice':sid,'slice_title':section['title'],'ordinal':ordinal,'text':item['text'],'source_line':item['line'],'status':status,'basis':basis,'evidence':support,'evidence_class':confidence})
    groups.append({'title':g['title'],'detail':g['detail'],'scope':g['scope'],'criteria':entries})

D={'title':'DAHN completion by component','date':'December 21, 2026','metric':'Completed acceptance criteria / active acceptance criteria',
'method':'Equal weight per authored acceptance-criterion bullet within each component. Fully met criteria earn one point; partial, unmet and unverified criteria earn zero. Delivered criteria inside incomplete slices count. Compound bullets stay intact. Superseded historical criteria remain in the inventory but are excluded from the active denominator. No overall percentage or effort estimate.',
'evidence_boundary':'PRs 40–42 use the December 21 source/criteria audit and its 117 passing focused tests. Other met criteria largely carry forward recorded delivered-slice evidence; they were not freshly audited one by one. Unverified criteria remain open, not declared unimplemented. Scores express evidenced completion against this bounded plan inventory, not a comprehensive current-conformance certification.',
'loader_accounting':'LoadHolons contributes directly to six completed criteria in slices 40–42. Superseded PR 40.a has no independent Acceptance Criteria list in this plan, so it contributes no invented criterion or extra workflow point. Its replacement DL plan remains separately linked; its internal exit/validation statements are not mixed into this denominator.',
'source':{'repository':'memetic-activation-platform/map-dev-docs','commit':'f12031809f86e43cd779fc39fc6251d5d7a8cb6f','path':'docs/core/space-navigator/space-navigator-impl-plan.md','sha256':hashlib.sha256(source.encode()).hexdigest()},
'groups':groups,'scope_limits':'Scope/goal obligations remain in the audit even when not repeated in the Acceptance Criteria bullets. A 100% criterion score would not erase separate integration/backlog obligations. FDN/VC and unnumbered work are outside this inventory. No generic 50% award for partially met criteria. Overlapping requirements are identified by their distinct authored source bullets, not counted as independent effort.',
'q1':old['q1']}
# Apply the explicit remaining-criteria audit as a reproducible evidence overlay.
remaining_path=R/'remaining-criteria-audit.json'
if remaining_path.exists():
    audit=json.loads(remaining_path.read_text())
    remaining={c['id']:c for g in D['groups'] for c in g['criteria'] if c['status']=='unverified'}
    assert set(remaining)=={c['id'] for c in audit['criteria']}, 'Remaining-audit coverage no longer matches the source inventory'
    for finding in audit['criteria']:
        criterion=remaining[finding['id']]
        assert criterion['text']==finding['text'], 'Authored criterion changed after audit'
        criterion.update({k:finding[k] for k in ('status','basis','evidence','evidence_class')})
        criterion['audit']='remaining-criteria-audit.md'
        criterion['previous_status']='unverified'
    D['remaining_audit']={'report':'remaining-criteria-audit.md','data':'remaining-criteria-audit.json','source_manifest':audit['source_manifest'],'criteria_reviewed':len(audit['criteria']),'results':audit['summary'],'verification':audit['verification']}
    D['evidence_boundary']='All 106 previously unverified criteria have a source-based finding: 29 met, 39 partial and 38 unmet. Fresh local suites passed 569 web tests (one skipped) and 424 SDK tests. Rust production and test sources were inspected but not freshly built or run. Sixteen relevant files were compared with current main. Earlier baseline-met criteria were not individually re-audited. No live conductor or comprehensive current-main acceptance run is claimed.'

# Re-audit every numerator row after applying the previous remaining-criteria audit.
met_path=R/'met-criteria-audit.json'
if met_path.exists():
    audit=json.loads(met_path.read_text())
    previously_met={c['id']:c for g in D['groups'] for c in g['criteria'] if c['status']=='met'}
    assert set(previously_met)=={c['id'] for c in audit['criteria']}, 'Met-audit coverage no longer matches the source inventory'
    assert len(previously_met)==234
    for finding in audit['criteria']:
        criterion=previously_met[finding['id']]
        assert criterion['text']==finding['text'], 'Authored criterion changed after met audit'
        criterion.update({k:finding[k] for k in ('status','basis','evidence','evidence_class')})
        criterion['met_audit_previous_status']='met'
        criterion['audit']='met-criteria-audit.md'
    D['met_audit']={'report':'met-criteria-audit.md','data':'met-criteria-audit.json','source_manifest':audit['source_manifest'],'criteria_reviewed':len(audit['criteria']),'results':audit['summary'],'verification':audit['verification']}
    D['evidence_boundary']='Every previously met criterion was re-audited: 216 retained, 15 partial and 3 unmet out of 234. Together with the remaining-criteria and focused Dance audits, every active criterion has an explicit source finding; no numerator is inherited from a delivered-slice label. Local verification passed 569 web, 424 SDK and 148 native tests (1,141 total; one conditional web skip), both consumer typechecks and two schema checks. Twenty-six relevant files were compared with current main in this pass; eighteen were identical and eight deltas were inspected. Checks ran on the local checkout, not a freshly built main. No live conductor or fresh manual viewport verification is claimed.'
    assert all(c['evidence_class']!='recorded delivery baseline' for g in D['groups'] for c in g['criteria'] if c['status']=='met')

# Reconcile historical criteria only where later normative authority retires an obligation.
reconciliation_path=R/'design-reconciliation.json'
if reconciliation_path.exists():
    reconciliation=json.loads(reconciliation_path.read_text())
    indexed={c['id']:c for g in D['groups'] for c in g['criteria']}
    for finding in reconciliation['criteria']:
        criterion=indexed[finding['id']]
        assert criterion['text']==finding['text'], 'Authored criterion changed after reconciliation'
        assert criterion['status']==finding['previous_status'], 'Pre-reconciliation status changed'
        criterion['pre_reconciliation_status']=criterion['status']
        criterion.update({k:finding[k] for k in ('status','basis','evidence','evidence_class')})
        criterion['retained_obligations']=finding['retained_obligations']
        criterion['audit']='design-reconciliation.md'
    for criterion in indexed.values():
        if criterion['status']=='met': kind='delivered'
        elif criterion['status']=='superseded': kind='superseded_design'
        elif criterion['id'] in reconciliation['verification_only']: kind='verification_gap'
        else: kind='delivery_gap'
        criterion['assessment_kind']=kind
        if kind=='verification_gap': criterion['classification_basis']=reconciliation['verification_only'][criterion['id']]
    D['design_reconciliation']={k:reconciliation[k] for k in ('date','authority_commit','authority','report','method','review_scope')}
    D['design_reconciliation']['data']='design-reconciliation.json'
    D['design_reconciliation']['classification_counts']={k:sum(c['assessment_kind']==k for c in indexed.values()) for k in ('delivered','delivery_gap','verification_gap','superseded_design')}
    D['evidence_boundary']+=' Later normative-design reconciliation excludes two obsolete discovery/readiness bullets alongside the two earlier default-Usage exclusions: 319 active criteria, four superseded. Exclusions add no completion points. Verification-only findings are distinguished from confirmed missing implementation; the bounded historical inventory is not an exhaustive successor-design acceptance register.'

# Resolve only the three previously classified verification gaps; preserve audit history.
resolution_path=R/'verification-gap-resolution.json'
if resolution_path.exists():
    resolution=json.loads(resolution_path.read_text())
    indexed={c['id']:c for g in D['groups'] for c in g['criteria']}
    assert {c['id'] for c in indexed.values() if c['assessment_kind']=='verification_gap'}=={f['id'] for f in resolution['criteria']}
    for finding in resolution['criteria']:
        criterion=indexed[finding['id']]
        assert criterion['text']==finding['text']
        assert criterion['status']==finding['previous_status']
        assert criterion['assessment_kind']==finding['previous_assessment_kind']
        criterion.update({k:finding[k] for k in ('status','basis','evidence','evidence_class','assessment_kind')})
        criterion.pop('classification_basis',None)
        criterion['audit']='verification-gap-resolution.md'
    D['verification_gap_resolution']={k:resolution[k] for k in ('date','report','source_manifest','summary','verification')}
    D['verification_gap_resolution']['data']='verification-gap-resolution.json'
    D['design_reconciliation']['classification_counts']={k:sum(c['assessment_kind']==k for c in indexed.values()) for k in ('delivered','delivery_gap','verification_gap','superseded_design')}
    D['evidence_boundary']+=' The later three-gap verification pass credits navigation criteria 13 AC9 and 14 AC9 after interactive constrained-viewport browser review plus 130 passing targeted tests; 40 AC2 remains partial, now a confirmed missing permission/role-filtering clause on the audited action-list path. There are no remaining verification-only rows in this inventory. The targeted rerun overlaps the earlier full-suite total. Browser review used production frontend code with deterministic mocked semantic data, not a conductor or independent human acceptance run.'

# Preserve component narratives, but remove old slice-count implications.
D['groups'][0]['detail']='Runtime delivered; implementation mapping and Canvas gaps'
D['groups'][1]['detail']='Inspection delivered; launch narrative and access gaps'
D['groups'][2]['detail']='Navigation review passed; remembered-mode Restore gap remains'
D['groups'][4]['detail']='Sorting and choice delivered; obsolete discovery criteria excluded'
D['groups'][5]['detail']='Rust semantics delivered; Navigator editors and controls remain'
D['groups'][6]['detail']='LoadHolons credits completed action and result criteria'
D['groups'][7]['detail']='Local semantic discovery delivered; federated Commons remains'
D['groups'][8]['detail']='Closure safety delivered; editing/deletion indicators remain'
# Project-owner closeout direction changes investment priorities, not acceptance scores.
closeout_path=R/'q4-closeout-direction.json'
if closeout_path.exists():
    closeout=json.loads(closeout_path.read_text())
    D['closeout']=closeout
    D['q1']=closeout['q1_banner']
    D['scope_limits']+=' Q4 development focus is closed out and investment in the current Space Navigator is paused. Remaining historical-plan gaps are retained findings, not Q1 commitments or demonstrated Arcos blockers. Pilot evidence will determine relevant MAP infrastructure work.'
    D['groups'][2]['detail']='Exploration delivered; current Navigator investment paused'

(R/'component-completion-data.json').write_text(json.dumps(D,indent=2,ensure_ascii=False)+'\n')
for g in groups:
    met=sum(c['status']=='met' for c in g['criteria']);active=sum(c['status']!='superseded' for c in g['criteria'])
    print(f"{g['title']}: {met}/{active} = {100*met/active:.1f}%")
