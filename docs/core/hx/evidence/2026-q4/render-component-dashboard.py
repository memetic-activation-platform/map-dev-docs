"""Render a percentage dashboard from the authored acceptance-criterion inventory."""
import json
from collections import Counter
from html import escape
from pathlib import Path
import xml.etree.ElementTree as ET
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parent
D=json.loads((R/'component-completion-data.json').read_text())
W,H=2400,2540
I=Image.new('RGB',(W,H),'white'); draw=ImageDraw.Draw(I)
INK,MUTED,TEAL,AMBER,TRACK,PANEL='#172e3a','#566b7c','#167e72','#c18b30','#dce5eb','#f0f4f7'
S=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">DAHN completion by component</title><desc id="desc">Completion percentages calculated from authored acceptance criteria. Completed criteria within partial slices receive credit; partial criteria earn no completion point. Supporting inventory gives scope and evidence limitations.</desc><rect width="2400" height="2540" fill="white"/>']
fonts={}; bounds=[]
def font(n,b=False):
    if (n,b) not in fonts:fonts[n,b]=ImageFont.truetype('/System/Library/Fonts/Supplemental/'+('Arial Bold.ttf' if b else 'Arial.ttf'),n)
    return fonts[n,b]
def text(x,y,s,n=30,c=INK,b=False,width=None,bottom=None):
    lines=[]; line=''
    for word in s.split():
        test=(line+' '+word).strip()
        if width and line and font(n,b).getlength(test)>width:lines.append(line);line=word
        else:line=test
    if line:lines.append(line)
    for i,line in enumerate(lines):
        yy=y+i*round(n*1.3)
        draw.text((x,yy),line,font=font(n,b),fill=c,anchor='lt')
        S.append(f'<text x="{x}" y="{yy+n*.84}" font-family="Arial,sans-serif" font-size="{n}" font-weight="{700 if b else 400}" fill="{c}">{escape(line)}</text>')
        bounds.append((x,yy,x+font(n,b).getlength(line),yy+n*1.3))
    end=y+len(lines)*round(n*1.3)
    if bottom:assert end<=bottom,(s,end,bottom)
    return end
def box(x,y,w,h,c,r=0):
    draw.rounded_rectangle((x,y,x+w,y+h),radius=r,fill=c)
    S.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>')
