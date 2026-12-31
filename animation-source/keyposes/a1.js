const {S,out}=require('./lib');
// ---- mount, on top. Their left arm is on my right side.
const M=S('b19:0',{sp:[[-6,0,0],[0,0,0]]}),low='184 162 142 -1 134 190 134 190 222 193 222 193',lowD='0 0 0 0 28 -28 26 -26 .9';
const pinned='P:Le<T(-45,42,3) P:Lh<T(-46,73,8) ';
const am=S(M,{me:low,meD:lowD,sp:[[-14,0,0],[0,0,0]],g:pinned+'Lh>T(-43,69,-4) Le>T(-15,74,-2) Rh~Lu.75'});
out('b52','Americana from mount',[am,S(am,{g:'+Re>T(-30,22,-4) +Rh>T(-37,50,6)'}),S(am,{g:'+Re>T(-28,26,-4) +Rh=Lf.84'}),
 S(am,{me:'186 162 138 -1 134 190 134 190 222 193 222 193',g:'P:Le<T(-43,28,-8) P:Lh<T(-50,54,8) Lh>T(-47,52,-4) Re>T(-27,12,-8) Rh=Lf.84'}),
 S(am,{me:'187 162 136 -1 134 190 134 190 222 193 222 193',g:'P:Le<T(-41,27,-18) P:Lh<T(-51,52,8) Lh>T(-48,50,-4) Re>T(-26,10,-16) Rh=Lf.84'})],
 ['Lh-Lf','Rf-Lu Lh-Lf','Rh=Lf Rf-Lu','Rh=Lf Lh-Lf','Rh=Lf Rf-Lu']);
// arm triangle: their right arm goes across, my right arm wraps the neck, my head sits on their right side
const at=S(M,{me:'184 162 146 -1 134 190 134 190 222 193 222 193',meD:'4 0 0 4 28 -28 26 -26 .9',sp:[[-14,4,0],[0,0,0]],g:'P:Re<T(4,58,-22) P:Rh<T(-24,70,-12) Lh~Ru.8 Rh>T(-14,74,8)'});
const wrap='P:Re<T(4,60,-20) P:Rh<T(-22,74,-8) Re>T(-19,62,2) Rh>T(6,64,11) ';
out('b53','Arm triangle',[at,S(at,{me:'185 163 154 -1 134 190 134 190 222 193 222 193',g:wrap+'Lh>T(30,66,4)'}),
 S(at,{me:'185 163 158 -1 134 190 134 190 222 193 222 193',g:wrap+'Lh=Rf.98'}),
 S(at,{me:'176 172 176 -1 135 192 150 190 150 194 204 194',meD:'34 -62 0 0 20 -8 84 92 .6',sp:[[-12,0,0],[0,0,0]],g:wrap+'Lh=Rf.98'}),
 S(at,{me:'172 180 178 -1 135 192 150 190 150 194 200 194',meD:'44 -72 0 0 20 -8 110 112 .5',sp:[[-10,0,0],[0,0,0]],g:wrap+'Lh=Rf.98'})],
 ['Lh-Ru','Rf-N','Rf-N Lh=Rh','Rf-N Lh=Rh','Rf-N C-C']);
// ezekiel: left arm behind the head, right fist across the throat
const ez=S(M,{me:'184 163 154 -1 134 190 134 190 222 193 222 193',meD:'0 0 0 0 28 -28 26 -26 .9',sp:[[-16,0,0],[0,0,0]],g:'Le>T(20,66,4) Lh>T(-10,66,11) Rh>T(-32,72,6)'});
out('b55','Ezekiel choke',[ez,S(ez,{g:'+Rh=Lf.7 +Re>T(-30,52,-8)'}),S(ez,{g:'Le>T(20,66,4) Lh>T(-10,66,11) Re>T(-26,48,-20) Rh>T(2,60,-12)'}),
 S(ez,{g:'Le>T(20,66,4) Lh>T(-12,66,11) Re>T(-24,52,-22) Rh>T(6,60,-9)'}),S(ez,{me:'184 164 160 -1 134 190 134 190 222 193 222 193',g:'Le>T(20,64,4) Lh>T(-13,64,11) Re>T(-22,54,-20) Rh>T(7,60,-8)'})],
 ['Lf-H','Lf-H Rh=Lf','Rf-N Lf-H','Rf-N','Rf-N C-H']);
// technical mount: they turn onto their left side (facing -z). My right knee goes behind the head side.
