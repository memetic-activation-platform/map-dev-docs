#!/usr/bin/env python3
"""Regenerate dashboard HTML/SVG from the obligation register; --check detects drift."""
from pathlib import Path
from collections import Counter
from html import escape
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / 'docs/core/validation/validation-obligation-status.md'
MEDIA = ROOT / 'docs/core/media'
STEM = 'validation-obligation-dashboard'


def table(source, heading, end):
    section = source.split(heading, 1)[1].split(end, 1)[0]
    lines = [line for line in section.splitlines() if line.startswith('| ')]
    assert len(lines) > 2, f'Missing table: {heading}'
    return [[cell.strip() for cell in line.strip('|').split('|')] for line in lines[2:]]


def group(counts):
    total = sum(counts.values())
    assert total > 0, 'Empty inventory'
    result = {**counts, 'total': total, 'percent': f"{100 * counts.get('full', 0) / total:.1f}"}
    for name in ('full', 'partial', 'missing'):
        result.setdefault(name, 0)
        result[name + '_width'] = f'{100 * result[name] / total:.6f}'
    return result


def inventory(source):
    rules = table(source, '## 2. Rule obligations', '## 3. Constraint obligations')
    constraints = table(source, '### Evaluator support', '### Configured Constraint instances')
    builtins = table(source, '## 4. Built-in and persistence obligations', '<a id="5-additional-feature-obligations">')
    data = {}
    for key, rows in [('rules', rules), ('constraints', constraints), ('builtins', builtins)]:
        statuses = Counter()
        for row in rows:
            support = row[2].split(';')[0]
            assert support in ('Yes', 'Delivered', 'Partial', 'No', 'Unavailable'), f'Unknown support: {support}'
            statuses['full' if support in ('Yes', 'Delivered') else 'partial' if support == 'Partial' else 'missing'] += 1
        data[key] = group(statuses)
    enforced = Counter(row[4] for row in rules)
    assert set(enforced) <= {'Active', 'Partial', 'Inactive', 'Guaranteed; no separate invocation'}, enforced
    data['enforcement'] = group({'full': enforced['Active'] + enforced['Guaranteed; no separate invocation'], 'partial': enforced['Partial'], 'missing': enforced['Inactive']})
    data['enforcement'].update(active=enforced['Active'], guaranteed=enforced['Guaranteed; no separate invocation'])
    data['reached'] = group({'full': sum(row[4] == 'Active when applicable' for row in constraints), 'missing': sum(row[4] != 'Active when applicable' for row in constraints)})
    foundation = table(source, '## 1. Infrastructure progress', '## 2. Rule obligations')
    states = Counter()
    for row in foundation:
        status = row[1].split(';')[0]
        assert status in ('Unfinished', 'Complete', 'Delivered', 'Partial'), f'Unknown infrastructure state: {status}'
        states['full' if status in ('Complete', 'Delivered') else 'partial' if status == 'Partial' else 'missing'] += 1
    data['foundation'] = group(states)
    data['configured'] = {'total': len(table(source, '### Configured Constraint instances', '## 4. Built-in and persistence obligations'))}
    tooling = table(source, '## 6. Operation and tooling obligations', '## 7. Long-running persistent-space readiness')
    verification = next(row for row in tooling if row[0] == 'Static authored source binding and direct dependencies')
    status = verification[1].split(';')[0]
    assert status in ('Delivered', 'In review'), f'Unknown source-verification state: {status}'
    revision = re.search(r'/commit/([0-9a-f]+)', verification[2])
    data['source_verification'] = group({'full': int(status == 'Delivered'), 'missing': int(status != 'Delivered')})
    data['source_verification'].update(status=status, revision=revision[1][:7] if revision else 'unmerged')
    data['review_date'] = re.search(r'\*\*Evidence reviewed: (.*?)\.\*\*', source).group(1)
    data['runtime_revision'] = re.search(r'map-holons `([0-9a-f]+)` evidence', source).group(1)
    # Authored activation is its own column; never infer it from implementation or enforcement.
    activation = Counter(row[5] for row in rules)
    assert set(activation) <= {'Enabled', 'Disabled', 'Unknown'}, activation
    release = re.search(r'\*\*Authored activation is recorded for Core Schema (v[\d.]+)\*\*', source)
    assert release, 'Name the Core release whose authored activation is recorded'
    data['activation'] = ' · '.join(f'{activation[state]} {state}' for state in ('Enabled', 'Disabled', 'Unknown') if activation[state])
    data['activation_release'] = release[1]
    return data


