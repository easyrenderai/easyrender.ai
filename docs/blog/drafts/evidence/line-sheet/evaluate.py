"""A small evaluator for the formulas in the template (IF, IFERROR, INDEX, MATCH, SUMIF, ...)."""
import re, math, datetime
from openpyxl import load_workbook
from openpyxl.formula import Tokenizer
from openpyxl.utils import range_boundaries, get_column_letter as L
class XlErr(Exception): pass
def evaluate_workbook(path):
    wb=load_workbook(path); memo={}
    def cell(sh,ref):
        k=(sh,ref)
        if k not in memo:
            v=wb[sh][ref].value
            if isinstance(v,str) and v.startswith('='): v=run(sh,v)
            elif isinstance(v,(datetime.datetime,datetime.date)): v=(v-datetime.datetime(1899,12,30)).days
            memo[k]=v
        return memo[k]
    def rng(sh,ref):
        if '!' in ref: s,ref=ref.rsplit('!',1); sh=s.strip("'").replace("''","'")
        ref=ref.replace('$','')
        if ':' not in ref: return cell(sh,ref)
        a,b,c,d=range_boundaries(ref); return [cell(sh,f'{L(x)}{y}') for y in range(b,d+1) for x in range(a,c+1)]
    def run(sh,f):
        toks=[t for t in Tokenizer(f).items if t.type!='WHITE-SPACE']; pos=0
        def peek(): return toks[pos] if pos<len(toks) else None
        def nxt():
            nonlocal pos; pos+=1; return toks[pos-1]
        num=lambda v:0 if v is None else v
        PREC=[('=','<>','<','>','<=','>='),('&',),('+','-'),('*','/')]
        def expr(l=0):
            if l==4: return atom()
            left=expr(l+1)
            while peek() and peek().type=='OPERATOR-INFIX' and peek().value in PREC[l]:
                op=nxt().value; right=expr(l+1); left=(lambda a,b,op:lambda:bin_(a(),op,b()))(left,right,op)
            return left
        def bin_(a,op,b):
            if op in('=','<>'):
                if a is None: a='' if isinstance(b,str) else 0
                if b is None: b='' if isinstance(a,str) else 0
                eq=(a.lower()==b.lower()) if isinstance(a,str) and isinstance(b,str) else a==b
                return eq if op=='=' else not eq
            if op=='&': return ''.join('' if v is None else f'{v:g}' if isinstance(v,float) else str(v) for v in(a,b))
            a,b=num(a),num(b)
            if op in('<','>','<=','>='):
                ka,kb=(isinstance(a,str),a),(isinstance(b,str),b); return {'<':ka<kb,'>':ka>kb,'<=':ka<=kb,'>=':ka>=kb}[op]
            if isinstance(a,str) or isinstance(b,str): raise XlErr('#VALUE!')
            if op=='/' and b==0: raise XlErr('#DIV/0!')
            return {'+':lambda:a+b,'-':lambda:a-b,'*':lambda:a*b,'/':lambda:a/b}[op]()
        def atom():
            t=nxt()
            if t.type=='OPERAND':
                if t.subtype=='NUMBER': return lambda:float(t.value) if '.' in t.value else int(t.value)
                if t.subtype=='TEXT': return lambda:t.value[1:-1].replace('""','"')
                if t.subtype=='RANGE': return lambda:rng(sh,t.value)
            if t.type=='PAREN' and t.subtype=='OPEN': e=expr(); assert nxt().subtype=='CLOSE'; return e
            if t.type=='FUNC' and t.subtype=='OPEN':
                name=t.value[:-1]; args=[]
                while peek().subtype!='CLOSE':
                    args.append(expr())
                    if peek().type=='SEP': nxt()
                nxt(); return lambda:call(name,args)
            raise ValueError((f,t.type,t.value))
        def flat(args):
            for a in args:
                v=a(); yield from (v if isinstance(v,list) else [v])
        N=lambda v:isinstance(v,(int,float)) and not isinstance(v,bool)
        def call(n,a):
            if n=='IF': return a[1]() if a[0]() else a[2]()
            if n=='IFERROR':
                try: return a[0]()
                except XlErr: return a[1]()
            if n=='OR': return any([x() for x in a])
            if n=='COUNT': return sum(N(v) for v in flat(a))
            if n=='SUM': return sum(v for v in flat(a) if N(v))
            if n=='MAX': return max([v for v in flat(a) if N(v)] or [0])
            if n=='ROUND': x,d=num(a[0]()),a[1](); return math.floor(x*10**d+.5)/10**d
            if n=='MOD':
                x,y=num(a[0]()),num(a[1]())
                if y==0: raise XlErr('#DIV/0!')
                return x%y
            if n=='INDEX': return num(a[0]()[a[1]()-1])
            if n=='MATCH':
                v,r=a[0](),a[1](); assert a[2]()==0
                for i,x in enumerate(r,1):
                    if x is not None and str(x).lower()==str(v).lower(): return i
                raise XlErr('#N/A')
            if n=='SUMIF': return sum(s for c,s in zip(a[0](),a[2]()) if c is not None and str(c).lower()==str(a[1]()).lower() and N(s))
            raise ValueError(n)
        e=expr(); assert pos==len(toks),f; return e()
    out={}
    for ws in wb:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value,str) and c.value.startswith('='):
                    v=cell(ws.title,c.coordinate); out[(ws.title,c.coordinate)]=0 if v is None else (round(v,10) if isinstance(v,float) else v)
    return out
