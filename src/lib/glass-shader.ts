// opticky profil a nasviceni osmi vrstev ze spotu first light
export const fragment = `#version 300 es
precision highp float;
uniform vec2 res;
uniform float progress;
uniform float copyEnd;
uniform vec2 scrollRange;
uniform bool dark;
uniform vec3 canvas;
out vec4 fragColor;

const vec3 lime=vec3(185.,255.,8.)/255.;
const float pi=3.14159265;
float sat(float v){return clamp(v,0.,1.);}
float ramp(float a,float b,float x){return sat((x-a)/(b-a));}
float ease(float a,float b,float t){float u=ramp(a,b,t);return u*u*u*(10.+u*(6.*u-15.));}
float soft(float a,float b,float t){return smoothstep(0.,1.,ramp(a,b,t));}
float bell(float x){return exp(-x*x);}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
// lom zustane ostry na hrane, odlesk mimo sklo se rozptyli do stran
float intersectFaces(float a,float b){
    return min(max(a,b),0.)+length(max(vec2(a,b),0.));
}
float outline(vec2 p){
    // elipsy loga maji pomer poloos 81:80. pruseciky zustanou ostre i v makru
    vec2 q=vec2(abs(p.x),p.y*1.0125-.1);
    float center=length(q);
    float side=length(q-vec2(.3,0.));
    float stem=intersectFaces(abs(q.x-.45)-.05,abs(q.y+.1)-.3);
    float bowl=intersectFaces(max(side-.2,.1-side),.3-center);
    return min(abs(center-.15)-.05,min(bowl,stem));
}
// prusecik paprsku s jednotlivymi vrstvami optickeho skla
vec3 dispersion(float u){
    vec3 tint=mix(vec3(.52,.175,1.),vec3(.025,.61,1.),soft(.05,.4,u));
    tint=mix(tint,vec3(.016,1.,.745),soft(.32,.68,u));
    return mix(tint,lime,soft(.55,1.,u));
}
vec3 exposure(vec3 light){
    vec3 a=max(light,vec3(0));
    return vec3(1.)-exp(-a);
}
vec3 glass(vec2 uv,float t,float beat){
    float phase=t*2.*pi;
    float macro=1.-ease(.0,.489,t)+ease(.756,1.,t);
    float open=ease(.03,.52,t)*(1.-ease(.766,1.,t));
    float face=ease(.41,.656,t)*(1.-ease(.776,.974,t));
    float land=ease(.485,.647,t)*(1.-ease(.766,.938,t));
    float slide=.5-.5*cos(phase-.85);
    float tilt=(.89*(1.-open)-.175*sin(phase)*open)*(1.-land);
    float pitch=(-.39*(1.-open)- .12*sin(phase+.24)*open)*(1.-land);
    float roll=-.68*(1.-open)+.13*sin(phase-.3)*(1.-land);
    float size=.717*exp(1.63*macro)+.058*(1.-face);
    vec2 focus=vec2(.073+.087*sin(phase+.431),.071+.058*sin(phase-.85))*(1.-open);
    // plynuly prujezd kolem zakriveni skla, dve roviny zaostreni
    float orbit=2.*pi*beat/40.;
    float lens=ease(-3.7,3.8,beat)*(1.-ease(14.,21.,beat))+ease(36.3,43.8,beat);
    float arc=ease(4.,12.,beat)*(1.-ease(12.,20.,beat));
    float echo=bell(3.1*sin(orbit*5.))*.10*lens;
    size*=exp(lens*(.84+.28*cos(orbit*2.-1.2))+.18*arc);
    roll+=lens*(.57*sin(orbit*2.-.95)+.19)+.47*arc;
    tilt+=lens*(.17*cos(orbit*3.)-.13)+.18*arc;
    pitch+=.34*lens*sin(orbit*2.);
    focus+=lens*vec2(.13*sin(orbit*2.-.48),.075*cos(orbit*3.-.81));
    float intro=1.-ease(0.,.52,progress);
    tilt=mix(tilt,.682,intro);
    pitch=mix(pitch,.135,intro);
    roll=mix(roll,-.265,intro);
    size=mix(size,4.08,intro);
    focus=mix(focus,vec2(.082,-.04),intro);
    vec3 origin=vec3(rot(roll)*(uv/size),0.);
    vec3 rd=normalize(vec3(origin.xy*.23,-1.));
    origin.xz=rot(tilt)*origin.xz;
    origin.yz=rot(pitch)*origin.yz;
    rd.xz=rot(tilt)*rd.xz;
    rd.yz=rot(pitch)*rd.yz;
    origin.xy+=focus;
    float gap=(.027+.011*slide)*(1.-.946*land);
    gap=mix(gap,.029,intro);
    // preskoc paprsky mimo vsech osm vrstev vcetne rotace a dosvitu
    vec2 slope=rd.xy/rd.z;
    vec2 center=origin.xy-origin.z*slope;
    vec2 reach=3.5*gap*abs(slope);
    float margin=.195+.013*length(abs(center)+reach);
    if(any(greaterThan(abs(center),vec2(.5,.3)+reach+margin)))return canvas;
    float sweep=-.66*cos(phase+.36);
    sweep=mix(sweep,.035+.28*cos(orbit*3.-.96),lens);
    sweep=mix(sweep,.115,intro);
    vec3 col=vec3(0.);
    vec3 bloom=vec3(0.);
    for(int i=0;i<8;i++){
        float k=float(i)/7.;
        float z=(float(i)-3.5)*gap;
        vec2 p=origin.xy+rd.xy*((z-origin.z)/rd.z);
        p=rot(.026*(k-.5)*sin(phase)*open*(1.-land))*p;
        // rovina ostrosti sleduje prujezd mezi skly, polomer neostrosti roste se vzdalenosti
        float plane=.76-.56*ease(6.,10.,beat)+.52*ease(10.,16.,beat);
        float depth=k-plane+.54*uv.y-.18*uv.x;
        float blur=.004*abs(depth)*lens*(1.-.88*intro);
        float d=outline(p);
        float pixel=.68*fwidth(d);
        if(d>.195)continue;
        float nearFocus=abs(k-(.75+.23*cos(phase+.85)));
        nearFocus=mix(nearFocus,abs(k-(.5+.47*sin(orbit*3.-.54))),lens);
        float aa=max(.0006/size,pixel)+.001*nearFocus*nearFocus*(1.-face)*(1.-.74*intro)+blur;
        float fill=1.-soft(-aa,aa,d);
        vec2 h=vec2(.0022,0.);
        // tvar zustava ostry, odraz a prostup svetla maji vlastni sirku
        float closeup=soft(1.6,6.,size);
        float spread=aa+.00051*closeup;
        fill=mix(fill,1.-soft(-spread,spread,d),closeup);
        h.x=.00125+.003*closeup+.4*min(abs(d),.014);
        vec2 g=vec2(outline(p+h)-outline(p-h),outline(p+h.yx)-outline(p-h.yx));
        vec2 N=g/max(length(g),.000001);
        float q=dot(N,vec2(cos(phase*2.-k*.78),sin(phase*2.-k*.78)));
        float r=dot(N,vec2(cos(phase+.54),sin(phase+.54)));
        float align=p.x-.45*p.y;
        float line=align-sweep+.13*(k-.5);
        float stroke=bell(3.9*line);
        float hot=bell(14.*(line+.076));
        float caustic=.45+.55*sin(phase*2.+align*6.+k*3.);
        vec3 spectral=dispersion(.15+.73*k+.24*sin(phase+p.y*5.+p.x*3.));
        vec3 dye=mix(spectral,lime,face*.43);
        float light=(.2+.63*q*q+.74*hot+.37*stroke);
        float rim=bell((d+.0022)/(.00069+aa));
        float trace=bell((d+.008)/(.004+aa));
        float shell=exp(-abs(d)*117.);
        float lip=bell((d+.005)/(.0005+aa));
        float edgeHighlight=bell((q-.5)*5.)+.58*bell((r+.86)*4.);
        float corner=closeup*(1.-soft(.76,.985,length(g)/(2.*h.x)));
        light=mix(light,.62+.74*hot+.37*stroke,.78*corner);
        edgeHighlight=mix(edgeHighlight,.42,corner);
        rim=mix(rim,bell((d+.00185)/(.00062+aa)),closeup);
        lip*=1.-.88*corner;
        trace*=1.-.55*corner;
        vec3 bands=dye*(.029+.22*caustic+.22*stroke+.47*hot);
        vec3 body=bands*(shell+.055)+dye*(.055+.092*caustic)*stroke;
        body+=vec3(.35,.38,.42)*bell(15.*(line+.24))*(.1+.63*k);
        vec3 edges=dye*(.29*trace+1.80*rim+.21*shell)*light;
        edges+=vec3(.73,.86,1.)*(lip*.84+rim*1.95)*edgeHighlight;
        edges+=vec3(1.)*hot*rim;
        float transmission=.265+.195*caustic;
        transmission+=.025*closeup;
        col=mix(col,col*transmission+body,fill);
        float travel=.19+.81*bell((line-.16)*2.03);
        float attenuation=(.49+.51*k)*(.48+.52*travel);
        col+=edges*attenuation;
        col+=dye*fill*(.062+.41*stroke+.21*hot)*soft(.009,.058,-d)*(.36+.64*caustic);
        bloom+=dye*exp(-abs(d)*28.)*light*(.009+.014*hot);
    }
    vec2 top=origin.xy+rd.xy*((3.5*gap-origin.z)/rd.z);
    top=rot(.013*sin(phase)*open*(1.-land))*top;
    float d=outline(top);
    float aa=max(.0009/size,.72*fwidth(d));
    float a=soft(aa,-aa,d);
    float enamel=ease(.536,.677,t+.052*(-top.x+.24*top.y))*(1.-ease(.767,.912,t-.034*top.x));
    float streak=bell((top.x-.46*top.y+cos(phase-.6)*.84)*9.);
    vec3 c=exposure(col+bloom);
    c*=1.+lens*(.16+.13*sin(orbit*3.))+echo;
    c*=1.-land*(1.-a);
    vec3 surface=dark ? c+canvas*(1.-c) : canvas;
    if(!dark){
        float peak=max(c.r,max(c.b,c.g));
        vec3 pigment=c/max(.001,peak);
        surface=mix(canvas,pigment*.78,smoothstep(.0,.56,peak));
        surface=mix(surface,vec3(1.),smoothstep(.76,1.3,peak)*.74);
    }
    vec3 finish=dark ? lime : vec3(.125);
    return mix(surface,finish+vec3(.04,.02,.08)*streak,enamel*a);
}

void main(){
    float u=progress;
    float beat=17.+20.*u;
    float t=.073+.24*u+.42*u*u;
    float span=mix(max(res.x*.78,res.y*.80),min(res.x*1.08,res.y*1.24),ease(.25,.72,u));
    vec2 uv=vec2(gl_FragCoord.x-res.x*.5,res.y-gl_FragCoord.y);
    float peak=mix(.345,.406,soft(.55,1.35,res.x/res.y));
    // po pripnuti platna pokracuje kamera stejnou rychlosti jako text
    float pinned=max(0.,scrollRange.x-scrollRange.y*(1.-u));
    float follow=pinned*(1.-ease(0.,.31,u))*(1.-soft(.42,.54,copyEnd));
    uv.y-=mix(peak*span+res.y*(copyEnd+.064-follow),res.y*.5,ease(.125,.57,u));
    vec3 color=glass(uv/span,t,beat);
    fragColor=vec4(color,1.);
}`;