text(72,52,'MAP / DAHN DELIVERY',28,MUTED)
text(72,115,D['title'],78)
text(72,222,'Q4 focus closed out · December 21, 2026 · Cumulative delivery',31,MUTED)
text(72,290,'Acceptance criteria · Equal weight per criterion · Completed criteria within partial slices receive credit',28,MUTED)
cw=(2256-64)/3
calculated=[]
for i,g in enumerate(D['groups']):
    c=Counter(u['status'] for u in g['criteria'])
    assert set(c)<={'met','partial','unmet','unverified','superseded'}
    total=len(g['criteria'])-c['superseded']; pct=100*c['met']/total
    row={**g,'met':c['met'],'partial':c['partial'],'unmet':c['unmet'],'unverified':c['unverified'],'open':c['unmet']+c['unverified'],'excluded':c['superseded'],'delivery_gap':sum(u.get('assessment_kind')=='delivery_gap' for u in g['criteria']),'verification_gap':sum(u.get('assessment_kind')=='verification_gap' for u in g['criteria']),'total':total,'percent':round(pct,1)}
    calculated.append(row)
    x,y=72+(i%3)*(cw+32),378+(i//3)*512
    box(x,y,cw,478,PANEL,24)
    text(x+30,y+29,g['title'],34,width=cw-60,bottom=y+122)
    text(x+30,y+125,f'{pct:.1f}%',100)
    text(x+30,y+255,f"{c['met']} of {total} criteria met",28)
    box(x+30,y+310,cw-60,23,TRACK)
    if c['met']:box(x+30,y+310,(cw-60)*c['met']/total,23,TEAL)
    if c['partial']:box(x+30+(cw-60)*c['met']/total,y+310,(cw-60)*c['partial']/total,23,AMBER)
    text(x+30,y+354,f"{c['met']} met · {c['partial']} partial · {row['open']} open",25)
    distinctions=[]
    if row['excluded']: distinctions.append(f"{row['excluded']} superseded criteria excluded")
    if row['verification_gap']: distinctions.append(f"{row['verification_gap']} partial: verification evidence only")
    if distinctions:
        text(x+30,y+389,' · '.join(distinctions),21,MUTED,width=cw-60,bottom=y+417)
    text(x+30,y+(420 if distinctions else 403),g['detail'],20 if distinctions else 25,MUTED,width=cw-60,bottom=y+473)
text(72,1942,'DAHN foundation delivered · Current Space Navigator investment paused',38,b=True)
notes=D['closeout']['dashboard_notes']


for i,(label,detail) in enumerate(notes):
    y=2025+i*78
    text(72,y,label,28,TEAL if i==0 else INK,b=True)
    text(600,y,detail,26,MUTED,width=1720,bottom=y+74)
box(72,2358,2256,74,'#f3f0f6',16)
text(101,2378,D['q1'],35,'#65527d',True)
text(72,2462,'Historical delivery scores retained · Remaining gaps are not Q1 commitments · No combined percentage',26,MUTED)
assert all(0<=a<c<=W-35 and 0<=b<d<=H for a,b,c,d in bounds)
S.append('</svg>');svg='\n'.join(S);ET.fromstring(svg)
(R/'component-completion-dashboard.svg').write_text(svg+'\n')
I.save(R/'component-completion-dashboard.png',optimize=True)
(R/'component-completion-calculated.json').write_text(json.dumps(calculated,indent=2,ensure_ascii=False)+'\n')
base=f"https://github.com/{D['source']['repository']}/blob/{D['source']['commit']}/{D['source']['path']}"
md=['# DAHN completion by component','','Assessment: **December 21, 2026**. Cumulative delivery.','',D['method'],'',D['evidence_boundary'],'','| Component | Met / active criteria | Percent | Partial | Open | Verification-only¹ | Excluded |','| --- | ---: | ---: | ---: | ---: | ---: | ---: |']
for g in calculated:md.append(f"| {g['title']} | {g['met']}/{g['total']} | {g['percent']:.1f}% | {g['partial']} | {g['open']} | {g['verification_gap']} | {g['excluded']} |")
md+=['','¹ No verification-only rows remain: [the three-gap resolution](verification-gap-resolution.md) credits two navigation criteria and confirms one action-availability delivery gap. Superseded criteria remain excluded under [design reconciliation](design-reconciliation.md).', '', '## Q4 closeout and Q1 direction', '', '[Project-owner closeout decision](q4-closeout-direction.md). '+D['closeout']['historical_gaps']+' '+D['closeout']['infrastructure_policy'], '', '## Method and scope','',D['loader_accounting'],'',D['scope_limits'],'','Open means **unmet or unverified**, not proof that the entire requirement is unimplemented. Every current met criterion has an individual source finding; two navigation criteria additionally have the latest interactive browser verification; none is inherited solely from a delivered-slice label. Compound bullets are all-or-nothing; criteria are not split to increase completion credit. Criteria have equal weight, not equal engineering effort. Distinct authored bullets can overlap in underlying implementation; no claim of independent effort or an overall completion percentage is made.','', 'The previous slice metric is archived in [slice data](slice-completion-data.json) and [slice totals](slice-completion-calculated.json). It is no longer the dashboard metric.','', 'Four historical compound criteria are superseded and excluded: discovery/readiness 23.c AC6 and AC9, and default-Usage 23.d AC3 and AC5. Their exact text and surviving obligations are preserved; no smaller replacement criteria or completion points are invented. Later authority explicitly separates semantic eligibility from artifact readiness. See [current design reconciliation](design-reconciliation.md).','', 'The earlier blanket deduction against surface/view slice 18.a is removed: its four listed transform/recovery criteria retain delivered evidence. The Restore issue is recorded against 18 AC4 (restoration of prior local state), rather than penalizing unrelated pan/zoom obligations. No runtime fix or new delivery is claimed.','', 'PR 9 AC6 remains partial for generic pre-invocation response classification, consistent with the Dance audit. Already implemented Node action placement, Canvas ownership and semantic applicability receive credit at their specific authored criteria; broader editing and Commons workflows remain open.','', '## Complete numerator audit','', '[All 234 previously met criteria: findings and verification](met-criteria-audit.md). That historical audit retained 216 as met and corrected 15 to partial and 3 to unmet. The later design reconciliation now classifies two of those partial discovery bullets as superseded; that reconciliation left the met numerator at 216. The later verification pass credited two navigation criteria, bringing the current count to 218. It supersedes every carried-forward met label. The [earlier remaining-criteria audit](remaining-criteria-audit.md) resolved all 106 unverified criteria; 29 promoted rows were included again in this latest audit.', '', '## Criterion inventory','']
for g in calculated:
    md += ['### '+g['title'],'',g['scope'],'','| Criterion | Requirement | Status / classification | Basis and evidence |','| --- | --- | --- | --- |']
    for u in g['criteria']:
        links='; '.join(f'[evidence {i+1}]({url})' for i,url in enumerate(u['evidence']))
        cells=[f"[{u['id']}]({base}#L{u['source_line']})",u['text'],u['status']+' / '+u['assessment_kind'].replace('_',' '),u['basis']+' '+(('Classification: '+u['classification_basis']+' ') if 'classification_basis' in u else '')+links]
        md.append('| '+' | '.join(c.replace('|','\\|') for c in cells)+' |')
    md+=['']
md+=['## Verification and sources','','The December 21 [Dance audit](dance-presentation-audit.md) records the earlier 117-test focused run. Its 20% paragraph describes the superseded slice metric; the current criterion metric is 6/13 = 46.2%. The later [remaining-criteria audit](remaining-criteria-audit.md) records the complete local web and SDK runs; the earlier focused run is not added to those totals.','', f'[Authored acceptance criteria]({base})', '',f"Source SHA-256: `{D['source']['sha256']}`.",'', 'The [verification-gap resolution](verification-gap-resolution.md) governs current results for 13 AC9, 14 AC9 and 40 AC2. The [design reconciliation](design-reconciliation.md) governs current exclusions. The [met-criteria audit](met-criteria-audit.md) retains the runtime verification record: 1,141 local tests passed and one conditional web test was skipped; both consumer typechecks and two schema checks passed. Native tests use local in-memory fixtures, not a live conductor. Selected current-main deltas were inspected but not freshly compiled/tested as main. The later gap-resolution pass performed agent-operated interactive viewport verification with mocked semantic data; no independent human acceptance or live-conductor run was made. The earlier Dance-only run is a subset and is not counted again. The renderer checks all component arithmetic, status coverage, unique criterion IDs, XML syntax and text bounds. The exported PNG is visually inspected.','',D['q1'],'']
(R/'component-completion-assessment.md').write_text('\n'.join(md))
htmlcards=[]
for g in calculated:
    options=''.join(f'<tr><td><a href="{base}#L{u["source_line"]}">{escape(u["id"])}</a></td><td>{escape(u["text"])}<p>{escape(u["basis"])}</p><p>{"; ".join(f'<a href="{escape(e, quote=True)}">evidence {n}</a>' for n,e in enumerate(u["evidence"],1))}</p></td><td>{u["status"]}<p>{escape(u["assessment_kind"].replace("_", " "))}</p></td></tr>' for u in g['criteria'])
    htmlcards.append(f'<article><h2>{escape(g["title"])}</h2><strong>{g["percent"]:.1f}%</strong><p>{g["met"]} of {g["total"]} criteria met</p><div class="bar" role="img" aria-label="{g["met"]} met, {g["partial"]} partial, {g["open"]} open"><span style="width:{100*g["met"]/g["total"]}%"></span><i style="width:{100*g["partial"]/g["total"]}%"></i></div><p>{g["met"]} met · {g["partial"]} partial · {g["open"]} open</p><small>{escape(g["detail"])}</small><details><summary>Acceptance criteria and evidence</summary><p>{g["excluded"]} superseded criteria excluded; {g["verification_gap"]} partial criteria are verification-only (included above).</p><table><thead><tr><th>Criterion</th><th>Requirement and evidence basis</th><th>Status</th></tr></thead><tbody>{options}</tbody></table></details></article>')
css='body{font:17px/1.5 Arial,sans-serif;color:#172e3a;margin:0}main{max-width:1250px;padding:40px;margin:auto}h1{font-size:54px;font-weight:400}header p,small,footer{color:#566b7c}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}article{padding:24px;border-radius:18px;background:#f0f4f7;min-width:0}h2{font-size:24px;min-height:72px;margin-top:0}strong{font-size:64px;font-weight:400}.bar{height:12px;background:#dce5eb;display:flex}.bar span{background:#167e72}.bar i{background:#c18b30}details{margin-top:18px;font-size:14px}summary{cursor:pointer}table{font-size:12px;width:100%;text-align:left;overflow-wrap:anywhere}td{vertical-align:top;border-bottom:1px solid #dce5eb}aside{margin-top:30px;background:#f3f0f6;padding:20px;font-size:23px}a{color:inherit}@media(max-width:850px){.grid{grid-template-columns:1fr}h1{font-size:36px}main{padding:20px}h2{min-height:0}}'
html=f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{D["title"]}</title><style>{css}</style><main><header><p>MAP / DAHN DELIVERY</p><h1>{D["title"]}</h1><p>December 21, 2026 · Cumulative delivery</p><p>{escape(D["method"])}</p></header><section class="grid">{"".join(htmlcards)}</section><footer><h2>Q4 closeout and Q1 direction</h2><p>{escape(D["closeout"]["space_navigator_status"])}. {escape(D["closeout"]["q1_focus"])}</p><p>{escape(D["closeout"]["infrastructure_policy"])}</p><p><a href="q4-closeout-direction.md">Project-owner closeout decision and priority boundary</a></p><h2>Scope and evidence</h2><p>{escape(D["evidence_boundary"])}</p><p>{escape(D["loader_accounting"])}</p><p>{escape(D["scope_limits"])}</p><p><a href="verification-gap-resolution.md">Latest verification-gap results</a> · <a href="design-reconciliation.md">Design reconciliation and exclusions</a> · <a href="met-criteria-audit.md">Earlier met-criteria audit</a> · <a href="remaining-criteria-audit.md">Earlier remaining-criteria audit</a> · <a href="dance-presentation-audit.md">Dance acceptance audit</a> · <a href="component-completion-assessment.md">Complete criterion inventory and evidence</a></p></footer><aside>{escape(D["q1"])}</aside></main></html>'
(R/'component-completion-dashboard.html').write_text(html+'\n')
entries=[u for g in calculated for u in g['criteria']]
assert len({u['id'] for u in entries})==len(entries),'Duplicate criterion IDs'
assert all(g['met']+g['partial']+g['open']==g['total'] for g in calculated)
assert next(g for g in calculated if g['title']=='Dance presentation & loading')['percent']==46.2
print(json.dumps({'cards':len(calculated),'active_criteria':sum(g['total'] for g in calculated),'superseded':sum(g['excluded'] for g in calculated),'text_bounds_checked':len(bounds),'svg':'valid'}))
