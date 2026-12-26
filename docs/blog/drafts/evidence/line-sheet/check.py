# python3 docs/blog/drafts/evidence/line-sheet/check.py en
# Independent check: rebuild every result from the inputs with plain arithmetic, then change the order and evaluate again.
import sys; sys.dont_write_bytecode=True; import os, tempfile; from openpyxl import load_workbook; from evaluate import evaluate_workbook as ev
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),*['..']*5,f'apps/web/public/blog/files/line-sheet-template-{sys.argv[1]}.xlsx'); TMP=os.path.join(tempfile.mkdtemp(prefix='line-sheet-'),'t.xlsx'); wb=load_workbook(p); cached=load_workbook(p,data_only=True); L,T,O=wb.sheetnames; e=ev(p)
ws=wb[L]; n=0
LAST=ws.max_row; assert LAST-3>=300
for r in range(4,LAST+1):
    d=[ws.cell(r,k).value for k in(13,14,15)]; want='' if None in d else round(d[0]*d[1]*d[2]/1e6,10)
    assert e[(L,f'Q{r}')]==want==(cached[L][f'Q{r}'].value or '' if want=='' else cached[L][f'Q{r}'].value),(r,want); n+=want!=''
print(LAST-3,'lines,',n,'volumes ok; formulas',len(e),'errors',[k for k,v in e.items() if isinstance(v,str) and v.startswith('#')])
def total(lines,typ=None,tag=''):
    w=load_workbook(p); f=w[O]
    for i in range(20):
        f[f'B{11+i}']=lines[i][0] if i<len(lines) else None; f[f'F{11+i}']=lines[i][1] if i<len(lines) else None
    if typ: f['J6']=typ
    w.save(TMP); v=ev(TMP)
    print(tag,[tuple(v[(O,f'{c}{11+i}')] for c in 'AIJKLM') for i in range(len(lines))],'| totals',*[v[(O,c)] for c in('F31','I31','K31','L31','M31','I32','I33','I34')])
total([('EX-ST45-OAK',4),('EX-VS40-WHT',6)],tag='as shipped')
total([('EX-ST45-OAK',4)],tag='below minimum'); reo=[d.formula1 for d in wb[O].data_validations.dataValidation if 'J6' in str(d.sqref)][0].strip('"').split(',')[1]
total([('EX-ST45-OAK',4)],reo,'same, reorder'); total([('EX-DT150-OAK',2),('EX-SC76-GRY',1),('NOPE',3)],tag='2 cartons, below MOQ, unknown'); total([('EX-ST45-OAK',3),('EX-ST45-OAK',1)],tag='one SKU on two lines meets its MOQ')
# a product typed in the last formatted line is found by the order form
w=load_workbook(p); f=w[L]
for c,x in {'C':'LAST-1','D':'Last','L':1,'M':100,'N':50,'O':40,'P':7,'R':1,'S':1,'U':10}.items(): f[f'{c}{LAST}']=x
w[O]['B13']='LAST-1'; w[O]['F13']=2; w.save(TMP); v=ev(TMP); assert [v[(O,c+'13')] for c in 'CGIJKLM']==['Last',1,20,v[(O,'J11')],2,14,.4]; print('last line',LAST,'found by the order form')
assert all(f'${LAST}' in c.value for r in wb[O]['A11:M30'] for c in r if isinstance(c.value,str) and 'MATCH' in c.value)
for w in wb: print(w.title,w.freeze_panes,w.auto_filter.ref,[(d.type,str(d.sqref),d.formula1) for d in w.data_validations.dataValidation],w.print_title_rows)
