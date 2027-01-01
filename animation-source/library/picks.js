// Which library items we use. n: one position. t: transitions in order, a minus sign plays one backwards.
// you:1 makes the other person you. at: where the five steps fall, from 0 at the start to 1 at the end, when evenly spaced doesn't fit. v: camera turn and height.
// made: poses we wrote ourselves in made/<name>.js, sometimes carried on by library frames. k: the frame each step stops at.
// cut: keep only these library frames. grip: puts your hands on the grip when the library leaves them open, see grips() in import.js. stay: two touching limbs, yours first, that keep the same side between these frames. Names are the ones in GrappleMap.txt.
const top=n=>({n}),bot=n=>({n,you:1});
const stills={
 // the two main half guards: crossface and underhook on top, up on the elbow with a deep underhook on the bottom
 halftop:{...top(156),v:[1.9,.7]},halfbot:{...bot(551),v:[3.6,.55]},
 stand:top(94),russian:top(92),collar:top(407),underhook:bot(474),overunder:top(54),doubleunder:{...bot(80),close:.1,grip:{L:'high',R:'high'}},whizzer:top(78),wrist:{...top(94),grip:{R:'L',L:'R'}},colsleeve:{...top(94),close:.26,grip:{R:'collarL',L:'R'}},bodylock:{...bot(80),close:.14,grip:{L:'lock',R:'lock'}},legup:top(442),
 chinstrap:top(445),highelbow:bot(69),
 postureg:top(265),combat:top(7),headq:top(171),legdrag:top(40),overunderpass:top(187),crosshalf:top(460),smashhalf:top(290),tqmount:top(201),
 lowmount:top(538),techmount:top(255),standback:top(85),truck:top(269),turtseat:top(167),crucifix:top(367),
 overhookg:bot(476),highguard:bot(264),rubber:bot(107),
 spider:bot(402),dlr:bot(21),rdlr:bot(46),butterfly:{...bot(170),v:[1.05,.4]},slx:bot(114),xguard:bot(299),situp:bot(404),shinshin:bot(435),latesave:bot(358),
 kshield:bot(589),underhalf:bot(129),deephalf:bot(177),lockdown:bot(246),quarter:bot(463),halfbutterfly:top(545),
 flatback:bot(527),waistcaught:bot(85),
 ashi:top(181),saddle:bot(217),fifty:bot(598),legcaught:bot(313)};
const T=(...t)=>({t}),B=(...t)=>({t,you:1}),at=(...s)=>m=>({...m,s});
const moves={
 // standing
 b23:at(0,.13,.36,.5,1)(B(2006,2008,1695)),b25:{made:'b25',k:[0,1,2,4,6]},
 b26:at(0,.16,.31,.44,1)({...T(937,1038),grip:{R:'L',L:'R'}}),b27:T(1463,1590,1597,1591),b28:at(0,.13,.35,.75,1)({...T(945,946),cut:[1]}),b29:at(0,.4,.55,.75,1)(T(1463,1293)),b30:at(0,.1,.22,.33,1)({...B(669,1751),close:.14,grip:{L:'lock',R:'lock'}}),b87:at(0,.12,.33,.56,1)({...B(1622,1623),cut:[1]}),b88:at(0,.35,.5,.6,1)(B(2020,1595)),b89:B(2015,2017,1964),
 b90:at(0,.25,.5,.62,1)(T(1142,1144,1143)),b91:B(1562,1849),b92:at(0,.22,.3,.47,1)(T(935)),b93:at(0,.25,.33,.42,1)(T(1140)),b97:at(0,.25,.36,.62,1)({...T(1579,1604,1601),grip:{L:'R'}}),b99:B(1596),
 // the same three leg attacks shot from open space, with no grip (TIEUP.open in setups.js)
 b23o:at(0,.333,.5,.606,1)(T(1048,1579,1602,1695)),b26o:at(0,.085,.2,.43,1)(T(1745,1748,-1739,1038)),b97o:at(0,.41,.5,.69,1)(T(1048,1579,1604,1601)),
 // front headlock
 b31:T(1016,1018),b32:T(1127,1262),b33:T(1386,1376,-1148),
 // passing and top guard
 b34:T(1869,1435),b35:B(673),b36:T(1871,1073,967),b37:T(1060,1886),b38:T(1215),b39:B(1585,1555),b103:T(681,1864,967),b105:T(1146),b106:T(1092,795),b107:T(1315),
 b108:T(1256,1255,951,1257),b109:T(1868,1890,1433),b112:at(0,.5,.8,.92,1)(T(1461,1484)),b200:B(1485,1486,1489),b199:T(711,712),
 // top half. b15: crossface only, pummel in the underhook, flatten, free the knee, side control
 b15:{...at(0,.261,.384,.655,1)(T(-1907,-1134,1462)),cut:[0,12],v:[.6,.85],stay:{'Rf/Lu':[6,12]}},
 b114:T(1111,951,1257),b116:T(1724,620),b117:T(1396),
 // side control, knee on belly, mount. b208: bridged forward, then back up. b209: tight S-mount, posed by us. b210: an elbow slips back in
 b208:at(0,.17,.33,.5,1)(B(929,719)),b209:{made:'b209',k:[0,1,2,3,4],v:[4.15,.5]},b210:T(794),
 b44:T(700),b45:T(860,1128,638),b46:T(1781,839),b47:T(621),b121:B(836,-836),b122:T(1372,1373,-1148),b48:T(1059),b53:T(1296,1297,-836),b54:B(633,634,635,1833),b130:B(720),
 // back and turtle
 b57:B(-650,648,649,826),b58:T(1736),b207:{made:'b207',k:[0,1,3,5,6],v:[-.45,.45]},b59:at(0,.55,.78,.9,1)(B(805,806)),b61:T(887),b139:B(1336,1334),b142:B(638,635,1833),
 // closed guard
 b8:{made:'b8',k:[0,1,2,3,7]},b62:at(0,.4,.6,.78,1)(B(1451,1455,703)),b63:at(0,.75,.85,.93,1)(B(698)),b65:B(1024,1028,889,898),b66:T(1444),b68:B(690,691),
 // open guard and legs
 b71:T(771,778),b72:B(1549,1468),b74:B(990),b149:B(2043),b150:B(1118,1119,1860),b151:B(1162,1164,1666),b152:B(939),b153:B(1446,1204,1102),b158:B(1550,2066,1572,1574),b160:B(902,889,898),
 b184:B(927),b182:B(1193,1390),b203:B(717),b204:T(1544),b205:B(1284,931),
 // bottom half
 b6:B(1951,1952,1953,1954,665,1913),b75:B(1116,1183),b76:T(746,745),b78:B(1277,990),b161:B(1954,665,1913),b162:T(1098,2063),b163:T(817,763,1839),b164:B(658,730,728,731),
 // escapes
 b3:{made:'b3',k:[0,2.7,4.6,5.6,12]},b172:T(863,994),b173:T(623,655),b174:B(794),b5:B(1075,1079,1702),b80:B(866,1703),b168:B(1391,1392),b169:at(0,.2,.32,.55,1)(B(1767,1768)),b170:B(622,1977),b171:B(991,1387),b195:T(764),b81:B(1761,673),
 b84:at(0,.22,.35,.6,1)(T(774,1398,1399)),b85:T(1569),b86:B(1499,2056,1047),b178:T(1928,1962,1964)};
module.exports={stills,moves};
