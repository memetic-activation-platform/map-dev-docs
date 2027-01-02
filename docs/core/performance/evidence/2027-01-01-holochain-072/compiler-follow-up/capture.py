from pathlib import Path
import os,subprocess,hashlib,json,time,random,runpy,statistics,shutil
ROOT=Path(os.environ.get('MAP_BENCH_ROOT','/Users/stevemelville/dev/map-holons'));OUT=Path(os.environ.get('MAP_BENCH_OUTPUT','/private/tmp/map-commit-isolation-2027-01-01/compiler-guest'));ART=Path(os.environ.get('MAP_BENCH_ARTIFACTS',str(OUT.parent/'artifacts')));os.chdir(ROOT)

OUT.mkdir(exist_ok=False)
parser=runpy.run_path(str(ROOT/'scripts/measure-commit-performance.py'))['summarize']
cases={
 'A-current':('hc072-native196-original','hc072-guest196','disabled'),
 'B-guest195':('hc072-native196-original','hc072-guest195','disabled'),
}

base_env=dict(os.environ,MAP_PROFILE='1',MAP_SWEET_STARTUP_TIMEOUT_SECS='60',MAP_COMMIT_PERF_SAMPLES='6',MAP_COMMIT_PERF_SUBJECTS='1',MAP_COMMIT_PERF_MODE='create',RUST_LOG='warn,holons_test=info,holons_client=info,holons_trust_channel=info,commit_performance_tests=info,holons_guest=info,wasm=info',WASM_LOG='info')
for k in ['MAP_COMMIT_PERF_REGISTRY','MAP_COMMIT_PERF_GOVERNOR_REUSE','MAP_COMMIT_PERF_INDEX_MODE','MAP_COMMIT_PERF_INDEX_OUTPUT','MAP_COMMIT_PERF_LINK_OUTPUT','MAP_COMMIT_READINESS_CASES_OUTPUT']:base_env.pop(k,None)
orders=[list(cases),list(reversed(cases))];last=list(cases);random.Random(20270101).shuffle(last);orders.append(last)
records=[]
meta={'source_revision':subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip(),'scope':'ordinary Commit localization; each case is a fresh conductor/process','blocks':orders,'cases':{name:{'native':n,'guest':g,'port_mapping':p,'dna_sha256':hashlib.sha256((ART/(g+'-map_holons.dna')).read_bytes()).hexdigest(),'native_sha256':hashlib.sha256((ART/n).read_bytes()).hexdigest()} for name,(n,g,p) in cases.items()}}
(OUT/'experiment.json').write_text(json.dumps(meta,indent=2)+'\n')
(OUT/'runs').mkdir(exist_ok=False)
print('All builds complete. Quiet interval of 60 seconds before timing.',flush=True);time.sleep(60)
try:
 for block,order in enumerate(orders,1):
  for name in order:
   native,guest,port=cases[name];dna=ART/(guest+'-map_holons.dna');destination=ROOT/'happ/workdir/map_holons.dna'
   shutil.copy2(dna,destination);expected=hashlib.sha256(dna.read_bytes()).hexdigest()
   path=OUT/'runs'/f'block-{block:02}-{name}.log';env=dict(base_env,MAP_COMMIT_PERF_PORT_MAPPING=port)
   print(f'Block {block}/3: {name}',flush=True);started=time.time();load_before=os.getloadavg()
   with path.open('w') as f:subprocess.run([str(ART/native),'measures_first_and_repeated_visualizer_usage_commits','--exact','--ignored','--nocapture','--test-threads=1'],cwd=ROOT/'tests/sweetests',env=env,stdout=f,stderr=subprocess.STDOUT,check=True)
   assert hashlib.sha256(destination.read_bytes()).hexdigest()==expected,'DNA changed during measurement'
   data=parser([path],expected_samples=6,variant='prefetch',assessment='standard',mode='create',anchor_evidence_policy='retired',instrumentation='822-v3',preparation_substrate='declared-demand',host_snapshot_policy='optional',expected_guest_cache_capacity=10000)
   path.with_suffix('.json').write_text(json.dumps(data,indent=2)+'\n')
   row={'block':block,'case':name,'elapsed_seconds':time.time()-started,'load_before':load_before,'load_after':os.getloadavg(),'host_ms':data['summary']['repeated']['commit-baseline.command_us']['median']/1000,'guest_ms':data['summary']['repeated']['commit-adapter.total_us']['median']/1000,'validation_ms':data['summary']['repeated']['guest_commit.validation_ms']['median'],'package_ms':data['summary']['repeated']['commit-assessment.PackageDiscovery.elapsed_us']['median']/1000}
   records.append(row);(OUT/'progress.json').write_text(json.dumps(records,indent=2)+'\n');print(f"Completed {name}: repeated host median {row['host_ms']:.3f} ms",flush=True)
 (OUT/'CAPTURE_COMPLETE').write_text('6 ordinary-Commit process runs completed\n')
finally:
 for name in ['map_holons.dna','map-holons.happ']:shutil.copy2(ART/('ordinary-original-'+name),ROOT/'happ/workdir'/name)
 (OUT/'BUNDLES_RESTORED').write_text('Original ordinary bundles restored byte-for-byte\n')
