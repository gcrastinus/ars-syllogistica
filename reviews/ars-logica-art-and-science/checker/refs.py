"""Run with Python 3 and pypdf, book PDF then workbook PDF as arguments."""
from pathlib import Path
import re
import sys

def read(arg, shift):
    if arg in ('A','W'):
        return {int(p.stem[1:])-shift:p.read_text() for p in sorted(Path('pages').glob(arg+'???'))}
    from pypdf import PdfReader
    return {n-shift:p.extract_text() for n,p in enumerate(PdfReader(arg).pages,1)}

def flat(s):
    return ' '.join(s.replace('‐\n','').split())

A, W = [read(arg,shift) for arg,shift in zip(sys.argv[1:],(14,6))]
assert (len(A),len(W)) == (444,76)
toc = ' '.join(' '.join(m.split()) for p in range(-9,-5) for m in re.findall(r'^Lesson \d+\..*?\d+ *$', A[p], re.M|re.S))
starts = {int(x):int(y) for x,y in re.findall(r'Lesson (\d+)\. .*? (\d+)(?= Lesson |$)',toc)}
anchor, outlines, pointers = {},{},{}
for p,txt in A.items():
    if p<1: continue
    for ln in re.findall(r'^Lesson (\d+)(?: ·.*)?\s*$',txt,re.M):
        n=int(ln)
        if p==starts.get(n): continue
        if p<372: anchor[n]=p
    if p<372:
        for key,lesson,out in re.findall(r'The answers are on page (\d+).*?remember of Lesson (\d+) .*?outlines of .*?on page (\d+)',flat(txt)):
            pointers[int(lesson)]=(int(key),int(out))
    else:
        for nums,begins in re.findall(r'Lessons? ([\d ,andto]+)\. [^.]*?The lessons? begins? on pages? ([\d ,andto]+)\.',flat(txt)):
            nn = list(map(int,re.findall(r'\d+',nums)))
            if ' to ' in nums: nn=list(range(nn[0],nn[1]+1))
            for x,y in zip(nn,re.findall(r'\d+',begins)):
                outlines[int(x)]=(p,int(y))
for n in range(1,106):
    p=starts.get(n,0)
    if not re.search(fr'^Lesson {n}(?: ·.*)?\s*$', A[p],re.M):
        print('Check heading',n,p,repr(A[p][:150]))
    if n not in pointers or n not in outlines or n not in anchor or pointers[n]!=(anchor[n],outlines[n][0]) or p!=outlines[n][1]:
        print('Check key/outline',n,p,pointers.get(n),anchor.get(n),outlines.get(n))
print('Contents, lesson answer headings, recitation returns, outbound pairs',
      *map(len,(starts,anchor,outlines,pointers)))
counts=[sum(len(re.findall(pattern,t,re.M)) for p,t in A.items() if p<372)
        for pattern in (r'Study Check, Lesson',r'^\(a\) ',r'\([a-d]\)\xa0',r'^Source:')]
print('Checks, first options, answer labels, readings',*counts)
assert counts==[105,582,582,90]
print('Workbook index destinations')
for dest in re.findall(r'\. +(\d+)\n',W[-1]):
    print(dest, flat(W[int(dest)])[:76])
if '--course' in sys.argv:
    # Compare answers by text. The print layout independently permutes options.
    import html, json, subprocess, unicodedata
    def clean(s):
        s=html.unescape(re.sub(r'<[^>]+>',' ',s))
        s=re.sub(r'^\d+\.\s*$', '', s, flags=re.M)
        return ''.join(re.findall(r'\w+',unicodedata.normalize('NFKC',s).lower()))
    root=Path(__file__).resolve().parent
    args=['node',str(root/'driver.cjs'),'--cards']
    if len(sys.argv)>4:args.append(sys.argv[4])
    decks,_=json.loads(subprocess.check_output(args))
    qs=[(d['id'],i+1,j+1,f[k]) for d in decks[4:] for i,f in enumerate(d['deck'])
        for j,k in enumerate(('q','q2','q3'))]
    body='\n'.join(A[p] for p in range(211,372))
    keys=re.split(r'\(([a-d])\)\xa0',body)
    labels=keys[1::2]
    answers=keys[2::2]
    blocks=re.split(r'^\(a\) ',body,flags=re.M)[1:]
    assert len(labels)==len(answers)==len(qs)==len(blocks)==333
    checked=0
    for (deck,card,j,q),key,answer,block in zip(qs,labels,answers,blocks):
        options=re.split(r'\([b-d]\) ',block,maxsplit=3)
        goal=clean(q['options'][q['correct']])
        if (len(options)==4 and clean(options[ord(key)-97]).startswith(goal)
            and clean(answer).startswith(goal)):
            checked+=1
        else:print('Inspect',deck,card,j,key,goal[:64],clean(answer)[:64],list(map(lambda x:clean(x)[:34],options)))
    print('Printed choice, printed key and course agree after normalization',checked)
