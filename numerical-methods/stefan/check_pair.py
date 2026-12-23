"""Compare the paired summary outputs from stefan.py and stefan_study.m."""
from pathlib import Path
import csv,math,sys
if len(sys.argv)!=3: raise SystemExit('Usage: python check_pair.py results matlab_runs')
py,m=map(Path,sys.argv[1:])
def read(path):
    with path.open(encoding='utf8',newline='') as f:
        return list(csv.DictReader(f))
for kind,total in (('refinement',15),('comparison',24)):
    rows=read(py/(kind+'.csv'))
    other=read(m/(kind+'.csv'))
    assert len(rows)==len(other)==total
    worst=0.
    count=0
    for A,B in zip(rows,other):
        for key,raw in B.items():
            if key=='case':
                assert A[key]=={1:'planar',2:'wave',3:'disk'}[int(raw)]
            elif key=='method':
                assert A[key]=={1:'track',2:'level',3:'enthalpy'}[int(raw)]
            elif A[key]=='':
                assert math.isnan(float(raw))
            else:
                diff=abs(float(raw)-float(A[key]))
                assert diff<1e-9,(key,A,B)
                worst=max(worst,diff)
                count+=1
    print(f'{kind}: {total} cases, {count} values, maximum absolute difference {worst:.4e}')
