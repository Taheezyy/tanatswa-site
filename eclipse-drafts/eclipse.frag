#version 300 es
precision highp float;
uniform vec2 center; uniform float R, H; uniform int mode; out vec4 o;
const vec2 L = vec2(-.917,-.399);
const vec3 GOLD=vec3(1.,.72,.38), PALE=vec3(1.,.88,.66), AMB=vec3(1.,.42,.12), BLUE=vec3(.30,.52,1.);
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*ns(p);p=p*2.03+vec3(1.7,9.2,4.1);a*=.5;}return v;}
vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
vec3 back(vec2 d){ // near-black with a warm and a cool wash, like the brand logo
 vec3 c=vec3(.0196,.0196,.0275);
 float w=max(0.,1.-length(d-vec2(-.58,-.33))/3.0); c+=mix(vec3(.30,.13,.06),vec3(1.,.66,.34),w*w)*w*w*w*.20;
 float s=max(0.,1.-length(d-vec2(1.1,.7))/2.1); c+=vec3(.10,.20,.44)*s*s*.30; return c;}
vec3 warmcool(vec2 n){return mix(BLUE,GOLD,smoothstep(-.75,.45,dot(n,L)));}
// silky streamers: noise read along the direction, so it has no seam and runs outward
float streams(vec2 n,float r,float f,float bend){vec2 m=rot(n,bend*(r-1.));return fbm(vec3(m*f,r*.55));}
vec3 moon(vec2 d,float k){ // real sphere shading + craters, very dark
 float z=sqrt(max(0.,1.-dot(d,d)));vec3 N=vec3(d,z);
 float e=.02;vec3 q=N*3.2+7.;float a=fbm(q),b=fbm(q+vec3(e,0,0)),c=fbm(q+vec3(0,e,0));
 vec3 M=normalize(N-vec3(b-a,c-a,0.)*9.*k);
 float maria=smoothstep(.38,.62,fbm(N*1.7+2.));
 float l=max(0.,dot(M,normalize(vec3(-.55,-.35,.75))));
 return vec3(.125,.113,.108)*(.25+.75*l)*(.65+.45*maria)*mix(1.,.35,1.-z);}
vec3 diamond(vec2 d){
 float r=length(d);vec2 n=d/max(r,1e-4);float f=max(dot(n,L),0.),aw=max(dot(n,-L),0.),x=max(r-1.,0.);vec3 c=back(d);
 float s=streams(n,r,3.,.12)*.6+streams(n,r,11.,.05)*.4;
 float co=exp(-x*4.2)*(.35+1.3*s)*(.35+.65*f)+exp(-x*1.25)*.20*s;
 c+=warmcool(n)*co*.9*step(1.,r);
 if(r<1.)c=moon(d,.6);
 float e=abs(r-1.);
 c+=mix(vec3(.45,.68,1.),PALE,smoothstep(-.5,.5,dot(n,L)))*exp(-pow(e/.0065,2.))*(.35+.9*pow(f,.7)+.45*aw);
 c+=AMB*exp(-e*26.)*(.15+.6*f);
 const vec2 Dm=vec2(-.700,-.714);vec2 p=d-Dm;float q=length(p);      // the diamond, above the wordmark
 c+=vec3(1.,.95,.86)*exp(-q*q*420.)*3.5+PALE*.020/(q*q+.012)+GOLD*.09/(q+.14)*exp(-q*1.6);
 vec2 u=rot(p,.41);float an=atan(p.y,p.x);
 c+=PALE*(exp(-abs(u.y)*130.)*exp(-abs(u.x)*2.2)+exp(-abs(u.x)*150.)*exp(-abs(u.y)*3.6))*.85;
 float ry=pow(ns(vec3(cos(an)*9.,sin(an)*9.,3.)),4.);c+=GOLD*ry*exp(-q*2.6)*.7;
 for(int i=0;i<4;i++){float k=float(i);vec2 g=d-Dm*(-1.35-.42*k);float rad=.05+.035*k;float m=smoothstep(rad,rad-.012,length(g));c+=mix(GOLD,BLUE,k/3.)*m*.05;}
 return c;}
// softens the light behind the wordmark so the white letters stay readable
float shade(vec2 d){return 1.-.62*exp(-pow((d.y+.07)/.26,2.))*smoothstep(-2.6,-2.1,d.x)*smoothstep(1.5,1.,d.x);}
vec3 corona(vec2 d){
 float r=length(d);vec2 n=d/max(r,1e-4);float x=max(r-1.,0.),f=max(dot(n,L),0.);vec3 c=back(d)*.8;
 float big=pow(fbm(vec3(n*1.7+3.,1.)),2.)*3.2;            // which directions have long streamers
 float a=streams(n,r,4.,.28),b=streams(n,r,14.,.16),t=streams(n,r,38.,.08);
 float thread=pow(a*.45+b*.35+t*.35,2.4)*3.4;
 float co=exp(-x*8.)*.75+exp(-x*mix(3.2,.85,clamp(big,0.,1.)))*thread*(.35+big*.9);
 vec3 tint=mix(warmcool(n),vec3(1.,.93,.82),exp(-x*9.)*.35);
 c+=tint*co*(.60+.12*f)*shade(d)*step(1.,r);
 if(r<1.)c=moon(d,1.);
 float e=abs(r-1.);float beads=.55+.9*pow(fbm(vec3(n*16.,5.)),1.5)*2.;
 c+=mix(vec3(.55,.75,1.),vec3(1.,.93,.80),smoothstep(-.6,.4,dot(n,L)))*exp(-pow(e/.007,2.))*beads*.9;
 float pr=smoothstep(.60,.78,fbm(vec3(n*5.+1.,2.)));      // small red-gold flames on the rim
 c+=vec3(1.,.30,.16)*exp(-pow((r-1.018)/.018,2.))*pr*1.3*step(1.,r);
 return c;}
