// Slide from high mount to a tight S-mount on their right arm.
//   ours: every pose. GrappleMap's S-mount (position 362, "s-mount w/ isolated arm") was the starting shape, with the far foot moved
//   from past their head to under the armpit, the near knee brought in to the ear, and the seat moved onto the shoulder.
// They lie with their head toward -x and their right side toward +z.
const {person}=require('../stick');
// p(to their right, from their shoulders toward their head, height), all in centimetres
const p=(a,b,c)=>[-b/100,c/100,a/100];
const them=({hand0,elbow0,hand1,elbow1,look})=>person({hip:p(0,-57,13),up:p(0,57,-2),right:[0,0,1],look:look||p(-4,15,8),hands:[hand0,hand1],elbows:[elbow0,elbow1],
  feet:[p(24,-112,9),p(-14,-114,9)],knees:[p(18,-87,90),p(-16,-87,90)],toes:[p(.1,-1,-.1),p(-.1,-1,-.1)]});
const back=[p(-4,-43,-10),p(4,-43,-10)];
const G=[
 // 1. high mount, one arm hugged
 [person({hip:p(0,-37,33),up:p(0,20,97),right:p(-1,0,0),chestUp:p(0,42,90),look:p(2,50,40),hands:[p(14,-3,56),p(-4,-4,50)],elbows:[p(-34,-10,50),p(40,-8,46)],
   feet:[p(-27,-50,7),p(29,-50,7)],knees:[p(-44,20,0),p(46,20,0)],toes:back}),
  them({hand0:p(2,-10,62),elbow0:p(20,-4,40),hand1:p(-13,4,42),elbow1:p(-60,40,24)})],
 // 2. hips slide over the hugged arm and the near knee goes around the outside of the shoulder
 [person({hip:p(13,-24,35),up:p(-10,28,92),right:p(-1,-.18,0),chestUp:p(-12,46,84),look:p(0,60,10),hands:[p(13,4,54),p(-5,4,48)],elbows:[p(-32,0,50),p(44,4,46)],
   feet:[p(-26,-48,7),p(43,-32,6)],knees:[p(-46,20,0),p(34,8,5)],toes:back}),
  them({hand0:p(4,2,61),elbow0:p(20,0,40),hand1:p(-9,12,44),elbow1:p(-55,46,28)})],
 // 3. near knee to the ear
 [person({hip:p(17,-15,35),up:p(-12,30,92),right:p(-.95,-.32,0),chestUp:p(-16,46,82),look:p(-4,55,10),hands:[p(13,15,53),p(-5,13,47)],elbows:[p(-30,2,48),p(44,12,46)],
   feet:[p(-27,-42,7),p(38,-16,6)],knees:[p(-30,10,10),p(19,24,6)],toes:back}),
  them({hand0:p(5,9,61),elbow0:p(22,4,40),hand1:p(-6,18,46),elbow1:p(-50,50,30)})],
 // 4. far foot steps in under the armpit
 [person({hip:p(19,-14,33),up:p(-14,31,91),right:p(-.87,-.48,0),chestUp:p(-20,48,80),look:p(-12,50,6),hands:[p(12,20,51),p(-5,16,45)],elbows:[p(-28,2,45),p(44,17,44)],
   feet:[p(-29,-15,9),p(36,-14,6)],knees:[p(-14,2,120),p(16,25,6)],toes:[p(-.5,.8,-.1),back[1]]}),
  them({hand0:p(5,13,60),elbow0:p(24,8,40),hand1:p(-5,20,46),elbow1:p(-46,50,30)})],
 // 5. sit on the shoulder and squeeze: heel to the ribs, knee to the ear, chest over the arm
 [person({hip:p(18,-12,23),up:p(-18,42,80),right:p(-.82,-.56,0),chestUp:p(-28,60,64),look:p(-20,50,-10),hands:[p(10,27,41),p(-5,21,38)],elbows:[p(-20,4,36),p(44,26,36)],
   feet:[p(-16,-12,8),p(31,-13,6)],knees:[p(10,26,120),p(9,26,6)],toes:[p(-.5,.8,-.1),back[1]]}),
  them({look:p(0,15,8),hand0:p(3,19,55),elbow0:p(28,12,38),hand1:p(-5,22,44),elbow1:p(-42,50,30)})]];
module.exports=()=>G;
module.exports.G=G;module.exports.p=p;module.exports.them=them;
