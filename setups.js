// Ties, grips and versions of each position, plus how each position works. Owned by the site.
// @id | position | name | what it is
//   why, bad, feel: text      how: steps split by " / "      key: name | detail
//   they: their reaction | your answer      open: card id or - | name | how | when it's there | where it lands (last two for the Tree)
//   go: another tie or a position | when to switch
window.SETUPS=(t=>{const o={};let m;for(const l of t.trim().split('\n')){const a=l.split(' | ');if(l[0]==='@'){o[a[0].slice(1)]=m={p:a[1],n:a[2],is:a[3],key:[],they:[],open:[],go:[]};continue}
  const [k,...r]=a;if(k==='how')m.how=r[0].split(' / ');else if(m[k])m[k].push(r);else m[k]=r[0]}return o})(`
@russian | stand | Russian tie | Both of your hands control one of their arms, with your chest tight to their shoulder. Also called a two-on-one.
why | Two arms beat one. With that arm stuck to your chest, they can't hand fight on that side, and their near leg and back are both close to you.
how | Catch their wrist with the hand on the same side / Reach your other hand across and high up the inside of that arm, near the armpit / Pull the arm tight to your chest / Step to the outside so you face their shoulder, not their chest
key | High on the arm | Your top hand goes right up by the armpit. Down at the elbow, they can bend the arm and pull it out.
key | Wrist to your hip | Hold the wrist low, against your body. A wrist out in front of you is easy to pull free.
key | Lean on the shoulder | Rest your head and shoulder weight on theirs, so they have to stand bent over and heavy on that leg.
key | Stay outside | Keep your hips beside theirs. If you end up square, they can use their other arm again.
bad | Standing straight in front of them and pulling with your arms. It's tiring, and they can shoot on you.
feel | They lean and take small steps to stay up, and you aren't squeezing hard.
they | They turn to square up | Keep walking to the outside, or let the turn bring the near leg to you
they | They yank the arm back | Follow the pull and go in on the leg
they | Their free hand grabs your head | Lower your level and circle behind that arm
open | b23 | Single leg | Their weight is on the near leg. Drop the wrist hand to the knee and keep your head tight. | Their weight is on the near leg
open | b28 | Arm drag to the back | Pull the arm past your hip and step behind them. | Their arm is straight and pulled forward
open | b27 | Snap down | When they bend over to fight it, pull them the rest of the way. | They bend over to fight it
open | - | Outside trip | Put your foot behind their near heel and drive your shoulder through theirs. | They stand up tall | side-top
open | b88 | Fireman's carry | Pull the arm over your neck and drop under it. | They square their feet to pull away
go | underhook | They pull the wrist free. Swim your top arm under and stay on that side.
go | standback | The arm goes past you and their back is open.
@collar | stand | Collar tie | One hand cups the back of their head, with your forearm along their collarbone.
why | Where the head goes, the body goes. You can feel and steer their balance through the neck, and your forearm keeps distance.
how | Reach with your hand to the back of their head, not the neck / Drop your elbow so the forearm rests on their collarbone / Control their biceps or wrist with your other hand / Pull their weight forward onto their toes
key | Elbow down | A low elbow blocks them from getting under your arm. A high elbow gives them the duck under.
key | Top of the head | Cup high on the back of the head, where the lever is longer.
key | Heavy hand | Hang the weight of your arm on them. Make them hold you up.
key | Other hand works | Keep it on their biceps, or they get their own tie and nobody is winning.
bad | Pulling with a straight arm. Your elbow floats and they duck right under it.
feel | Their forehead points at the mat and they keep trying to look up.
they | They stand up tall | Go under with a level change
they | They push into you | Step back and snap them down
they | They get the same tie on you | Take the inside with your other hand and look for an underhook
open | b27 | Snap down | Pull as they step or push toward you. | They push or step into you
open | b23 | Single leg | Push the head one way and take the leg on the other side. | Their head goes to one side
open | b26 | Double leg | Pull down, and change levels when they pop their head up. | They pull their head up
open | b87 | Ankle pick | Pull the head over the front foot and take the heel. | Their front foot is flat and heavy
open | b89 | Duck under | Pop the elbow up and put your head through. | Their elbow lifts
go | underhook | Their elbow lifts to fight your tie.
go | russian | They reach up to pull your hand off. Take that arm.
go | head | Their head drops below your chest.
@underhook | stand | Underhook | Your arm goes under theirs, with your hand high on their back or shoulder.
why | It puts you underneath and beside them. Your shoulder lifts theirs, and their hips and back are open on that side.
how | Swim your hand under their arm, palm up / Reach up to the shoulder blade / Put your head against the side of theirs / Control their other wrist or biceps
key | Lift the shoulder | Drive your shoulder up into their armpit. A lazy underhook hangs there and gets countered.
key | Head position | Your forehead or temple on their jaw. The person with the better head position usually wins the tie.
key | Stand at an angle | Step your near foot beside theirs. Chest to chest, they can lock up on you.
key | Other hand busy | Hold the far wrist so they can't get an underhook too.
bad | Reaching for the back with your head down. They wrap a guillotine or sprawl on you.
feel | Their elbow is up by their ear and their feet are too close together.
they | They clamp a whizzer | Keep your head up, circle to their back and don't let the arm straighten
they | They back away | Follow and take the near leg
open | b30 | Body lock | Bring your hands together behind their back and step in. | Their hips are close to yours
open | b23 | Single leg | Drop from the shoulder to the near knee. | They back away
open | - | Step behind | Throw their elbow up and walk around to the back. | Their elbow is up high | back-top
open | b99 | Knee tap | Walk them back and block the far knee. | They step back from you
open | b91 | Inside trip | Hook the near leg and drive through. | Their feet are wide
go | doubleunder | Their other arm is loose.
go | overunder | They get an underhook of their own.
go | standback | They lean away and you can step behind.
@overunder | stand | Over-under | Each of you has one underhook and one overhook, chest to chest.
why | It's an even tie, so the small things decide it: whose head is higher, whose hips are lower, and who moves first.
how | Win one underhook / Wrap over their other arm and pinch it tight / Put your head on the underhook side / Get your hips closer and lower than theirs
key | Pinch the overhook | Squeeze your elbow to your ribs, so their underhook can't lift.
key | Hips lower | Bend your knees until your belt is under theirs.
key | Walk them | Small steps in a circle. Attack as a foot lands, not while both are planted.
bad | Leaning on them with your hips far away. They can turn and throw you, or drop to your legs.
feel | They're reacting to your steps and not taking their own.
they | They pull their underhook deeper | Tighten your overhook and turn the hips away
they | They drop to a single leg | Sprawl and use the overhook as a whizzer
open | b30 | Body lock | Swim the overhook under, and lock your hands. | You win the second underhook
open | - | Inside trip | Hook their far heel from the inside and drive your chest through them. | Their feet are wide | guard-top
open | b92 | Hip throw | Turn your hips under on the underhook side. | They push into you
go | doubleunder | Their arm relaxes and you can swim your overhook under.
go | whizzer | They drop to your leg and leave the arm in.
@doubleunder | stand | Double underhooks | Both of your arms are under theirs, with your hands locked behind their back.
why | They have no way to push your hips back. You hold their center, so where your hips go, they go.
how | Win the first underhook / Swim the other hand under as they defend it / Lock your hands low on the back / Pull their hips to yours and put your ear on their chest
key | Lock low | Near the belt line. High on the back, they can bend away and step out.
key | Pull in, push up top | Bring the hips to you and press forward with your head. That folds them backward.
key | Bent knees | Lift with your legs. Your back only holds the shape.
bad | Lifting straight up with locked legs. They sink their hips and you've used your strength.
feel | They're on their toes or leaning back.
they | They push your face or hips | Step in closer and drive before the frame is set
they | They wrap over both of your arms | Turn the corner to the side, not straight back
open | b30 | Body lock takedown | Step beside a leg and drive across it. | Their hips come to yours
go | overunder | They swim one arm back inside.
go | standback | They turn away to break your lock.
go | bodylock | You lock your hands low behind their back.
@whizzer | stand | Whizzer | A tight overhook over their underhook, used to stop a takedown and turn them away.
why | Your arm over the top turns their shoulder down. That points their hips away from you and takes the drive out of a shot.
how | Wrap over their arm above the elbow / Clamp your elbow to your ribs / Turn your hip into them / Put your other hand on their head or far arm
key | Above the elbow | Deep and high on the arm. Around the forearm, they slide right out.
key | Hip in | Your hip does the blocking. Without it, a whizzer is only a hug.
key | Lean on it | Put your weight through the shoulder until their head goes down.
bad | Holding the whizzer and standing still. It buys you a second or two, and then you have to use it.
feel | Their shoulder is lower than yours and they can't look up.
they | They keep driving | Sprawl and get your legs back
they | They pull the arm out | Go to the front headlock
open | b24 | Sprawl | Kick your legs back while the overhook holds them down. | They keep driving for your legs
open | b32 | Go-behind | Push the head down and circle to the far side. | Their head drops
open | b90 | Outside reap | Turn the corner and reap the near leg. | They stand up out of the shot
go | overunder | You get an underhook on the other side.
go | head | Their arm slips out and their head is down.
@wrist | stand | Wrist control | You hold one or both wrists before any other tie is made.
why | Every takedown starts with their hands or yours. If theirs are busy, you get to go first.
how | Meet their hand as it reaches / Grip at the wrist, thumb on top / Pull it slightly down and across / Step to the angle you made
key | Grab the bone | Hold right at the wrist joint. Higher on the arm slips.
key | Move it, don't squeeze it | Drag the hand somewhere useless, like across their body. Holding it in the middle does nothing.
key | Inside is better | Hands on the inside of theirs can reach the chest, head and legs. Hands on the outside have to go around.
bad | Holding both wrists and waiting. You can't attack with full hands either.
feel | They keep breaking your grip and aren't attacking.
they | They pull the hand back | Shoot as it goes, because nothing is between you and the legs
they | They circle the wrist out | Take the other wrist, or go to a Russian tie
open | b28 | Arm drag | Pull the wrist across and cup the triceps. | They reach with a straight arm
open | b25 | Grip break | Use it when they're the one holding you. | They grab you first
open | b26 | Double leg | Throw both hands up or apart and change levels. | Both of their hands go up or wide
go | russian | Your second hand fits high on the same arm.
go | collar | Their hand is down and the path to the head is open.
go | underhook | You pull the wrist wide and can step inside it.
@colsleeve | stand | Collar and sleeve | In the gi, one hand holds the collar and the other holds the sleeve on the opposite side.
why | The collar steers the upper body and the sleeve takes away the hand they'd use to stop you.
how | Take the sleeve first, near the wrist or elbow / Grip the collar at chest height, thumb inside / Keep the collar elbow bent and heavy / Pull them into steps before you attack
key | Sleeve first | It's the hand that blocks everything else.
key | Collar forearm in | Your forearm on their chest is a frame. It stops them from closing the distance.
key | Pull on the step | Pull when a foot is in the air, so there's nothing to resist with.
bad | Stiff, straight arms. You can't attack, and they can break the grip easily.
feel | Their steps follow your hands.
they | They strip the sleeve | Attack right as both of their hands are busy
they | They grab the same grips | Break one of theirs before you attack
open | b29 | Guard pull | Foot on the hip, sit close and pull them down with you. | You want to play from the bottom
open | b27 | Snap down | Pull the collar to the mat as you step back. | They step toward you
open | b23 | Single leg | Lift the collar hand to raise them, and then drop. | They stand up straight
open | b94 | Foot sweep | Move them sideways and sweep as the foot lands. | They step sideways
open | b95 | Circle throw | Foot on the belly and sit under them. | They push hard into you
open | b98 | Collar drag | Step aside and pull the collar down. | Their weight is on their toes
go | russian | They straighten the sleeve arm.
go | head | Your snap brings their head down.
go | colsleeveg | You sit to guard and keep the same grips.
@chinstrap | head | Chin strap and arm | One hand cups the chin and the other controls their arm behind the elbow.
why | Their head can't lift, and one of their arms can't post. That's both of the things they need to stand up.
how | Put your chest on the back of their head / Cup the chin with one hand / Hook behind the opposite elbow with the other / Get up on your toes with your hips low
key | Chest over the head | Your weight goes on the back of the head and upper back, not on your arms.
key | Elbows in | Loose elbows let them pop their head out.
key | Keep them moving | Drag them a step at a time, so they can't set their base.
bad | Kneeling with your weight back. They drive into you or stand up.
feel | They have to push hard with both hands just to look up.
they | They pull your hand off the chin | Go behind while their hands are busy
they | They shoot the other leg | Sprawl and flatten them
open | b32 | Go-behind | Block the near arm and circle that way. | They stay on their knees
open | b31 | Guillotine | Slide the chin hand under the neck. | Their chin lifts
open | b33 | D'Arce choke | Send your arm under the near armpit and past the neck. | Their near arm is caught beside the head
open | b100 | Anaconda | Go neck first, then out by the armpit. | They reach an arm forward
go | highelbow | They lift their chin and your wrist fits under it.
go | turtseat | They cover up and stop fighting for your legs.
@highelbow | head | High elbow guillotine | A guillotine where your choking elbow points up beside their shoulder.
why | Lifting the elbow brings the forearm up into the side of the neck, so it chokes with very little squeezing.
how | Slide your wrist under the neck, blade of the hand up / Bring your other hand over their shoulder / Hold your own wrist or hand / Lift the choking elbow and lean to that side
key | Shoulder over the head | Your chest covers the back of their head, so it can't slide out.
key | Elbow up, not back | Pulling back cranks the neck. Lifting closes it.
key | Hip on their shoulder | On your back, use your legs or hip to stop them from passing.
bad | Falling back before the grip is set. You lose the choke and end up on the bottom.
feel | Their neck is tight before you squeeze.
they | They jump to the other side | Hold the head and come up on top
they | They hand fight the choking wrist | Pinch your elbow in and close your guard
open | b31 | Front headlock guillotine | Finish standing, kneeling or in guard. | They try to pull their head out
open | b101 | Finish it from your side | Elbow over the shoulder, chest on the head. | They try to stand up
go | chinstrap | They win the hand fight and the neck is gone.
go | guard-bot | You sit back and close your legs around them.
@postureg | guard-top | Kneeling posture | Your base inside their closed guard: one hand on the chest or belt line and the other at the hip, back straight.
why | Almost every attack from closed guard needs you bent over. Straight up, they have to come to you.
how | Knees wide, toes active / Hands on the belt line, elbows inside their thighs / Hips forward and head up / Look over their head, not at your hands
key | Elbows inside | An elbow past their thigh is an armbar or triangle.
key | Both arms the same | Both in or both out. One in and one out is a triangle.
key | Hips forward | Your spine is straight because your hips are under you, not because you're leaning back.
bad | Putting a hand on the mat beside them. That's a kimura or a hip bump.
feel | They have to sit up to reach your collar.
they | They pull your head down | Hands to the hips, bring your knees under you, and rise again
they | They open and climb | Stand up or slide a knee to the middle
open | b34 | Kneeling guard break | Knee behind the tailbone, sit back. | Their ankles are loose
open | b12 | Standing guard break | Pin a wrist and stand on that side. | Their guard is locked tight
go | headq | The guard opens and one of their legs is between yours.
go | open-top | You stand up and step back.
go | combat | You open the guard and stay on your knees.
@headq | open-top | Headquarters | You're standing low, with one of their legs between yours and your knee pinning it.
why | It's a rest stop for passing. One of their legs is trapped, and you can go to either side.
how | Step one foot between their legs / Sit your weight back slightly over their shin / Pin that shin with your knee and calf / Hold the other knee or ankle with your hand
key | Sit on the shin | Your weight on their shin keeps the hook from lifting you.
key | Hands below the knee | Control the free leg low so they can't make guard with it.
key | Wait for the reaction | Push one way, and pass the way they push back.
bad | Standing tall. They get under you, and it's easy to sweep.
feel | You can stay there and breathe, and they're working to move.
they | They push you back with the free leg | Leg drag it across
they | They lift the hook | Drop into the knee slice
open | b13 | Knee slice | Slide the inside knee across the thigh. | Their bottom leg is flat
open | b39 | Leg drag | Pull the free leg across your body. | Their free leg points across you
open | b14 | Toreando | Back out and throw both legs to one side. | They put both feet up
open | b108 | Long step pass | Step around the back when the front is blocked. | They frame on your knee slice
go | legdrag | Their free leg crosses in front of you.
go | overunderpass | They keep both knees bent and close to you.
go | crosshalf | They catch your leg in half guard.
@legdrag | open-top | Leg drag position | Both of their legs point to one side and your hip pins the top one.
why | Their hips face away from you, so there's no guard left. If they turn away more, they give you the back.
how | Pull the leg across to your far hip / Step your inside knee behind their thighs / Glue your hip to the back of their leg / Reach for the far shoulder or collar
key | Hip on the hamstring | Your hip holds the leg in place, so your hands are free.
key | Knee tight to the seat | It blocks the hip from turning back.
key | Low chest | Drop your chest before you pass. Upright, they can push you off.
bad | Holding the leg with your hands only. They pull the knee back in front.
feel | Their belly button points away from you.
they | They turn to face you | Drive your shoulder in and flatten them
they | They turn away | Follow to the back
open | b39 | Leg drag pass | Settle your chest and slide up. | Their hips are turned away
open | b45 | Back take | Seatbelt first when they turn away. | They turn to their knees
go | crosschest | They turn back toward you and you flatten them.
go | seatbeltb | They keep turning away.
@overunderpass | open-top | Over-under pass | One arm goes under a leg and the other goes over the other leg, with your shoulder on their hip.
why | Your weight is on their hips, so they can't move them. Without hip movement there's no guard.
how | Scoop one arm under a leg / Wrap the other arm over the far leg / Drop your shoulder onto the hip or belly / Walk your feet toward the side of the leg you're holding down
key | Head tight | Your head goes on the hip on the over side, so they can't push it.
key | Weight on toes | Sprawl your legs back and drive in. On your knees, there isn't enough pressure.
key | Beware the triangle | Keep the under arm deep, or your head and one arm are in a triangle.
bad | Reaching with your chest high. They get their hips free.
feel | They're holding your head and can't shrimp.
they | They push your head down | Circle to the side they're pushing toward
they | They lift the under leg | Go to double unders and stack
open | b36 | Stack pass | Bring the second arm under when they lift. | The leg on your shoulder is light
open | b37 | Body lock pass | Lock around the waist if they sit up. | They sit up into you
open | b106 | Finish the pass | Walk toward the leg on your shoulder. | Their hips are pinned under your chest
go | crosschest | You get past the leg.
go | crosshalf | They trap your leg on the way.
@crosshalf | half-top | Crossface and underhook | From top half guard, one arm turns their head away and the other is under the far arm.
why | It flattens them. On their back, the leg they hold is the only thing they have left.
how | Drive your shoulder under their chin / Win the far underhook / Lock your hands or grab the far shoulder / Sprawl your hips and flatten them
key | Shoulder, not forearm | Shoulder pressure turns the head. The forearm only annoys them.
key | Ear to the mat | Your head goes on the underhook side, low, so they can't lift your arm.
key | Hips heavy | Sit your free hip toward the mat to pin their legs together.
bad | Pulling on your trapped foot before they're flat.
feel | Both of their shoulders touch the mat, and they look away from you.
they | They get a knee shield in | Stop and smash the knees together
they | They dig for the underhook | Whizzer it and lean them flat again
open | b15 | Crossface pass | Free the knee, then the foot. | They are flat under you
open | b41 | Knee shield smash | Use it if their top knee is in the way. | They bring a knee shield in
open | b115 | Hip switch pass | Turn your hips and peel the leg off. | They won't let go of your foot
open | b117 | D'Arce | Shoot under the arm and past the neck. | They turn in for the underhook
go | crosschest | Your foot comes free.
go | lowmount | Your knee slides through to the far side first.
go | tqmount | Your knee gets through and only the foot is stuck.
@hipblock | side-top | Hip block side control | One arm is under the head, and your other forearm is on the mat against their near hip.
why | Getting guard back starts with the near knee. Your forearm is in the only place that knee can go.
how | Start in crossface side control / Pull your far arm back / Put the forearm on the mat, tight to the near hip / Bring your knees up close behind it
key | Elbow on the mat | Weight on your elbow makes it a wall. A hand by itself gets pushed away.
key | Knee behind the elbow | Your knee backs it up. When you move the arm, the knee is still there.
key | Crossface even harder | You gave up the far arm, so the shoulder on the jaw has to do more of the work.
bad | Resting your chest up high with the elbow floating. They get the underhook and come up.
feel | They shrimp and their knee bumps into your arm.
they | They frame with the far arm | Take the underhook and go back to crossface
they | They turn away to their knees | Follow and take the back
open | b17 | Go to mount | Push the hip flat and slide your knee over. | Their near elbow lifts
open | b44 | Knee on belly | Pop up off the blocking hand. | They push up on you
open | b18 | Americana | The near arm is right in front of you. | Their near hand comes up by the head
go | crosschest | They use the far arm to turn or frame.
go | kob | Both of their hands go to your neck.
go | revkesa | Their knees come up to build guard.
go | northsouth | They turn in toward you.
go | lowmount | Their near elbow lifts and the hip is flat.
@kuzure | side-top | Modified scarf hold | You sit beside them facing their head, with one arm under the far armpit and their near arm pulled across your belly.
why | You get the wide base of the scarf hold, but your arm blocks the far shoulder, so they can't turn into you or reach your back.
how | Pull their near arm across your belly and hold it under your armpit / Sit your hip tight against their ribs, front thigh under their elbow / Send your other arm under the far armpit, hand on the mat / Post your back leg wide
key | Their arm stays on your belly | Hold it above the elbow and squeeze your armpit shut. That arm is the whole pin.
key | Hand on the mat | The hand under the far armpit is also your post when they bridge.
key | Ribs on ribs | Lean your side on their chest. Sitting up straight makes it light.
bad | Letting the elbow slip below your belt. They pull it out and turn in.
feel | They bridge, and it only moves your legs.
they | They bridge toward your back | Post your hand wide and sit heavier
they | They turn away | Follow with your chest and look for the back
open | - | Straight armlock | Straighten the trapped arm over your thigh. | The trapped arm straightens | tap
open | b45 | Take the back | Follow them as they turn. | They turn away from you
go | kesa | They lift their head off the mat.
go | crosschest | They start pulling the near arm out.
go | seatbeltb | They turn away from you.
@kesa | side-top | Scarf hold | You sit beside them, facing their head, with your arm around it and their near arm under your armpit. Also called kesa gatame.
why | You hold their head and one arm off the mat, so they can't bridge or turn with any power.
how | Wrap around the head / Pull the near arm across your belly and clamp it under your armpit / Sit your hip against their ribs / Slide your front thigh under their elbow / Post your back leg wide behind you
key | Thigh under the elbow | Your front thigh lifts their elbow off the mat. With nothing to push on, they can't frame or get to their side.
key | Pull up on the arm | A lifted arm lifts the shoulder. Pull it tight across your belly and squeeze your armpit shut.
key | Hip under the shoulder | Slide in until your hip touches their armpit.
key | Head low | Keep your head down by theirs, or they can wrap a leg over it.
bad | Letting their elbow drop to the mat in front of your thigh. That gives them a post to turn and pull the arm out.
feel | Your weight is on their ribs and they breathe in small sips.
they | They bridge toward your back | Widen your legs and lean toward their head
they | They pull the arm out | Switch back to chest-to-chest side control
open | - | Head and arm choke | Push the arm across their neck and drop your head beside it. | They try to push your face away | tap
open | - | Straight armlock | Straighten the trapped arm over your thigh. | The trapped arm straightens | tap
open | b17 | Go to mount | When they push you, slide your knee over. | They push you toward their legs
go | kuzure | They bridge you toward your back.
go | crosschest | The near arm is slipping out.
go | northsouth | They push your head or turn away.
@revkesa | side-top | Reverse scarf hold | You face their legs, hip against their ribs, with the near arm trapped behind you.
why | You can see and control their legs, so it's the safest way to step to mount.
how | Turn your hips toward their legs / Slide your hip up into their armpit / Trap the near elbow under your arm / Hold the far knee or pants
key | Elbow stays up | Their near elbow has to be above your hip, or they'll frame it out.
key | Back on the chest | Lean your ribs on theirs. Contact keeps them from sitting up.
key | Legs in a stride | Front leg bent, back leg long. That stops the roll.
bad | Leaning too far toward their legs. They come up behind you.
feel | They can't bring the near knee and elbow together.
they | They turn toward your back | Switch your hips back to face them
they | They lift their knees | Push both knees down and step over
open | b17 | Knee slide to mount | Hold the knees down and step through. | Their knees are flat
open | b52 | Americana | The trapped arm is often already bent. | Their near arm is bent
go | crosschest | They turn toward your back.
go | kob | They flatten their legs to stop the step.
go | lowmount | Their knees go down and you can step over.
@northsouth | side-top | North-south | You are head to head with them, chest on chest.
why | Their hips are far away from you, so they can't make guard, and both of their arms are under your chest.
how | Walk around their head from side control / Keep your chest down the whole way / Arms outside or under theirs / Hips low, legs spread behind you
key | Chest on the sternum | Too high and they can sit you over. Too low and your belly is by their arms.
key | Elbows close to their ears | It stops them from turning to their knees.
key | Move with your toes | Walk around them like the hands of a clock.
bad | Rising up on your hands as you circle. They turn under you.
feel | They push at your hips and nothing moves.
they | They bridge | Lower your hips and slide back to side control
they | They turn to their knees | Take the front headlock
open | b47 | North-south choke | Wrap the neck and sink your shoulder. | They lift their chin
open | b46 | Kimura | Pick up the arm that pushes on you. | An arm pushes on you
go | crosschest | They bridge or turn to one side.
go | kesa | One of their arms reaches up to push you.
go | head | They turn to their knees.
@sprawl | side-top | Side control, legs back | The same crossface and underhook, with both legs stretched back and your hips on the mat.
why | With no weight on your knees, all of it goes through your chest. A bridge has to lift your whole body.
how | Start in tight side control with your gable grip locked behind the far shoulder / Shoot both legs back, feet wide / Drop your hips to the mat / Drive your chest forward from your toes
key | Gable grip | Keep your palms locked behind the far shoulder. With your knees off the mat, the grip is what holds their upper body to your chest.
key | Toes dig in | Push the mat away. Your weight comes from your feet, not from lying down.
key | Hips low | Hips in the air turn this back into kneeling with none of the benefits.
key | Hard shoulder on the jaw | With both legs driving, the crossface is at its heaviest here. Keep the chin turned away.
key | Watch the near hip | It's open now. Be ready to bring the knee back.
bad | Staying here when they stop bridging. The space at the hip is what they want next.
feel | They bridge and it goes nowhere.
they | They shrimp toward you | Bring the hip knee back in right away
they | They reach under for your legs | Walk to north-south
open | b18 | Americana | When the near hand comes up beside the head. | Their near hand comes up by the head
open | b46 | Kimura | When the far hand points down. | Their far hand points down
go | crosschest | They stop bridging and start to shrimp.
go | northsouth | They turn in toward you.
go | kuzure | They hug your body and bridge again.
@crosschest | side-top | Crossface side control | Chest across chest with a crossface, one knee under their near armpit and the other tight at their near hip.
why | Escapes start by connecting the near elbow and knee. Your two knees sit in exactly those two places, and the crossface keeps them from turning to help.
how | Drive your shoulder into the jaw and turn the head away / Send your other arm under the far armpit and lock a gable grip behind the far shoulder / Slide one knee up under their near armpit / Bring the other knee tight to their near hip, and sink your hips
key | Knee under the armpit | It lifts their near arm away from their ribs, so the elbow can't come down to frame.
key | Knee at the hip | This fills the space where their knee would come in. Touch the hip, not just near it.
key | Hard shoulder on the jaw | Drive the point of your shoulder through the jaw from your toes. It should be uncomfortable, and their chin should point away from you.
key | Weight across the chest | Lie square, sternum on sternum, with the load spread over your chest. If your own knees or elbows carry it, they can breathe and move.
key | Gable grip | Hands locked palm to palm behind the far shoulder, no thumbs around. Pull your elbows together to keep your chest glued to theirs.
key | Hips low, toes on | Sit your hips toward your heels and push from your toes, so your chest stays heavy.
bad | Leaving space between your knees and their body. Even a few inches is enough for a knee or an elbow.
feel | They try to shrimp and bump into your knee.
they | They get a frame on your neck | Attack the arm, or switch to knee on belly
they | They bridge hard | Shoot your legs back until it's over
they | They turn in | Switch your hips and pin the shoulder again
open | b18 | Americana | When the near hand comes up beside the head. | Their near hand comes up by the head
open | b46 | Kimura | When the far hand points down. | Their far hand points down
open | b17 | Go to mount | Clear the near elbow and slide the knee. | Their near elbow leaves their ribs
go | sprawl | They bridge hard.
go | hipblock | Their near knee starts to come in.
go | kuzure | They push into you with the near arm.
go | kesa | They lift their head to look for space.
go | revkesa | Their knees come up to build guard.
go | kob | They push up on your hips or chest.
go | northsouth | They turn in toward you.
go | lowmount | Their near elbow comes off their ribs.
@lowmount | mount-top | Low mount | Your hips are on theirs, legs hooked under their legs, chest low.
why | You're hardest to throw here, because your hips cover the hips they bridge with.
how | Slide your hips down onto theirs / Hook your feet under their thighs or shins / Lower your chest, arms wide / Drive your hips forward and down
key | Hips to hips | Your belt on their belt. The bridge gets smothered before it starts.
key | Grapevines | Hooking inside their legs and spreading them takes away their feet.
key | Hands wide | Your hands are only posts here. Keep them away from their chest.
bad | Staying here to attack. The submissions are higher up.
feel | They bridge and nothing lifts.
they | They cross-frame on your hips | Walk your knees up past the elbows
they | They catch your leg | Unhook and slide the knee back up
open | b55 | Ezekiel | It works with your chest low and no space. | They hug you tight
open | b19 | Mount hold | Ride out the bridges and then climb. | They bridge
go | highmount | Their elbows come away from their ribs.
go | half-top | They get a knee inside.
@highmount | mount-top | High mount | Your knees are up in their armpits and your weight is on their chest.
why | With their elbows pushed up past your knees, they can't frame or block. The neck and arms are both open.
how | Settle the low mount first / Walk one knee up at a time as the elbows lift / Bring your knees into the armpits / Sit heavy on the chest, heels tight to the ribs
key | Win the elbow first | Lift it with your hand, and your knee follows into the gap.
key | Toes together | Feet close behind their back or by the ribs, so they can't slip a knee in.
key | Lean forward, hands ready | Stay ready to post, because it's easier to be bridged up here.
bad | Climbing while they're bridging. Wait until they land.
feel | Their elbows are up by their ears.
they | They bridge hard | Post out in front and stay high
they | They turn to the side | Go to technical mount
open | b20 | Armbar | When a hand comes up to push. | A hand comes up to push you
open | b51 | Cross collar choke | One hand deep, then the other. | Their collar is open
open | b53 | Arm triangle | When an arm goes across the face. | An arm crosses their face
open | b129 | S-mount armbar | Turn onto the shoulder first. | Their elbows are glued in
open | b130 | Mounted triangle | Lift the head and slide your shin under. | One arm is up and one is down
go | smount | You have an arm hugged tight.
go | techmount | They turn onto their side.
go | lowmount | They bridge hard and you need your base back.
go | giftwrap | They turn away with an arm by their neck.
@smount | mount-top | S-mount | From high mount, one knee is by their head and the other shin curves across under the armpit.
why | You sit right on the shoulder, so the armbar has almost no distance left to travel.
how | Hug the arm you want / Slide one knee up beside their head / Turn the other foot in under the far armpit / Sit your weight onto the chest and shoulder
key | Heavy on the shoulder | Your seat stays on them the whole time. Rising up lets the elbow out.
key | Knees pinch | The knees squeeze the arm between them.
key | Lean to the head | Your weight leans toward the head side, so the other leg is free to move.
bad | Sitting back too early. You lose the top position and the arm.
feel | The arm is stuck even with your hands off it.
they | They lock their hands | Use a mounted triangle or break the grip with your legs
they | They turn toward the leg | Follow and take the back
open | b20 | Armbar | Swing the leg over the face and sit. | You have an arm hugged to your chest
open | b129 | S-mount armbar | Leg over the face, then lie back. | Your hips are next to the shoulder
go | highmount | The arm gets away.
go | seatbeltb | They turn away from you.
@techmount | mount-top | Technical mount | They're on their side. One of your knees is behind their head and the other foot is planted by their belly.
why | You stay on top while they turn, and both the back and the armbar are there.
how | Let them turn, and lift your hips slightly / Slide the back knee behind their head / Plant the other foot tight at the belly / Get your seatbelt
key | Heel to the belly | Your heel stays glued, or they put a knee in and recover guard.
key | Chest on the shoulder | Lean on them so they can't come up to their knees.
key | Seatbelt early | Their neck is open while they're turning. Your grip goes in now.
bad | Sitting up tall. They turn back or stand up.
feel | They're curled on one side and you're resting on them.
they | They roll flat again | Drop back to high mount
they | They push up to their knees | Go to the back with your hooks
open | b54 | Take the back | Sit back and pull them with you. | They keep turning away
open | b56 | Bow and arrow | Feed the collar while they hide their neck. | The collar is open on the top side
open | b134 | Kimura | Lock the top arm. | They hide their neck with both hands
go | seatbeltb | They keep turning away.
go | highmount | They roll flat again.
@seatbeltb | back-top | Seatbelt and hooks | One arm over the shoulder, one under the armpit, hands clasped, with both feet hooked inside the thighs.
why | The clasp holds the upper body and the hooks hold the hips. Together they stop them from turning either way.
how | Choking arm goes over the shoulder / Other arm goes under the armpit / Clasp your hands on their chest / Heels hook inside the thighs, chest tight
key | Under hand covers | The under-arm hand sits on top and hides the choking hand's grip.
key | Head beside theirs | Your head on the choking side closes the gap they'd slip out of.
key | Don't cross your feet | Crossed ankles in front give them a foot lock.
bad | Leaning back with space between you. They slide their shoulders to the mat.
feel | When they move, you move without thinking about it.
they | They grab your choking hand | Trap that arm with your leg or switch attacks
they | They scoot to one side | Hook the hip and pull them back
open | b21 | Rear naked choke | Win the hand fight and slide under the chin. | Their chin is up
open | b56 | Bow and arrow | When they tuck the chin and wear a gi. | They tuck their chin
open | b57 | Armbar | When the elbow comes up. | An elbow comes up high
open | b136 | Sliding collar choke | Feed the collar with your bottom hand. | They block the rear naked choke
go | bodytri | They keep clearing your hooks.
go | techmount | They get onto one side and you lose the bottom hook.
go | lowmount | They turn all the way in to face you.
@bodytri | back-top | Body triangle | One of your legs wraps their waist, with your foot locked behind your other knee.
why | It's a lock and not just hooks. They can't clear it with one hand, and it squeezes every time they breathe.
how | Hook one leg across the waist / Bring the ankle up to your other knee / Fold the second leg over the foot / Turn your hips slightly and squeeze
key | Lock on the side they turn to | That side has the weight on it, so they can't roll into the lock.
key | Foot hidden | Tuck the locked foot out of reach, so they can't attack it.
key | Hips angled | A small turn makes it tight without squeezing.
bad | Locking it with your bottom leg under their weight. It gets crushed.
feel | They stop fighting the hands to work on your legs.
they | They turn into the lock | Open it and go to mount
they | They push down on your foot | Attack the neck, because their hands just left it
open | b21 | Rear naked choke | Their hands are busy with your legs. | They hold your legs
open | b137 | Short choke | Finish with one arm. | They hold your second hand
go | seatbeltb | They start to undo your foot.
go | lowmount | They turn into you.
@standback | back-top | Standing back control | You're behind them, both of you standing, with your hands locked around the waist.
why | They can't see you or face you. You can lift, trip or drag, and all of it lands you on top.
how | Lock your hands around the waist, one wrist held / Hips tight to theirs / Head tight to the middle of the back / Feet wide and behind theirs
key | Hips stay close | Space is what they need to turn or grab a leg.
key | Hide your hands | Grip low and off center, so they can't peel a finger or the wrist.
key | Watch the kimura | If they grab your wrist, bring your elbow back in right away.
bad | Standing directly behind with straight legs. They sit through or reach a foot.
feel | They're bent forward and hand fighting.
they | They peel your hands | Drag them down as they do it
they | They bend for your foot | Pull back and sit them down
open | b58 | Mat return | Block a leg and turn them over it. | They stand still or lean back
go | turtseat | You drag them down and they land on their knees.
go | seatbeltb | They sit down and your hooks go in.
@turtseat | turt-top | Seatbelt on turtle | They're on their knees and elbows. Your chest is on their back, with your hands clasped in a seatbelt.
why | Your upper body is already locked, so you only need the legs. You also can't be rolled off as easily.
how | Chest on the back, off to one side / One arm over the shoulder, one under the armpit / Clasp and pull them into you / Knees off the mat, weight on your toes
key | Hips off the mat | Weight goes through your chest. Kneeling gives them room.
key | Stay behind the elbow | Too far forward, and they pull you over their shoulder.
key | Near hook first | Put it in where the knee and elbow have a gap.
bad | Riding high over their head. You slide off the front.
feel | They carry you and get tired.
they | They roll | Hold the seatbelt and roll with them
they | They stand up | Go to standing back control
open | b59 | Back take | One hook, then roll them onto it. | There is space at their hip
open | b61 | Turtle breakdown | Trap the arm and drive across. | They are shut tight
open | b142 | Chair sit | Tip them over your shin. | There is no space for hooks
go | seatbeltb | Both of your hooks go in.
go | crucifix | Their near arm reaches out.
go | standback | They stand up.
go | truck | You get one of their legs between yours.
@crucifix | turt-top | Crucifix | From turtle, your legs trap one of their arms and your arms control the other.
why | Both of their hands are gone, so they can't defend the neck at all.
how | Get to the side of the turtle / Hook the near arm with your leg above the elbow / Lock your other leg over it / Control the far arm and roll to your side
key | Above the elbow | Below it, they can pull the arm through.
key | Pinch your legs | Squeeze and pull your heels back, so the arm is stretched away.
key | Hips close to the shoulder | Space lets them turn to face you.
bad | Rolling before the arm is trapped.
feel | They have one hand to do everything.
they | They pull the arm free | Go back to the seatbelt
they | They roll with you | Keep the legs tight and finish from there
open | b60 | Clock choke | The collar is open while you control the arm. | Their collar is open
open | b21 | Rear naked choke | One arm is enough, because nothing blocks it. | Both of their arms are trapped
open | b139 | Get to the crucifix | Hook the near arm with your leg. | Their near elbow comes off the knee
go | turtseat | They free the arm and stay on their knees.
go | seatbeltb | They free the arm and fall to their side.
@overhookg | guard-bot | Overhook guard | In closed guard, your arm wraps over one of theirs and holds it to your chest.
why | One of their arms is gone and their posture is broken. They can't sit up without lifting you.
how | Pull them down with your legs / Wrap over the arm, above the elbow / Reach through to their collar or your own / Turn slightly to that side
key | Deep and tight | Your armpit is on their shoulder. No space for the elbow to slide back.
key | Angle out | Move your hips away from the trapped arm to open the attack.
key | Legs keep pulling | Knees to your chest. Your legs hold them down, not your arm.
bad | Lying flat with a loose overhook. They posture and pull it out.
feel | Their head is on your chest and one arm feels dead.
they | They pull the arm back hard | Go to the triangle on that side
they | They push into you | Hip out and climb
open | b10 | Triangle | The other arm goes to their belly. | Their other hand is on your belly or hips
open | b65 | Omoplata | Your leg goes over the trapped shoulder. | That arm tucks beside your thigh
open | b67 | Back take | Pull the arm across and climb. | The arm crosses your body
open | b145 | Arm triangle | Hug the arm and the neck together. | They drive the arm past your head
go | highguard | They stay bent over and your hips can climb.
go | open-bot | They stand and pull the arm out.
go | rubber | You bring your overhook side knee up high.
@highguard | guard-bot | High guard | Your legs are locked up around their shoulders, not their waist.
why | The higher your legs, the less they can posture. Your hips are also closer to the arms.
how | Break their posture forward / Lift your hips and walk your legs up the back / Lock above the shoulder blades / Hold one arm or the head
key | Hips off the mat | Your lower back has to leave the mat to climb.
key | Knees pinch | Squeeze the shoulders together, so the arms can't slide out.
key | Catch an elbow | Bring one elbow past your centerline and it's an armbar.
bad | Climbing while they're upright. Your legs slide back down.
feel | They're carrying your weight on their neck.
they | They try to stand | Hang on and turn to the side of the arm you have
they | They tuck their elbows in | Go to the collar or the omoplata
open | b11 | Armbar | Pivot around the elbow you caught. | An elbow crosses your centerline
open | b10 | Triangle | One leg over the shoulder, one arm in. | One of their arms is in and one is out
open | b64 | Cross collar choke | Their posture is already broken. | Their collar is open
open | b143 | Omoplata sweep | Sit up and tip them over the shoulder. | They posture out of the omoplata
go | overhookg | They drop their weight and you catch an arm.
go | slx | They stand up and your legs slide down.
@colsleeveg | open-bot | Collar sleeve guard | You hold a collar and the opposite sleeve, with a foot on the hip on the sleeve side.
why | Pulling the grips while you push with your foot stretches them out, so they can't settle or pass.
how | Grip the collar deep / Grip the sleeve on the other side / Foot on the hip on the sleeve side / Other leg free, to hook or push
key | Push and pull together | Slack in either one lets them walk in.
key | Hips off the mat | Move on your shoulder blades. Flat hips can't follow.
key | Free leg stays busy | Put it on the biceps, behind the knee or outside the leg.
bad | Holding with bent legs. They sit on your feet and pass.
feel | They lean forward and keep fixing their posture.
they | They circle to the free side | Follow with your hips and square up
they | They kneel | Pull them in, or go to closed guard
open | b73 | Collar drag | Move your hips, then pull. | They lean over you
open | b69 | Tripod sweep | One foot on the hip, one hook behind the knee. | They stand up
open | b10 | Triangle | Pull the sleeve across and shoot the leg. | The sleeve arm comes across you
open | b160 | Omoplata | Swing your leg around the straight arm. | They push your leg down
go | spider | You catch the second sleeve.
go | lasso | Your leg can swing around the sleeve arm.
go | dlr | They step one leg forward.
@spider | open-bot | Spider guard | You hold both sleeves, with a foot on each biceps.
why | Your legs control their arms. They can't grip your pants or post, and legs are far stronger than arms.
how | Grip both sleeves at the cuff / Put a foot on each biceps, toes curled / Extend one leg and bend the other / Keep your hips moving under you
key | One long, one short | Stretch one arm out and pull the other in. That breaks them to one side.
key | Foot in the crook | On the elbow bend, not the forearm.
key | Curl your grip | Roll the cloth and turn your wrist, so it's harder to strip.
bad | Pushing both legs straight at once. They step back and break both grips.
feel | Their shoulders are twisted and they can't stand up straight.
they | They pin a foot down and circle | Take the foot off and put it on the hip
they | They stand and step back | Hook a leg or go to a tripod
open | b10 | Triangle | Drop one foot and shoot over the shoulder. | One elbow bends and comes in
open | b69 | Tripod sweep | Move your feet to the hip and knee when they stand. | They stand up
open | b155 | Triangle | Stretch one arm and shoot the other leg over. | One arm bends inside your legs
go | lasso | They step in and your leg fits around the arm.
go | colsleeveg | They break one grip and you catch the collar.
@lasso | open-bot | Lasso guard | Your leg goes around the outside of their arm and your foot hooks under the shoulder, with the sleeve held tight.
why | The arm is tied up around your leg. They have to undo the knot before they can pass.
how | Hold the sleeve / Swing your leg around the outside of that arm / Thread your foot under the armpit, on the back / Pull the sleeve to your hip
key | Sleeve to your hip | Keep the grip low and tight. That's the lock.
key | Knee points out | Turn your knee toward the side to take away the slack.
key | Other foot on the hip | It stops them from driving forward and smashing the lasso.
bad | A shallow lasso around the elbow. They pull straight back out.
feel | One of their shoulders is lower and stuck forward.
they | They drive forward and stack | Push the hip and turn to the lasso side
they | They circle away | Follow, or use the other sleeve
open | b65 | Omoplata | Their shoulder is already turning. | Their shoulder turns down
open | b70 | Sickle sweep | When their weight goes to the far leg. | Their weight goes to the far leg
open | b154 | Lasso sweep | Sweep them over the trapped arm. | They stand up
go | spider | They back up and stretch the arm.
go | dlr | Their front leg steps close to you.
@dlr | open-bot | De La Riva guard | Your outside leg wraps behind their front leg, with your foot hooked on the thigh and your hand on the ankle.
why | You're tied to one leg, so every step they take moves you too. Pulling and turning breaks their balance backward.
how | Hold the ankle of the front leg / Hook your outside leg from outside around the thigh / Put your other foot on the far hip / Hold a sleeve or the collar
key | Hook deep | Your toes reach the inside of the far thigh or hip.
key | Turn to your side | Hips angled toward the leg, never flat.
key | Stretch the far leg | Your foot on the hip keeps their weight off balance.
bad | A loose hook with no ankle grip. They step out and pass.
feel | Their front knee points outward and they hop to stay up.
they | They point the knee in and drive | Switch to reverse De La Riva or half guard
they | They step back | Come up to a single leg
open | b69 | Tripod sweep | Push the hip and pull the ankle. | They stand tall on straight legs
open | b72 | Single-leg X | Go under when they step in. | Your hips slide under theirs
open | b149 | De La Riva sweep | Hold the heel and push the far hip. | They stand tall
open | b150 | Berimbolo | Roll under and come out behind. | They lean over you
go | rdlr | They turn the knee in to slice through.
go | slx | They step in close.
go | xguard | You get your hips right under them.
go | situp | You sit up and hug the leg.
@rdlr | open-bot | Reverse De La Riva | Your inside leg hooks their front leg from the inside, while the other foot blocks the hip or knee.
why | It catches a knee slice early. The hook holds the leg they want to slide through.
how | Hook inside the front leg, foot behind the thigh / Hold the ankle / Frame your top knee or foot against the hip / Grip the far sleeve or collar
key | Stay on your side | On your back, the knee slice goes right through.
key | Top knee is a shield | Keep it between you.
key | Win the underhook | If they get it, the pass is nearly done.
bad | Letting your top knee fall to the mat.
feel | Their knee is stopped in the middle of the slice.
they | They backstep | Turn with them and face them again
they | They crossface | Frame and go to knee shield
open | b7 | Knee shield | Bring the top knee across. | They push the knee forward
open | b75 | Back take | Get the underhook and come up behind. | You win the underhook
open | b158 | Roll under to the back | Lift and turn under their hips. | They start to slice the knee
go | dlr | They pull the knee back out.
go | kshield | The knee gets past your hook.
go | deephalf | They pressure forward and you can slip under.
go | kguard | You get your arm under their knee.
@butterfly | open-bot | Butterfly guard | You sit up close to them, with both feet hooked inside their thighs.
why | Your hooks lift their hips. When you're sitting close and low, you're under their weight.
how | Sit up with your head under their chin / Both feet inside their thighs / Get one underhook / Control the other arm at the elbow or wrist
key | Head up and forward | Your forehead goes on their chest or shoulder. If you're flat, it's over.
key | Knees wide | Wide knees keep your hooks in and stop the body lock.
key | Trap the arm on the sweep side | That's the arm they'd post with.
bad | Leaning back on your hands.
feel | They're light on their knees and hold on to you.
they | They push you flat | Shrimp back and sit up again
they | They lock your waist | Break the lock or go to half guard
open | b71 | Butterfly sweep | Fall to the trapped side and lift. | Their weight is on you and one arm is trapped
open | b72 | Single-leg X | Slide under when they stand. | They stand up
open | b28 | Arm drag | It works sitting down too. Pull the arm and go behind. | They reach with a straight arm
open | b153 | Arm drag | Pull the arm across and climb on. | They reach for your collar
go | slx | They stand up on one side.
go | xguard | They stand with their feet wide.
go | kshield | They push you back and get a knee through.
go | shinshin | They put one foot up between your legs.
@slx | open-bot | Single-leg X | Both of your legs wrap one of theirs: one foot on the hip and the other hooked behind the thigh, with their foot in your armpit.
why | Your hips are under them and one leg is locked. They're standing on you, and you decide when they fall.
how | Get your hips close under them / Outside foot on their hip / Inside leg hooks behind the thigh, knees pinched / Hug the ankle with your arm
key | Knees pinch | Any gap and they pull the leg out.
key | Hips off the mat | You're strongest with their weight on you.
key | Knee points up | Turn it out and they step past it.
bad | Lying far away and holding on with your arms.
feel | They have to hold your knees to stay standing.
they | They sit their weight back | Push the hip and sit them down
they | They turn their knee in | Follow up to a single leg
open | b72 | Sweep | Pull the ankle and push the hip. | Their weight sits back
open | b38 | Ankle lock | The foot is already in your armpit. | Their foot is tight in your armpit
open | b157 | Finish the ankle lock | Tip them and arch your back. | They stay standing
go | xguard | Their free foot steps forward.
go | butterfly | They drop back to their knees.
go | fifty | You each have the other person's leg tied up.
go | ashi | You bring your inside foot out to clamp the knee.
@xguard | open-bot | X-guard | You're under a standing partner, with your feet crossed around one leg and the other leg on your shoulder.
why | You're right under their center. Stretching your legs splits theirs apart.
how | Get under from butterfly or single-leg X / Put one leg over your shoulder / Hook your feet at the hip and behind the knee of the other / Stretch your legs away
key | Leg on the shoulder | Hug it near the heel. It's half of the sweep.
key | Stretch, then sweep | Take their balance first and move second.
key | Look at the far leg | That's the one that has to fall.
bad | Holding it with bent legs. They squat down on you.
feel | They grab your head or the mat to stay up.
they | They put a hand on the mat | Sweep to that side or come up on the leg
they | They pull the shoulder leg out | Go back to single-leg X
open | - | X-guard sweep | Stretch them, bring the shoulder leg down and stand up with it. | Their legs are stretched apart | open-top
open | b151 | X-guard sweep | Stretch them out and stand up. | Their weight is over you
go | slx | They pull their leg off your shoulder.
go | butterfly | They drop to their knees.
@kshield | half-bot | Knee shield | In half guard, your top knee goes across their belly or chest and your bottom leg holds theirs. Also called Z-guard.
why | Your shin carries their weight and leaves both of your hands free to fight.
how | Get on your side / Bring your top knee across, shin on the belly or chest / Bottom leg hooks behind their leg / Frame on the neck and hold a wrist or sleeve
key | Knee high | Higher blocks more. On the hip, they can smash it down.
key | Elbow to knee | Close the gap between them, or they underhook through it.
key | Bottom elbow under you | Prop yourself up. Flat, the shield falls.
bad | Resting there. It's a place to attack from.
feel | They push on your knee and don't get closer.
they | They push the knee down | Shrimp back to full guard
they | They back away | Come up on the leg
open | b78 | Back to full guard | Shrimp and pull the bottom knee through. | They push your knee down
open | b77 | Kimura | Catch the arm that reaches over you. | They reach over you
open | b6 | Underhook sweep | Win the underhook when they lean back. | You win the underhook
open | b166 | Armbar | Hug the arm and swing a leg over. | They push the shield with a straight arm
go | underhalf | They lean back and your arm fits under theirs.
go | rdlr | They stand up.
go | guard-bot | Your bottom knee comes through.
go | quarter | They pull their leg most of the way out.
@underhalf | half-bot | Underhook half guard | From half guard, you have the underhook and you're on your side with your head on their chest.
why | They can't flatten you or crossface you well, and their back is around the corner.
how | Frame to make space / Swim your top arm under theirs / Reach for the far hip or belt / Get up on your bottom elbow
key | Head up into the chest | Your head is a second arm. Down by the hip, you get guillotined.
key | Block the crossface | Your bottom hand holds their biceps.
key | Scoot down | Lower than their hips, you can come up under them.
bad | Hugging without moving. They whizzer and flatten you.
feel | They lean on you to keep their balance.
they | They whizzer hard | Go to the old school or roll them over
they | They crossface | Return to knee shield
open | b6 | Come up and sweep | Drive to your knees toward them. | They lean into you
open | b76 | Old school | Grab the far foot and drive. | Their far foot is close
open | b75 | Back take | Duck under and climb. | Their weight is far forward
open | b161 | Dogfight knee tap | Come up and block the far knee. | They sprawl on your underhook
go | deephalf | They lean over the top of you.
go | kshield | They win the crossface.
go | halfbutterfly | Your top foot gets inside their thigh.
@deephalf | half-bot | Deep half guard | You're completely under them, holding one leg with your arms and legs and your head by their hip.
why | They can't press on your chest because it's under them. Their base is one leg wide.
how | From half guard, scoot under their hips / Hug the thigh of the leg you hold / Rest your head on their other thigh / Lift their weight with your legs
key | Head tight to the thigh | Space there lets them crossface or attack your arm.
key | Hide the far arm | Tuck the elbow in, because a loose arm is a kimura.
key | Keep moving | They're heavy, so use the lift right away.
bad | Going under with your arms out.
feel | They're sitting on you with nothing to push.
they | They lean back | Come up behind and finish on top
they | They step over | Follow the leg and take the back
open | - | Waiter sweep | Lift the far leg from below and come up on top. | Their weight is right over you | open-top
open | b75 | Back take | Come out behind when they lean forward. | They lean forward
open | b162 | Waiter sweep | Carry the far foot and come out behind. | They sit up tall
open | b163 | Homer sweep | Hold the leg and run in a circle. | They lean back
go | underhalf | They lean back off you.
go | xguard | They stand up.
@lockdown | half-bot | Lockdown | Your legs figure-four around their trapped leg and stretch it.
why | It stops the leg completely and lets you pull their hips forward off your body.
how | Outside leg goes over their calf / Hook that foot under your other ankle / Lift and stretch the leg / Get double underhooks or a tight hug
key | Hook with your toes | Flex your foot up, so the lock holds.
key | Stretch, then underhook | The stretch opens space for your arms.
key | Come up to the side | Don't stay flat, because they can crossface you.
bad | Using it to stall. Your legs get tired and theirs come free.
feel | They can't bring their knee toward your belly.
they | They crossface and wait | Frame, get to your side and release it
they | They hide the leg | Go to knee shield before they pass
open | b6 | Underhook sweep | Release and drive to your knees. | Their leg is stretched and they tip
open | b164 | Electric chair | Get under the far leg and roll up. | You have the underhook
go | underhalf | The stretch makes room for your arm.
go | kshield | They start to free the leg.
@bodylock | stand | Front body lock | Your arms are locked around their waist from the front, chest to chest.
why | With your hips glued to theirs, they can't create the space a sprawl or a throw needs. You move, and they get moved.
how | Get double underhooks, or an over-under / Step in until your hips touch theirs / Lock your hands low, near the belt / Put your ear on their chest and squeeze
key | Low hands | Locked at the belt line you control the hips. Up at the ribs, they lean back and turn out.
key | Hips in | Your hips go under theirs. If they're back, you're just hugging.
key | Head tight | Your ear on the chest stops the guillotine and helps bend them backward.
key | Pick a side | Step your hips to one side before you trip or lift.
bad | Squeezing hard and standing still. Your arms get tired and they get their hands inside.
feel | They're bent back a little and up on their heels.
they | They push your head down | Circle to that side and go behind
they | They put a frame on your hips | Take a step around the frame and lock lower
they | They throw an overhook and turn | Stay chest to chest and trip the leg they turn on
open | b30 | Body lock takedown | Step outside a leg and drive your chest over it. | Their hips are flat to yours
open | b91 | Inside trip | Hook the near leg and walk forward. | They widen their feet to stay up
open | b90 | Outside reap | Turn the corner and reap behind the leg. | They sit back on one heel
go | doubleunder | They pull your hands apart but your arms are still under.
go | standback | They turn away from you.
@legup | stand | Single leg in hand | You have one of their legs up off the mat and you're both still standing.
why | They have one foot to stand on and you have two. Everything they do is hopping.
how | Pull the leg up tight to your chest / Pinch the foot between your knees or under your arm / Head up, against their chest or ribs / Take small steps to make them hop
key | Leg glued to your chest | A gap lets them push the foot down to the mat.
key | Head inside and up | Your forehead on their chest keeps them from grabbing your neck.
key | Hands locked | Gable or S-grip behind the knee until you change the finish.
key | Always moving | Standing still lets them find their balance.
bad | Bending over the leg with your head down. They sprawl on your neck.
feel | They hop and grab your shoulders to stay up.
they | They push your head to the outside | Go with it and finish high like a double
they | They kick the foot free between your legs | Drop to the far leg
they | They grab a whizzer | Circle away from that arm and pull the leg down
open | b23 | Single leg finish | Turn like a door and pull them to the hole behind. | They hop with their hips square to you
open | b26 | Double leg | Drop the level and take the second leg. | They hop close to you
open | b94 | Foot sweep | Kick the standing foot as it lands. | They hop sideways
go | bodylock | You can climb from the leg to the waist.
go | standback | They turn away to pull the leg out.
@combat | guard-top | Combat base | One knee is up and the other is down inside their open guard.
why | The knee that's up blocks their legs from closing, and the knee that's down keeps you from getting swept backward. You can stand or slide from here.
how | Open the guard and stay low / Put one foot flat with the knee up in the middle / Sit your hips toward your back heel / Keep your elbows inside your knees
key | Knee up in the center | It stops the guard from closing again.
key | Heel close | Your front heel stays near your backside so they can't hook it.
key | Back straight | Head over hips, like in closed guard.
key | Own a grip | Pants at the knee or both sleeves. No grip means they start first.
bad | Leaning forward over your front knee. They pull you down into a triangle.
feel | You could stand up right now without using your hands.
they | They hook De La Riva on the front leg | Turn that knee out and push the hook down
they | They put both feet on your hips | Take an ankle grip and stand up
they | They sit up to you | Push the shoulder back and slide the knee through
open | b13 | Knee slice | Point your front knee across the thigh and go. | One of their legs drops flat
open | b14 | Toreando | Stand up with both knees in your hands. | Both feet come off your hips
open | b108 | Long step pass | Start the slice, then step around the back. | They frame against your knee slice
go | headq | You get one of their legs between yours.
go | postureg | They close their guard again.
@smashhalf | half-top | Smash half guard | They're on their side with a knee shield, and your hip is stacked on top of both knees.
why | Folded knees can't push or hook. They have to turn before they can start any attack.
how | Hold the shin of their top leg / Lower your hip over both of their knees / Crossface or underhook the head / Put your weight on your toes, chest low
key | Hip on the knees | Your hip does the pinning. Your hands are for the head.
key | Head control | Without it they turn to face you and get the shield back.
key | Trapped foot stays calm | Free it last, after they're flat.
bad | Trying to push the shield straight down with your chest.
feel | Their knees are stuck together and pointing at the mat.
they | They get the underhook | Overhook it and flatten them
they | They turn away | Go to the back
they | They pull the top knee out | Slice your knee through the gap
open | b41 | Knee shield smash | Walk around behind the stacked knees. | Their knees fold together
open | b117 | D'Arce | Shoot your arm under theirs and past the neck. | They reach for the underhook
open | b43 | Take the back | Follow the turn with a seatbelt. | They turn away from the pressure
go | crosshalf | They end up flat on their back.
go | tqmount | Your knee gets through but the foot is still caught.
@tqmount | half-top | Three-quarter mount | Your knee is already through on their belly side, and only your foot is still trapped.
why | You have the weight of mount and they have a leg lock on one ankle. All you need is the foot.
how | Get the crossface and underhook / Lift your hips and slide the knee to the mat / Keep your chest heavy on theirs / Turn your trapped heel toward your backside
key | Chest first | If you lift up to free the foot, they get to their side.
key | Knee high | Slide the knee up toward the armpit, not down at the hip.
key | Free foot pushes | Use your other foot to push their top knee down.
bad | Yanking the foot and losing the crossface.
feel | They're flat and only squeezing your ankle.
they | They turn into you | Go back to the crossface and wait
they | They get a knee in | Drop your hips and smash it again
they | They hug your body | Post your head and lift your hips
open | b116 | Tripod to mount | Hips up, knee through, foot last. | The lock is only on your ankle
open | b118 | Arm triangle | Duck under the arm and lock it. | They push at your face
go | crosshalf | They pull your knee back into half guard.
go | lowmount | Your foot comes out.
@giftwrap | mount-top | Gift wrap | You're mounted, and you hold one of their wrists from behind their own head.
why | One of your hands controls their arm and their head together. Your other hand is free and they have only one hand left to stop it.
how | Push their wrist across their neck / Reach under their head and take that wrist / Pull it tight so they tip onto their side / Slide your knee up behind their back
key | Wrist, not sleeve | Hold the wrist close to their ear.
key | Knee behind the back | It keeps them on their side.
key | Stay heavy | Your weight is on their ribs, not back on your heels.
bad | Holding the wrist with nothing planned until they roll flat.
feel | They look away from you and their free arm doesn't know what to block.
they | They bridge into you | Post your free hand and settle
they | They pull the wrist free | Go to the arm triangle on that arm
open | b131 | Sit to the back | Pull them with you and add the hooks. | They're tipped onto their side
open | b20 | Armbar | Step over the face on the free arm. | Their free arm reaches to push you
open | b134 | Kimura | Lock it on the top arm. | They hide the free hand by their hip
go | techmount | You want both hands free.
go | seatbeltb | They turn away far enough for your second hook.
@truck | back-top | Truck | You're beside and behind them, with one of their legs laced between your legs.
why | Their hips are tied to yours by one leg, so they can't turn to face you. The back, the leg and the neck are all close.
how | From turtle, put your near foot in front of their near thigh / Lock your legs around that leg / Hold the far arm or the far hip / Roll over your shoulder and bring them with you
key | Lock the leg | A figure four or tight knees. A loose leg just steps out.
key | Hold the far side | An arm around the far hip or arm keeps their back on you.
key | Stay at an angle | Your chest is at their side, not flat behind them.
bad | Rolling before the leg is locked. They end up on top.
feel | They can move their hands but their hips are stuck.
they | They push your lock off | Go to regular hooks with that foot
they | They sit up and turn | Ride the turn to the seatbelt
open | b21 | Climb to the back and choke | Let the leg go and take the seatbelt. | They fight the leg with both hands
open | b138 | Back triangle | Bring your top leg over the shoulder. | Their arm reaches back for you
open | b207 | Calf slicer | Fold the leg over your shin. | Their leg is folded over your shin
go | seatbeltb | You climb up to the shoulders.
go | turtseat | They get back to their knees.
@fifty | open-bot | 50/50 guard | You each have a leg wrapped around one of the other's, in the same position.
why | It's even. The one who starts first and holds the better grips wins it.
how | Outside leg wraps over their thigh / Lock your legs in a triangle / Turn your knee in toward theirs / Hold the sleeve and the free foot
key | Hide your heel | Turn your foot so your heel points down or is behind their leg.
key | Win the far sleeve | A hand they can't post is how you come up on top.
key | Stay tight | Loose legs give them the ankle lock.
bad | Lying back and stalling. They stand up first.
feel | Both of you are stuck, and you hold one of their hands.
they | They stand up | Pull the sleeve and sit them back down
they | They dig for your heel | Hide it and stand up or unlock
open | b157 | Ankle lock | Trap the foot and lean back. | Their foot sits under your armpit
open | - | Come up on top | Hold the far sleeve, sit up and drive over the leg. | They lie back to attack your foot | open-top
go | slx | They pull their knee partway out.
go | butterfly | You both unlock.
go | saddle | You get your top leg across their hips.
@kguard | open-bot | K-guard | You're on your side with one leg wrapped behind their thigh and your arm scooped under the same knee.
why | You're already under them at an angle. They have to square up, and every way they do it opens another leg or the back.
how | Hook under their near knee with your arm / Swing that side's foot across their hip or thigh / Put your other foot on their other hip / Turn your hips toward the leg you hold
key | Arm deep under the knee | It pulls you under and keeps them close.
key | Far foot works | It pushes or pulls to choose which way they fall.
key | Angle | Your head points out to the side, not straight back.
bad | Staying square on your back while holding the leg.
feel | They lean on you with their hands to keep from tipping.
they | They sprawl back | Follow and come up on a single leg
they | They crossface you | Swing back to closed guard or shin-to-shin
open | b11 | Armbar | Your leg goes over the face as they post on you. | They post a straight arm on you
open | b10 | Triangle | Bring the free leg up over the shoulder. | One arm reaches inside your legs
open | b151 | Drop into X-guard | Go under and cross your feet. | They stand up tall
go | slx | The leg slides down to your armpit.
go | xguard | They step over you.
@rubber | guard-bot | High overhook guard | Your leg is up behind their shoulders and you hold your own shin or foot with an arm over their arm.
why | Your leg holds their posture down so your arms don't have to. They can't sit up without lifting your whole leg.
how | Break their posture all the way down / Overhook an arm / Bring that side's knee up high behind the shoulder / Hold your own shin from outside
key | Hold the shin | Not the toes. Your knee will thank you.
key | Hips turned | Turn to the overhook side to make room for the leg.
key | Other foot busy | On the hip, so you can move your hips.
bad | Forcing the leg up. If your knee hurts, use the regular overhook guard.
feel | Their ear is on your chest and they can't lift it.
they | They tuck the elbow in | Slide to the omoplata side
they | They circle their head out | Follow with the triangle
open | b10 | Triangle | Push the free arm in and switch legs. | Their other arm comes inside
open | b65 | Omoplata | Turn and swing the high leg over. | They hide their head on the far side
open | b144 | Loop choke | Feed the collar and turn. | Their head is low with the collar loose
go | overhookg | Your leg gets tired or slips down.
go | highguard | They pull the overhooked arm out.
@situp | open-bot | Sit-up guard | You're sitting up with your shoulder on their leg, hugging it with your foot hooked behind.
why | You're close and upright, so it feels like you're already half way through a takedown.
how | Sit up to the leg that's closest / Hug behind the knee, shoulder tight to the thigh / Hook your outside foot behind their heel / Put your free hand on the mat behind you or on their sleeve
key | Head on the inside | Against their hip, looking up.
key | Shoulder on the leg | No space means no knee slice.
key | Ready to stand | One hand posted so you can come up right away.
bad | Sitting up and holding on with a rounded back. They push your head down.
feel | They hold your collar or head to keep you from standing.
they | They push your head | Pull the arm past you and take the back
they | They step back | Stand up with the leg
open | b159 | Shin-to-shin sweep | Swap your hook to the front of the shin. | Their weight is on the leg you hug
open | b152 | Stand up | Use the technical stand-up with the leg. | They back away
open | - | Tip them back | Pull the ankle and drive your shoulder through the knee. | They stand straight over the hugged leg | open-top
go | dlr | They push you onto your back.
go | shinshin | They step the other foot between your legs.
@shinshin | open-bot | Shin-to-shin guard | You're sitting with your shin against the inside of theirs and that leg hugged to your chest.
why | Your shin blocks the knee slice and lifts at the same time.
how | Sit up close / Put your shin across the front of theirs / Hug the leg behind the knee / Take the sleeve on that side
key | Foot flexed | It hooks around their leg.
key | Chest on the knee | Lean in so they carry you.
key | Sleeve grip | It takes away the post when you lift.
bad | Reaching for it from flat on your back.
feel | Their knee can't come forward.
they | They kneel down | Go to butterfly guard
they | They circle around | Turn with them and put your other foot on the hip
open | b159 | Shin-to-shin sweep | Rock back and lift. | They lean over you
open | b72 | Single-leg X | Slide your hips under and trade hooks. | They step their hips back
go | slx | You get under the leg.
go | situp | Your shin slips to the outside.
@halfbutterfly | half-bot | Butterfly half guard | You hold one of their legs in half guard, and your other foot is a butterfly hook under the thigh.
why | The hook lifts while the half guard keeps one of their feet from stepping.
how | Get on your side with the trapped leg held low / Slide your top foot inside the other thigh / Get the underhook or hug the head and arm / Keep your head under their chin
key | Knee out wide | It keeps the hook alive when they lean in.
key | Hold the arm | On the side you'll tip them to.
key | Lift, then move | Lift to make them light, then change the angle.
bad | Lying flat with the hook. There's no lift.
feel | They feel light on that side.
they | They back out | Follow up to shin-to-shin
they | They flatten your knee | Switch to deep half guard
open | b148 | Hook sweep | Lift and pull the trapped arm. | They lean over your chest
open | b161 | Come up to the dogfight | Kick with the hook and get to your knees. | They pull away from the hook
go | butterfly | They free the trapped leg.
go | deephalf | They stay tall over you.
@quarter | half-bot | Quarter guard | You only have their foot or ankle between your legs.
why | It isn't strong, but it stops mount and side control long enough for you to rebuild.
how | Lock your legs around the ankle / Turn to your side / Frame on the neck and hip / Bring your top knee up to the shield
key | Side, not back | Flat on your back you'll lose the foot in seconds.
key | Frame first | Then fix your legs.
key | Trap the heel | Turn your bottom foot out so the heel gets stuck.
bad | Squeezing the ankle and waiting.
feel | They have to stop and work on their foot.
they | They pull the foot out | Shrimp right away and bring a knee in
they | They crossface you | Get an underhook or a hand under the chin
open | b7 | Knee shield | Bring the knee up between you. | They lift their chest to free the foot
open | b172 | Take more of the leg | Drag it deeper with your heel. | They slide back to pull it out
go | kshield | You get your knee between you.
go | underhalf | You win the arm on the inside.
@underkob | side-bot | Under knee on belly | Their shin is across your belly, and their other foot is posted wide.
why | It hurts so that you'll push, and pushing gives them your arms. Your elbows and hips have to do the work.
how | Keep your elbows on your ribs / Turn toward their knee / Put your near forearm under the shin / Breathe out and shrimp away
key | No straight arms | Pushing the knee with a long arm is an armbar.
key | Turn in | On your side there's less belly for the knee to sit on.
key | Move when they switch | The weight comes off when they change sides.
bad | Bridging straight up under the knee. It drops back harder.
feel | The knee slides toward your hip when you turn.
they | They grab your collar and knee | Strip the collar grip first
they | They spin to the other side | Get your knees in while they're in the air
open | b79 | Knee on belly escape | Push the knee toward their feet and shrimp. | Their weight is on the shin
open | - | Turn in to a single leg | Hook the posted leg and come up. | Their posted foot is close to you | open-top
go | side-bot | They drop back to chest pressure.
go | open-bot | You get your knees in front of them.
@underns | side-bot | Under north-south | They're lying on your chest, head to head, facing your feet.
why | Their weight is right on your chest, but there's nobody guarding your hips or legs.
how | Elbows in, forearms on their hips / Walk your body to one side / Turn onto that shoulder / Bring your knees through
key | Hide your elbows | An open elbow is a kimura.
key | Chin down | The north-south choke comes from the side of the neck.
key | Angle before you turn | Straight under them, you carry it all.
bad | Hugging their back. It pulls their weight onto you.
feel | One of your shoulders comes off the mat.
they | They circle with you | Keep turning until a knee gets in
they | They wrap your neck | Two hands on the arm and turn to that side
open | b170 | North-south escape | Get your angle, turn and swing your knees in. | Their weight goes to one side
go | turt-bot | You make it to your knees.
go | side-bot | They come back around to the side.
@underkesa | side-bot | Under scarf hold | They sit at your side, hugging your head with one arm and your arm with the other.
why | They lean on your ribs and stretch your arm. Getting that elbow back is most of the escape.
how | Turn your trapped shoulder in / Pull the elbow back to the mat / Move your hips close to their back / Pick a bridge or a turn
key | Elbow to the mat | Their armlocks end when it touches.
key | Hips close | You can't roll them if your legs are far away.
key | Look at them | Turning your face in makes it easier to breathe.
bad | Pushing their face with a straight arm.
feel | Your elbow is behind their back.
they | They straighten your arm over their leg | Bend it and turn the thumb down
they | They drop their head to the mat | Bridge toward the head
open | b171 | Scarf hold escape | Get the elbow out and climb on the back. | They lean forward to hold you
open | - | Bridge and roll | Lock your arms around their waist and go over your shoulder. | They lean back on you | side-top
go | side-bot | They switch their hips back.
@underhead | turt-bot | Caught in a front headlock | You're on your knees with their chest on the back of your head and an arm around your neck.
why | Their weight is on your neck, so you can't lift your head. You have to clear the arm first.
how | Two hands on the choking arm / Get your head up toward their armpit / Bring one foot up under you / Circle toward the arm you're holding
key | Hands on the arm | Before anything else.
key | Hips under you | Bent over, your neck holds them up.
key | Never stay | Every second is a choke or their go-behind.
bad | Grabbing their legs with your head down. It gives them the guillotine.
feel | You can look forward instead of at the mat.
they | They spin behind you | Sit through and face them
they | They pull you into a guillotine | Get your body to the side away from the choke
open | b180 | Peek out | Clear the elbow and come around behind. | They lean forward on your head
open | b86 | Single leg | Head up and take the near leg. | Their feet come close
go | turt-bot | They go behind you.
@underhigh | mount-bot | Under high mount | Their knees are up in your armpits and your elbows are off the mat.
why | Bridging does little because they sit on your chest and not your hips. You have to get lower or bring them lower.
how | Hands protect your collar and neck / Push under one knee with the heel of your hand / Bridge and walk your shoulders down / Get one elbow back inside
key | Neck first | They're close to every choke.
key | Slide down | Out the bottom, not over the top.
key | One elbow at a time | Even one makes them carry weight again.
bad | Pushing up on their chest. That's the armbar.
feel | Their weight goes back to your belly.
they | They go to S-mount | Hide the elbow under your body and turn in
they | They turn you onto your side | Guard your neck and get a knee inside
open | b174 | High mount escape | Bring them back to a normal mount. | They sit up to attack
open | b81 | Armbar escape | Lock your hands and come up. | They throw a leg over your face
go | mount-bot | You get both elbows back inside.
@underbody | back-bot | Body triangle on you | They have your back with their legs locked around your waist.
why | The lock tires you, but the arm is what ends it. Work in that order.
how | Two hands on the choking arm / Find which side their foot is locked on / Lean onto that side / Slide your hips down and turn into it
key | Short breaths | Don't let the lock crush every breath out of you.
key | Lean on the lock | It hurts their foot and gives you room.
key | Shoulders down | Your back off their chest is what frees you.
bad | Fighting the feet with both hands.
feel | Their lock loosens or they switch sides.
they | They switch the lock | Lean to the new side
they | They stretch you out | Curl up and bring your knees in
open | b175 | Body triangle escape | Turn into the locked side. | You're lying on their locked foot
open | b176 | Late choke escape | Peel the hand off the back of your head. | The arm is already under your chin
go | back-bot | They open the lock and go back to hooks.
@flatback | back-bot | Flattened with hooks in | You're face down with their hooks in and their weight on your back.
why | It's the worst spot in this list. Your hips are pinned, so you can't roll, and your neck is right there.
how | Hands tight around your neck / Turn one hip toward the mat / Bring that knee up to your elbow / Get back to your side
key | Neck before hips | You can't escape if you're being choked.
key | One hip at a time | Lift one side to clear one hook.
key | Don't push up | Doing a push-up opens your neck.
bad | Reaching back to grab their hands or feet.
feel | One knee is up beside you and you can breathe.
they | They flatten you again | Do the same side again with your elbow to your knee
they | They reach under your chin | Two hands on that wrist
open | - | Turn to your side | Bring one knee up and slide that hip under. | Their weight shifts to choke you | back-bot
open | b83 | Single hook escape | Clear the hook on the side you lifted. | One hook comes loose
go | back-bot | You make it to your side.
go | turt-bot | Both hooks come out.
@headcaught | stand | Headlock on you | You're both standing, and they have your head wrapped at their hip.
why | They control your head, but your arms and hips are free. You're one step from their back.
how | Turn your chin into their ribs / Pull down on their wrist / Hug their waist with your far arm / Get your hips lower than theirs
key | Chin in | You can breathe and they can't choke you.
key | Hips low | If their hips are under yours, you get thrown.
key | Hand on the far hip | It keeps you beside them when they turn.
bad | Pulling your head straight back.
feel | You could sit down and take them with you.
they | They turn in to throw you | Drop your hips and pull them back
they | They drop to the mat with you | Turn toward them and get your elbow back
open | b189 | Come out the back | Hug the waist, step behind and look up. | Their hips are in front of yours
go | standback | Your head comes out behind them.
go | underkesa | They take you down with the headlock.
@waistcaught | stand | Waist locked from behind | They're behind you, standing, with their hands locked around your waist.
why | They can lift you, trip you or pull you down. All of it goes through their hands.
how | Drop your hips and widen your feet / Two hands on the top wrist / Push it down past your hip / Turn to face them
key | Heavy first | It's hard to lift someone who's sitting.
key | One wrist, two hands | Don't split your hands.
key | Hips away | Move your hips off theirs before you turn.
bad | Standing tall and pulling at their fingers.
feel | Their hands are apart and you hold one.
they | They lift | Hook a foot behind their leg
they | They trip you to your knees | Keep the wrist and stand up again
open | b190 | Break the lock and turn | Wrist down, hips away, face them. | Their hands are low on your belly
go | turt-bot | They drag you to the mat.
go | wrist | You face them with their wrist in your hand.
@latesave | open-bot | Guard about to be passed | They're past your feet and close to your hips, but their chest isn't on you yet.
why | You have about a second. The pass isn't done until their chest is on yours.
how | Straight arm on the near shoulder / Turn to face them / Move your hips away / Bring your knee back between you
key | Arm, hip, knee | The same three steps against almost every pass.
key | Face them | Your chest follows them wherever they go.
key | Knee before foot | It fits through a smaller gap.
bad | Lying flat and trying to push them off.
feel | Your knee touches their belly.
they | They go around your head | Spin under them
they | They drop on your chest | Frame at the neck and hip now
open | b181 | Against the toreando | Shoulder, hip, knee. | They threw both knees to the side
open | b182 | Against the knee slice | Underhook and knee shield. | Their knee is across your thigh
open | b183 | Against the leg drag | Chest toward them, then pull the knee in. | Your leg is across their hip
open | b184 | Against the stack | Walk your shoulders out to the side. | Your hips are over your head
open | b186 | Against the body lock | Push the head and move your hips. | Their hands are locked behind you
open | b185 | Spin back to guard | Roll across your shoulders. | They're closer to your head than your hips
go | kshield | You get a knee in and a foot hooked.
go | turt-bot | There's no room for your knee.
go | side-bot | Their chest lands on you.
@ashi | open-bot | Outside ashi | You're lying beside one of their legs with it clamped between your knees, and both of your feet are on the outside of their hip.
why | Your knees hold their thigh, so they can't turn or step out. Your hands are free for the foot.
how | Start from single-leg X / Bring your inside foot out next to the other one / Squeeze your knees together above their knee / Hug the foot under your armpit
key | Knees above their knee | If their knee gets out, it's over.
key | Hips close | Your hips are right up against their leg.
key | Hide your own feet | They can attack your legs too.
bad | Falling back for the foot with loose knees.
feel | They can't pull their knee past yours.
they | They stand and step over you | Follow with your hips and sit up
they | They turn their knee in | Go to the saddle
open | b38 | Straight ankle lock | The safe one to start with. | Their foot is tight in your armpit
open | b202 | Outside heel hook | Toes behind your armpit, heel on your wrist. | Their heel turns out
open | b206 | Come up on top | Sit up with the leg. | They sit back
go | slx | You need your hook back inside.
go | saddle | They turn their knee in.
go | fifty | They wrap your leg too.
@saddle | open-bot | Saddle | Their leg is between yours, and your legs are locked in a triangle around the thigh with your top leg across their hips.
why | It holds their hip and knee at once. They can't turn, stand up or pull the leg out.
how | Hold the leg to your chest / Cross your outside leg over their thigh to the far hip / Lock your legs in a triangle / Take their other foot
key | High on the thigh | The lock sits close to their hip.
key | Hold the second leg | With both legs, they can't start an escape.
key | Stay on your side | Flat on your back, they come up on top.
bad | Going for the heel before you control the second leg.
feel | They reach for their own foot, not for you.
they | They hide the heel | Stay there and take the second leg
they | They sit up and lean on you | Turn to your side and tip them
open | b203 | Inside heel hook | Only when your gym allows it. | Their heel is on your chest
open | b204 | Kneebar | Hips up above the knee. | They straighten the leg
open | b205 | Get here from ashi | Cross your leg over as they turn. | Their knee turns in
go | ashi | Your top leg gets pushed off.
go | fifty | Their leg wraps yours.
@legcaught | open-top | Caught in a leg lock | They have their legs wrapped around one of yours and they're reaching for your foot.
why | Leg locks need two things: your knee held still, and your foot. Take away one of them and you're safe.
how | Take their hands off your foot / Hide your heel / Push their foot off your hip / Get your knee past their knees
key | Hands first | They can't finish with no grip.
key | Get your knee out | Your foot is safe once the knee is.
key | Tap early | Your knee can tear before it hurts.
bad | Spinning or pulling hard while they have your heel.
feel | Your knee is free and only the foot is caught.
they | They change legs on you | Go back to the hands
they | They let go and come up | Feet on their hips
open | b197 | Ankle lock defense | Boot on, weight forward. | Your ankle is in their armpit
open | b198 | Heel hook escape | Hands, heel, then your knee. | They reach for your heel
open | b199 | Saddle escape | Open the triangle. | Their legs are locked high on your thigh
open | b200 | Kneebar defense | Bend it and lock your feet. | They hug a straight leg
go | headq | Your knee comes free.
go | open-top | You stand up and clear the leg.
`);
// how each position works: goal, where the weight goes, what they want, what to do first, common mistake
window.POSINFO=Object.fromEntries(`
stand|Get to a dominant angle or tie, then their legs or back.|Knees bent, weight on the balls of your feet, head over your hips.|To touch your legs or snap your head down.|Win the hands / Get an inside tie or grip / Make them step / Attack on the step|Standing straight up and square with your feet side by side.
head|Keep the head below your chest, then choke or go behind.|On the back of their head and neck, through your chest. Hips low, toes on.|To get their head up, or catch one of your legs.|Weight on the head / Control one arm / Move them / Choose the choke or the back|Kneeling back and holding with your arms.
guard-top|Get your posture, open the legs and pass.|Over your own hips, with your spine straight.|To break your posture and get an angle.|Posture / Hands to the hips / Open the guard / Control a leg as it opens|Leaning forward with your hands on the mat.
open-top|Get past the knees and pin the hips.|On your toes and forward, ready to change sides.|To keep feet or grips on you.|Clear the grips / Control a knee or ankle / Pass one side / Switch when they block|Standing still between their feet.
half-top|Flatten them and free your leg.|On their chest and shoulder, not on your knees.|To get on their side with an underhook.|Win the head / Win the underhook / Flatten them / Free the knee, then the foot|Fighting for your foot first.
side-top|Hold them flat until they make a mistake, then mount or submit.|Through your chest, across theirs. Hips low.|To get a knee or an elbow between you.|Turn the head / Block the hip / Settle / Attack the arm that moves|Rushing to attack before they stop moving.
kob|Make them push, and attack what they push with.|All on the shin across their belly. Other foot wide.|To push your knee off and get to their side.|Shin across / Post wide / Pull up on the grips / Attack the push|Sitting your weight back on the floor foot.
turt-top|Take the back or flatten them.|On their upper back, through your chest.|To stand, roll or get back to guard.|Chest on / Seatbelt / Break one corner / Hooks in|Riding too high over their shoulders.
mount-top|Stay on top, climb, then attack the arms and neck.|On their hips when they move, on their chest when they rest.|To trap an arm and bridge, or get a knee inside.|Ride the bridge / Climb past the elbows / Isolate an arm or the neck / Attack twice|Leaning forward on straight arms.
back-top|Keep chest contact and win the neck.|Pulled toward your chest. They rest on you.|Both shoulders on the mat, facing you.|Seatbelt / Hooks / Win the hand fight / Choke|Going for the choke while the hooks are loose.
guard-bot|Break their posture, make an angle, attack.|On your shoulders, with your hips light and moving.|To sit up straight and open your legs.|Break posture / Control an arm / Angle your hips / Attack, then switch|Lying flat and square, holding on.
open-bot|Keep your feet or grips on them, then off balance them.|On your side or seat, with your hips free.|To pin your legs and go around.|Get grips / Feet on / Move them / Sweep or stand up|Letting go of every grip at once.
half-bot|Get to your side, win the underhook, then sweep or recover guard.|On your side hip and elbow, never your back.|To flatten you and turn your head.|Get on your side / Block the crossface / Knee shield or underhook / Come up|Hugging them from flat on your back.
turt-bot|Get out soon: stand, roll or sit to guard.|Under you, on your knees and elbows, head up.|Hooks and your neck.|Elbows to knees / Hands guard the neck / Clear grips / Move|Staying still and waiting.
side-bot|Get a frame, get on your side, then get your knee in.|Off your back and onto one hip.|To turn your head and pin your hips.|Frames / Bridge / Shrimp / Knee inside|Reaching around their back or pushing with straight arms.
mount-bot|Protect your neck and arms, then bridge or shrimp.|In your heels, ready to bridge.|Your elbows away from your ribs.|Elbows in / Stop the climb / Bridge / Shrimp a knee through|Pushing on their chest.
back-bot|Protect your neck, then get your shoulders to the mat.|Falling to the side away from the choking arm.|An arm under your chin.|Two hands on the choking arm / Chin down / Shoulders to the mat / Clear the hook and turn|Fighting the legs with both hands.
`.trim().split('\n').map(l=>{const [k,goal,w,they,first,bad]=l.split('|');return [k,{goal,w,they,first:first.split(' / '),bad}]}));
// how the top person's posture changes everything in closed guard, from each side
window.POSTURE={
'guard-bot':{t:'Read their posture',why:'Almost every attack you have needs their head and shoulders over you. Sitting tall keeps their neck and elbows out of reach, so break posture first and attack second.',l:[
 ['Sitting tall','Your back is flat and your hips rest on the mat or on their thighs. There is little to attack yet. Pull with your knees and arms together, or sit up into them with the hip bump.'],
 ['Broken down','Your upper back stays flat and your hips come up as your legs climb their back. The triangle, the armbar and the guillotine are all close now.'],
 ['Standing up','Your hips hang off them and only your shoulders and head touch. Hold on and they can shake you open. Grab an ankle, or open your guard before they do.']]},
'guard-top':{t:'Why posture comes first',why:'With your back straight and your head over your hips, their arms cannot reach your neck and your elbows stay by your own body. That takes away most of their attacks before they start.',l:[
 ['Sitting tall','Your weight is over your own hips, so pulling on you moves them instead. You can work on opening the legs.'],
 ['Broken down','Your head is past your hips and your hands are on the mat. They can climb their legs up your back, and every attack is close. Get your posture back before you do anything else.'],
 ['Standing up','Their weight hangs on their own ankles, so the legs get tired and open. Keep your back straight and your knees bent, or they can knock you backward.']]}
};
// step by step details for moves that aren't in 3D yet: step detail ! mistake
window.MORE=Object.fromEntries(`
b26|Touch their hands or head first. The level change works when they look up or reach. ! Shooting from too far away. If you can't touch their chest, you can't reach their hips.|Drop by bending your knees until your shoulders are at their belt. Your eyes stay on their chest. ! Bending at the waist. Your head drops and the guillotine is there.|Your lead foot lands between their feet, or just outside one. Your ear presses on their ribs. ! Diving onto your knees and stopping there. Your back foot has to keep coming.|Hands go behind the knees or low on the thighs, with your elbows in tight. ! Reaching around the waist. High hands are easy to sprawl on.|Turn the corner. Push with your head to one side while you pull the legs to the other. ! Driving straight back. That's the direction they can sprawl.
b27|Cup high on the back of the head, and hold the arm at the elbow or wrist. Your elbow stays low. ! Grabbing the neck. The lever is shorter and they posture up.|Take a quick step back and slightly to the side. Their weight has to fall into the space you left. ! Pulling while your feet stay put. You pull them onto you.|Snap with your whole body, elbows toward your own hips. It's short and sharp. ! A long, slow pull. They feel it and stand up.|Land your chest on the back of the head right as their hands touch the mat. ! Standing and admiring it. They're back up in a second.|Control the chin and an arm, or start circling behind. Moving now is easier than moving later. ! Holding on with both arms and staying in front.
b28|Catch the wrist as it reaches for you. Grip with your thumb on the inside of their arm. ! Reaching out to grab an arm that's pulled back. You end up overextended.|Your other hand goes deep to the armpit side of the triceps, palm toward you. Four fingers hook, with no thumb needed. ! Cupping at the elbow. The arm bends and slips out.|Pull the arm across and down toward your far hip, and pull yourself toward them at the same time. ! Pulling only the arm. Their body stays where it was, and so do you.|Your outside foot steps past their foot as you pull. Chest touches the back of their shoulder. ! Stopping at their side. They square up right away.|Lock around the waist or take the far hip before you let the arm go. ! Letting go of the arm too early. It's the only thing stopping the turn.
b29|Collar and sleeve, both set before you sit. Pull once to see if they react. ! Sitting with one grip. They back up and you're on your seat for nothing.|The foot goes on the hip on the sleeve side. It controls how far away they are. ! Foot on the thigh or belly. It slips off and they step in.|Sit close, right by their feet, with your back rounded. ! Falling back or jumping. You can hurt their knees or your back.|Pull with your grips while your legs bring them in. Their head should come over yours. ! Waiting on your back. They settle and start to pass.|Lock your ankles high, or go straight to an attack while they're still catching their balance. ! Locking your guard low on the hips and resting.
b30|Hands locked below the ribs, near the belt line. One wrist held in the other hand is a strong lock. ! Locking high on the back. They bend away and step out.|Your ear goes to the chest on the side you'll step to. Hips come in under theirs. ! Leaving space at the hips. They sprawl out of it.|Step beside their leg, so your hips are at an angle. ! Standing right in front and trying to lift.|Your leg blocks behind the knee or heel. It's a wall for them to fall over. ! Kicking at the leg. Place it, then drive.|Drive with your chest and walk through them. Keep the lock until you land, and keep your weight off their knee. ! Falling straight down on the leg you hooked. That can injure their knee.
b32|Chest on the upper back, with your weight on your toes. ! Kneeling. They look up and stand.|Hold behind the near elbow or triceps. Pull it slightly in as you move. ! Leaving the arm free. They hook your leg or turn with you.|Take small, fast steps toward the side of the blocked arm. Your hips stay low. ! Running wide. The space lets them turn and face you.|Reach for the far hip bone and pull it to you. ! Grabbing the near side only. They roll away.|Chest to back, seatbelt next. Don't stop at their side. ! Standing up to celebrate the angle.
b31|The wrist bone goes in the middle of the neck, and your elbow is tight to their shoulder. ! Forearm on the chin or jaw. It hurts, but it isn't a choke.|Their head stays under your chest, with their ear by your ribs. ! Leaning back early. The head pops out.|Hold your own wrist or hand, with palms toward your chest. ! Interlacing your fingers. It's weaker and can hurt your hand.|In guard, close your legs or put a knee across the belly, so they can't pass while you squeeze. ! Finishing with your legs open. They jump to the side and it's gone.|Hips forward, chest up, and lift slowly with your forearm. ! Twisting the head to one side.
b33|The arm goes in deep, under the near armpit and out by the far side of the neck. ! Going in with only your hand. There's nothing to lock.|Lean your chest on the back of their shoulder to get the last few inches. ! Reaching with just your arm.|Biceps grip like a rear naked choke, with your elbow by their shoulder. ! Holding your wrist. It slips as they move.|Push down on their back with the other arm, so the shoulder closes on the neck. ! Leaving space behind the head.|Sprawl or lie on your side toward their legs, and close your elbows. ! Squeezing only with your arms. Your body weight finishes it.
`.trim().split('\n').map(l=>{const [k,...r]=l.split('|');return [k,r.map(x=>x.split(' ! '))]}));
