/** Kohl & Sindoor Grainient: fbm-warped maroon pools + a breathing gold glow. Grain itself is the CSS overlay. */
export const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

export const FRAGMENT = `precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform float uSindoor; uniform float uGold; uniform float uFlow;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec2 p=uv*vec2(uRes.x/uRes.y,1.);
  float t=uTime*.025*uFlow;
  vec2 q=vec2(fbm(p*1.4+t),fbm(p*1.4-t+3.1));
  float f=fbm(p*1.1+q*1.6+t*.5);
  vec3 kohl=vec3(.055,.043,.035), sind=vec3(.43,.11,.12), deep=vec3(.23,.06,.07), gold=vec3(.79,.63,.31);
  float pool=smoothstep(.3,.9,f+(1.-uv.x)*.45+(1.-uv.y)*.3-.42)+smoothstep(.55,1.,f+uv.x*.35+uv.y*.35-.5)*.6;
  vec3 c=mix(kohl,deep,clamp(pool*uSindoor,0.,1.));
  c=mix(c,sind,clamp(smoothstep(.62,1.,f+(1.-uv.y)*.2)*uSindoor*.85,0.,1.));
  // desktop: glow behind the diamond on the right; portrait phones: above the headline, where the diamond sits
  bool portrait=uRes.y>uRes.x;
  vec2 gc=portrait?vec2(.62,.95):vec2(.73,.52);
  float g=exp(-pow(length((uv-gc)*vec2(uRes.x/uRes.y,1.)),2.)*(portrait?16.:5.5));
  c+=gold*g*uGold*(.85+.15*sin(uTime*.2));
  // gold flecks stay out of the phone's text column (middle band)
  float textBand=portrait?smoothstep(.15,.3,uv.y)*(1.-smoothstep(.72,.85,uv.y)):0.;
  c+=gold*smoothstep(.8,1.,f)*.08*uGold*(1.-textBand);
  c=mix(c,c*.72,textBand*.6);
  gl_FragColor=vec4(c,1.);
}`;
