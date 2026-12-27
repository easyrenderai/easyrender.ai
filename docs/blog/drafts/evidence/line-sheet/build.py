#!/usr/bin/env python3
"""python3 docs/blog/drafts/evidence/line-sheet/build.py en [es de ...]

Writes, per language, into apps/web/public/blog: files/line-sheet-template-<lang>.xlsx,
figures/line-sheet/sample-page-<lang>.webp and figures/line-sheet/template-rows-<lang>.webp, and prints the
lines to register in apps/web/lib/blog/images.ts. The words are in strings_<lang>.py, one file per language.
Everything is made in a temporary folder first (HTML, PNG and the A4 PDF stay there) and copied at the end.
Needs openpyxl, Pillow, cwebp, and `bun install` with Playwright's Chromium."""
import sys; sys.dont_write_bytecode=True
import sys, os, re, json, shutil, tempfile, html, base64, io, subprocess, zipfile, datetime as dt
from PIL import Image as PImage
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.drawing.image import Image as XImage
from openpyxl.drawing.spreadsheet_drawing import OneCellAnchor, AnchorMarker
from openpyxl.drawing.xdr import XDRPositiveSize2D
from openpyxl.utils.units import pixels_to_EMU as EMU
from strings import load
from evaluate import evaluate_workbook
HERE=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.abspath(os.path.join(HERE,*['..']*5)); PUBLIC=f'{REPO}/apps/web/public/blog'
TMP=tempfile.mkdtemp(prefix='line-sheet-'); FILES=f'{TMP}/files'; FIGS=f'{TMP}/figures/line-sheet'
# HS codes: 9403.60 other wooden furniture; 6913.90 ornamental ceramics other than porcelain (HMRC advance
# ruling 600010099, earthenware vases). The chair is blank: its heading depends on the frame and the base.
CODE={'EX-ST45-OAK':'O1','EX-DT150-OAK':'O2','EX-VS40-WHT':'C1','EX-SC76-GRY':'F3'}
HS={'EX-ST45-OAK':'9403.60','EX-DT150-OAK':'9403.60','EX-VS40-WHT':'6913.90'}
# sku, photo, assembled, net, flat-packed?, cartons [(w,d,h,gross)], case pack, MOQ, days, wholesale, retail
DATA=[
 ('EX-ST45-OAK','side-table',(45,45,50),6.9,1,[(52,52,18,8.4)],1,4,20,92,219),
 ('EX-DT150-OAK','dining-table',(150,78,77),36.0,1,[(158,86,12,29.5),(84,24,20,10.5)],1,2,30,310,739),
 ('EX-VS40-WHT','vase',(35,35,40),5.2,0,[(42,42,48,6.3)],1,6,15,38,89),
 ('EX-SC76-GRY','chair',(76,81,81),21.5,0,[(82,87,88,26.0)],1,2,35,265,629),
]
FROM,UNTIL,OPENING,REORDER=dt.date(2027,2,1),dt.date(2027,7,31),500,250
ORDER=[('EX-ST45-OAK',4),('EX-VS40-WHT',6)]
REQUIRED=[1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0]
WIDTH=[13,12.5,17,25,19,27,9.5,9.5,9.5,10,14,11,11,11,11,11,12,11,10,20,16,17,37,15,13,17,29]
GROUPS=[(1,6),(7,11),(12,17),(18,20),(21,22),(23,23),(24,25),(26,27)]
FIRST,LAST=4,313  # 310 formatted lines; formulas, dropdowns and the order form's lookups all cover them
url=lambda sku:f'https://example.com/p/{sku}'
F='Arial'; INK='1F1F1F'; GREY='F1F1EF'; MID='D9D9D6'; MUTED='6B6B68'; EXFILL='FBF6E9'
fill=lambda c:PatternFill('solid',fgColor=c)
side=Side(style='thin',color=MID); BOX=Border(left=side,right=side,top=side,bottom=side)
def put(ws,ref,v=None,b=False,size=10,color=INK,bg=None,h=None,wrap=False,fmt=None,box=False,v_='center',i=False):
    c=ws[ref]
    if v is not None: c.value=v
    c.font=Font(name=F,size=size,bold=b,color=color,italic=i); c.alignment=Alignment(horizontal=h,vertical=v_,wrap_text=wrap,indent=1 if box and h in('left','right') else 0)
    if bg: c.fill=fill(bg)
    if fmt: c.number_format=fmt
    if box: c.border=BOX
    return c