vec3 hole(vec2 d){                                         // light bent around a black hole, traced for real
 vec3 c=back(d)*.75;vec2 u=rot(d,.30);float b0=2.75;
 float el=.30;vec3 ro=vec3(0.,sin(el),cos(el))*30.;vec3 fw=normalize(-ro),ri=vec3(1,0,0),up=cross(ri,fw);
 vec3 p=ro+(ri*u.x-up*u.y)*b0*1.0;vec3 v=fw;vec3 hv=cross(p,v);float h2=dot(hv,hv);vec3 em=vec3(0.);float tr=1.;bool in_=false;
 for(int i=0;i<420;i++){float r=length(p);if(r<1.){in_=true;break;}if(r>34.&&dot(p,v)>0.)break;
  float dt=clamp(r*.07,.02,.9);vec3 q=p+v*dt;v+=-1.5*h2*p/pow(r,5.)*dt;
  if(p.y*q.y<0.){vec3 k=mix(p,q,p.y/(p.y-q.y));float rr=length(k.xz);
   if(rr>2.7&&rr<9.5){float an=atan(k.z,k.x);float sw=an+5./sqrt(rr);
    float g=.35+1.25*pow(fbm(vec3(cos(sw)*2.2,sin(sw)*2.2,rr*3.2)),1.6)*1.7;
    float fall=smoothstep(2.7,3.3,rr)*pow(3.3/rr,2.3)*smoothstep(7.6,4.2,rr);
    float dop=1.-.62*k.x/rr;vec3 tint=mix(vec3(1.,.55,.20),vec3(1.,.90,.70),clamp(1.5-rr*.22,0.,1.));tint=mix(tint,vec3(.42,.62,1.),smoothstep(.15,.95,k.x/rr)*.85);
    em+=tr*tint*g*fall*dop*.95;tr*=1.-.55*fall;}}
  p=q;}
 float r=length(d);if(in_)c=vec3(.006,.006,.009);c=c*tr+em;
 c+=warmcool(d/max(r,1e-4))*exp(-max(r-1.,0.)*2.4)*.07*smoothstep(.9,1.5,r);return c*mix(1.,shade(d),.85);}
vec3 planet(vec2 d){                                       // the disc as a night planet with city lights
 float r=length(d);vec2 n=d/max(r,1e-4);float f=max(dot(n,L),0.),aw=max(dot(n,-L),0.),x=max(r-1.,0.);vec3 c=back(d);
 c+=AMB*exp(-x*3.)*pow(f,1.5)*.55*step(1.,r)+BLUE*exp(-x*4.5)*pow(aw,1.4)*.40*step(1.,r);
 if(r<1.){float z=sqrt(1.-r*r);vec3 N=vec3(d,z);vec3 S=vec3(rot(N.xz,.5),N.y).xzy;
  float land=smoothstep(.485,.52,fbm(S*1.9+vec3(4.2,1.,7.)));
  float cl=smoothstep(.50,.78,fbm(vec3(S.x*2.6,S.y*5.,S.z*2.6)+20.));
  vec3 g=mix(vec3(.014,.022,.045),vec3(.050,.040,.032),land);
  float hub=smoothstep(.54,.72,fbm(S*5.+11.)),pts=smoothstep(.70,.86,ns(S*95.))*(.4+ns(S*41.));
  float coast=smoothstep(.0,.5,land)*(1.-smoothstep(.5,1.,land));
  g+=vec3(1.,.66,.28)*land*(pts*(hub*2.4+.10)+hub*.10)*z*(1.-cl*.7)+vec3(1.,.7,.35)*coast*pts*1.2*z;
  g+=vec3(.10,.115,.16)*cl*.34;
  float day=smoothstep(.62,1.12,dot(d,L)+ .16*(1.-z));      // thin sunlit crescent on the upper left
  g+=mix(vec3(1.,.48,.16),PALE,day)*day*(.5+.7*cl+.25*land);
  c=g+mix(BLUE*.55,GOLD,smoothstep(-.5,.5,dot(n,L)))*pow(1.-z,3.2)*(.10+.65*f+.45*aw);}
 float e=abs(r-1.);
 c+=PALE*exp(-pow(e/.008,2.))*pow(f,.8)*1.5+vec3(.5,.72,1.)*exp(-pow(e/.007,2.))*pow(aw,.9)*.95;
 c+=GOLD*exp(-e*16.)*pow(f,1.3)*.65+BLUE*exp(-e*18.)*pow(aw,1.3)*.45;return c;}
void main(){vec3 s=vec3(0.);vec2 px=vec2(gl_FragCoord.x,H-gl_FragCoord.y);int A=mode==2?1:2;
 for(int i=0;i<A;i++)for(int j=0;j<A;j++){vec2 d=(px+(vec2(i,j)+.5)/float(A)-.5-center)/R;vec3 c=mode==0?diamond(d):mode==1?corona(d):mode==2?hole(d):planet(d);s+=c/(1.+c*.35);}
 s/=float(A*A);s+=(h3(vec3(px,1.))-.5)/255.;o=vec4(s,1.);}
