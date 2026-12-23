"""Optional navigation audit. Requires pypdf and the original local PDFs.
Run: python3 refs.py <lesson.pdf> <workbook.pdf>
"""
import re, sys
def read(k,index):
    if len(sys.argv)==3:
        from pypdf import PdfReader
        return {i-index: page.extract_text() for i,page in enumerate(PdfReader(sys.argv[1+(k=='W')]).pages,1)}
    raise SystemExit(__doc__)
L,W=read('L',10),read('W',6)
def flat(s):
    return re.sub(r'\s+',' ',s.replace('‐\n','')).strip()

for B,nums in [(L,[-5,-4]),(W,[-1])]:
    rows=re.findall(r'(?m)^(.*?)\s*(?:\.\s+){2,}(\d+)\s*$', '\n'.join(B[k] for k in nums))
    print(len(rows),'contents entries')
    for h,p in rows:
        key=re.split(r'\. ',h.strip())[0]
        if not re.search(re.escape(key)+r'(?!\w)',flat(B[int(p)])):
            print('inspect',key,p,flat(B[int(p)])[:35])
outlines={int(i):(p,int(v)) for p in range(140,173)
          for i,v in re.findall(r'Lesson (\d+)\..*?The lesson begins on page (\d+)',flat(L[p]))}
notices=[(int(i),int(a),int(o)) for p in range(1,140)
         for a,i,o in re.findall(r'answers are on page (\d+)\..*?of Lesson (\d+) in.*?on page (\d+)',flat(L[p]))]
print(len(outlines),'outlines,',len(notices),'answer/outline pointers')
for i,a,o in notices:
    if i not in outlines or outlines[i][0]!=o or not re.search(r'Lesson '+str(i)+r'\b',flat(L[outlines[i][1]])):
        print('inspect outline',i,o,outlines.get(i))
    if not re.search('Lesson '+str(i)+r'\b',flat(L[a])): print('inspect answers',i,a)
print('Unmatched notices',set(range(1,48))-{i for i,a,o in notices})
