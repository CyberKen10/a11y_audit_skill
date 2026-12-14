#!/usr/bin/env python3
"""WCAG contrast for two opaque sRGB hex colors; not for gradients or alpha."""
import sys,re
def luminance(hexcolor):
    h=hexcolor.lstrip('#')
    if not re.fullmatch('[0-9a-fA-F]{6}',h): raise ValueError('expected six-digit opaque hex')
    rgb=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in rgb]
    return sum(x*y for x,y in zip(c,(.2126,.7152,.0722)))
def ratio(a,b):
    x,y=sorted((luminance(a),luminance(b)));return (y+.05)/(x+.05)
if __name__=='__main__':
    r=ratio(*sys.argv[1:]); print(f'{r:.6f}:1 (do not round up for compliance)')
