// How each move works: leverage, timing and the forces drawn on the bodies. Owned by the site.
// @id, then  L = leverage   T = what it takes away   W = when it's there
// step kind where | direction | name | detail
//   kind   >  your force    <  their force or weight    o  the point everything turns around    x  the post they can't use
//   >> or <<  the same, but the hardest push of the step: drawn as a bigger arrow
//   where  body parts as in study.js        direction  up, down, to:PART, from:PART (o and x have none)
window.FORCES=(t=>{const o={};let m;for(const l of t.trim().split('\n')){if(l[0]==='@'){m=o[l.slice(1)]={L:'',T:'',W:'',f:[[],[],[],[],[]]};continue}
  if('LTW'.includes(l[0])&&l[1]===' '){m[l[0]]=l.slice(2);continue}
  const a=l.split(' | '),[n,k,at]=a[0].split(' ');m.f[n-1].push({k:k[0],big:k.length>1,at:at.split('-'),to:a[1],n:a[2],t:a[3]})}return o})(`
@b1
L Two of your hands against one of their arms. That is a fight you win, so win it before you move anything else.
T The space behind your neck, then the leg that lets their hips follow yours.
W Move your hips once you own the choking arm. If they strip your grip, stop and win it back.
1 > Rh-pRf | down | Pull the arm to your chest | Hang the weight of both elbows on their forearm. Your back does the pulling, not your biceps.
1 < pRf | to:N | Where they want to go | Their forearm is trying to slide across the front of your neck. Your chin and hands fill that path.
2 > C | down | Let your weight fall | You don't push. You let your upper body fall to the underhook side, and they have to carry it.
3 > W | from:pW | Slide the hips away | Moving your hips out peels your back off their chest. That is the seal the choke depends on.
3 o C | - | Shoulders become the hinge | Once your shoulder touches, your hips can swing around it and they can't pull you back up.
4 > Lh | to:pLk | Push the hook off | Push along their shin toward the foot. The end of the leg is far weaker than the thigh.
4 < pLs | to:W | The hook pulls you back | This leg drags your hips to theirs. While it is in, every inch you win gets taken back.
5 > W | to:pW | Hips turn first | Your hips lead the turn and your chest follows. Turning the chest first leaves your back open.
@b2
L Your legs lift their whole body, and one shoulder is the corner they roll over.
T The hand and the foot on one side. You need both, because either one is enough to stop the roll.
W When their weight is forward and a hand is near your chest or the mat. If they are sitting tall, you'd be lifting for nothing.
1 > Rh-pLf | to:C | Glue the wrist to you | Their hand now moves only when your body moves.
1 x pLh | - | This hand can't post | This is the first of the two posts you need to remove.
2 x pLk | - | This foot can't step | This is the second post. That side is now an edge with nothing holding it up.
3 < pW | down | Their weight | It has to be over your hips. Bridging under empty space moves nothing.
3 > Rk-Lk | down | Load your feet | Heels close, knees up. Bent legs are a loaded spring, and straight ones have nothing left.
4 > W | up | Lift | Straight up first. This takes the weight off their knees so they can't dig in.
4 o Ru | - | Roll over this shoulder | Turn over the corner, not flat to the side. Their body has to follow the arm you're holding.
5 > C | up | Posture | You land inside their guard, so your back has to be straight before they close it.
@b4
L Bone holds weight better than muscle. A bent forearm with the elbow close keeps them out almost for free.
T Their chest-to-chest contact and the block at your hip. They need both to hold you.
W Right after the bridge, while they are settling back down. That is when they are lightest.
1 < pC | down | Their weight | It comes through the chest. The frame's job is to catch it before it lands on you.
1 > Lf-pN | up | The frame holds | You aren't pressing them off. You're giving their weight a post to rest on that isn't you.
2 > W | up | Short bridge | You only need an inch. It makes them light long enough to set the frame deeper.
3 > Lk | down | This foot drives | Push the mat away with this foot. The shrimp is a leg push, not an arm push.
3 > W | from:pW | Hips slide away | Because the frame holds them still, all of that push moves you.
4 > Rn | to:pW | The knee is a wedge | Your shin fills the space you made. Once it is in, they can't close it again.
5 > Rk | to:pW | Feet replace the frames | Your legs are longer and stronger than your arms, so give the job to them.
@b9
L Your hips drive up into theirs while their trapped arm holds the corner still.
T The hand they would catch themselves with. You are holding it.
W When their hand is on the mat and their weight is on it, or when they lean back away from you.
1 x pRh | - | Their hand is stuck | Their weight is on this hand, so it's slow to move. That is why the sweep is there.
1 > Lh | down | Post and sit up | Your hand lifts your body. You need to be tall for your hips to reach theirs.
2 > Rh-pRu | to:C | Trap above the elbow | Hug the arm tight to your ribs. Above the elbow, they can't bend it to pull out.
2 > C | to:pC | Chest closes the gap | No space between you means your hips move their whole body.
3 > W | up | Hips leave the mat | This is a bridge. The lift takes the weight off their knees.
3 > W | to:pW | Then into their belly | Up first, then through them.
3 > Rk | down | This foot pushes | The bump starts at this foot. Your hand only keeps you tall.
4 o pRu | - | They fall over this corner | With the arm trapped, nothing on this side can stop them.
4 > W | to:pC | Keep driving | If your hips stop, their weight settles back and the sweep dies.
5 > W | down | Sit into mount | Let your weight drop onto their belly as they land.
5 > Rh-pRu | to:C | The arm is still yours | They have one hand left to defend with.
@b10
L Both of your legs squeeze one neck, and their own shoulder is the other wall.
T Their posture. With their head up, they can pull straight out.
W The moment one arm is inside your legs and the other is outside.
1 > Rh-pLf | to:pW | One arm goes out | Push this hand to their belly. It opens the lane for your leg.
1 > Lh-pRf | to:C | One arm stays in | This arm ends up across their neck and does half the choking.
2 > W | up | Lift your hips | Height here decides everything. A low triangle sits on the shoulders and never reaches the neck.
3 > Rs-pN | down | The shin pulls the head down | Your leg is heavier than their neck is strong.
3 >> Lh-Rs | down | Your hand holds the shin | Your arm and leg make a closed loop around their neck.
3 < pC | up | They try to posture | With your hand on the shin this push is stuck, because they'd have to lift you.
4 >> Lh-Rs | to:Lk | Pull the shin into the lock | The hand brings the ankle to the knee. Without it, your legs have to find each other on their own.
4 > Ls | down | The knee clamps over the ankle | Your leg folds down on top and closes the lock.
4 o W | - | Turn around your hips | Swing your upper body toward their ear. Straight on, your leg is too wide for the gap.
5 > Rt-pN | to:pN | Your thigh closes one side | The pressure is on the side of the neck, not the windpipe.
5 > pRu | to:pN | Their shoulder closes the other | Squeezing your knees pushes their own shoulder into the other side.
@b11
L Their forearm is a long handle and your hips are the pivot just past the elbow. A small lift at the hips is a big force on the joint.
T Their posture, and the turn of the shoulder that would let the elbow point away.
W When a straight or half-straight arm crosses your centerline.
1 > Lh-pRf | to:C | Pull the arm across | The elbow has to pass your centerline, or it can slip back out.
2 > Lk-pW | to:pW | Push off the hip | This foot turns you. Without it, you'd drag yourself around with your arms.
2 o W | - | Spin around your hips | Your head swings toward their knee, so you end up straight across their arm.
3 > Rs-pC | down | Heavy leg | Pull your heel down. It folds them forward so they can't stand up and stack you.
4 > Ls-pH | down | The second leg shuts the door | With a leg over the face, they can't step over or turn in.
5 o W | - | The pivot | Your hips go just past the elbow. If the elbow sits below them, it bends and slips out.
5 > pRh | to:C | The long end comes down | Hold the wrist to your chest, thumb up. The farther from the elbow, the less you need.
5 > W | up | Lift slowly | This is where the force comes from. Go slowly, because the elbow gives little warning.
@b12
L When you stand, their legs have to hold up their own body. Your hips only have to open what is already tired.
T Their pull on your posture and one of their hands.
W After you've won posture and pinned a wrist. Standing bent over gets you swept.
1 > Rh-pW | to:pW | Hold the hips down | Straight-ish arms, elbows in. Hips that can't lift can't attack.
1 > C | up | Grow tall | Stack your head over your hips. A straight spine carries their pull with bone.
2 > Lh-pRf | to:pW | Pin the wrist low | A hand stuck on their belly can't grab your ankle when you stand.
3 > Lk | down | Stand on this side first | You step up on the side where you hold the wrist, so there's no hand to sweep it.
4 < pW | down | Their weight hangs | Now their ankles have to hold all of this.
4 > W | to:pW | Hips forward | This wedges the locked ankles apart. Your legs are doing it, not your hands.
4 > Lh-pRt | down | Push one knee down | You only need to open one side.
5 > Rk | from:pW | Step back | Distance and a wide stance stop them from closing it again.
@b13
L All of your weight runs through one shin onto one thigh. A leg can't lift a whole person.
T Their knee shield and the underhook. Those are the only two things that stop this pass.
W When one of their legs is flat or you can push it flat, with your knee already past their knees.
1 > Lh-pRs | down | Flatten the bottom leg | A leg on the mat can't hook, frame or push.
2 > Rs-pRt | down | Your shin is the clamp | Let your weight sit on it. If you hold yourself up, the leg slips out.
3 > Rf-pLu | up | Lift the far arm | This stops them from turning into you. Their underhook here would put them on your back.
4 > C-pC | down | Weight on the chest | Put your weight high on them, not back on your knees.
4 < pC | to:C | They try to turn in | Everything they do from here starts with getting on their side. Keep both shoulders flat.
5 > Rk | from:pRt | Pull the foot free | It comes last, once the shoulders are pinned and nothing can chase you.
@b14
L Your whole body moves around their legs while your straight arms hold them in place for a second.
T Their feet. If their feet aren't on you, there is no guard.
W When both feet are in the air or on your hips, and you have both pant legs or shins.
1 > Lh-pRs | down | Grip near the knee | Close to the knee you control the whole leg. At the ankle, they can still bend and pull away.
2 > Rh-pLs | down | Push the legs to the mat | Drop your chest weight down through straight arms. Arms alone won't hold two legs.
3 > Lk | down | Drive off this foot | Two quick steps. Your feet pass while their legs are still pinned.
3 > Lh-pRs | from:W | Hold the legs away | Keep pushing until your hips are past their knees.
4 > C-pC | down | Fall on them | Replace your grips with your body before they turn to face you.
5 > W | down | Hips low | Low hips close the gap at their hip, where a knee would come back in.
5 x pLn | - | This knee can't come in | Block the near hip and there's no path for the knee.
@b15
L Your shoulder turns their head, and the body follows the head. You steer all of them from there.
T Their side. On their side they can move and hold. Flat, they can do neither.
W After you've won the underhook or crossface. Fighting for your foot first keeps you stuck.
1 > Lf | to:pH | Turn the head away | Push with your shoulder and the bone of the arm. They can't bridge toward you with the head turned.
2 > Rf-pLu | up | Lift the far arm | It takes away their underhook and pulls that shoulder off its base.
3 > C-pC | down | Flatten both shoulders | Drive forward from your toes, so your weight goes through their chest.
3 > Lk | down | Weight comes from this foot | Get up on your toes. On your knees, half your weight goes into the mat.
4 > Rn | to:pC | Knee slides high | Point it at the far armpit. Once the knee is out, only a foot is left to free.
5 > Rk | from:pRt | Kick the foot free | Small wiggles. Keep the chest down, or they follow you back to their side.
@b16
L You hold up as little of your own weight as you can. Every pound on your knees is one they don't have to carry.
T Three things: the turn of the head, the near-side frame and the hip escape.
W Any time you land here, for a few breaths before you attack.
1 >> C-pC | down | Sternum on sternum | Lie square across them so your weight spreads over the whole chest. If it sits on one rib or on your own knees, they can breathe and turn.
1 > Rs | to:pW | Knee closes the hip | This blocks the space where the elbow and knee would meet.
2 >> Lu-pH | to:pH | Drive the shoulder through the jaw | This is the hardest push you have here. Come from your toes, through your chest and into the point of the shoulder, until the face looks away. They bridge where they look, so now the bridge goes nowhere useful.
2 > C-pC | down | The chest stays heavy | Lean toward the head without lifting your ribs. Both pressures work at once.
3 > Rf-pLu | up | Lift the far shoulder | They need this shoulder to turn into you.
4 < pW | up | Their bridge | They push their hips up to roll you. It's strong, but it doesn't last.
4 >> C-pC | down | All your weight in the chest | With your knees off the mat, the bridge has to lift your whole body.
4 > Lu-pH | to:pH | The crossface never lets up | Your legs move, your shoulder doesn't.
4 > Lk | down | Toes drive forward | Push the mat back with your toes, so your weight goes forward into them.
5 o C | - | Turn around your chest | Your chest stays in place and only your hips switch. Contact never breaks.
@b17
L You are already past the legs, so gravity does the work. You only have to keep the elbow and knee from meeting.
T The near elbow. With it on the hip, there's no room for your knee.
W When their near elbow is away from their ribs, or right after they push on your neck.
1 > Lh-pRu | to:pH | Push the elbow up | Walk it toward their head. It opens the whole side of their body.
2 > Rh-pW | down | Pin the hip | A hip that can't lift can't bring a knee up.
3 > Rn | down | Knee cuts to the mat | It stays low, like it's wiping their belly. Swinging the leg over gives them time and space.
3 > C-pC | down | Chest stays heavy | This is what keeps them from turning while your leg moves.
4 > Rk | to:pW | Pull the foot in | Half guard catches loose feet. Glue your heel to them.
5 > W | down | Settle first | Sit low until they stop moving, and then climb.
@b18
L The wrist stays still and the elbow lifts, so the bent arm works like a crank on the shoulder.
T Their chance to straighten the arm. Keep the elbow bent and close to the ribs.
W When their hand points up beside their head, or they push at your neck with a bent arm.
1 > Lh-pLf | down | Nail the wrist down | Lean on it with your body. Push with your weight, not your grip.
2 > Rf | to:pLu | Slide under | Your forearm goes under the upper arm, close to the elbow.
3 > Rh-Lh | down | Lock the figure four | Now your two arms are one frame, and all of your weight sits on their wrist.
4 > pLe | to:pW | Drag the elbow down | Pulling the elbow toward the hip takes the slack out before you lift.
5 > pLe | up | The elbow lifts | Slowly. The shoulder reaches its limit early here.
5 o pLh | - | The wrist is the hinge | It stays on the mat the whole time. If it floats, the pressure disappears.
@b19
L You hold with your legs and hips, and your hands are free to catch your balance.
T The space under your hips, and the post they need to finish a bridge.
W All the time. Reset to this after every bridge before you attack.
1 > Rn | to:Ln | Squeeze with the knees | Your knees hug the ribs, so when they turn, you turn too.
2 > W | down | Sink the hips | Push your belt line toward the mat. Sitting up on your knees gives them room to bring an elbow in.
2 < pW | up | Their bridge | It comes from here. Low hips feel it early.
3 > Lh | down | Catch yourself | The post is out on the side they bridge to, wide and early.
3 < pRh | to:Lh | They want your arm | If they trap the arm you post with, the roll works. Post, and then take it back.
4 > W | down | Drop back in | They're tired after a bridge. Put the weight back right away.
5 > Rn | to:pH | Climb | Every inch your knee moves up lifts their elbows away from their body.
@b20
L Your hips are the pivot, and their arm is the lever. All the force from your legs goes into one elbow.
T Their shoulder's room to turn, and their two hands holding each other.
W When they push on your chest and the elbow leaves the mat.
1 > Rh-pRf | to:C | Hug the arm | Squeeze it to your chest with the forearm bone. Hands get stripped, but a hug doesn't.
1 > C | down | Lean on them | Your weight stays on their chest while you turn. Leaning back lets them sit up.
2 > Ln | to:pH | Knee by the head | It shuts the space where the elbow would escape.
2 o W | - | Turn around their shoulder | Your hips pivot in place over the shoulder and never slide away from it.
3 > Ls-pH | down | Leg pins the head | They can't sit up without the head coming first.
4 > W | to:pRu | Sit close | Sit on the shoulder. A gap here is the most common way they get out.
4 > Rn | to:Ln | Pinch | Squeezed knees keep the elbow from sliding down past your hips.
5 o W | - | The pivot | It has to be just past the elbow for the lift to hit the joint.
5 > W | up | Lift slowly | Wrist on your chest, thumb up, hips rise an inch at a time.
@b133
L You take away their lever. Their arms are strong while the elbows are at the ribs and weak once they're up by the ears.
T Their frames on your hips, then the space their elbows need to come back down.
W When they push your hips with straight arms, or right after a bridge lands.
1 > Rh-Lh | down | Weight on your hands | Your knees get light, so they can slide without losing balance.
1 < pRf | to:W | They push your hips | This is the push you want to climb above.
2 > Lh | to:pH | Elbows go up | Slide the arm up toward their head. Pushing it along the mat is easier than lifting it.
3 > Rn | to:pRu | Knee fills the gap | It blocks the elbow from coming back to the ribs.
3 > W | to:pH | Hips follow the knees | Move your seat up with you, or your weight stays on the belly.
4 > Rt | to:Lt | Squeeze in | Your thighs hold the ribs and the arms at the same time.
5 > W | down | Heavy on the chest | The ribs have to lift you on every breath.
5 < pW | up | Their bridge | From here it only lifts their hips. Your weight is too far up for it to tip you.
@b129
L Your seat holds the shoulder down and your legs hold everything around it. The arm has nowhere to go before you even lie back.
T The elbow's path to the ribs, then the space beside the head.
W When they keep both elbows tight to their ribs in high mount.
1 > Lh-pRu | up | Pry with your whole body | Your hand hooks under the elbow and your chest leans it up.
2 > Ls-pRu | to:pH | Shin wedges the shoulder | It tips them a little onto the far side, and the arm comes up.
3 >> W-pRu | down | Sit on the shoulder | This is what makes the S-mount work. Your weight goes here, not on your feet.
3 > Rk | to:pC | Foot hugs the far side | It stops them from turning away from you.
4 > C-pRf | from:pC | Hug and lean | Your back pulls the arm up as you lean to the head side.
4 < pRf | to:pC | They hide the arm | They try to lock their hands. The hug gets there first.
5 o W | - | Turn on the shoulder | Your hips spin in place. If they slide back even a little, the elbow gets out.
5 > Ls-pH | down | Leg pins the head | They can't sit up or roll toward you.
5 > W | up | Lift slowly | Only after your knees are pinched. An inch at a time.
@b21
L Your arm closes like a nutcracker around the neck, and your back closes it.
T The hand that is defending. There are two of their hands and you only have to beat one at a time.
W When the chin is up or one of their hands leaves the fight.
1 > Rh-Lh | to:C | Clamp them to your chest | The seatbelt holds their upper body. There's no choke without it.
1 > Rk | from:Lk | Hooks pull apart | Light outward pressure inside the thighs moves their hips wherever you want.
2 > Lh-pRf | down | Peel the hand | Pull the wrist down and away from the neck. You only need a gap for a second.
3 > Rf | to:Rh | Elbow under the chin | Slide in until your elbow lines up with the chin. Too shallow and you squeeze the throat instead of the sides.
4 > Lh-pH | to:C | Close the door | The hand behind the head brings the head forward into the choke.
4 > Rh | to:Lu | Lock to your biceps | Now the two arms can't come apart, even if your grip gets tired.
5 > C | to:pC | Your chest is the engine | Breathe in and push your chest forward. That tightens all sides at once.
5 > Rf | to:pN | Upper arm and forearm squeeze | One goes on each side of the neck. If they cough, you're on the throat, so reset the elbow.
@b22
L Your hook lifts one hip, which weighs far less than the whole body. The rest follows it.
T The space under your chest. They need it to get their shoulders to the mat.
W As soon as their shoulders start to slide. Late, and you're holding a person who already turned.
1 > C-pC | to:pC | Chest follows | Push your chest into their shoulder blades and go where they go.
2 > Rh-Lh | to:C | The seatbelt steers | On the choking side, the mat holds your arm in place, and they can't turn past it.
3 > Rk-pRt | up | The hook lifts | Curl your foot up under the thigh. Their hips swing back in front of yours.
3 < pW | down | They try to scoot down | They want their hips on the mat and past your leg. The hook catches them.
4 > Rh-Lh | to:C | Pull them back on top | Hug them in and sit up slightly, so their weight is on your chest again.
5 > W | to:pW | Follow to mount | When the hook is gone, use their turn. Your hips follow theirs and you end up on top.
@b23
L You use your whole body on one leg. They have to stand on what's left.
T First their foot, then their balance on the other one.
W When the lead leg has weight on it, or it steps toward you.
1 > Rh-pLf | to:C | Tug them onto the leg | A small pull makes them step. A leg with weight on it can't be pulled away quickly.
2 > W | down | Drop the hips | Bend your knees, not your back. Your power is under you.
3 > H-pC | to:pC | Your head is a post | Head tight on the inside keeps them from squaring up or wrapping your neck.
4 > Rh-Lh | to:C | Pull the leg in | Hug it above the knee and pinch it with your thighs. Now it belongs to you.
4 < pW | down | All their weight on one foot | They have one leg to stand on and no way to step.
5 > C | down | Shoulder on the thigh | Lower your chest and turn as you step back. The weight goes down onto the leg you hold.
5 o pRk | - | They fall around this foot | It's the only thing on the mat, so any pull across it takes them down.
@b24
L Your hips are heavy and far away. Their arms have to hold you up from their weakest position.
T Your legs. They can't lift what they can't reach.
W As their head drops and before their hands lock behind your knees.
1 > Lh-pRu | to:pC | Stop the shoulders | Your hands slow the shot down just enough for your hips to move.
2 > W | down | Hips down and back | Throw your belt line at the mat. Bending over at the waist keeps your legs in reach.
2 < pC | to:W | Their drive | It runs forward and up. You meet it with weight going down.
3 > C-pC | down | Weight on the upper back | High on the back, by the shoulder blades, so they carry you with a bent spine.
4 > Rh-pN | down | Pull the head down | If the head can't come up, the body can't either.
5 o C | - | Circle around your chest | Your chest stays on their back like a pin, and your feet walk around it.
@b25
L Your body weight against four fingers and a thumb. The thumb side is the gap.
T Their first grip. Most attacks need one to start.
W Right after they grab, before they pull or add a second hand.
1 < pLh-C | from:C | They pull | A grip is a leash. Your stance keeps the pull from moving your feet.
2 > Lh-pLf | to:pLf | Lock the wrist first | If the arm can follow you, the grip never breaks.
3 > Rh-Lh | to:pLh | Aim at the thumb | Fingers are strong together, and the thumb is alone.
4 > W | from:pW | Hips go back | Your body leaves and your hands stay firm. That's more force than any arm pull.
4 > Rh-Lh | to:pC | Hands push away | You push the grip off as your body pulls the cloth out. The two directions together break it.
5 > Rh-pC | to:pC | Your grip goes in | They are empty-handed for a moment. Take what you want now.
`);
// why it works, for the moves that aren't in 3D yet
window.WHY=Object.fromEntries(`
b3|Your elbow and knee are the wall. Each small shrimp makes space on one side, and a leg fills it before they can close it. You take back guard one leg at a time instead of lifting anyone.
b5|The underhook turns you to face them and stops them from flattening you. Once you're on your side with your head up, you aren't pinned any more. You're in a scramble on their leg.
b6|The underhook puts your shoulder behind theirs, so they can't push back into you. Your legs hold one of theirs, so as you drive, they have no foot to step out with.
b7|Your shin carries their weight with bone, so your arms are free. It also keeps their chest off yours, and they need chest contact to flatten you.
b8|Pulling them forward puts their weight on your shin and takes it off their knees. Then your top leg pushes high while your bottom leg cuts low, and opposite pushes tip a body over.
b26|Bringing both knees together takes away their base. Your drive hits above it, and they can't step because you're holding the legs they'd step with.
b27|A head weighs a lot, and the body follows it. When they push into you and you step away, their own push keeps going down.
b28|Pulling the arm across turns their shoulder, and that opens their side. You aren't moving them. You're using the arm to pull yourself around.
b29|The foot on the hip and the grips control the distance on the way down. You choose when you land, so they can't pass while you're falling.
b30|With your hips under theirs, their weight sits on you and not on their feet. Your leg behind the knee stops the step that would save them.
b31|Your wrist bone and chest close the space around the neck. Lifting with your hips tightens it from below while your weight keeps the head from popping out.
b32|Your chest pins them in place, so it works like a hub that you circle around. Blocking the near arm stops them from turning with you.
b33|Their own trapped arm closes one side of the neck, and your arm closes the other. The deeper your arm goes, the less space is left.
b34|Your knee behind the tailbone holds their hips still. As you sit back, their legs have to stretch around you until the ankles can't stay locked.
b35|An armbar needs their hips under your elbow. Stacking moves the hips off that point, and your weight bends them so they can't extend.
b36|Folding their knees to their face takes away their hips, and guard comes from the hips. Your weight rests on their shoulders, so they can't turn.
b37|Your arms around the waist mean every hip movement also moves you. Their hooks can't lift when you sit low and turn both knees to one side.
b38|Your wrist bone presses on the Achilles while your hips push the leg away. Their foot is trapped in your armpit, so all of the bend goes into the ankle.
b39|One leg pulled across turns both hips away. With their hips facing the wrong way, neither leg can get back in front of you.
b41|A knee shield works because the knees are apart. Stack them and one leg traps the other, so you go past both at once.
b42|Two of your arms turn one of theirs, with the elbow bent so it can't slide out. The hand goes behind the back, and the shoulder runs out of room.
b43|When they turn away, they face the mat and can't see or grab you. Chest contact means there's no space for them to turn back.
b44|All your weight goes through one small point. Pushing on it brings their arms away from their body, and that opens the attacks.
b45|By turning away they give you their back. The seatbelt locks the upper body before the hooks lock the hips, so they can't stand or square up.
b46|Holding your own wrist makes a frame that is stronger than one arm. Keep the elbow tight to you and the turn goes straight into the shoulder.
b47|Your biceps close one side of the neck, and your shoulder and ribs close the other. Sinking your weight tightens it, so your arms can stay relaxed.
b48|They straighten the arm for you by pushing. You keep the shoulder pinned, turn around it, and your hips end up under the elbow.
b49|Both grips are fixed, so when your body turns, the collar winds up like a twisted towel. The turn does the choking.
b50|Your shin already pins them. Sliding the knee down keeps the pressure on, and there's never a gap for their knee.
b51|Two forearms cross with the collar behind the neck. When your elbows come back, the wrists turn in and close both sides.
b52|The wrist is stuck to the mat and the arm is bent. Dragging the elbow down takes the slack out, so a small lift is all it takes.
b53|Their own shoulder closes one side of the neck and your arm closes the other. Your head keeps their arm from slipping back.
b54|One knee behind the back and one foot at the belly work like a chair. When they turn back you're already in place, and when they keep turning you take the back.
b55|Your sleeve joins your two arms into a loop. Straightening one wrist tightens it, so it works with no space at all.
b56|The collar goes around the neck, and your leg pushes the body away from it. The two directions pull against each other like a drawn bow.
b57|The high elbow is already away from the body. Moving your hips to an angle puts them beside the shoulder, so the arm can straighten over them.
b58|You are behind them, so they can't see or stop your step. Blocking one leg gives them something to trip over as you turn them.
b59|Each hook takes away a direction. The first opens their hips, and rolling toward it makes room for the second.
b60|One side of the collar is held still by your grip. Walking around the head tightens it, and your hip keeps them from following.
b61|A turtle stands on four points. Take away the arm and knee on one corner and push across it, and there's nothing there to stop them from tipping.
b62|Their hand is behind them, where the arm is weakest. Your closed guard stops them from rolling out, so the turn stays in the shoulder.
b63|They push the neck into your arm themselves. Closing your guard keeps them from backing out, and your hips do the stretching.
b64|The deep hand goes behind the neck and the second hand crosses it. Your legs pull them down into the grip, so they help the choke.
b65|Your leg locks the shoulder while you hold the waist, so the body can't turn. Moving forward turns the arm behind the back.
b66|You hold the feet and push the hips. Feet that can't step back can't stay under them.
b67|Their arm is across your body, so it can't come back to block you. Your chest pins it, and the whole side is open to climb.
b68|The trapped arm and hooked leg are on the same side, so there's no post there. Your swinging leg adds speed that your arms couldn't.
b69|Three points move in two directions. Their hip goes back, while the ankle and knee stay forward, and they sit down.
b70|Stepping back from the tripod puts their weight on the other leg. The sickle cuts that same leg while your foot pushes the hip.
b71|Falling to the side takes their weight off the far knee. Your hook lifts that side, and the arm you trapped can't catch them.
b72|Your legs hold one of theirs from inside, and your hips are under them. A knee that points up keeps the leg from stepping out.
b73|They're already leaning. You move your hips out of the way, and the pull sends the head where your hips used to be.
b74|Closed guard removes the space they're using to pressure you. Their weight, which was the problem, now breaks their posture.
b75|Their weight is past you, so there's nothing behind them to hold you. The underhook pulls you around the hip while they fall forward.
b76|You hold the foot they would post with. Your shoulder pushes across it, and they tip over the leg they can't move.
b77|Their arm reaches over you and away from their body. Pinned to your chest, it has no strength, and even the grip alone can turn them.
b78|You have to make the space before you can use it. The frames hold them still, the shrimp moves you, and the knee goes in the gap.
b79|All their weight is on one narrow shin. Push the knee a few inches and there's nothing under them, and then your hips slide out.
b80|Your elbows and knees close every gap they would hook. You give up the pin for a position where your legs are under you again.
b81|The armbar only works on a straight arm. Locked hands keep it bent while you turn your thumb and shoulder down and come out on top.
b82|Crossed ankles stack one of their feet on the other. Your leg closes over them, and your hips bend the ankle the wrong way.
b83|One hook only controls one side. Turn to the open side and their hips have nothing to stop you with.
b84|You trap the arm they'd post with. When you roll over that shoulder, their arm takes them with you.
b85|Your posted hand and foot make a gate, and your leg swings through it. You end up facing them before their weight can follow.
b86|When they sprawl, their weight goes back. That makes room for your head and one foot to come up, and the leg is right beside you.
`.trim().split('\n').map(l=>l.split('|')));
