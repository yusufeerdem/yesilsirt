// Saydam orman arka planı: karşı yamaca yukarıdan bakış; sırta kadar sık ladin ormanı, uzaklaştıkça küçülen ağaçlar.
// Derleme: gcc -O3 -march=native -ffast-math orman_doku.c -o /tmp/orman -lm
// Kullanım: /tmp/orman en boy yakın_ağaç_boyu uzak_ağaç_boyu sırt_sol sırt_sağ tohum > gri.pgm  (sırt: yüksekliğin oranı; gökyüzü 255)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
static unsigned s; static float R01(void){ s^=s<<13; s^=s>>17; s^=s<<5; return (s>>8)/16777216.f; }
static float hs(int x,int y){ unsigned h=x*374761393u+y*668265263u; h=(h^(h>>13))*1274126177u; return ((h^(h>>16))&0xffffff)/16777216.f; }
static float gur(float x,float y){ int a=floorf(x),b=floorf(y); float u=x-a,v=y-b; u=u*u*(3-2*u); v=v*v*(3-2*v);
  return (hs(a,b)*(1-u)+hs(a+1,b)*u)*(1-v)+(hs(a,b+1)*(1-u)+hs(a+1,b+1)*u)*v; }
static float*g; static int W,H;
static void cizgi(float x0,float y0,float x1,float y1,float k0,float k1,float t0,float t1){ int n=hypotf(x1-x0,y1-y0)/.8f+1;
  for(int q=0;q<=n;q++){ float u=q/(float)n,r=k0+(k1-k0)*u,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+.0f,t=t0+(t1-t0)*u; int R=ceilf(r);
    for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++) if(i*i+j*j<=r*r+.2f){ int a=x+i,b=y+j; if(a>=0&&b>=0&&a<W&&b<H) g[b*W+a]=t; } } }
typedef struct{float x,y,h,sis;}A; static int sira(const void*a,const void*b){ float d=((A*)a)->y-((A*)b)->y; return d<0?-1:d>0; }
static void ladin(A t){ // x,y: gövde dibi
  float w=t.h*(.215f+.08f*R01()),ton=.30f+.30f*R01()+.16f*(gur(t.x/(H*.16f),t.y/(H*.16f))-.5f),eg=(R01()-.5f)*t.h*.04f; int kat=t.h/(W*.0021f); if(kat<9)kat=9; if(kat>30)kat=30;
  #define TON(v) (fminf(1,(v))*(1-t.sis)+.60f*t.sis)
  for(int q=kat;q>=0;q--){ float u=q/(float)kat,yy=t.y-t.h*(1-u),xx=t.x+eg*(1-u),ww=w*powf(u,.82f)*(.78f+.44f*R01())+t.h*.004f; int m=5+u*6;
    float dip=1-.86f*powf(u,1.5f); // aşağı katlar komşuların gölgesinde kalır
    for(int j=0;j<m;j++){ float f=((j*2.f/(m-1)-1)+ (R01()-.5f)*.35f)*1.5f, dx=sinf(f)*ww, on=cosf(f), boy=.8f+.35f*R01();
      float x1=xx+dx*boy, y1=yy+ww*(.38f+.42f*on)*boy, isik=.5f-.5f*dx/(ww+.01f);
      float a=(ton*.42f+.05f)*dip, b=(ton+.40f*isik*isik+.10f*(R01()-.3f))*dip; float k=t.h*.0085f+.45f;
      cizgi(xx,yy,x1,y1,k*1.1f,k*.45f,TON(a),TON(b));
      if(t.h>W*.028f) for(int p=1;p<4;p++){ float o=p/4.f+.12f*R01(),px=xx+(x1-xx)*o,py=yy+(y1-yy)*o,l=ww*.24f*(1.2f-o); // sarkan sürgünler
        cizgi(px,py,px+dx*.12f+(R01()-.5f)*l,py+l,k*.6f,k*.3f,TON(a+(b-a)*o),TON((a+(b-a)*o)*.82f)); } } }
  cizgi(t.x+eg*1.05f,t.y-t.h*1.045f,t.x+eg,t.y-t.h*.95f,.5f,t.h*.006f+.5f,TON(ton*1.3f),TON(ton)); }
int main(int c,char**v){ int S=3; W=atoi(v[1])*S;H=atoi(v[2])*S; float yb=atof(v[3])*S,ub=atof(v[4])*S,sl=atof(v[5]),sr=atof(v[6]); s=atoi(v[7])*7919u+1;
  g=malloc(W*H*4); for(int i=0;i<W*H;i++)g[i]=2; static A a[40000];
  for(int kt=0;kt<2;kt++){ int n=0; // 0: arkadaki uzak sırt, 1: asıl yamaç
    #define SIRT(x) (kt? H*(sl+(sr-sl)*powf((x)/W,1.5f)-.055f*sinf((x)/W*5.2f+.4f)+.03f*(gur((x)/W*7,3)-.5f)) : H*(sr*.62f+.05f*sinf((x)/W*4+2.2f)+.03f*gur((x)/W*6,9)))
    for(float y=-H*.1f;y<H*1.16f;){ float d=fmaxf(0,fminf(1,(y/H-sl)/(1-sl))),h=kt?ub+(yb-ub)*powf(d,1.25f):ub*.62f, ad=h*.40f;
      for(float x=-h*.3f+R01()*ad;x<W+h*.3f;x+=ad*(.7f+.6f*R01())){ float xs=fmaxf(0,fminf(W,x)),yy=y+(R01()-.5f)*h*.3f; float r=SIRT(xs); if(yy<r+h*.35f) continue; if(!kt&&yy>r+H*.3f)continue;
        float uz=(yy-r)/(H*.55f); A t={x,yy,h*(.72f+.5f*R01()),kt?.34f*fmaxf(0,1-uz):.62f}; if(n<40000)a[n++]=t; }
      y+=h*.27f; }
    qsort(a,n,sizeof(A),sira);
    // Zemin: ağaç aralarında koyu gölge
    for(int x=0;x<W;x++){ int b=SIRT((float)x)+ub*.3f; if(b<0)b=0; for(int y=b;y<H&&(kt||y<b+H*.3f);y++) g[y*W+x]=kt?.10f+.2f*fmaxf(0,1-(y-b)/(H*.5f)):.42f; }
    for(int i=0;i<n;i++) ladin(a[i]); }
  printf("P5\n%d %d\n255\n",W/S,H/S);
  for(int y=0;y<H;y+=S)for(int x=0;x<W;x+=S){ float t=0; for(int q=0;q<S;q++)for(int w=0;w<S;w++)t+=fminf(1,g[(y+q)*W+x+w]); t/=S*S; putchar((int)(t*255)); } }