def listdv(ws,rng,src,t,soft=False):
    d=DataValidation(type='list',formula1=src,allow_blank=True,showErrorMessage=not soft); d.error=t['list_error']; d.errorTitle=''; ws.add_data_validation(d); d.add(rng)
def page_setup(ws,orient,wide,foot):
    ws.page_setup.orientation=orient; ws.page_setup.paperSize=9; ws.page_setup.fitToWidth=wide; ws.page_setup.fitToHeight=0; ws.sheet_properties.pageSetUpPr.fitToPage=True
    ws.page_margins.left=ws.page_margins.right=.4; ws.page_margins.top=.5; ws.page_margins.bottom=.6
    ws.oddFooter.left.text=foot; ws.oddFooter.right.text='&P / &N'; ws.sheet_view.showGridLines=False
def workbook(t,lang):
    from openpyxl.worksheet.properties import PageSetupProperties
    wb=Workbook(); A=wb.active; A.title=t['tabs'][0]; B=wb.create_sheet(t['tabs'][1]); C=wb.create_sheet(t['tabs'][2])
    for w in(A,B,C): w.sheet_properties.pageSetUpPr=PageSetupProperties(fitToPage=True)
    wb.properties.title=t['title']; wb.properties.creator='Easy Render'
    PF=t['price_format']
    # ---- tab 1
    for i,w in enumerate(WIDTH,1): A.column_dimensions[L(i)].width=w
    put(A,'A1',t['title'],b=True,size=15); put(A,'D1',t['sheet_note'],size=9,color=MUTED,wrap=True); A.merge_cells('A1:C1'); A.merge_cells('D1:J1')
    put(A,'L1',t['example_note'],size=9,color='8A5A00',b=True,wrap=True); A.merge_cells('L1:S1'); A.row_dimensions[1].height=38
    for (a,b),g in zip(GROUPS,t['groups']):
        for k in range(a,b+1):
            c=put(A,f'{L(k)}2',b=True,size=9,color=INK,bg=MID); c.border=Border(left=Side(style='medium',color='FFFFFF') if k==a else None)
        A[f'{L(a)}2']=g
        # no merge: the header stays sortable and the frozen columns do not cut a merged cell
    A.row_dimensions[2].height=17
    for k,h in enumerate(t['columns'],1):
        put(A,f'{L(k)}3',re.sub(r'\([^)]*\)',lambda m:m[0].replace(' ','\u00a0'),h)+('\u00a0*' if REQUIRED[k-1] else ''),b=True,size=9,color='FFFFFF',bg=INK,wrap=True,h='left' if k in(1,2,3,4,5,6,11,20,23,24,25,26,27) else 'right',box=True).border=Border(left=Side(style='thin',color='5A5A58'),right=Side(style='thin',color='5A5A58'))
    A.row_dimensions[3].height=52
    fmt={10:'0.0',16:'0.0',17:'0.000',21:PF,22:PF,25:'@',26:'@'}
    rows=[]
    for sku,ph,a_,net,flat,cartons,case,moq,days,wh,rrp in DATA:
        name,fin,note=t['products'][sku]
        for n,(w,d,h,g) in enumerate(cartons):
            if n==0: rows.append((ph,[t['example'],None,sku,name,t['collection'],fin,*a_,net,t['assembly'][1 if flat else 0],len(cartons),w,d,h,g,None,case,moq,t['lead'].format(days=days),wh,rrp,url(sku),t['origin'],HS.get(sku),None,note]))
            else: rows.append((None,[t['example'],None,sku,t['carton_n'].format(name=name,n=n+1,total=len(cartons)),None,None,None,None,None,None,None,None,w,d,h,g]+[None]*11))
    for r in range(FIRST,LAST+1):
        ph,vals=rows[r-FIRST] if r-FIRST<len(rows) else (None,[None]*27); ex=r-FIRST<len(rows)
        A.row_dimensions[r].height=54 if ph else 26
        for k in range(1,28):
            v=vals[k-1]
            if k==17: v=f'=IF(COUNT(M{r}:O{r})=3,M{r}*N{r}*O{r}/1000000,"")'
            c=put(A,f'{L(k)}{r}',v,size=10,wrap=k in(4,5,6,20,27),fmt=fmt.get(k,'General'),box=True,bg=EXFILL if ex else (GREY if k==17 else None),b=(k==1 and ex) or (k==3),color='8A5A00' if (k==1 and ex) else INK,h='left' if k in(1,3,4,5,6,11,20,23,24,25,26,27) else 'right')
            if k==23 and v: c.hyperlink=v; c.font=Font(name=F,size=10,color='1155CC',underline='single')
        if ph:
            im=PImage.open(f'{HERE}/photo-{ph}.webp').convert('RGB').resize((320,173),PImage.LANCZOS); bio=io.BytesIO(); im.save(bio,'JPEG',quality=86); bio.seek(0)
            x=XImage(bio); x.width,x.height=84,45.4; x.anchor=OneCellAnchor(_from=AnchorMarker(col=1,colOff=EMU(4),row=r-1,rowOff=EMU(13)),ext=XDRPositiveSize2D(EMU(84),EMU(45.4))); A.add_image(x)
    q=lambda xs:'"'+','.join(xs)+'"'
    listdv(A,f'A{FIRST}:A{LAST}',q(t['status']+[t['example']]),t); listdv(A,f'K{FIRST}:K{LAST}',q(t['assembly']),t,soft=True)
    nd=DataValidation(type='decimal',operator='greaterThanOrEqual',formula1='0',allow_blank=True,showErrorMessage=True); nd.error=t['number_error']; A.add_data_validation(nd)
    for c in('G','J'),('L','P'),('R','S'),('U','V'): nd.add(f'{c[0]}{FIRST}:{c[1]}{LAST}')
    # a required cell still empty in the first line of a SKU
    req=[k for k in range(1,28) if REQUIRED[k-1] and k not in(2,3)]
    for k in req: A.conditional_formatting.add(f'{L(k)}{FIRST}:{L(k)}{LAST}',FormulaRule(formula=[f'AND($C{FIRST}<>"",COUNTIF($C${FIRST}:$C{FIRST},$C{FIRST})=1,{L(k)}{FIRST}="")'],fill=PatternFill('solid',bgColor='F7C9C4')))
    A.freeze_panes='D4'; A.auto_filter.ref=f'A3:AA{LAST}'; A.print_title_rows='2:3'; A.print_title_cols='A:C'; page_setup(A,'landscape',2,t['title'])
    # ---- tab 2
    for c,w in zip('ABC',(28,50,62)): B.column_dimensions[c].width=w
    put(B,'A1',t['terms_title'],b=True,size=15); B.row_dimensions[1].height=26; put(B,'A2',t['terms_note'],size=9,color='8A5A00',b=True,wrap=True); B.merge_cells('A2:C2'); B.row_dimensions[2].height=30
    for c,h in zip('ABC',t['terms_head']): put(B,f'{c}3',h,b=True,size=10,color='FFFFFF',bg=INK,h='left',box=True)
    B.row_dimensions[3].height=22; special={0:FROM,1:UNTIL,3:OPENING,4:REORDER}
    for i,(a,b,c) in enumerate(t['terms']):
        r=4+i; B.row_dimensions[r].height=max(26,14*-(-len(str(b or ''))//44)+8)
        put(B,f'A{r}',a,b=True,box=True,h='left'); put(B,f'B{r}',special.get(i,b),box=True,bg=EXFILL,h='left',wrap=True,fmt=t['date_format'] if i<2 else PF if i in special else 'General'); put(B,f'C{r}',c,box=True,h='left',color=MUTED,wrap=True,size=9)
    B.freeze_panes='A4'; page_setup(B,'landscape',1,t['terms_title'])
    # ---- tab 3
    S_="'"+t['tabs'][0].replace("'","''")+"'!"; T_="'"+t['tabs'][1].replace("'","''")+"'!"
    for i,w in enumerate((11,18,28,33,13,10,9,17,17,21,10,13,12),1): C.column_dimensions[L(i)].width=w
    put(C,'A1',t['form_title'],b=True,size=15); C.row_dimensions[1].height=26; put(C,'A2',t['form_note'],size=9,color='8A5A00',b=True,wrap=True); C.merge_cells('A2:M2'); C.row_dimensions[2].height=20
    for i,l in enumerate(t['buyer']):
        r=4+i; put(C,f'A{r}',l,b=True,size=9,color=MUTED); C.merge_cells(f'A{r}:B{r}'); C.merge_cells(f'C{r}:D{r}'); C.row_dimensions[r].height=20
        for c in'CD': put(C,f'{c}{r}').border=Border(bottom=side)
    for i,l in enumerate(t['meta']):
        r=4+i; put(C,f'H{r}',l,b=True,size=9,color=MUTED); C.merge_cells(f'H{r}:I{r}'); C.merge_cells(f'J{r}:K{r}')
        for c in'JK': put(C,f'{c}{r}',h='left',fmt=t['date_format'] if i in(0,3) else 'General').border=Border(bottom=side)
    C['J6']=t['order_types'][0]; C['J7']=f'={T_}$B$5'
    for c in'JK': C[c+'6'].fill=fill(EXFILL); C[c+'7'].fill=fill(GREY)
    listdv(C,'J6',q(t['order_types']),t)
    # A line, B SKU, C product, D finish, E code, F quantity, G MOQ, H price, I total, J check, K cartons, L kg, M m3
    H=10; TYPED=(2,5,6)
    for i,h in enumerate(t['form_columns'],1): put(C,f'{L(i)}{H}',h+(' *' if i in(2,6) else ''),b=True,size=9,color='FFFFFF',bg=INK,wrap=True,h='left' if i in(1,2,3,4,5,10) else 'right',box=True)
    C.row_dimensions[H].height=44; R0,R1=H+1,H+20
    rg=lambda c:f'{S_}${c}${FIRST}:${c}${LAST}'
    for n in range(20):
        r=R0+n; m=f'MATCH($B{r},{rg("C")},0)'; look=lambda c,e:f'=IF($B{r}="","",IFERROR(INDEX({rg(c)},{m}),{e}))'
        ok,low,case,disc=(f'"{x}"' for x in t['checks']); filled=f'IF(OR($B{r}="",$F{r}="",$H{r}=""),"",'
        vals=[f'=IF($B{r}="",{n+1},IF(IFERROR(INDEX({rg("A")},{m}),"")="{t["example"]}","{t["example"]}",{n+1}))',
          None,look('D',f'"{t["not_found"]}"'),look('F','""'),None,None,look('S','""'),look('U','""'),
          f'={filled}$F{r}*$H{r})',
          # the MOQ is per SKU, so lines of the same SKU count together
          f'={filled}IF(INDEX({rg("A")},{m})="{t["status"][2]}",{disc},IF(SUMIF($B${R0}:$B${R1},$B{r},$F${R0}:$F${R1})<$G{r},{low},IF(MOD($F{r},MAX(1,INDEX({rg("R")},{m})))<>0,{case},{ok}))))',
          f'={filled}$F{r}*INDEX({rg("L")},{m}))',
          f'={filled}$F{r}*SUMIF({rg("C")},$B{r},{rg("P")}))',
          f'={filled}$F{r}*SUMIF({rg("C")},$B{r},{rg("Q")}))']
        ex=n<len(ORDER)
        if ex: vals[1],vals[5]=ORDER[n]; vals[4]=CODE[ORDER[n][0]]
        C.row_dimensions[r].height=22
        for i,v in enumerate(vals,1):
            put(C,f'{L(i)}{r}',v,box=True,size=10 if i!=4 else 9,bg=(EXFILL if ex else None) if i in TYPED else GREY,h='left' if i in(1,2,3,4,5,10) else 'right',b=i in(2,9) or (ex and i==1),color='8A5A00' if (ex and i==1) else MUTED if i==1 else INK,fmt={5:'@',8:PF,9:PF,12:'0.0',13:'0.000'}.get(i,'General'),wrap=i in(3,4))
    listdv(C,f'B{R0}:B{R1}',rg('C'),t)
    qd=DataValidation(type='whole',operator='greaterThanOrEqual',formula1='1',allow_blank=True,showErrorMessage=True); qd.error=t['number_error']; C.add_data_validation(qd); qd.add(f'F{R0}:F{R1}')
    red=PatternFill('solid',bgColor='F7C9C4')
    C.conditional_formatting.add(f'A{R0}:A{R1}',FormulaRule(formula=[f'$A{R0}="{t["example"]}"'],font=Font(color='8A5A00',bold=True)))
    C.conditional_formatting.add(f'C{R0}:C{R1}',FormulaRule(formula=[f'$C{R0}="{t["not_found"]}"'],fill=red))
    C.conditional_formatting.add(f'J{R0}:J{R1}',FormulaRule(formula=[f'AND($J{R0}<>"",$J{R0}<>{ok})'],fill=red))
    r=R1+1
    top=Border(top=Side(style='medium',color=INK))
    for k in range(1,14): put(C,f'{L(k)}{r}',b=True,bg='FFFFFF').border=top
    C[f'B{r}']=t['totals']
    for c,f in(('F','General'),('I',PF),('K','General'),('L','0.0'),('M','0.000')): put(C,f'{c}{r}',f'=SUM({c}{R0}:{c}{R1})',b=True,h='right',fmt=f).border=top
    C[f'I{r}'].font=Font(name=F,size=12,bold=True,color=INK); C.row_dimensions[r].height=26
    tot=f'$I${r}'
    put(C,f'B{r+1}',t['minimum']); put(C,f'I{r+1}',f'=IF($J$6="{t["order_types"][1]}",{T_}$B$8,{T_}$B$7)',h='right',fmt=PF)
    put(C,f'B{r+2}',t['missing']); put(C,f'I{r+2}',f'=MAX(0,$I${r+1}-{tot})',h='right',fmt=PF)
    put(C,f'B{r+3}',t['result'],b=True); put(C,f'I{r+3}',f'=IF({tot}>=$I${r+1},"{t["results"][0]}","{t["results"][1]}")',b=True,h='right')
    C.conditional_formatting.add(f'I{r+3}',FormulaRule(formula=[f'{tot}<$I${r+1}'],font=Font(color='B3261E',bold=True)))
    for k in(0,1,2,3): C.merge_cells(f'B{r+k}:D{r+k}')
    for k in(1,2,3): C.row_dimensions[r+k].height=19
    C.freeze_panes=f'A{H+1}'; C.print_title_rows=f'{H}:{H}'; page_setup(C,'landscape',1,t['form_title'])
    wb.calculation.fullCalcOnLoad=True
    path=f'{FILES}/line-sheet-template-{lang}.xlsx'; os.makedirs(FILES,exist_ok=True); wb.save(path); cache(path); return path
def cache(path):
    """openpyxl saves formulas without results, so a preview or Excel's Protected View shows empty cells.
    Evaluate every formula and store the result next to it."""
    vals=evaluate_workbook(path); zin=zipfile.ZipFile(path); out=io.BytesIO(); zo=zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED)
    names=load_workbook(path).sheetnames
    for it in zin.infolist():
        d=zin.read(it.filename); m=re.fullmatch(r'xl/worksheets/sheet(\d+)\.xml',it.filename)
        if m:
            sh=names[int(m[1])-1]; s=d.decode('utf8')
            def sub(k):
                ref=k[1]; v=vals[(sh,ref)]; attrs=re.sub(r'\s+t="[^"]*"','',k[2])
                if isinstance(v,str): return f'<c r="{ref}"{attrs} t="str"><f>{k[3]}</f><v>{html.escape(v,False)}</v></c>'
                return f'<c r="{ref}"{attrs}><f>{k[3]}</f><v>{v!r}</v></c>'
            s,n=re.subn(r'<c r="([A-Z]+\d+)"([^>]*)><f>(.*?)</f><v\s*/?>(?:</v>)?</c>',sub,s); assert n==s.count('<f>'),(n,s.count('<f>'))
            if m[1]=='1': s=s.replace('<drawing ',f'<ignoredErrors><ignoredError sqref="Y{FIRST}:Z{LAST}" numberStoredAsText="1"/></ignoredErrors><drawing ',1)  # HS codes and GTINs are text on purpose
            d=s.encode('utf8')
        zo.writestr(it,d)
    zo.close(); open(path,'wb').write(out.getvalue())
# ---------------------------------------------------------------- pages
b64=lambda p,mime:f'data:{mime};base64,'+base64.b64encode(open(p,'rb').read()).decode()
def photo(ph,w=900):
    im=PImage.open(f'{HERE}/photo-{ph}.webp').convert('RGB').resize((w,round(w*.54)),PImage.LANCZOS); bio=io.BytesIO(); im.save(bio,'JPEG',quality=88); return 'data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode()
FONT=f"@font-face{{font-family:G;src:url({b64(REPO+'/apps/web/lib/font-files/Geist-latin.woff2','font/woff2')});font-weight:100 900}}@font-face{{font-family:GM;src:url({b64(REPO+'/apps/web/lib/font-files/GeistMono-latin.woff2','font/woff2')});font-weight:100 900}}"
def num(t,v,d=None):
    s=f'{v:.{d}f}' if d is not None else f'{v:g}'; return s.replace('.',t['decimal'])
def node(cmd,arg):
    r=subprocess.run(['node',f'{HERE}/shoot.cjs',cmd],input=json.dumps(arg),capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr)
    return r.stdout
def sample(t,lang):
    p=t['page']; e=html.escape; price=lambda v:t['price'].format(n=num(t,v,2)); cards=''
    for sku,ph,a_,net,flat,cartons,case,moq,days,wh,rrp in DATA:
        name,fin,_=t['products'][sku]; dims=lambda x:' × '.join(num(t,v) for v in x)+' cm'
        c=p['carton'][0] if len(cartons)==1 else p['carton'][1].format(n=len(cartons))
        pk=''.join(f'<div>{dims(k[:3])}, {num(t,k[3],1)} kg</div>' for k in cartons)
        rows=[(p['assembled'],f'<div>{dims(a_)}, {num(t,net,1)} kg</div>'),(p['packed']+f'<i>{e(c)}</i>',pk),(p['moq'],e(p['units'].format(n=moq))),(p['lead'],e(t['lead'].format(days=days)))]
        cards+=f'''<article><img src="{photo(ph)}"><div class="id"><h2>{e(name)}</h2><span class="sku">{sku}</span></div><p class="fin">{e(fin)}</p>
<dl>{''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a,b in rows)}</dl>
<div class="buy"><div><label>{e(p['wholesale'])}</label><b>{price(wh)}</b><label>{e(p['retail'])}</label><span>{price(rrp)}</span></div>
<a href="{url(sku)}"><span>{e(p['qr'])}</span>{node('qr',{'text':url(sku)})}</a></div></article>'''
    doc=f'''<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>{e(p['doc'])}</title><style>{FONT}
@page{{size:A4;margin:0}}*{{box-sizing:border-box;margin:0;padding:0}}body{{width:210mm;height:297mm;font:400 12.5px/1.35 G;color:#171717;background:#fff;padding:10mm 11mm 8mm;display:flex;flex-direction:column;-webkit-print-color-adjust:exact}}
header{{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:3.4mm;border-bottom:1.5px solid #171717}}h1{{font:600 25px/1 G;letter-spacing:-.025em}}header p{{font-size:13px;color:#555;margin-top:6px}}
.mark{{font:600 12.5px/1 G;border:1.5px solid #171717;padding:6px 9px;border-radius:3px}}
main{{flex:1;display:grid;grid-template-columns:1fr 1fr;column-gap:8mm;row-gap:5.5mm;padding-top:5mm}}article{{display:flex;flex-direction:column;min-width:0}}
article>img{{width:100%;aspect-ratio:1.852;object-fit:cover;object-position:50% 58%;display:block;border-radius:3px}}
.id{{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:9px}}h2{{font:600 16px/1.2 G;letter-spacing:-.012em}}.sku{{font:500 11.5px/1 GM;white-space:nowrap}}.fin{{color:#555;margin-top:2px}}
dl{{display:grid;grid-template-columns:auto 1fr;margin-top:7px;border-top:1px solid #dcdcda}}dt,dd{{padding:4px 0;border-bottom:1px solid #e9e9e7}}dt{{color:#555;padding-right:12px}}dt i{{display:block;font-style:normal}}dd div{{white-space:nowrap}}body.tight dt,body.tight dd{{padding:2px 0}}body.tight main{{row-gap:3.5mm;padding-top:3.5mm}}body.tight footer{{margin-top:3mm;padding-top:2mm}}body.tight .buy b{{margin-bottom:2px}}dd{{text-align:right;font-variant-numeric:tabular-nums}}
.buy{{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;padding-top:4px}}.buy label{{display:block;color:#555;font-size:12px}}.buy b{{display:block;font:600 24px/1.1 G;letter-spacing:-.02em;margin:1px 0 7px;font-variant-numeric:tabular-nums}}.buy div span{{font-weight:500;font-size:14px;font-variant-numeric:tabular-nums}}
.buy a{{display:flex;align-items:center;color:#171717;text-decoration:none;font-size:12px;line-height:1.25;text-align:right;margin:0 -2.7mm -2.7mm 0}}.buy a span{{width:78px;font-weight:500}}.buy svg{{width:25.52mm;height:25.52mm;display:block}}
footer{{margin-top:5mm;border-top:1.5px solid #171717;padding-top:2.6mm;font-size:12px;display:grid;grid-template-columns:1fr auto;gap:2px 20px;color:#333}}footer div:nth-child(even){{text-align:right}}
</style><body><header><div><h1>{e(p['maker'])}</h1><p>{e(p['doc'])}, {e(t['collection'])}</p></div><div class="mark">{e(p['mark'])}</div></header><main>{cards}</main>
<footer><div>{e(p['valid'])}. {e(p['currency'])}.</div><div>{e(p['number'])}</div><div>{e(p['basis'])}. {e(p['opening'].format(price=t['price'].format(n=OPENING)))}.</div><div>{e(p['contact'])}</div><div style="grid-column:1/3;text-align:left;color:#555">{e(p['dims'])} {e(p['mark_long'])}</div></footer></body></html>'''
    h=f'{TMP}/sample-page-{lang}.html'; open(h,'w').write(doc)
    print(node('page',{'html':h,'png':f'{TMP}/sample-page-{lang}.png','pdf':f'{TMP}/sample-page-{lang}.pdf'}))
    return webp(f'{TMP}/sample-page-{lang}.png',f'{FIGS}/sample-page-{lang}.webp')
def webp(src,dst,q=86):
    os.makedirs(FIGS,exist_ok=True)
    while True:
        subprocess.run(['cwebp','-quiet','-q',str(q),'-sharp_yuv','-m','6',src,'-o',dst],check=True)
        if os.path.getsize(dst)<290*1024: return dst,os.path.getsize(dst),q
        q-=4
def picture(t,lang,path,cols=9,last=8):
    """The top left of the first tab, drawn from the .xlsx file itself: its values, colours and widths."""
    ws=load_workbook(path).worksheets[0]; e=html.escape; ph=iter([d[1] for d in DATA]); W=[ws.column_dimensions[L(k)].width*7.0 for k in range(1,cols+1)]
    pic={r:None for r in range(1,99)}
    for im,(d) in zip(ws._images,DATA): pic[im.anchor._from.row+1]=d[1]
    body=''
    for r in range(1,last+1):
        tds='';k=1
        while k<=cols:
            c=ws.cell(r,k); span=1
            for m in ws.merged_cells.ranges:
                if m.min_row==r and m.min_col==k: span=min(m.max_col,cols)-k+1
            bg=c.fill.fgColor.rgb[-6:] if c.fill.fill_type else 'FFFFFF'; v=c.value; v='' if v is None else v
            txt=num(t,v) if isinstance(v,(int,float)) else e(str(v))
            if k==2 and pic.get(r): txt=f'<img src="{photo(pic[r],304)}">'
            fs={15:21,10:13,9:12.5}[int(c.font.size)]
            nowrap='white-space:nowrap;overflow:visible;' if r==2 or not c.alignment.wrap_text else ''
            tds+=f'<td colspan={span} style="background:#{bg};color:#{c.font.color.rgb[-6:]};font-weight:{700 if c.font.bold else 400};font-size:{fs}px;text-align:{c.alignment.horizontal or "left"};{nowrap}{"border-color:#fff" if r==1 else ""}">{txt}</td>'; k+=span
        hpx=ws.row_dimensions[r].height*4/3
        body+=f'<tr style="height:{hpx:.0f}px"><th>{r}</th>{tds}</tr>'
    tabs=''.join(f'<span class="{"on" if i==0 else ""}">{e(x)}</span>' for i,x in enumerate(t['tabs']))
    doc=f'''<!doctype html><meta charset=utf-8><style>*{{box-sizing:border-box;margin:0}}body{{width:max-content;background:#fff;font-family:Arial,Helvetica,sans-serif}}table{{border-collapse:collapse;table-layout:fixed;width:{sum(W)+34:.0f}px}}td{{border:1px solid #d9d9d6;padding:3px 7px;line-height:1.25;vertical-align:middle;overflow:hidden}}th{{background:#f4f4f2;border:1px solid #d0d0cd;color:#666;font:400 12px Arial;padding:3px 0}}td img{{width:78px;display:block;margin:0 -2px}}
.tabs{{background:#f4f4f2;border-top:1px solid #d0d0cd;padding:0 34px;font-size:13px;color:#555;display:flex}}.tabs span{{padding:8px 16px}}.on{{background:#fff;color:#1f1f1f;font-weight:700;border-bottom:3px solid #1f1f1f}}</style><body><div id=s><table><colgroup><col style="width:34px">{''.join(f'<col style="width:{w:.0f}px">' for w in W)}</colgroup><tr><th></th>{''.join(f'<th>{L(k)}</th>' for k in range(1,cols+1))}</tr>{body}</table><div class=tabs>{tabs}</div></div>'''
    h=f'{TMP}/template-rows-{lang}.html'; open(h,'w').write(doc); print(node('shot',{'html':h,'png':f'{TMP}/template-rows-{lang}.png'}))
    return webp(f'{TMP}/template-rows-{lang}.png',f'{FIGS}/template-rows-{lang}.webp',88)
if __name__=='__main__':
    made=[]; langs=sys.argv[1:] or ['en']; words=[load(l) for l in langs]
    for lang,t in zip(langs,words):
        x=workbook(t,lang); made.append(x); made.append(sample(t,lang)[0]); made.append(picture(t,lang,x)[0])
    print('A4 PDF and intermediates:',TMP); entries=[]
    for f in made:
        dst=f'{PUBLIC}/{os.path.relpath(f,TMP)}'; os.makedirs(os.path.dirname(dst),exist_ok=True)
        shutil.copyfile(f,dst+'.tmp'); os.replace(dst+'.tmp',dst); print(os.path.relpath(dst,REPO),os.path.getsize(dst),'bytes')
        if f.endswith('.webp'): w,h=PImage.open(f).size; entries.append(f"  '/blog/{os.path.relpath(f,TMP)}': {{ width: {w}, height: {h} }},")
    print('For BLOG_IMAGES in apps/web/lib/blog/images.ts:',*entries,sep='\n')
