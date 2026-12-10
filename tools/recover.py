"""Extract the actual BBC BASIC MOVE/DRAW data, preserving pen continuity."""
import re, json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def extract(file):
    lines={int(n):s.strip() for n,s in re.findall(r'^\s*(\d+)\s+([^\r\n]*)',file.read_text(),re.M)}
    return lines

def geometry(lines,start,end):
    paths=[]
    for n, text in sorted(lines.items()):
        if not start<=n<=end or text.startswith('DATA'):continue
        for move in re.finditer(r'\bMOVE\s*(\d+)\s*,\s*(\d+)',text):
            paths.append([[int(move[1]),int(move[2])]])
        restore=re.search(r'RESTORE\s*(\d+)',text)
        if restore:
            vals=list(map(int,re.findall(r'\d+',lines[int(restore[1])][4:])))
            assert len(vals)%2==0
            paths[-1].extend([list(p) for p in zip(vals[::2],vals[1::2])])
        elif re.search(r'\bDRAW\s*\d',text):
            for m in re.finditer(r'\bDRAW\s*(\d+)\s*,\s*(\d+)',text):paths[-1].append([int(m[1]),int(m[2])])
    return paths

def recover():
    lines=extract(ROOT/'BASIC/identifier.bas')
    starts=[730,800,880,950,1020,1090,1160,1230,1300,1370,1440,1510,1600,1670,1740,1820,1900,1990,2070,2150,2230]
    originals=[dict(page=i+1,paths=geometry(lines,starts[i],starts[i+1]-1),specs=[x.strip() for x in lines[2330+i*10][4:].split(',')]) for i in range(20)]
    return dict(title=geometry(extract(ROOT/'BASIC/aircraft.bas'),100,190),originals=originals)
if __name__=='__main__':
    (ROOT/'web/js/original-data.js').write_text('/* Generated from the unmodified BASIC listings by tools/recover.py. */\nconst ORIGINAL = '+json.dumps(recover(),indent=2)+';\nif(typeof module!=="undefined") module.exports=ORIGINAL;\n')