BASE_STYLE = '''
:root {color-scheme:light dark;--background:light-dark(#fff,#171b22);--foreground:light-dark(#172b39,#e4eaf0);--card:light-dark(#f4f7fa,#232a34);--card-foreground:var(--foreground);--muted-foreground:light-dark(#536575,#aebccc);--viz-series-1:light-dark(#16776b,#57c4b3);--viz-series-2:light-dark(#a66a13,#e8b45c);--font-size-base:14px}
*{box-sizing:border-box}body{margin:0;padding:26px;font-family:system-ui,sans-serif;background:var(--background);color:var(--foreground)}main{max-width:1050px;margin:auto}h1,h2,h3,p{margin:0}.viz-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.card{background:var(--card);color:var(--card-foreground);padding:20px;border-radius:12px}.viz-row{display:flex;align-items:center;flex-wrap:wrap}.viz-badge{padding:6px 12px;border-radius:20px;background:var(--card);color:var(--card-foreground);font-size:12px}.tabular-nums{font-variant-numeric:tabular-nums}hr{border:0;border-top:1px solid color-mix(in srgb,var(--foreground) 18%,transparent);width:100%;margin:0}a{color:inherit}@media(max-width:700px){body{padding:16px}.viz-grid{grid-template-columns:1fr}}
'''


def html_document(data):
    template = (MEDIA / (STEM + '.html.in')).read_text()
    def replace(match):
        value = data
        for key in match[1].split('.'):
            value = value[key]
        return escape(str(value), quote=True)
    content = re.sub(r'{{([\w.]+)}}', replace, template)
    assert '{{' not in content, 'Unexpanded template value'
    return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Validation obligation dashboard</title><style>' + BASE_STYLE + '</style></head><body><main>' + content + '</main></body></html>\n'


def svg_document(d):
    # Self-contained static preview for GitHub Markdown and MkDocs; no scripts or external fonts.
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="830" viewBox="0 0 1080 830" role="img" aria-labelledby="title desc">', '<title id="title">Validation obligation implementation dashboard</title>', '<desc id="desc">Count-based implementation support and recorded enforcement. Partial support earns no completion credit. Inventories overlap and are not combined. Authored activation is configuration, not proof of enforcement.</desc>', '<rect width="1080" height="830" rx="16" fill="#ffffff"/>', '<g font-family="system-ui, sans-serif" fill="#172b39">']
    def text(x, y, value, size=14, fill='#172b39', weight=400):
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{weight}">{escape(str(value))}</text>')
    def bar(x,y,w,g):
        colors={'full':'#16776b','partial':'#c18a32','missing':'#dce4ea'}
        offset=x
        for key in colors:
            width=w*g.get(key,0)/g['total']
            if width: parts.append(f'<rect x="{offset:.3f}" y="{y}" width="{width:.3f}" height="12" fill="{colors[key]}"/>')
            offset+=width
    text(32,36,'MAP / VALIDATION DELIVERY',12,'#536575',500)
    text(32,78,'Implemented support, by obligation count',31,weight=500)
    text(32,105,f"Register review: {d['review_date']} · Equal weight per row · Partial support earns no completion credit",13,'#536575')
    for i,(key,label) in enumerate([('rules','Rules'),('constraints','Constraint types'),('builtins','Built-in checks')]):
        g=d[key]; x=32+i*346
        parts.append(f'<rect x="{x}" y="132" width="324" height="224" rx="12" fill="#f1f5f8"/>')
        text(x+20,166,label,19,weight=500)
        text(x+20,225,g['percent']+'%',48,weight=500)
        text(x+20,253,f"{g['full']} of {g['total']} fully supported",14)
        bar(x+20,278,284,g)
        text(x+20,321,f"{g['full']} full    {g['partial']} partial    {g['missing']} missing",13)
    text(32,383,'Separate inventories · Overlapping coverage · No combined completion percentage',13,'#536575')
    text(32,431,'Support ≠ enforcement ≠ activation',22,weight=500)
    for y,key,label in [(476,'enforcement','Rules active or guaranteed'),(533,'reached','Constraint types invoked in production'),(590,'foundation','Infrastructure bundles complete'),(640,'source_verification','Static source verification (#914)')]:
        g=d[key]
        text(32,y,label,15)
        bar(435,y-11,350,g)
        text(816,y,f"{g['full']} / {g['total']} · {g['percent']}%",19,weight=500)
    text(32,700,f"Rules authored in Core {d['activation_release']}",15)
    text(435,700,d['activation'],16,weight=500)
    text(435,663,f"{d['source_verification']['status']} · {d['source_verification']['revision']} · CI enforced",12,'#536575')
    text(32,765,f"Source: Validation Obligation Status · Runtime evidence: {d['runtime_revision']}",12,'#536575')
    text(32,790,'Recorded support; no new comprehensive runtime audit · Authored activation does not prove enforcement',12,'#536575')
    parts.append('</g></svg>\n')
    return '\n'.join(parts)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true',help='fail if generated files differ from register counts')
    args=parser.parse_args()
    data=inventory(DOC.read_text())
    expected={MEDIA/(STEM+'.html'):html_document(data), MEDIA/(STEM+'.svg'):svg_document(data)}
    stale=[]
    for path,content in expected.items():
        if args.check:
            if not path.exists() or path.read_text()!=content: stale.append(str(path.relative_to(ROOT)))
        else:path.write_text(content)
    if stale:parser.exit(1,'Dashboard is stale; run python3 tools/update-validation-dashboard.py\n'+'\n'.join(stale)+'\n')
    print('Dashboard matches the register.' if args.check else 'Updated dashboard HTML and SVG from the register.')


if __name__=='__main__':main()
