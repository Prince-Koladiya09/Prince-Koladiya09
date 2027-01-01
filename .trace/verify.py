import sys, re, xml.etree.ElementTree as ET, pathlib
def verify(p):
 raw=sys.stdin.buffer.read().decode('utf8') if p=='-' else pathlib.Path(p).read_text(encoding='utf8')
 raw=re.sub('<!--.*?-->','',raw,flags=re.S)
 if len(raw)>2000000 or re.search(r'<!|<\?(?!xml )|\\|@import|url\s*\(|javascript:|data:|/\*|expression\s*\(',raw.replace('clip-path="url(#frame)"',''),re.I):raise ValueError(p)
 root=ET.fromstring(raw)
 if root.tag!='{http://www.w3.org/2000/svg}svg' or 'viewBox' not in root.attrib:raise ValueError(p)
 for e in root.iter():
  tag=e.tag.removeprefix('{http://www.w3.org/2000/svg}')
  if tag not in 'svg title desc g rect circle path line polyline polygon ellipse text tspan style set animateMotion animate animateTransform defs clipPath linearGradient stop'.split():raise ValueError(tag)
  for k,v in e.attrib.items():
   if k=='clip-path' and v=='url(#frame)':continue
   if k.lower().startswith('on') or k in ('href','src') or '}' in k or re.search(r'url\s*\(|javascript:|data:|@import|\\|/\*',v,re.I):raise ValueError(k)
   if k=='attributeName' and v not in ['visibility','opacity','transform','x','y','width','height','d','fill','stroke-dashoffset']:raise ValueError(v)
  if tag=='style' and re.search(r'url\s*\(|@(?!media|keyframes)|\\|/\*|[<>]',e.text or '',re.I):raise ValueError(tag)
for p in sys.argv[1:]:verify(p)
