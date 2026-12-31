// Side control escape. Right hand blocks the near hip, left forearm frames the neck.
const frames = 'Le>T(-16,54,-9) Lh>T(14,55,-9) Rh>T(16,9,-12) P:Rh=Rt.25';
const bridge = 'Le>T(-12,54,-9) Lh>T(18,54,-8) Rh>T(19,9,-11) P:Rh=Rt.32';
const turned = 'Le>T(-12,54,-10) Lh>T(17,54,-8) Rh>T(14,12,-16) P:Rh=Rt.32';
module.exports={
 pin:0,
 rig:{
   loose:true,
   physics:.65,
   // Local flexion, twist and side bend in degrees, one pair per stop.
   spine:[
     [[0,0,0],[-3,0,0]],
     [[6,2,0],[-4,2,0]],
     [[-4,12,-6],[-5,3,0]],
     [[-5,9,-4],[-6,2,0]],
     [[-2,0,0],[-5,0,0]]
   ],
   // Inclusive stop numbers. The outside foot drives the escape.
   plants:[[0,'Rk',1,2],[0,'Lk',1,4],[1,'Rn',1,4],[1,'Ln',1,4]]
 },
 steps:[
  {pose:'210 190 180 1 185 173 184 172 262 194 262 194/170 168 163 -1 112 194 223 156 148 194 192 194',
   depth:'0 0 -5 0 47 0 22 -18 0.4/51 -90 0 0 26 39 96 96 0.6', grips:frames},
  {pose:'210 163 200 1 185 153 184 168 262 194 262 194/170 163 165 -1 112 194 223 156 148 194 192 194',
   depth:'4 0 -9 0 47 0 22 -18 0.4/51 -90 0 0 26 39 96 96 0.6', grips:bridge},
  // Turn toward the partner as the hips retreat. Keep the outside foot planted.
  {pose:'207 181 185 1 185 157 184 168 278 194 262 194/170 169 163 -1 112 194 223 156 148 194 192 194',
   depth:'-29 30 -38 0 47 0 -17 -18 0.3/51 -90 0 0 26 39 96 96 0.6', grips:turned},
  // Connect the near elbow to the end of the thigh before releasing the hip frame.
  {pose:'201 181 182 1 185 157 184 168 223 188 262 194/170 164 155 -1 112 194 223 156 148 194 192 194',
   depth:'-32 19 -37 0 47 0 20 -18 0.2/51 -90 0 0 26 39 96 96 0.6', grips:turned+' Rn>T(15,34,-17) Re=Rt.99'},
  // Pivot behind the shin before placing both feet on the hips. No extra stop.
  {pose:'~195 182 184 1 155 150 200 153 210 189 262 194/170 161 141 -1 113 178 226 144 148 194 192 194',
   depth:'-36 -13 -31 0 -7 -10 27 -18 0.4/52 -90 0 0 22 41 96 96 0.6', grips:'Rh>T(-23,28,-22) Rn>T(10,30,-20)'},
  {pose:'~183 182 184 1 155 150 204 153 183 177 248 185/170 157 123 -1 116 168 221 149 148 194 192 194',
   depth:'-38 -62 -24 0 -20 -10 21 -13 0.6/53 -90 0 0 16 35 96 96 0.6', grips:'Rh>T(-22,38,-22) Rn>T(-8,30,-22) Rk>T(-13,6,-25)'},
  {pose:'170 189 180 1 146 151 194 151 149 164 191 164/170 158 117 -1 134 148 206 148 148 194 192 194',
   depth:'-27 -90 0 0 -21 -21 43 43 0.8/53 -90 0 0 14 14 96 96 0.6', grips:'Rk>T(-14,6,-16) Lk>T(14,6,-16)'}],
 glow:['Lf-N Rh-W','Lf-N Rh-W Lk-mat','Lf-N Rh-W','Rs-C Rf=Rt Lf-N','Rk-W Lk-W']};
