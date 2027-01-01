// More moves for the tree. Owned by the site. None of these need 3D: they show as steps until an animation exists.
// @id | position | name | when they do this | where it lands (a position, or tap) | group on the tree (optional)
//   five lines: step | small detail ! common mistake
//   tip: one line to remember      why: why it works      warn: safety note, shown in red (optional)
//       - they do this > you do this > where it lands
window.MOVES=(t=>{const L=[];let m;for(const l of t.trim().split('\n')){if(!l)continue;
  if(l[0]==='@'){const [id,p,n,w,to,g]=l.slice(1).split(' | ');L.push(m={id,p,n,w,to,g,s:[],d:[],re:[]});continue}
  if(l.startsWith('tip '))m.t=l.slice(4);else if(l.startsWith('why '))m.why=l.slice(4);else if(l.startsWith('warn '))m.warn=l.slice(5);else if(l.startsWith('- '))m.re.push(l.slice(2).split(' > '));
  else{const [s,d]=l.split(' | ');m.s.push(s);m.d.push(d.split(' ! '))}}return L})(`
@b87 | stand | Ankle pick | Their front foot is flat and close to you | open-top
Get a collar tie and pull on the back of their head | Hang the weight of your forearm on them so they lean over their front foot. ! Going for the foot first. They see it and step back.
Step back and circle so that foot has to carry them | A foot with weight on it can't lift. Move until you feel them get heavy. ! Standing still and reaching.
Drop to your lead knee and cup the heel | Palm behind the heel, fingers around the outside. Your head stays up. ! Grabbing the toes or the pants. The foot slides out.
Pull the heel up as you push their head past it | Head goes one way, foot goes the other. ! Only lifting the foot. They hop on the other leg.
Follow them down and keep the ankle | Stand up into the pass while you still own the foot. ! Letting go once they fall.
tip Steer the head over the foot, then take the foot away.
why Their head and foot are the two ends of one lever. You push the top past the bottom while the bottom can't step.
- They step the foot back > Pull the head down and take the front headlock > head
- They hop on the other foot > Lift the heel high and switch to a single leg > open-top
@b88 | stand | Fireman's carry | You own one arm and their feet are square | side-top
Get a tight grip above their elbow, or a Russian tie | Pull that elbow toward your chest so there's no space under it. ! Holding only the wrist. The elbow bends and the arm comes out.
Drop to your knee between their feet | Your knee lands deep, right under their hips. ! Landing short. You end up under their chest with their weight on you.
Pull the arm over the back of your neck | Your head comes up tight against their ribs under that armpit. ! Leaving your head down in front. They sprawl on it.
Hug the thigh with your free arm | Reach between the legs, elbow deep behind the thigh. ! Reaching around the knee. You lose the lift.
Pull the arm down and tip them over your shoulders | Turn your head and look toward the trapped arm. Land on your side and go chest to chest. ! Trying to lift them straight up. You tip them, you don't stand with them.
tip Arm down, leg up. You are the seesaw in the middle.
why Your shoulders sit under their center of weight. Once the arm goes down and the leg goes up, there is nothing holding them on top.
- They pull the arm out > Stay in and finish as a high crotch > open-top
- They sprawl their hips back > Bring your head up and circle to their back > back-top
@b89 | stand | Duck under | Their elbow lifts while you're tied up | back-top
Tie up with a collar tie and hold inside their other biceps | Pull a little so they push back and lift the elbow. ! Being in a hurry. The elbow has to come up first.
Pop the elbow up with your inside hand | A short lift is enough. You only need room for your head. ! Throwing the arm across your body.
Step in deep and lower your head under the armpit | Bend your knees, not your back. Your ear slides along their ribs. ! Ducking from far away. You run into their elbow.
Bring your head up tight behind the shoulder | Look up and lean your head back into them so they can't turn. ! Leaving a gap. They whip the arm down and catch your head.
Lock around the waist and step behind | Hips tight to theirs before you try to take them down. ! Reaching for the waist from the side.
tip Your head goes where their elbow was.
why Their arm is the door. When they lift the elbow, there is a straight path to their back with no legs in the way.
- They clamp the arm down > Stop there and hit a double leg > guard-top
- They turn with you > Keep your head tight and switch to a body lock > side-top
@b90 | stand | Outside reap | Their weight sits back on one heel | side-top
Get a collar and sleeve, or an underhook and wrist | Your collar hand sits high so your elbow can press on their chest. ! Low grips. You can't tip the shoulders.
Step beside that foot, close to them | Your standing foot lands level with theirs, hip to hip. ! Stepping short. You reach with the leg and get countered.
Push their shoulders back over that heel | Pull the sleeve to your hip and drive your chest through theirs. ! Attacking the leg while they still stand straight.
Swing your leg past and reap the back of their leg | Calf against calf, toes pointed, like kicking a door shut behind you. ! Hooking with your foot only.
Bow forward as the leg goes | Keep the sleeve so they land flat and you land in side control. Go easy with new partners. ! Letting go and leaving their head to hit the mat.
tip Tip the shoulders first. The leg only finishes it.
why They're already balanced on one heel. You move their upper body behind it and take away the only leg that could step.
- They step the leg back > Turn in for the hip throw > side-top
- They lean forward to save it > Pull them down with the snap > head
@b91 | stand | Inside trip | Their feet are wide and square to you | guard-top
Get chest to chest with an underhook or body lock | Your head is on the underhook side, tight to their jaw. ! Trying it from arm's length.
Push them back so they have to step | You want weight on the leg you're about to hook. ! Hooking a leg that isn't loaded. They just lift it.
Step between their legs and hook the near leg | The back of your calf hooks behind theirs, toes sweeping along the mat. ! Lifting the foot high. You fall over.
Drag that foot in a half circle | Outward and away from their other foot. ! Pulling it straight toward you.
Drive your chest through and follow them down | Land inside their guard with your posture ready. ! Stopping when the foot comes up. Keep walking.
tip Chest forward, foot backward, at the same time.
why Wide feet are strong side to side and weak front to back. You remove one foot and push straight through the weak line.
- They pull the leg out > Follow with a double leg > guard-top
- They overhook and turn you > Stay tight and go to the body lock > side-top
@b92 | stand | Hip throw | They stand tall and push into you | side-top
Get a sleeve and reach around their waist or under the arm | Pull the sleeve up and out like you're checking a watch. ! Hanging on their neck without the sleeve.
Turn your hips in front of theirs | Your feet land inside theirs, both pointing the way they face. ! Turning halfway. Your hip has to pass across theirs.
Sink your hips below their belt | Bend your knees until your belt is lower than theirs. ! Bending forward from the waist to lift. That's your back doing the work.
Straighten your legs and load them on your hip | They should feel light before you turn. ! Pulling them over with your arms.
Turn your head and roll them over | Look where you want them to land and hold the sleeve all the way. ! Letting go of the sleeve. You lose the pin.
tip Hips under, legs straighten, then turn.
why Their push gives you the speed. Your hips go under their center of weight and your legs do the lifting.
- They drop their hips > Switch to the outside reap > side-top
- They step around you > Take the single leg as they circle > open-top
@b93 | stand | Shoulder throw | They push with a stiff arm | side-top
Catch the sleeve of the pushing arm and pull it up | Their elbow has to come away from their body. ! Pulling it down. They stay heavy.
Step across and turn your back to them | Pivot on the ball of your foot with your knees bent. ! Turning with straight legs. You end up under nothing.
Put your free arm deep under their armpit | The crook of your elbow clamps on their upper arm. ! Only catching the forearm. It slips and hurts your elbow.
Pull the arm across your chest until their weight is on your back | No gap between your back and their chest. ! Bending over before they're loaded.
Straighten your legs and look at your own hip | They go over your shoulder. Keep the arm and drop to side control. ! Diving to your knees fast on a hard mat.
tip Pull them onto your back, then stand up.
why A stiff pushing arm is a handle. You turn under it, and their own push rolls them over your shoulder.
- They sink their weight back > Reap the leg behind you as an outside reap > side-top
- They hug your back > Hand fight and turn to face them > stand
@b94 | stand | Foot sweep | They step sideways without lifting much | side-top
Move them side to side with your grips | Two or three steps the same way, so the rhythm is easy to feel. ! Pulling against their direction.
Wait for a foot that's about to land | The moment between light and heavy. ! Kicking a foot that already has weight on it.
Sweep that foot toward their other foot | Sole of your foot on the outside of their ankle, leg straight. ! Kicking the shin. It hurts both of you.
Turn your hands like a steering wheel | Pull down on the sweeping side and lift on the other. ! Only using your foot.
Keep the sleeve and follow to the mat | Knee on belly or side control is right there. ! Standing to admire it.
tip Sweep it just before it lands.
why A stepping foot carries no weight for a split second. You move it while their body is already going that way.
- They step over your foot > Keep going the same way with an inside trip > guard-top
- They pull back > Shoot the double leg > guard-top
@b95 | stand | Circle throw | They lean in and push hard | mount-top
Get two good grips, collar and sleeve | Straight arms, so their push goes into your frame. ! Loose grips. You land under them with nothing.
Step close and put one foot low on their belly | Foot goes at the belt line, toes turned out a little. ! Foot high on the chest. They fold over it.
Sit right under them, not away from them | Your backside lands near your own heel. ! Falling back. You stretch out and they drop on you.
Pull with your hands and push with your foot | Pull toward your forehead as the leg extends. ! Pushing with the leg before they're over you.
Hold the grips and roll over your shoulder to the top | You land in mount if you keep the pull going. ! Letting go when they go over.
tip Get under them. The throw is a rocking chair, not a kick.
why They give you their weight by pushing. You drop under it and turn a straight push into a circle.
- They step to the side of your foot > Hook the leg with your other foot and play open guard > open-bot
- They sink back > Come up on top into a pass > open-top
@b96 | stand | Butterfly hook throw | They bend over and hold on | mount-top
Get an underhook and trap the other arm | Your chest is tight and your head is up on the underhook side. ! Doing it with two loose sleeve grips.
Step in and put your shin between their legs | The hook goes inside the thigh on your underhook side. ! Hooking the knee. There's no lift there.
Sit down close under their hips | Straight down, chest to chest. ! Dropping back flat.
Lift with the hook and pull the trapped arm | Go over your shoulder on the trapped side, like a butterfly sweep. ! Going straight back over your head.
Roll through on top | Keep the underhook the whole way and settle in mount. ! Opening your arms while you roll.
tip It's a butterfly sweep that starts standing.
why A person bent forward has their weight past their feet. The hook only has to lift the hips a little and they roll.
- They post the leg out > Sit up into the single leg on that side > open-top
- They hold your head > Close your guard and start from there > guard-bot
@b97 | stand | High crotch | They square up and block your single leg | open-top
Hold a wrist and get close enough to shoot | You can touch their hips before you drop. ! Shooting from far away with nothing in your hands.
Shoot with your head outside and wrap high up the thigh | Your shoulder sits in the crease of the hip, ear tight to their side. ! Head low and loose. That's the guillotine.
Bring your trail foot up beside theirs | Your hips have to come under you before you lift or turn. ! Staying on your knees.
Reach your outside hand to the far leg | Now you have both legs. ! Pulling on one leg with both arms while they balance.
Turn the corner and run your feet | Cut toward the far side and finish on top. ! Pushing straight back into their sprawl.
tip Head outside, shoulder in the hip, then both legs.
why Your shoulder is above their knee, close to their weight. From there one hand is enough to turn the shot into a double.
- They sprawl and whizzer > Turn the corner to their back > back-top
- They hop and circle > Lift the leg and finish the single > open-top
@b98 | stand | Standing collar drag | Their collar hangs loose and forward | turt-top
Get a deep grip on the same-side collar | Four fingers inside, knuckles against their collarbone. ! A shallow grip. The gi slides and they stay put.
Step back and to the side of the grip | Make a path for them to fall into. ! Staying in front. They land on you.
Pull the collar down past your hip | Drop your weight with the pull, like closing a heavy window. ! Pulling with your arm only.
Move your feet and get beside them | You should be at their shoulder when their hands hit the mat. ! Watching them fall.
Put your chest on their back | Get your seatbelt before they build back up. ! Diving for hooks first.
tip Move out of the spot you want them to land in.
why The collar pulls on their neck and shoulders, far from their feet. When you clear the space in front, their own step carries them down.
- They post and stand back up > Go straight into the single leg > open-top
- They pull back hard > Follow into an inside trip > guard-top
@b99 | stand | Knee tap | You have an underhook and they step back | side-top
Get a deep underhook and hold their other arm or collar | Your underhook hand sits high on the shoulder blade. ! A hand on the ribs. You can't steer them.
Walk into them until they step back | Their near leg goes heavy as they catch their balance. ! Reaching for the knee while they're set.
Drop your level and block the outside of the far knee | Cup it with your palm. You're a wall, not a hook. ! Grabbing the leg and stopping your feet.
Drive your chest over the blocked knee | Your underhook lifts and points the same way. ! Pulling the knee toward you.
Run past the knee and land on top | Go to side control on the underhook side. ! Falling forward onto your own knees.
tip Block the knee and run through it.
why They want to step back to stay up. Your hand is behind the only place that foot could go.
- They step over your hand > Stay on the underhook and circle to the back > back-top
- They overhook hard > Lock your hands for the body lock > side-top
@b100 | head | Anaconda choke | They reach an arm forward from under you | tap
Slide your arm under the neck and out through their armpit | Start at the neck. Your hand comes out under the arm on the far side. ! Starting at the armpit. That's the D'Arce, and it goes the other way.
Grab your own biceps | Reach until the wrist is past the armpit, then lock it. ! Locking with only the fingertips.
Put your other hand on their back | It closes the space and keeps the lock tight. ! Leaving a gap between your chest and their shoulder.
Roll toward the trapped arm | Go over your shoulder and pull them with you. You can also finish without rolling. ! Rolling with a loose lock.
Walk your hips toward theirs and squeeze | Get your legs close to theirs and hug tight. ! Lying straight out. The choke stays loose.
tip Neck first, then armpit.
why Their own shoulder presses one side of the neck and your arm presses the other. Walking your hips in folds them into it.
- They pull the arm free > Switch to the front headlock guillotine > tap
- They roll and face you > Keep the lock and finish from mount or half guard > half-top
@b101 | head | High elbow guillotine | They try to stand up with their head low | tap
Slide your wrist under the chin, right at the front of the neck | Thumb side up, bone against the neck. ! Forearm deep under the armpit. That's a different choke.
Grab the hand from the outside, over the wrist | Your second hand makes a cup under the first. ! Locking in front of their chest with your elbows down.
Lift your choking elbow over their shoulder | High elbow, chest on the back of their head. ! Elbow by your ribs. They pull straight out.
Sit to your side and hook over their back with your leg | Your top leg stops them from passing or rolling out. ! Falling flat in the middle.
Rotate your wrist up and lean into the back of their head | The squeeze is small. The angle does it. ! Pulling up with your arms until they burn.
tip Elbow over the shoulder, chest on the head.
why Your wrist closes both sides of the neck without needing to pull the head off. Your chest holds the head in place.
- They jump to the side you're not on > Turn back into them and close your guard > guard-bot
- They tuck the chin and drive in > Let go and spin behind > turt-top
@b102 | guard-top | Sao Paulo pass | Their guard is closed and they hug you close | side-top
Get an underhook on one side and put your head on their chest | Your head is on the side opposite the underhook, ear on the ribs. ! Trying it with your head up. They break you down.
Sprawl your hips back and get heavy | Weight goes through your shoulder into their chest. ! Staying on your knees with your hips high.
Reach back and control the far leg at the knee | Your free hand pins the thigh to the mat as the ankles open. ! Fighting the ankles with your hand.
Slide your knee through over that thigh | Walk your hips toward the pinned leg. ! Lifting your chest to make room.
Free your foot and settle in side control | Your underhook keeps them flat the whole time. ! Rushing the foot out before your chest is set.
tip Pressure opens it. You never have to posture up.
why You flatten them so their hips can't angle. A guard with no angle can't attack, and it opens when the thigh is pinned.
- They push your head away > Take the far arm and go back to posture > guard-top
- They get to their side with a shield > Settle in half guard > half-top
@b103 | guard-top | Triangle escape | They have one of your arms in and a leg over your shoulder | side-top
Posture up right away and look at the ceiling | Get your head above your hips before the ankle locks. ! Pulling your head straight back with a bent spine.
Clasp your hands or hold your own collar | It stops them from pulling the arm across. ! Pushing with the trapped arm. It goes across your neck.
Put your knee against their hip or behind their back | It blocks them from turning to the angle. ! Letting them swing beside you.
Stack them and walk toward the open side | Drive their knees toward their face. ! Driving toward the leg that's across your neck.
Pop your head out and pass | Push the top leg down with your shoulder and land in side control. ! Stopping to rest once the pressure is off.
tip Posture early. Every second makes it tighter.
why The choke needs an angle and your arm across your neck. You take both away, and it's just two legs on your shoulders.
- They switch to the armbar > Stack and pull the elbow back in > guard-top
- They grab your leg > Post wide and keep walking around > open-top
@b104 | guard-top | Omoplata escape | They trap your arm with their leg and turn beside you | side-top
Posture before they sit up | Get your chest up and your elbow bent. ! Letting your shoulder touch the mat.
Hide the wrist by holding your own thigh or belt | They need that hand behind your back. ! Leaving the arm straight behind you.
Step your outside leg forward, close to their hips | It gives you a base to stand or to jump over. ! Staying flat on both knees.
Step over their body to the far side | Swing your leg over their waist and turn to face them. ! Trying to pull the arm straight out.
Free the arm and settle on top | Heavy hips on their hips until the arm is out. ! Rolling slowly over the trapped shoulder.
tip Get your posture up, then get your leg over.
why The lock needs your shoulder low and them beside you. Stepping over puts you on the other side of the lever.
- They already sit up on you > Roll forward over the free shoulder and face them > open-top
- They hold your hips > Walk around toward their head > side-top
@b105 | guard-top | Kimura defense | They lock a kimura grip from guard | guard-top
Grab your own belt, thigh or other hand | Your hand has to be stuck to something before they pull. ! Trying to pull the arm out straight.
Bring the elbow back to your ribs | A tight elbow gives them no room to turn it. ! Letting the elbow float away.
Drive your head and weight toward that side | Flatten their hips so they can't move out. ! Leaning away. It gives them the angle.
Turn your thumb up and straighten the arm between your legs | Like you're pushing your hand down to the mat. ! Fighting the wrist with your fingers.
Strip the grip and rebuild posture | Both hands back on their hips. ! Leaving a hand on the mat again.
tip Hand glued, elbow in, weight on top.
why A kimura needs your elbow away from your body and their hips out to the side. You take away the space and then the angle.
- They use it to hip bump > Post your free hand and drive them flat > guard-top
- They climb a leg over your back > Stack them and pull the arm out > open-top
@b106 | open-top | Over-under pass | One leg is on your shoulder and the other is flat | side-top
Put one arm under a leg and the other arm over the far thigh | Your head goes to the mat on the side of the leg you're over. ! Head in the middle. That's a triangle waiting.
Lock your hands or hold the pants behind their hips | Pull their hips to you so there's no space. ! Keeping your hips far back.
Drive your shoulder into the back of the thigh | Weight on your toes, chest heavy on their belly. ! Resting on your knees.
Walk toward the leg on your shoulder | Small steps, with their hips pinned under your chest. ! Going toward the flat leg first.
Let the leg fall past your head and take side control | Shrug it off with your shoulder and come up to the chest. ! Reaching for the head too early.
tip Their hips are the target. The legs just go past.
why One leg is up and one is down, so they can't close or push with both. Your weight on their hips stops every turn.
- They push your head > Hold the hips and wait for the arm to tire > open-top
- They get a knee inside > Settle into half guard > half-top
@b107 | open-top | X-pass | They hold your pants and push with one foot | side-top
Hold both legs at the knee or shin | Straight arms, hips back. ! Standing close with bent arms.
Push one leg across to the far side | Point both of their knees away from you. ! Pushing down on the leg so they can push back.
Step your outside leg back behind you | You turn your hips like opening a gate. ! Stepping forward into their hooks.
Kick your other leg free and behind | Now both of your legs are outside theirs. ! Leaving a foot between their legs.
Drop your chest and take side control | Shoulder pressure as you land. ! Standing there after you've passed.
tip Push the legs one way, move your body the other.
why Their feet can only push where their hips point. You turn the hips away, then you aren't in front of them any more.
- They follow with their hips > Go straight back to the other side > side-top
- They hold your ankle > Drop into the knee slice > side-top
@b108 | open-top | Long step pass | They block your knee slice with a frame | side-top
Start a knee slice and pin the bottom leg | Sell it. They have to commit to stopping the knee. ! Going to the long step from standing with nothing pinned.
Control the far hip or the pants with your hand | This hand keeps them flat as you turn. ! Letting them turn in to face you.
Turn your hips and step your back leg far over | A big step behind you, toward their head side. ! A small step. Your foot lands in half guard.
Sit your hip down next to theirs | Your back faces their legs for a moment. ! Leaning back onto them. They take your back.
Turn back in and settle | Chest to chest, crossface in. ! Staying turned away.
tip When the front door is blocked, step around the back.
why Their frame points at your chest. You turn your chest away and your legs go around the side they aren't guarding.
- They reach around your waist > Block the arm and finish turning in > side-top
- They catch your foot > Kick through and settle in half guard > half-top
@b109 | open-top | Leg weave pass | They sit with both knees bent and close | side-top
Thread one arm between their legs and hold the far thigh | Your forearm goes over the near leg and under the far one. ! Only holding the near leg.
Put your head on their hip on the far side | Your head and arm squeeze both knees together. ! Head high. They frame on it.
Drop your weight on their legs | Hips down, feet back. Fold the knees to the mat. ! Trying to run around before the legs are stuck.
Walk around toward their back | Go the way their knees aren't pointing. ! Walking into the knees.
Replace the arm with your hip and go up to the chest | Keep the legs stacked until your chest is on theirs. ! Letting the arm go first.
tip Tie the knees together, then walk.
why Two knees stuck together can't make a guard. The weave holds them with your arm and head while your feet move.
- They turn to their knees > Follow to the back > back-top
- They pull a knee out > Underhook that leg and stack it > side-top
@b110 | open-top | Single-under stack pass | You get one arm under a leg | side-top
Put your shoulder behind the knee and grip the far collar | Reach across their chest so the leg is trapped on your shoulder. ! Holding only the pants on that leg.
Keep the other leg pinned with your hand or knee | An open second leg goes over your head for a triangle. ! Forgetting the free leg.
Come up on your toes and lift their hips | Drive the knee toward their nose. ! Pushing sideways before the hips come up.
Walk around toward the stacked leg | Slow steps with constant weight. ! Letting the hips fall back down.
Push the leg past your head and drop your chest | Turn your face away as the leg goes by. ! Pulling out early to clear the leg.
tip Second leg first, then stack.
why Folding them puts their weight on their own shoulders. Hips in the air can't turn or push.
- They swing the free leg up > Posture and pull your arm back > open-top
- They roll backward > Follow and take the front headlock > head
@b111 | open-top | Folding pass | They lie on their side with a knee shield | side-top
Control the top foot and push the knees together | Your hand holds the shin of the top leg. ! Pushing the shield straight down.
Drop your hip on top of both knees | Their knees fold to the mat, stacked. ! Hovering. The bottom knee slides out.
Underhook the head and block the far hip | It stops them from turning to their back. ! Only holding the legs.
Walk your feet around behind their knees | Your belly stays on their hip the whole time. ! Getting up to walk.
Flatten them into side control | Let the knees go when your chest is on theirs. ! Rushing before the head is controlled.
tip Fold the knees and lie on them.
why On their side with knees stacked, their legs only work in one direction. You go the other way around.
- They roll away from you > Take the back > back-top
- They get flat and frame > Knee slice over the bottom leg > side-top
@b112 | open-top | Kneebar | They hook your leg and stretch theirs out | tap | Leg locks
Trap their leg between yours, above the knee | Squeeze your knees so the leg can't turn. ! Letting their knee slip below yours.
Turn your hips and fall alongside the leg | You face the foot. Go down with control. ! Dropping fast on a leg you don't control.
Hug the leg to your chest, heel by your ear | Their toes point the same way as your nose. ! Holding the shin low. There's no lever.
Pull the foot tight and pinch your knees | Your hips sit just above their kneecap. ! Hips on the shin or on the knee itself.
Push your hips forward slowly | It comes on fast and hurts late. Tap early in training. ! Jerking it.
tip Many gyms and belts don't allow this one. Ask first, and go slow.
why It's an armbar on the leg. Your hips are the point it bends over, and your whole body holds the long end.
warn Go slowly and let go at the tap. Many rule sets keep kneebars for higher belts.
- They triangle their legs > Come back up into the pass > open-top
- They sit up toward you > Roll away and keep the knees tight > tap
@b113 | open-top | Toe hold | Their foot crosses your hip or your body | tap | Leg locks
Grab the toes with the hand on that side | Cover the little toe, thumb with your fingers. ! Grabbing the middle of the foot.
Reach your other arm over the shin and grab your own wrist | It's the same lock as a kimura. ! Leaving your elbows wide.
Pin their knee so the leg can't spin | Your body or legs stop the knee. ! Working on the foot while the knee is free.
Bring the heel toward their backside | Elbows in, chest over your hands. ! Twisting with only your wrists.
Turn the foot slowly | Tap comes quickly. Give them time. ! Cranking it in one move.
tip Not legal for every belt. Check the rules and go slow.
why The foot is a short handle on the ankle. With the knee held still, all of the turn goes into the ankle.
warn It can hurt the ankle and knee quickly. Go slowly, and check that your gym allows it.
- They kick the leg straight > Take the straight ankle lock > tap
- They roll with it > Stay on the knee and come up on top > open-top
@b114 | half-top | Backstep pass | They lock your leg and hold you close | side-top
Get an underhook or whizzer and block their near hip | One hand has to keep them flat. ! Turning with both arms loose.
Shift your weight onto your trapped-side hip | Your free leg gets light. ! Trying to pull the foot straight out.
Step your free leg back and over, behind you | Turn your hips so you face their legs. ! Stepping without controlling the hip. They take your back.
Pull their knee open and free your foot | Push the knee with your hand and slide out. ! Kicking wildly.
Turn back toward the head and settle | Finish in side control on the other side. ! Staying in reverse too long.
tip Turn your hips, not just your leg.
why Their legs hold one direction. When you turn around, the hook they built is facing the wrong way.
- They follow you up > Sit on their hips and flatten them > half-top
- They go for your back > Block the arm and drop your shoulder on them > half-top
@b115 | half-top | Hip switch pass | They stay flat but won't let go of your foot | side-top
Crossface and get the far underhook | Your chest does the holding, not your arms. ! Switching with no crossface.
Walk your free foot up close to your trapped foot | Your hips turn toward their head. ! Leaving your feet wide apart.
Drop your hip to the mat, facing their head | Now your knee points up and out of their legs. ! Lifting your chest as you turn.
Push their knee down with your free foot | Heel on top of their knee, like peeling off a boot. ! Pulling with your trapped foot only.
Slide the foot out and turn back to your knees | Chest never leaves. ! Celebrating early. They re-lock.
tip Your free foot does the work of a hand.
why Turning your hips takes the bend out of your trapped knee, and a straight leg is easy to slide out.
- They get to their side > Go back to flattening them > half-top
- They turn away > Take the back > back-top
@b116 | half-top | Tripod pass | Their lock is low, around your ankle | mount-top
Get the crossface and underhook, head low | Your forehead can post on the mat past their shoulder. ! Going up with your head high.
Come up on both feet with your hips in the air | You make a tripod with your head and feet. ! Staying on your knees.
Turn your trapped knee in and slide it up to the belly | The knee has to come out before the foot. ! Pulling your heel back toward you.
Pin that knee to the mat on the far side | Drop your weight back down once it's through. ! Dropping before the knee clears.
Kick your foot free and settle | Mount is right there, or side control if they turn. ! Leaving the foot trapped under their leg.
tip Knee first, foot last.
why With your hips up, your leg is straight and pulls out of the lock easily. Your head and chest still hold them flat.
- They turn onto their side > Settle back into half guard > half-top
- They push your knee down > Go through as a knee slice > side-top
@b117 | half-top | D'Arce from half guard | They get the underhook and turn onto their side | tap
Let them have the underhook and keep your chest heavy | Their arm around you is the arm you want. ! Pulling out of the underhook.
Shoot your arm under theirs and across the neck | Hand goes over the near shoulder, under the arm, and behind the neck. ! Reaching around the head from the top.
Push their head toward your chest with your other hand | It gets you the last few inches. ! Only using arm length.
Lock your biceps and put the other hand on their back | Same lock as a rear naked choke. ! Hands clasped far from the neck.
Drop your weight on the shoulder and squeeze | Sprawl a little so they stay on their side. ! Letting them roll flat to their back.
tip They have to be on their side. If they go flat, let it go.
why The underhook lifts their own arm next to their neck. You close the other side.
- They go flat > Finish the crossface pass > side-top
- They come to their knees > Finish it from the front headlock > tap
@b118 | half-top | Arm triangle from half guard | Their arm pushes across your neck | tap
Duck your head under the pushing arm | Your ear ends up tight to the back of their arm. ! Swatting the arm away. You need it there.
Wrap your arm around the neck | Biceps on one side, their own shoulder on the other. ! Leaving a gap by the ear.
Lock your hands and drop your head to the mat | Your head pins the arm in place. ! Lifting your head to look.
Slide your knee free to the side of the trapped arm | Half guard is loose while they worry about the choke. ! Letting go of the choke to pass.
Get low beside them and squeeze | Hips on the mat, walk toward their head. ! Squeezing while still in the middle of their legs.
tip Head tight to the arm, then pass, then finish.
why Pushing at your neck puts their own arm where the choke needs it. The pass gives you the angle.
- They answer the phone and hold their own head > Keep the arm and take mount > mount-top
- They pull the arm back > Go back to the crossface > half-top
@b119 | side-top | Paper cutter choke | They hug you and leave the near collar open | tap
Reach under their near arm and grip behind the collar | Thumb inside, by the back of the neck. Your elbow is under their armpit. ! Gripping at the chest. It's too low to choke.
Get your weight on their chest and block the hip | They can't turn if you're heavy. ! Hunting for the grip with your chest up.
Feed your other forearm across the throat | Grab the far collar or the gi at the shoulder. ! Jamming the forearm down on the windpipe.
Walk toward their head | Your hips move up until you're almost at north-south. ! Staying square across them.
Drop your elbow to the mat | The forearm closes like a paper cutter. ! Pushing down with your hand.
tip Bottom hand deep, then drop the elbow.
why Their collar holds the back of the neck and your forearm closes the front. Your elbow going down is the blade.
- They turn away > Take the back > back-top
- They push your elbow up > Isolate that arm for the americana > tap
@b120 | side-top | Near-side armbar | Their near arm reaches up around you | tap
Hug the arm above the elbow and pull it to your chest | Your armpit clamps down on their wrist. ! Holding the wrist with your hands.
Come up on your feet with your weight forward | One knee slides tight to their ribs. ! Leaning back too early.
Swing your leg over their head | Land close, with your foot by their far ear. ! Stepping wide. Their head comes up.
Sit down right next to the shoulder | Your backside touches their shoulder. ! Falling back away from them.
Pinch your knees and lift your hips slowly | Thumb points up. ! Opening your knees as you lie back.
tip Clamp the arm first, then move your legs.
why They reach for you, so the arm is already long and far from their body. You just have to keep it there and sit.
- They pull the elbow in > Drop back to side control > side-top
- They sit up with you > Turn it into a triangle or keep the arm from guard > guard-bot
@b121 | side-top | Arm triangle from side control | Their far arm pushes on your face or neck | tap
Push the arm across with your head | Your head goes to the mat on the near side of the arm. ! Using your hands and leaving the head out.
Wrap under their head and lock your hands | A palm-to-palm grip under the shoulder. ! Locking before the arm is past their nose.
Step over to mount or stay tight at the side | Passing over the body helps you settle on the arm's side. ! Letting go of the lock to move.
Come down on the side of the trapped arm | Hips low, chest pressed into the back of the arm. ! Ending up on the open side. The choke is loose there.
Walk toward the head and squeeze | Small steps close the angle. ! Squeezing with your arms while your hips are far away.
tip Finish on the side of the arm you trapped.
why Their shoulder is one half of the choke. Your chest pushes it into the neck, and your arm is the other half.
- They grab their own thigh or hands > Keep the head tight and take mount > mount-top
- They turn to their knees > Take the back or the front headlock > back-top
@b122 | side-top | D'Arce from side control | They turn in with an underhook | tap
Sprawl on the shoulder as they turn in | Stop them on their side, before they get to their knees. ! Chasing the arm while they stand up.
Shoot your arm under the near armpit and past the neck | Your wrist comes out by the far side of the neck. ! Stopping when only your hand is through.
Lock your own biceps | Reach the other arm close to their head. ! Holding a gable grip with no depth.
Put your chest on the shoulder and your hand on the head or back | Close every gap. ! Leaning back to squeeze.
Hook the bottom leg or sprawl, then squeeze | Keep them on their side. ! Letting them roll through.
tip Catch them halfway up.
why Turning in for the underhook lines their shoulder up with their neck. You close the circle around both.
- They get to their knees > Finish from the front headlock > tap
- They roll flat > Go to mount with the arm trapped > mount-top
@b123 | side-top | Von Flue choke | They still hold a guillotine after you pass | tap
Get your body to the side opposite the choke | You must be out of their legs, in side control. ! Trying it while still in their guard.
Clasp your hands under the far shoulder | It stops them from pulling the arm out. ! Pulling your head up and letting them go.
Put your shoulder on the side of their neck | Your shoulder points at the gap by the jaw. ! Resting on their chest.
Walk toward their head on your toes | Your weight slides into the shoulder. ! Staying on your knees.
Drop your weight and wait | The longer they hold on, the tighter it gets. ! Rushing it.
tip They choke themselves by not letting go.
why Their own arm is wrapped around your head, so their shoulder is already against their neck. You only add your weight to the other side.
- They let go of your head > Take the crossface and settle > side-top
- They shrimp and bring a knee in > Smash the knee and pass > side-top
@b124 | side-top | Straight armlock | They straighten the arm to fight an americana | tap
Keep the wrist pinned as the arm goes straight | Palm up, back of the hand on the mat. ! Letting go to grab again.
Slide your other forearm under the elbow | Put it just above the elbow joint. ! Under the forearm. It doesn't bend anything.
Grab your own wrist again | Same figure four as the americana. ! Holding with one hand.
Press the wrist down and lift the elbow | Slow. It's a small movement. ! Dragging the whole arm toward the hips.
Keep your chest on them | They'll bridge as it comes on. ! Lifting your chest to look at the arm.
tip Bent arm, americana. Straight arm, this.
why They straighten it to escape the turn, and a straight arm only needs a little lift under the elbow.
- They bend it back > Go back to the americana > tap
- They turn the thumb toward the hips > Switch to the kimura > tap
@b125 | side-top | Kimura to the back | They hold their own belt or hands against the kimura | back-top
Keep the kimura grip and pull the arm to your chest | You don't need the submission. The grip steers them. ! Fighting to rip the hands apart.
Step over or around their head | Your shin goes behind their back. ! Staying in front of them.
Sit back and pull them up onto their side | The arm lifts and the body follows. ! Falling flat with them on top of you.
Slide your first hook in behind | Your knee goes behind the back, foot over the hip. ! Letting go of the arm to get the hook.
Trade the kimura for a seatbelt | Swap one hand at a time. ! Releasing both hands at once.
tip The grip is a steering wheel. Use it to get behind.
why They need both hands to protect the arm, so nothing is guarding their back.
- They let go of the belt > Finish the kimura > tap
- They turn in to you > Go to the armbar on the same arm > tap
@b126 | kob | Near-side armbar from the top | They push your knee with the near arm | tap
Scoop under the elbow and pull it up | Your arm hooks behind the triceps. ! Grabbing the wrist and pulling.
Stand a little and turn toward their head | Your weight stays on the shin until the last second. ! Taking the knee off first.
Step your foot over their face | Foot lands close to the far ear. ! Kicking past the head.
Slide down their side to the mat | Sit next to the shoulder with the arm hugged tight. ! Jumping back.
Knees together, hips up slowly | Thumb up to the ceiling. ! Letting the elbow slide below your hips.
tip The elbow comes to you, then you sit.
why Pushing a knee needs a bent arm away from the ribs. That's the exact arm shape you want to scoop.
- They pull it back in > Keep the knee heavy and wait for the next push > kob
- They bridge as you step > Slide into mount > mount-top
@b127 | kob | Cross collar choke | They hold your knee with both hands | tap
Slide one hand deep in the collar | Palm up, by the back of the neck. ! Lifting your knee to reach.
Grab the other side with your second hand | Cross your wrists close to the neck. ! Gripping low on the chest.
Keep the knee heavy on the belly | They need both hands for the knee, so the neck is free. ! Dropping to the mat to choke.
Lower your chest and bring your elbows back | Pull toward your own hips. ! Pushing your fists down into the throat.
Turn your wrists in and squeeze | Finish from here or slide to mount. ! Holding your breath and squeezing for a minute.
tip When their hands go to the knee, your hands go to the neck.
why They have two hands and two problems. They picked the knee.
- They grab your wrists > Take the far-side armbar > tap
- They turn toward you > Switch to the baseball bat choke > tap
@b128 | kob | Kimura from knee on belly | They reach for your foot or between your legs | tap
Grab the wrist of the reaching arm | Same-side hand, thumb with your fingers. ! Pulling your foot away first.
Reach over the arm and lock your own wrist | Your chest comes down over their elbow. ! Locking far from the elbow.
Drop your knee behind their back or by the head | It stops them from turning. ! Leaving your knee on the belly while you turn the arm.
Pull the elbow off the mat | Their shoulder has to come up with it. ! Turning the hand while the elbow is down.
Turn the hand up behind their back slowly | Move your body, not just your arms. ! Going fast.
tip Elbow up first, then turn.
why Reaching for your foot takes the elbow away from the ribs. Everything a kimura needs is already done.
- They grab their belt > Use the grip to take the back > back-top
- They straighten the arm > Step over for the armbar > tap
@b130 | highmount | Mounted triangle | They push you with one arm and keep the other in | tap
Pin one wrist to the mat and climb high | One arm stays inside your legs, the other goes out. ! Trying it from low mount.
Slide your knee over the pinned arm | Your shin goes behind their head. ! Putting your weight back on their belly.
Lift their head and slide the shin under | Hold the back of the head with your hand. ! Forcing the foot under without lifting.
Lock your ankle behind your other knee | Pull your own shin to help it in. ! Crossing the ankles.
Squeeze, or roll to your side to finish | Pull the head up and bring the trapped arm across. ! Sitting straight up with no angle.
tip Lift the head to get the leg under it.
why It's the same triangle as from guard, but they can't posture up because you're sitting on them.
- They bridge you over > Keep it locked and finish from guard > tap
- They hide the arm > Take the armbar on it > tap
@b131 | mount-top | Gift wrap | They push up with an arm across their body | back-top
Push the wrist across their neck | Their elbow points at the ceiling. ! Wrestling the elbow down.
Reach behind their head and grab that wrist | Now their own arm is wrapped around their neck. ! Letting the wrist go before your other hand has it.
Pull it tight and slide your knee up behind their back | They tip onto their side. ! Sitting back on their hips.
Choose: attack from here or sit to the back | Punch-in chokes, armbars and the back are all open. ! Holding it with no plan.
Sit back and pull them with you | Put your bottom hook in, then the top one. ! Losing the wrist as you sit.
tip One of your hands holds one of theirs, and you have a hand left over.
why Their own arm ties up their head. They can't frame, bridge well or turn back to you.
- They hide the wrist > Go to the arm triangle on that arm > tap
- They bridge hard > Post your free hand and settle > mount-top
@b132 | mount-top | Mounted guillotine | They sit up or lift their head | tap
Catch the head as it comes up | Your arm goes around the back and under the chin. ! Pushing the head down and missing it.
Lock your hands under the neck | Wrist bone in the middle of the throat side. ! Forearm on the jaw.
Slide your hips forward and keep your chest over the head | Your belly is heavy on their face or chest. ! Falling to your back.
Drop your elbow close to the mat | It closes the space on their shoulder's side. ! Elbows wide.
Lift your wrists and push your hips down | The two go opposite ways. ! Pulling only with your arms.
tip Take the head when they offer it. Don't go looking for it.
why They bring the neck up to you, and mount stops them from backing out.
- They push your hips back > Keep the grip and finish from guard > tap
- They hide the chin and lie flat > Go back to high mount > highmount
@b133 | mount-top | High mount climb | They lie flat and hold your hips | highmount
Post your hands and get light on your knees | Hands above their head, weight forward. ! Sitting on their belt and arguing with their hands.
Crawl your fingers up under their elbows | Their arms go up as you go up. ! Jumping past the elbows. They trap a leg.
Walk your knees to their armpits | One knee at a time, squeezing in. ! Knees wide.
Tuck your feet under their hips or shoulders | It stops you from getting bumped forward. ! Feet floating behind you.
Sit up and see what's open | Arms above your knees can't push you. ! Settling too low again.
tip Elbows up means escape down to zero.
why Their strength is in pushing your hips. With your hips above their elbows, they have nothing to push with.
- They bridge as you climb > Post, ride it, and start again > mount-top
- They turn to their side > Go to technical mount > back-top
@b134 | mount-top | Kimura from mount | They turn to their side and hide the neck | tap
Follow to technical mount with a knee behind the head | Stay glued as they turn. ! Staying in regular mount. You get rolled.
Grab the wrist of the top arm | The arm closest to the ceiling. ! Reaching for the bottom arm.
Thread your other arm and lock your wrist | Over the elbow, tight to your chest. ! Leaving the elbow on the mat.
Pull the elbow up off their ribs | Lift with your chest. ! Turning the wrist first.
Turn the hand up behind their back slowly | Or use the grip to sit to the back. ! Cranking it.
tip The kimura and the back are one attack. Take what they leave.
why On their side, the top arm has nothing behind it. They have to pick between the arm and the back.
- They grab their gi > Sit back and take the back > back-top
- They roll flat > Settle in high mount > highmount
@b135 | back-top | Body triangle | They keep kicking your hooks off | back-top
Get a tight seatbelt and slide to one side | The side of the leg you'll lock across. ! Locking it from straight behind.
Bring one shin across their belly | High on the waist, under the ribs. ! Across the hips. It slides off.
Lock your ankle behind your other knee | Same figure four as a triangle. ! Crossing the ankles in front of them.
Hook your foot under their leg | It hides your foot from an ankle lock. ! Leaving the foot in the open.
Push your hips forward and breathe | It makes them carry the squeeze while you hand fight. ! Squeezing as hard as you can and tiring out.
tip Hide the foot, or they'll foot lock you.
why Two hooks can be cleared one at a time. This is one lock, and every breath they take gets smaller.
- They turn into the lock > Follow and go to mount > mount-top
- They grab your foot > Open it and put your hooks back in > back-top
@b136 | back-top | Sliding collar choke | They block the rear naked choke | tap
Open the far collar with your bottom hand | Pull it down and feed it to your top hand. ! Reaching for it without feeding.
Grip deep, by the ear | Thumb inside. The deeper it is, the less you pull. ! Gripping at the chest.
Hold the other lapel or hook under their arm | Your second hand pulls down to take out the slack. ! Two hands on the same side.
Move your hips out a little to the choking side | A small angle tightens the collar. ! Staying square behind them.
Pull the collar around the neck | Like starting a lawn mower, slow and long. ! Pulling straight back into the jaw.
tip Feed the collar. Don't fish for it.
why They're guarding against your arm. The collar goes under the chin without needing any space.
- They pull your sleeve down > Put a leg over the shoulder for the bow and arrow > tap
- They turn to face you > Take mount with the grip still in > mount-top
@b137 | back-top | Short choke | They hold your second hand away | tap
Get the choking arm under the chin | Wrist bone just past the center of the neck. ! Only having the fingertips across.
Grab your own shoulder or put palm to palm | You don't need the second arm behind the head. ! Letting them strip the choking hand.
Bring your chest tight behind their head | Your shoulder closes the space at the back. ! Leaning back and making room.
Pull your elbow toward your ribs | The choke closes like scissors. ! Pulling the hand toward your face.
Turn your chest in and squeeze | Keep both hooks on until the tap. ! Letting the legs go to squeeze harder.
tip One arm is enough if your chest is tight.
why They spend two hands on your second arm. The first arm, with your chest behind it, finishes alone.
- They grab the choking wrist > Give it up and switch to the armbar > tap
- They tuck the chin > Slide the collar choke in > tap
@b138 | back-top | Triangle from the back | They trap your bottom arm and turn | tap
Push one of their arms down with your foot | Your hook comes off the hip and steps on the wrist or biceps. ! Trying to pull the arm with your hands only.
Swing that leg over the shoulder | Now one arm is in and one is out. ! Leaving the arm on top of your leg.
Pull their head and lock your ankle behind your knee | Lock on the side of the neck, not the chest. ! Locking low around the shoulders.
Turn to your side and get the angle | Squeeze from the side. ! Lying straight back.
Pull the trapped arm and squeeze your knees | You can finish the arm or the neck. ! Forgetting the arm is there too.
tip Step the arm down, then swing the leg over.
why They're watching your hands. Your legs do the choking and your hands just help.
- They posture forward > Hold the head and finish from the side > tap
- They free the arm > Go back to seatbelt and hooks > back-top
@b139 | turt-top | Crucifix | Their near elbow comes off their knee | tap
Kneel beside them and hook the near arm with your leg | Your leg goes in front of the arm and pulls it back. ! Trying to do it from straight behind.
Trap the arm between your legs | Triangle your ankles or cross them tight. ! Loose legs. The arm slides out.
Hook the far arm with your arms | Under the armpit, holding the wrist. ! Going for the neck first.
Roll over your shoulder or stay on top | Rolling puts them on their back across you. ! Rolling without the far arm.
Finish on the neck or the arm | They have no hands left to defend with. ! Rushing the choke before both arms are tied up.
tip Leg on one arm, hands on the other, neck is free.
why You use your legs against an arm. That leaves your two hands against their one, then none.
- They pull the near arm out > Go to the seatbelt > back-top
- They roll with you > Stay behind and keep the arm hooks > back-top
@b140 | turt-top | Crossface cradle | Their head is close to their knee | side-top
Drive your forearm across their face | Turn their head away and bend them to the far side. ! Pulling on the neck.
Reach behind the near knee with your other arm | From behind, in the crease of the knee. ! Reaching around the ankle.
Bring your hands together | Head and knee squeeze close until your hands lock. ! Trying to lock with the head and knee far apart.
Sit back and tip them over your hip | Roll them to their back, tied in a ball. ! Pushing forward over them.
Hold them flat and take side control | Let the leg go when your chest is on them. ! Letting go of both at once.
tip Fold them until your hands meet.
why Turtle is strong because they're compact. You keep them that way and roll the whole ball.
- They stretch their leg back > Put your hook in the space > back-top
- They sit back to guard > Start passing with the leg in your hand > open-top
@b141 | turt-top | Spiral ride | They stay up on their hands and knees | back-top
Put one hand inside the near thigh | Low, pushing out. ! Holding around the waist with both arms.
Put your other arm under the near armpit | Hand on the chest or the biceps. ! Reaching over the shoulder.
Put your chest on the back of their shoulder | You lean on one corner, not the middle. ! Weight on their hips.
Push the thigh out and walk in a circle | Around toward their head side. They fall to that hip. ! Pushing straight ahead.
Follow them down and put your hooks in | Flat with your chest on their back. ! Letting them turn as they land.
tip Take away one hand and one knee, then walk.
why They stand on four posts. You push out two on the same side and lean there.
- They sit through > Drop your chest and stay behind > turt-top
- They stand up > Lock the waist and bring them back down > back-top
@b142 | turt-top | Chair sit to the back | They turtle tight with no space for hooks | back-top
Get a seatbelt from the side | Choking arm over, other arm under, hands clasped. ! Sitting back without it.
Put your near knee behind their hip | Your shin blocks them from sitting back on you. ! Leaving your knee far away.
Step your far foot in front of their hips | It hooks across the thighs. ! Stepping on their leg.
Sit back and pull them into your lap | They fall across your shin like a chair tipping. ! Falling flat on your back.
Slide the bottom hook in and settle | Keep your chest on their back the whole way. ! Chasing the second hook with loose arms.
tip You don't open the turtle. You tip it into your lap.
why They're closed to someone on top. They have nothing to stop being pulled sideways over your shin.
- They post a hand > Trap that hand and go to the crucifix > tap
- They roll forward > Hold the seatbelt and follow > back-top
@b143 | guard-bot | Omoplata sweep | They posture up while you hold the omoplata | side-top
Get the omoplata and sit up beside them | Your leg is over the shoulder and you hold the far hip. ! Staying on your back. They step over you.
Hold their belt or the far side of the waist | It stops them from rolling forward to safety. ! Holding only the pants leg.
Hook their far arm or ankle | Take away the post on the side you'll tip them to. ! Leaving a free hand on the mat.
Lean into them and drive with your legs | Your hips push their shoulder down and over. ! Pulling them toward you.
Come up on top and keep the arm | Side control, or right back to the omoplata if they sit up. ! Letting the shoulder go as you roll.
tip If the submission stalls, use it to tip them.
why They fight to lift the shoulder, so their weight goes up and away from their base. You push it the rest of the way.
- They roll forward > Hold on and come up on top > side-top
- They step over your body > Sit up and catch the leg for a single > open-top
@b144 | guard-bot | Loop choke | They lean in with their head low | tap
Get a loose grip on the same-side collar | Thumb inside, about chest high. It should have slack. ! A deep tight grip. There's no loop for the head.
Pull them down or let them drive in | You need their head lower than your grip. ! Trying it on someone sitting tall.
Put your other hand behind their head | Push the head down and through the loop. ! Pulling the collar without moving the head.
Turn your gripping elbow over the head | Your forearm goes across the back of the neck. ! Keeping the elbow low.
Slide your free arm under and turn away | Your hand goes behind your own choking arm, like combing your hair. ! Lying flat and pulling.
tip Slack in the collar is good. The loop needs room for the head.
why They put their own neck in the loop when they lean in. Turning your body closes it, so your arms don't have to.
- They pull their head up > Switch to the cross collar choke > tap
- They jump to the side > Follow and take guard back > guard-bot
@b145 | guard-bot | Arm triangle from guard | They drive an arm past your head | tap
Push the arm across your face | Their elbow goes past your nose. ! Pushing the wrist only.
Hug the neck and the arm together | Your head presses into the back of their arm. ! Leaving a gap by your ear.
Lock your hands behind their shoulder | Palm to palm or biceps grip. ! Reaching with your fingertips.
Open your guard and turn to the arm's side | Get on your side, chest against the arm. ! Staying flat under them.
Squeeze, or use it to climb to the back | Their back is open if they don't tap. ! Hanging on until your arms are gone.
tip Your ear is a clamp. Keep it on the arm.
why Their arm ends up beside their own neck. Your hug makes both sides of the neck close.
- They pull back > Follow up into the hip bump > mount-top
- They tuck and stay heavy > Slide out and take the back > back-top
@b146 | guard-bot | Muscle sweep | They sit tall and lean back a little | mount-top
Get both sleeves or a sleeve and collar | You need to feel which way they lean. ! No grips. You just push.
Open your guard and put a knee shield across | Shin on the belly, other leg flat by their knee. ! Both feet off them.
Drop your bottom leg to block their knee | It stops the step. ! Leaving it straight up in the air.
Push the chest with your hands and shin | Drive them over the blocked knee. ! Pulling them forward. They're leaning back.
Follow up as they fall | Come up on the elbow, then the hand, then the knees. ! Staying down to admire it.
tip Pull them if they lean in. Push them if they lean back.
why It's a scissor sweep for someone who won't come forward. You send them the way they're already leaning.
- They grab your leg and square up > Go back to closed guard > guard-bot
- They post a hand behind them > Take the kimura on it > tap
@b147 | guard-bot | Lumberjack sweep | They stand up with their feet close together | mount-top
Grab both ankles or heels as they stand | Hands low, thumbs behind the heels. ! Grabbing the knees.
Keep your guard closed for a second and pull your hips up | Your weight hangs on their hips. ! Opening before you have the ankles.
Open and drop your hips toward the mat | Knees squeeze their sides. ! Falling far away from their feet.
Push your hips or knees into theirs and pull the heels | Forward and back at the same time. ! Only pulling.
Sit up right away and climb to mount | Use a grip on the pants to pull yourself up. ! Lying there. They sit up first.
tip Feet that are close together can't catch a fall.
why Their base is narrow and you have both feet. When the hips go back, there's nothing behind them to step on.
- They step one foot back > Hook that leg and play open guard > open-bot
- They squat down > Sit up into the hip bump > mount-top
@b148 | guard-bot | Hook sweep | They kneel close with a wide base | mount-top
Get an underhook and trap the other wrist | Their trapped side is where they'll fall. ! Both of their hands free.
Open your guard and slide one foot inside their thigh | On the underhook side, like butterfly guard. ! Hooking on the trapped side.
Shift onto your trapped-side hip | Your head goes under their chest a bit. ! Staying flat.
Lift with the hook and pull the trapped arm | Look over your shoulder where you want to go. ! Pushing with the foot straight up.
Roll through to mount | Keep the underhook until you're settled. ! Letting the arm go as they tip.
tip Trap an arm, lift the other side.
why A wide base is strong against pushes and pulls, but not against being lifted on one side with no hand to post.
- They post the free leg > Switch to the single-leg X on it > open-top
- They hug your head > Close your guard and climb to the back > back-top
@b149 | open-bot | De La Riva sweep | They stand with one leg forward | open-top
Hook your outside foot around the front leg | From the outside, foot behind the thigh or hip. ! Hooking low by the ankle.
Hold that heel and a sleeve or collar | The heel can't step back if you own it. ! No heel grip. They back out.
Put your other foot on the far hip | It decides how far away they are. ! Leaving it on the mat.
Push the hip and pull the sleeve to take them off balance | They tip toward the corner behind the hooked leg. ! Pushing with bent grips.
Sit up and keep the ankle as they fall | Stand up into the pass with the foot in your hand. ! Letting go of the heel.
tip Hold the heel, push the far hip.
why One leg is tied up and the other is being pushed. The only direction left is down.
- They point the knee in and break the hook > Switch to reverse De La Riva > open-bot
- They lean forward to stay up > Roll under for the berimbolo > back-top
@b150 | open-bot | Berimbolo | They lean over you to stop the De La Riva sweep | back-top
Get De La Riva with a belt or far-hip grip | The belt grip pulls you behind them. ! Starting without a grip near the hips.
Tip them onto their backside | Push with your foot and pull the heel, or roll as they lean. ! Inverting while they still stand tall.
Roll over your far shoulder, not your neck | Look at your own knee and stay round. ! Putting your weight on your head. Stop if your neck hurts.
Hook the far leg and bring your hips to theirs | Your free foot catches behind the far thigh. ! Spinning in place without getting closer.
Come out behind them with a seatbelt | Kick their legs away as you take the back. ! Letting the belt go before you have the upper body.
tip Learn to roll over your shoulder first. Then learn this.
why You stay hooked to one leg and turn around it. They face the front while you come out the back door.
- They sit and face you > Come up on top into a leg drag > side-top
- They step over your head > Keep the leg and stand up for a single > open-top
@b151 | open-bot | X-guard sweep | They stand over you with their weight forward | open-top
Get under them with one leg on your shoulder | Hug the leg above the knee. ! Being too far from their feet.
Cross your feet behind the other leg | One foot at the hip crease, the other behind the knee. ! Both feet low. They step out.
Stretch your legs and push them back | They start to hop. ! Holding with your legs bent.
Come up to your elbow and hold the shoulder leg | Pull that ankle or sleeve as they tip. ! Trying to sweep flat on your back.
Stand up with the leg | You finish with a single leg while they fall. ! Leaving your hooks tangled as you stand.
tip Stretch them, then stand up.
why You're right under their hips, so a small push moves all of their weight. They can't bring their feet together.
- They sit back on you > Follow up and pass > open-top
- They step the far leg over > Go to single-leg X > open-bot
@b152 | open-bot | Technical stand-up | They back away from your guard | stand
Sit up on one hip with a hand posted behind you | Same-side hand and hip. ! Sitting flat with both hands behind you.
Keep the other hand up in front | It covers your face and fights grips. ! Dropping it to push off your knee.
Plant the foot on the hand-up side | Close to your backside. ! Foot too far out. You can't lift.
Lift your hips and pull the other leg back through | Your weight is on one hand and one foot. ! Standing straight up in front of them.
Step back into your stance | Hands up, ready for grips. ! Looking down.
tip Hand, foot, hips, leg back.
why Your posted hand and foot hold you up while your leg moves out of reach. You never give them your back or a square target.
- They rush in > Shoot the single leg from halfway up > open-top
- They push you down > Sit back to butterfly guard > open-bot
@b153 | open-bot | Butterfly arm drag | They reach for your collar while you sit up | back-top
Sit up with your hooks in and catch the wrist | Same-side hand on the wrist. ! Reaching from your back.
Grab behind the triceps with your other hand | Deep, by the armpit. ! Grabbing at the elbow.
Pull the arm across and scoot your hips past it | You move more than they do. ! Yanking and staying in front.
Put your chest on their shoulder | They can't turn back with you there. ! Leaving space.
Reach around the waist and climb on | One hook in as you go. ! Reaching for the neck first.
tip Drag the arm, move your hips.
why Reaching puts their arm past their base. You pull it one inch more and there's nobody left in front of you.
- They pull back > Follow into the butterfly sweep > mount-top
- They post and base out > Come up on the single leg > open-top
@b154 | open-bot | Lasso sweep | They stand and can't free their lassoed arm | mount-top
Set the lasso deep with your foot behind their arm | Shin across the biceps, sleeve pulled to your hip. ! A shallow lasso at the wrist.
Grab the pants or ankle on the other side | It stops the step that saves them. ! Holding both sleeves only.
Move your hips toward the lassoed arm | You end up under that shoulder. ! Pulling them straight over your head.
Kick the lasso leg over and pull the ankle | They fall over the trapped arm. ! Letting the sleeve go slack.
Come up on top with the sleeve | You can land straight in mount. ! Opening your grips in the middle.
tip Sweep toward the arm they can't post with.
why The lasso ties up one arm and your hand ties up the leg on the other side. Nothing is left to catch them.
- They kneel down > Switch to the omoplata on the lasso side > tap
- They step the leg back > Use the hip push and go back to open guard > open-bot
@b155 | open-bot | Triangle from spider guard | They push one arm inside your legs | tap
Get both sleeves with your feet on the biceps | Stretch one arm out long, let the other one bend. ! Both legs straight. Nothing can move.
Shoot the foot off one biceps and over the shoulder | Pull that sleeve down as the foot leaves. ! Moving the foot without pulling.
Pull the other sleeve across | One arm in, one arm out. ! Letting both arms stay in.
Lock your legs and get your angle | Grab your shin, then the figure four. ! Locking square in front.
Pull the head down and squeeze | Hips up, knees in. ! Reaching for the head before the lock.
tip Push one side long and the other one opens.
why Your foot on one arm keeps them stretched. The other arm has to move, and your leg fills the space it leaves.
- They posture > Hold the sleeves and use the armbar > tap
- They pull both arms out > Feet back on the hips > open-bot
@b156 | open-bot | Balloon sweep | They dive forward over your feet | mount-top
Hold both sleeves or collar and sleeve | You need the grips to steer them. ! No grips. They land on you.
Put both feet on their hips | Toes turned out, heels on the hip bones. ! Feet on the belly.
Bring your knees in as they come forward | Let their weight load onto your feet. ! Pushing right away. They stop.
Pull with your arms and stretch your legs | They float over your head. ! Kicking sideways.
Roll over your shoulder and land in mount | Keep both grips. ! Letting go and losing them behind you.
tip Let them come. Then keep them coming.
why They're running at you. You only change the direction from forward to up and over.
- They sit back > Sit up with them for the ankle sweep > mount-top
- They step around > Hook the near leg with De La Riva > open-bot
@b157 | open-bot | Ankle lock from single-leg X | They stay standing in your single-leg X | tap | Leg locks
Trap the foot under your armpit | The laces are behind your shoulder and your elbow is tight. ! Holding the shin with space at the heel.
Get your wrist bone on the Achilles | Just above the heel. ! On the calf muscle.
Squeeze your knees around their thigh | It stops the leg from turning. ! Knees open.
Tip them down with your hips | Push the hip and pull the heel until they sit. ! Trying to finish while they stand and step on you.
Arch your hips and lean back on your shoulder | Slow and steady. ! Pulling with your arms.
tip Knees hold the leg, back does the work.
why The leg is already locked between yours. When they sit, all their weight is off it and yours is on the end.
- They pull the heel out > Stand up into the sweep > open-top
- They step over your legs > Close your guard > guard-bot
@b158 | open-bot | Roll under to the back | They slice their knee into reverse De La Riva | back-top
Get reverse De La Riva with a grip on the far hip or belt | Your inside foot hooks behind the thigh. ! No grip on the hips.
Hold their ankle and lift your hips | You start to turn under them. ! Rolling on your neck.
Swing your outside leg to hook the far leg | Both of your feet are now on them. ! Letting them flatten you first.
Bring their hips down between your legs | Pull with the belt and kick your legs out. ! Lying upside down and waiting.
Climb up to a seatbelt | Hooks are almost in already. ! Reaching with one arm only.
tip Go under before their chest comes down.
why A knee slice needs their weight to fall forward past you. You leave the spot and come out behind it.
- They sprawl back > Sit up into the underhook half guard > half-bot
- They crossface you flat > Frame and go to the knee shield > half-bot
@b159 | open-bot | Shin-to-shin sweep | They stand close with a foot between yours | open-top
Sit up and put your shin against theirs | Your foot hooks the inside of the leg. ! Leaning back on your hands.
Hug the leg and hold the pants behind the knee | Your shoulder touches their knee. ! Holding with straight arms.
Grab the sleeve on the same side | They'd post that hand. ! Leaving both hands free.
Lift with your shin and pull them forward over it | Rock back and they come up on their toes. ! Lifting with your arms.
Come up under them and finish on top | Turn the corner and stand up with the leg. ! Falling to your back under them.
tip Shin lifts, arms steer.
why Your shin gets under their knee like a jack. A leg that's off the mat can't push back.
- They sprawl > Pull the knee through into single-leg X > open-bot
- They push your head > Stand up into the single leg > open-top
@b160 | open-bot | Omoplata from open guard | They push your leg down with a straight arm | tap
Hold that sleeve and put your foot on the hip | You need the arm straight and near your thigh. ! Going without the sleeve.
Swing your leg around the shoulder | High on the shoulder, knee bent. ! Low by the elbow. They pull it out.
Turn your hips until you face the same way as them | Your head goes toward their knees. ! Stopping halfway.
Sit up and hold their waist | They can't roll with you there. ! Lying flat.
Fold your legs back and lean forward slowly | Bring the wrist up their back. ! Jerking the arm with your hands.
tip Turn all the way, then sit up.
why A pushing arm is straight and away from the body, which is all the leg needs to go around it.
- They roll forward > Follow and land on top > side-top
- They pull the arm back > Square up with feet on the hips > open-bot
@b161 | half-bot | Dogfight knee tap | You come up to your knees with the underhook | side-top
Get to your knees with your head on their far side | Your underhook holds the waist or far hip. ! Head low in the middle.
Keep your leg hooked around theirs | It's the leg they'd step with. ! Letting it go as you come up.
Reach across and cup the far knee | Your free hand blocks it from outside. ! Grabbing the near leg you already have.
Drive your shoulder through them | Go toward the blocked knee. ! Pushing straight forward.
Land on top and clear your leg | Half guard top or side control. ! Stopping halfway up.
tip You hold one leg and block the other.
why Both of their knees are taken, so any push tips them. The underhook does the pushing.
- They whizzer hard > Pull the arm in and roll them under you > side-top
- They push your head down > Go back to deep half guard > half-bot
@b162 | half-bot | Waiter sweep | They sit up tall over your deep half guard | side-top
Get deep under them with both arms on the thigh | Your head is under their hips. ! Being under the knee and not the hip.
Reach under the far leg and hold the foot or shin | Your hand carries it like a tray. ! Reaching for the belt.
Bring your knees in and tip them forward | They post both hands on the mat. ! Pushing them backward. They sit on you.
Lift the far leg as you come out the back | Turn toward their feet. ! Letting the leg drop.
Come up on top with the leg | Settle over their hips and pass. ! Turning your back to them.
tip Carry the foot like a tray and walk out.
why From deep half you're under their center of weight. Lifting one leg leaves them on one knee and two hands.
- They sit back on your head > Go the other way with the Homer sweep > side-top
- They step over your head > Come up behind and take the back > back-top
@b163 | half-bot | Homer sweep | They lean back over your deep half guard | side-top
Be in deep half with your outside arm under the thigh | Your legs hold their trapped leg. ! Loose legs.
Feed the pants or foot of the trapped leg to your hand | Pass it under to your outside hand. ! Skipping the grip.
Put your outside foot down and turn your body | Your feet start running around in a circle. ! Trying to lift them with your back.
Run your legs around toward their head | You're a clock hand and their hip is the middle. ! Stopping after two steps.
Come up on top of their leg | Finish in side control or a leg drag. ! Letting the leg go as you turn over.
tip Hold the leg and run in a circle.
why They lean back to stay heavy. You turn that same way under them, and their trapped leg can't step to stop it.
- They drop their chest forward > Switch to the waiter sweep > side-top
- They free the leg > Turn in with your knee shield > half-bot
@b164 | half-bot | Electric chair sweep | You have the lockdown and an underhook | side-top
Lock down their leg and get double underhooks | Stretch your legs to push their knee back. ! Holding it without stretching.
Whip them up toward your head | Straighten and pull your legs at the same time. ! Doing it with a flat back.
Get on your side and reach under the far leg | Your arm hugs the thigh from inside. ! Reaching for the foot.
Put that leg on your shoulder and stay locked | Their legs are being pulled apart. ! Letting the lockdown go.
Roll up over them and finish on top | Use your toes and come up on the shoulder. ! Forcing the groin stretch hard in training.
tip It can be a sweep or a groin stretch. Go easy on partners.
why One leg is stretched down and the other is up on your shoulder. They have no base in the direction you roll.
- They post and pull back > Come up on the underhook for the dogfight > half-top
- They flatten you > Frame and get back on your side > half-bot
@b165 | half-bot | John Wayne sweep | They lean back or sit upright in half guard | half-top
Lock your legs around theirs and turn your foot out | Your outside heel plants on the mat. ! Lazy legs.
Hold their hips or sleeve on the side you'll fall to | It takes away the hand post. ! No grips on top.
Kick your legs out to the side together | Bottom leg pulls, top leg pushes. ! Using one leg.
Push their chest or far shoulder over | Upper body and lower body go opposite ways. ! Only moving the legs.
Follow up to your knees and stay on top | You're in their half guard now. Crossface. ! Lying back down.
tip Legs one way, shoulders the other.
why Sitting upright, they have nothing behind them. Your legs pull their knee out from under them.
- They drop their weight forward > Take the underhook and come up > half-top
- They step the free leg wide > Go under into deep half guard > half-bot
@b166 | half-bot | Armbar from knee shield | They push your knee shield with a straight arm | tap
Hold the wrist and behind the elbow | Pull the arm to your chest. ! Pushing it away.
Hip out and turn your head toward their legs | You get an angle beside the arm. ! Staying square.
Put your shield shin across their chest | It holds them away while your other leg moves. ! Letting them fall on you.
Swing the other leg over their face | Heavy calf on the neck. ! A light leg. They push under it.
Pinch your knees and lift your hips slowly | Their thumb points up. ! Elbow below your hips.
tip Pushing arms are long arms.
why They have to lock their elbow to move your knee. The arm is straight before you even start.
- They pull it back > Go back to the shield and look for the underhook > half-bot
- They stack you > Switch to a triangle > tap
@b167 | side-bot | Ghost escape | They hold tight chest to chest with an underhook | turt-top
Frame on the hip and hide your far arm | The arm they underhook goes across to your near side. ! Fighting the underhook with strength.
Bridge toward them to lift their weight | Just enough to move your shoulders. ! Bridging straight up.
Slide your hips and head down and out | You go under their armpit, away from them. ! Turning toward them. They follow.
Swing your arm over their back | It comes free as your head pops out. ! Leaving it under them.
Come to your knees and get on top | Chest on their back before they turn. ! Stopping flat beside them.
tip Don't push them off. Slip out from under.
why They're holding your shoulders, and you leave through the space under their armpit. They end up hugging the mat.
- They follow your head > Turn to your knees and guard your neck > turt-bot
- They switch to the crossface > Go back to your frames > side-bot
@b168 | side-bot | Running escape | They sit up or leave space at your hips | open-bot
Turn on your side facing away with elbows tight | Hands guard your neck and collar. ! Reaching out with your top arm.
Plant your top foot and walk your hips away | Like running lying down. ! Moving your upper body only.
Keep your top elbow glued to your top knee | It stops the hook and the crossface. ! Opening the elbow. That's your back.
Swing your legs through to face them | Your hips turn as you clear their knee. ! Rolling to your knees with a loose neck.
Put your feet on their hips | You're back in open guard. ! Lying flat again.
tip Elbow to knee the whole time.
why They're ready for you to turn in. You turn away and use your legs, which are stronger than frames.
- They put a hook in > Hand fight and clear it right away > turt-bot
- They go for your collar > Two hands on the grip, then turn in > side-bot
@b169 | side-bot | Bridge and roll from side control | They reach over you and lean far across | side-top
Hug them tight around the waist with both arms | Lock your hands if you can. ! Holding the neck.
Pull them high onto your chest | Shimmy down so your hips are under their belly. ! Trying while they're low and heavy.
Plant both feet close to your backside | You need both legs for the bridge. ! Feet out straight.
Bridge up and over your far shoulder | Up first, then over. ! Rolling flat with no lift.
Follow through and land on top | Stay chest to chest as you turn. ! Letting go when they start to go over.
tip Hips under them first, then bridge.
why When they lean across you, most of their weight is already on the far side. You just raise the near side.
- They post a hand > Trap that arm and bridge again > side-top
- They sit back > Bring your knee inside > half-bot
@b170 | side-bot | North-south escape | They circle to your head and lie on you | turt-bot
Frame on their hips with both forearms | Elbows inside, close to your ears. ! Hugging their body.
Walk your body until you're a little sideways | It makes a gap under one shoulder. ! Staying in a straight line under them.
Bridge and turn onto one shoulder | Turn toward the side with more space. ! Rolling with your arms trapped.
Bring your knees up to your chest and swing them through | Either to your knees or around to guard. ! Sitting up into the choke.
Face them with your elbows tight | Get your feet or your hands in front of them. ! Leaving your neck out.
tip Move sideways first. Straight on, you carry all of it.
why Their weight is centered on your chest. An angle puts part of them on the mat, and you turn into that space.
- They follow around > Keep turning and bring a knee in > half-bot
- They reach for your neck > Two hands on the arm, chin down > side-bot
@b171 | side-bot | Scarf hold escape | They sit beside you hugging your head and arm | back-top
Get your trapped elbow back to the mat | Turn your shoulder in and pull. That's the whole fight. ! Leaving the arm stretched. They'll bend it.
Turn onto your side toward them | Your hips come close to their back. ! Lying flat and pushing their face.
Frame on their jaw or hug the waist | Pick one. A frame makes space, a hug lets you roll. ! Doing both halfway.
Hook their near leg with yours or walk your legs behind | Your knee goes behind their back. ! Kicking in the air.
Pull your head out and come up behind them | You land on their back. ! Rolling to your own back again.
tip Elbow to the mat, then everything else.
why Their back is to your legs the whole time. They only control you with the arm and the head.
- They lean back on you > Bridge and roll them over your chest > side-top
- They switch to side control > Get your frames in while they turn > side-bot
@b172 | mount-bot | Heel drag to half guard | They keep a foot close to your leg | half-bot
Turn a little to one side with elbows tight | On the side of the leg you want. ! Pushing their chest.
Hook their foot with your heel | Your top leg goes over their ankle. ! Reaching with your hand.
Drag the foot over your other leg | Now their ankle is between your legs. ! Lifting their foot straight up.
Lock your legs around it | It's quarter guard already. ! Celebrating flat on your back.
Shrimp and get on your side with a frame | Work for the knee shield or underhook. ! Letting them flatten you.
tip Steal one foot. It counts.
why Mount needs both of their feet outside. Taking one leg turns it into half guard with almost no strength.
- They pull the leg free > Use the space for the elbow-knee escape > guard-bot
- They climb higher > Elbows inside and bridge them back down > mount-bot
@b173 | mount-bot | Kipping escape | They sit high and light on you | open-bot
Put both hands on their hips | Heels of your hands on the hip bones, arms bent. ! Pushing the chest.
Bridge hard once to make them float | They come up off your belly. ! Pushing without a bridge.
Straighten your arms as your hips drop | Now there's space between you. ! Bending your arms again.
Bring both knees up inside | Butterfly hooks under their thighs. ! One knee at a time while they settle.
Push them off and sit up to guard | Lift with your hooks. ! Lying there with straight arms. That's an armbar.
tip Bridge, stiff arms, knees in. All in one beat.
why For a second after the bridge they weigh nothing. Straight arms hold that second long enough for your knees.
- They grab an arm > Pull the elbow to your ribs and bridge > mount-bot
- They land heavy again > Do it twice in a row > mount-bot
@b174 | mount-bot | High mount escape | Their knees are up in your armpits | mount-bot
Protect your neck and keep your elbows close | Elbows want to be inside their knees. ! Reaching up for their hips.
Put your hands under one of their thighs | Heel of the hand behind the knee. ! Pushing on their chest.
Bridge and walk your body up toward their legs | You slide out the bottom, between their knees. ! Bridging without moving.
Get one elbow back inside | Then the other one. ! Forcing both at once.
Now use your normal escape | Bridge and roll or elbow and knee. ! Resting once they're lower.
tip First make it a normal mount. Then escape.
why High mount takes your hips out of the fight. Moving your shoulders down puts your hips back under theirs.
- They go for the armbar > Lock your hands and come up on top > guard-top
- They turn you to your side > Hide your neck and shoulders to the mat > back-bot
@b175 | back-bot | Body triangle escape | They lock their legs around your waist | guard-top
Two hands on the choking arm first | Always. The legs can't tap you. ! Reaching for their feet while the neck is open.
Lean to the side where their foot is locked | It puts weight on that ankle. ! Leaning to the open side. They get tighter.
Slide your hips down and turn toward the lock | Your back moves off their chest a bit at a time. ! Sitting up straight.
Push the locking foot off with your hand or foot | Only when the arm is under control. ! Both hands on the feet.
Get your shoulders to the mat and turn in | You end up in their guard. ! Stopping flat on your back between their legs.
tip Neck first, lock second.
why Lying on the locked foot makes the figure four hurt them more than you. They have to open it or let you turn.
- They switch sides > Lean to the new lock side > back-bot
- They open to hooks > Go to the seatbelt escape > guard-top
@b176 | back-bot | Late choke escape | Their arm is already under your chin | back-bot
Turn your chin into the crook of the elbow | It gives your neck a little room. ! Lifting your chin.
Pull down on the choking arm with both hands | Hang your weight on the wrist and forearm. ! Pulling fingers.
Grab the hand that's behind your head | Peel it over your head to the other side. ! Leaving it there to squeeze.
Slide your back down and toward the choking elbow | Your shoulders get lower than theirs. ! Arching back into them.
Get back to two hands on one arm | Now start the real escape. ! Resting without a grip.
tip If you see spots, tap. You can start again.
why The choke needs the second hand behind your head. Without it, you're only fighting one arm.
- They re-lock on the other side > Two hands on the new arm > back-bot
- They hold your head > Keep sliding and get your shoulders down > guard-top
@b177 | turt-bot | Granby roll | They drive into your side or lift your hips | open-bot
Look between your legs and tuck one shoulder | The shoulder on the side they push from. ! Putting your head on the mat.
Walk your feet in and lift your hips high | Your weight rolls onto your shoulders. ! Rolling from flat knees.
Roll across your upper back | Shoulder to shoulder. Never over your neck. ! Rolling straight over your head.
Open your legs as you come around | They land facing them. ! Curling up and stopping.
Put your feet on their hips | You've got guard. ! Lying flat after the roll.
tip Shoulder to shoulder. Practice it slowly first.
why They push across you, and you turn that push into a spin. Your legs arrive before they can follow.
- They hold your waist tight > Trap the arm and roll them over > side-top
- They jump on your back > Two hands to your neck > back-bot
@b178 | turt-bot | Stand-up from turtle | They hold your waist from behind | stand
Get your head up and your back straight | Chest up, elbows in. ! Looking down at your knees.
Step one foot up | The side away from their weight. ! Both feet at once.
Hold their hands and push your back into them | Control the grip before you stand. ! Standing up with their hands locked and no plan.
Stand up and walk your hips forward | Away from theirs. ! Bending over again.
Break the grip and turn to face them | Push the hands down over one hip as you turn. ! Turning into a locked grip.
tip Hands, hips, then turn.
why Their weight is on you only while you're low. Once your hips are under you and away from theirs, they're just holding on.
- They lift you > Hook their leg with your foot > turt-bot
- They pull you back down > Sit through to guard > open-bot
@b179 | turt-bot | Switch | They reach far around you from the side | turt-top
Post on your far hand and near foot | Your hips come off the mat. ! Staying on your knees.
Swing your free leg through and sit your hip down | You end up facing the other way. ! Sitting far from them.
Reach back over their arm and hold inside the thigh | Your arm traps theirs at the shoulder. ! Holding the waist.
Lean your weight back on their shoulder | Their arm bends down and they flatten. ! Sitting upright.
Pull the leg and swing around behind | Come up on their back. ! Letting go before you're behind.
tip Sit out, lean back, come around.
why Their arm is around you, so it's stuck when you turn. Your weight on that shoulder sends them down and you go behind.
- They circle with you > Sit through to guard > open-bot
- They pull the arm out > Face them and stand up > stand
@b180 | turt-bot | Peek out | They hold your head in a front headlock | back-top
Two hands on the choking arm | Pull it down off your neck. ! Pushing on their hips and leaving your neck.
Look up and get a foot under you | Head up takes the weight off. ! Keeping your forehead on the mat.
Move your head to the outside by their armpit | On the side of the arm you're holding. ! Pulling straight back.
Pull the elbow past your ear and slide your head out | Your hips walk around at the same time. ! Stopping when the head is free.
Hug the waist and get behind them | They're still leaning on where you were. ! Kneeling in front of them again.
tip Clear the arm, then go around the elbow.
why They lean on your head and neck. When you take the arm off and step out, there's nothing under them.
- They spin behind > Sit through and face them > open-bot
- They lock a guillotine > Pass to the side away from the choke > side-top
@b181 | open-bot | Toreando counter | They push both of your knees to one side | open-bot | Stop their pass
Put a straight arm on the shoulder coming toward you | Your hand goes on the front of their near shoulder. It buys you a second. ! Reaching for their head. They walk around your arm.
Turn onto the hip that faces them | You're facing them again, not looking at the ceiling. ! Staying flat while your knees point away.
Slide your hips away from them | One big hip escape. Push off your outside foot. ! Pushing with only your arms.
Pull your near knee up between you | Knee to your own chest first, then turn it in front of their belly. ! Swinging a straight leg around. They just push it down again.
Put both feet back on their hips | Take a sleeve or collar right away so they can't start over. ! Relaxing once your legs are back.
tip Shoulder, hip, knee. In that order.
why They only win if their chest reaches yours. Your arm slows the chest down long enough for your knee to get back in the way.
- They run around toward your head > Spin under them and bring your feet around > open-bot
- They drop their chest on your hips > Turn to your knees with your elbows tight > turt-bot
@b182 | open-bot | Knee slice counter | Their knee slides across your thigh | half-bot | Stop their pass
Turn to your side to face the sliding knee | Your bottom shoulder is on the mat, and your chest looks at them. ! Lying flat. That's what the pass needs.
Block the arm that wants your head | Forearm on their biceps or collarbone, so the crossface doesn't land. ! Hugging their neck. It pulls their weight onto you.
Get your other hand under their armpit | Win the underhook on the same side as the slicing knee. ! Letting them have it. That's most of their pass.
Bring your top knee up across their belly | It's a wall between you. Point it at their far shoulder. ! Leaving your top leg flat on the mat.
Hook their foot with your bottom leg | Now you have half guard with a knee shield. ! Holding on and stopping there. Start your next move.
tip Win the head fight and the underhook, and the knee has nowhere to go.
why A knee slice needs you flat with your head turned away. On your side with an underhook, they're sliding into your best half guard.
- They switch their hips and sit through > Follow the underhook and take the back > back-top
- They pull back to stand up > Put your feet on their hips > open-bot
@b183 | open-bot | Leg drag counter | They pull your leg across their hip | open-bot | Stop their pass
Put a straight arm on their near shoulder | Do it before their chest lands on your thigh. ! Waiting until they've settled.
Keep your back off the mat on their side | Turn your chest toward them, even with your legs pointing away. ! Turning your back. That's the back take they want.
Scoot your hips away | Small scoots. You need space for the leg to come back through. ! Kicking the dragged leg against their hip while you're still close.
Pull the dragged knee to your chest | The knee clears first, then the foot. ! Leading with the foot.
Square up with your feet on their hips | Both feet, then grips. ! Leaving one leg behind.
tip Never let them sit behind your hips.
why The leg drag twists your hips away while your chest is pinned. Keep your chest facing them, and the twist comes undone.
- They keep the pressure and go for your back > Turn to your knees with your elbows tight > turt-bot
- They step to knee on belly > Block the shin with your knee and frame > half-bot
@b184 | open-bot | Stack pass counter | They stack your hips up over your head | open-bot | Stop their pass
Put your hands on their knees or thighs | Straight arms keep them from walking in closer. ! Pulling on their back.
Turn your head to the side they're heading | It protects your neck. Don't carry their weight on it. ! Looking straight up with your neck folded.
Walk your shoulders away from them | Small steps, one shoulder then the other. ! Trying to push them off with your legs.
Drop your hips to one side | Your hips come down beside them instead of over your face. ! Rolling straight back.
Bring your knee in and put your feet on their hips | Knee first, since it fits into a small gap. ! Leaving your legs on their shoulders.
tip Go sideways, not backward.
why Their weight works when your hips are right above your head. One step to the side and they're pushing past you.
- They lock their hands behind your legs > Peel the top hand and turn to that side > open-bot
- They get chest to chest > Frame right away and shrimp > side-bot
@b185 | open-bot | Spin back to guard | They get past your legs toward your head | open-bot | Stop their pass
Hands up on their shoulders or hips | You want a post between you and their chest. ! Hugging them.
Tuck your chin and look at your belly | You roll across your shoulders, never over your neck. ! Rolling on your head.
Swing your hips up and toward them | Your knees come to your chest, so you're a small ball. ! Trying it with long legs.
Thread your near leg in front of their chest | Shin or foot, whichever gets there. ! Waiting for both legs.
Finish with both feet on them | Hips or biceps, then sit up or take grips. ! Staying upside down.
tip Shoulders, not neck.
why They circle a long way around you. You spin on the spot, so you travel less and get there first.
- They sprawl on your hips > Turn to your knees and guard your neck > turt-bot
- They back out and stand > Stand up with your guard up > stand
@b186 | open-bot | Body lock pass counter | They lock their arms around your hips | open-bot | Stop their pass
Keep one knee between you | A shin across their belly or a butterfly hook. It has to be in before they squeeze. ! Letting both knees fall to one side.
Push their head to one side | Your hand goes on the forehead or temple, with a straight arm. ! Pushing on their back or shoulders.
Lean your weight on your far hip | Go away from the side they're trying to pass. ! Lying flat.
Pull your hook leg out wide | Point that knee out so it lifts and makes room. ! Kicking straight.
Slide your hips back and get both feet in | As their hands open, your feet go to their hips. ! Grabbing the back of their neck and giving them the hug again.
tip Move the head and the hands follow.
why Their lock holds your hips, but their head is what steers. With their head pushed to the side, they can't put weight where they want it.
- They let go and slice a knee > Get the underhook and your knee shield > half-bot
- They lift you and stand > Hook a leg and come up on it > open-top
@b187 | guard-top | Guillotine defense | They wrap an arm around your neck | side-top | Open the guard and defend
Two hands on the choking wrist, chin down | Pull it toward your chest. Breathe first. ! Pulling your head straight out. It makes the choke tighter.
Put one arm over their far shoulder | It takes the bend out of your neck and holds them flat. ! Leaving both arms underneath.
Step your body to the side away from the choking arm | If your head is on their right, go to their left. ! Going toward the arm. That's their finish.
Open their legs with your hips low | Knee in the middle, small steps. No rush once the choke is loose. ! Standing up tall with your neck still caught.
Drop your shoulder into their neck | Come around to side control. If they hold on, you're close to a choke of your own. ! Relaxing before your head is free.
tip Hands first, then walk away from the arm.
why The choke needs their hips under yours and your head bent forward. Move to the other side and both are gone.
- They switch to a high elbow > Hold that elbow down and keep walking around > side-top
- They try to roll you over > Post your free hand and drive them flat > guard-top
@b188 | stand | Standing guillotine defense | They wrap your neck while you're both standing | side-top | Defend and set up
Grab the choking wrist and pull it down | Two hands if you need them. ! Pulling your head backward.
Throw your other arm over their far shoulder | Hang on it, so they carry you. ! Leaving them free to lift.
Step to the side away from the choking arm | Your hip ends up behind their hip. ! Standing square, where they can pull guard on you.
Put your knee behind theirs | It blocks the leg they need to step back with. ! Reaching for it with your hands.
Sit them down over your leg | Stay on top and land beside them, away from the choke. ! Falling into their guard with your neck still in.
tip Pull the wrist, hang on the shoulder, go around.
why They need you bent over in front of them. Standing beside them with your arm over the shoulder, they can't stretch your neck.
- They jump to closed guard > Put your hands on the wrist and pass to the other side > guard-top
- They let go and push you off > Get your grips back first > stand
@b189 | stand | Headlock escape | They wrap your head and hold it at their hip | back-top | Defend and set up
Turn your chin into their ribs | Your neck is safe and you can breathe. Pull down on their wrist. ! Lifting your chin.
Wrap your far arm around their waist | Your hand goes to the far hip. ! Pushing on their back with a straight arm.
Bend your knees and get your hips lower than theirs | It stops the hip throw. ! Bending over at the waist.
Step your leg behind them | Now you're beside and behind, not in front. ! Trying to step in front of them.
Pull the arm off your head and look up | Come out behind them and lock your hands at the waist. ! Letting go of the waist when your head comes out.
tip Get low, hug the waist, come out the back.
why The headlock holds your head but nothing holds your hips. Once your hips are behind theirs, all they have is an arm.
- They try to throw you over the hip > Sit your hips down and pull them back onto you > back-top
- They pull you to the mat > Get your elbow to the mat and turn in > side-bot
@b190 | stand | Waist lock escape | They lock your waist from behind | stand | Defend and set up
Drop your hips and widen your feet | Be heavy before you do anything else. ! Standing straight. That's the lift.
Two hands on their top wrist | Thumb side is the weak side. ! Pulling at their fingers.
Push the wrist down past your hip | Straight arms, and lean your weight on it. ! Pulling it up toward your chest.
Step your hips away and turn toward the open side | Turn to the side where the grip broke. ! Turning without clearing the hands.
Face them and keep the wrist | Get an underhook or a tie right away. ! Letting go and turning into a double leg.
tip Heavy hips, then hands, then turn.
why They lift and trip you through their locked hands. No lock, no throw.
- They lift you > Hook your foot behind their leg and stay heavy > stand
- They drag you down to your knees > Keep the wrist and stand back up > turt-bot
@b191 | stand | Single leg defense | They have one of your legs in the air | head | Defend and set up
Push their head down and to the outside | It takes away their drive. ! Letting their head stay tight on your chest.
Wrap an overhook around the near arm | Pull up on it and lean your hip in. ! Holding only their back.
Point your caught foot between their legs or outside the hip | Don't leave it where they can pull it straight up. ! Leaving your knee bent in their arms.
Kick the leg back and down as your hips drop | The hip goes into their shoulder. ! Hopping backward. They run you over.
Sprawl and take the front headlock | Chest on the back of the head. ! Stopping once the leg is free.
tip Head down, hip in, leg back.
why A single leg works with their head up and their chest tight to your leg. Take the head down, and their arms do all the work.
- They switch to your other leg > Sprawl both legs and circle > head
- They turn the corner behind you > Keep the overhook and square up to them > stand
@b192 | stand | Front body lock defense | They lock their arms around your waist from the front | stand | Defend and set up
Get your hips back right away | Feet back and chest forward. ! Leaning back. That's how they take you down.
Put your hands or forearms on their hips | It keeps a gap you can work with. ! Hugging them back.
Push their chin or forehead away | Forearm under the jaw, body behind it. ! Pushing with your hand far from your body.
Swim one arm in for an underhook | The gap you made is where it goes. ! Trying to win both at once.
Circle to the underhook side and square up | Their hands come apart as you turn. ! Backing straight up.
tip Hips back first. Everything else comes after.
why Their lock only throws you when their hips are under yours. Space at the hips makes it a hug.
- They step to your side for a trip > Step over it and turn to face them > stand
- They change levels to your legs > Sprawl your hips back > head
@b193 | side-bot | Americana defense | They pin your wrist to the mat by your head | side-bot
Slide your elbow down to your ribs | It takes the angle away. Do it before the second hand locks. ! Pushing up against the wrist.
Turn onto your side toward them | Your shoulder follows the arm, so it isn't stretched. ! Staying flat.
Grab your own hand or your collar | Two arms are stronger than one. ! Reaching for their back with it.
Bridge into them | They have to catch themselves, and the grip loosens. ! Bridging away and opening the arm.
Bring both elbows inside and get your frames back | Forearm at the neck, forearm at the hip. ! Resting with your arm out again.
tip Elbow to the ribs beats it.
why The lock needs your elbow away from your body. At your ribs, your shoulder has nowhere to twist.
- They straighten the arm for an armlock > Turn your thumb down and pull the elbow in > side-bot
- They step over to mount > Bring your knee in between > half-bot
@b194 | side-bot | Kimura defense from the bottom | They lock a figure four on your far arm | half-bot
Grab your own belt, shorts or thigh | Anything on your body. Hold it as deep as you can. ! Leaving your hand open near the mat.
Squeeze your elbow to your ribs | No space at the elbow means no turn. ! Letting them lift the elbow.
Bridge and turn your shoulder back to the mat | They want you tipped up on your side. ! Rolling away and giving them the arm behind your back.
Link your hands and pull the arm across your belly | Both arms together. ! Pulling with only the caught arm.
Bring your near knee in under them | They're busy with your arm, so the hips are open. ! Watching only the arm.
tip Hold yourself, then fight the knees in.
why They're using two hands on one arm, so nothing is guarding your legs. Hide the hand and use that.
- They step over your head for the armbar > Lock your hands and turn toward them > guard-top
- They break your grip > Straighten the arm and turn with it > turt-bot
@b195 | mount-bot | Arm triangle defense | They push your arm across your own neck | half-bot
Put your hand to your own ear, like answering a phone | It makes a wall so your shoulder doesn't close on your neck. ! Letting the arm lie across your face.
Drive your elbow down between you | You're making room for one breath. ! Pushing their head with your other hand.
Clasp your hands and push your elbow up into them | Both arms now. ! Waiting for them to slide off to the side.
Turn toward them as they slide off | Face them. Your trapped shoulder comes off the mat. ! Turning away, which tightens it.
Catch their leg between yours | They have to leave mount to finish, so there's a leg to catch. ! Forgetting your legs.
tip Answer the phone early.
why Your own shoulder is one half of the choke. The hand at your ear keeps it off your neck.
- They stay in mount > Work the elbow back inside > mount-bot
- They get past your legs > Keep your hand at your ear and frame the hip > side-bot
@b196 | half-bot | D'Arce defense | They reach under your arm and behind your neck | half-bot
Look up and get your chin off your chest | A bent neck is what they need. ! Curling up smaller.
Pull your underhook elbow back to your ribs | It pinches their arm so it can't go deeper. ! Reaching further around them.
Grab the hand before it reaches their other arm | No lock, no choke. ! Going for the elbow.
Turn your back toward the mat | It pulls your neck away from the squeeze. ! Coming up to your knees with the arm in.
Get your knee shield in and start again | Then win the underhook with your head up. ! Reaching for the same underhook with your head down.
tip Head up before you go for the underhook.
why It goes through the hole under your armpit. Closed elbow and head up, there's no hole.
- They lock their hands > Go to your back and hug their leg tight > half-bot
- They come over the top to pass > Frame at the neck and hip > side-bot
@b197 | open-top | Ankle lock defense | They have your ankle under their armpit | open-top | Escape leg locks
Pull your toes up toward your shin | Your foot is like a boot now. Push it deeper through the armpit. ! Pointing your toes. It bares the tendon.
Grab their collar, sleeve or the hand on your leg | It stops them from leaning back. ! Leaning back to pull the foot out.
Push their foot off your hip | That foot keeps you away. ! Ignoring it and pulling the leg.
Come forward over your bent knee | Weight on them. They can't arch with you on top. ! Falling back to trade leg locks.
Slide your knee to the mat and pull the foot free | You land in a good place to pass. ! Standing up before the grip is open.
tip Boot on, weight forward.
why They need to lie back and push you away. Take both away and it's just someone hugging your foot.
- They roll to their belly > Roll with them and keep the knee bent > open-top
- They switch to your heel > Hide the heel and take their hands > open-top
@b198 | open-top | Heel hook escape | They clamp your leg and reach for your heel | open-top | Escape leg locks
Take their hands first | Two hands on the wrist nearest to your heel. ! Pulling your leg while they hold the heel.
Hide your heel | Turn your knee and foot so the heel is against their body or on the mat. ! Leaving the foot loose with the toes sideways.
Push their top foot off your hip | Peel it down past your knee. ! Kicking them with your free leg and leaving their legs locked.
Move your hips closer, then turn your knee out | Your knee has to pass their knees. That's the real escape. ! Trying to yank it straight back.
Pull your knee free and stand up over them | Knee first, foot last. ! Going back in with that leg while their hands are free.
tip If they have a tight grip on your heel, tap. Don't wait for pain.
why Your knee is locked between their legs while your heel turns. Free either end and there's no twist.
warn A heel hook can tear your knee before it hurts. Tap as soon as the heel is caught, and never spin fast to get out.
- They roll with you > Stay with the hands and hide the heel again > open-top
- They let go and come up on top > Get your feet on their hips > open-bot
@b199 | open-top | Saddle escape | They lock their legs in a triangle around your thigh | open-top | Escape leg locks
Hide your heel and hold their hands | Same order every time. Hands first. ! Looking at their legs while they take the heel.
Keep your other leg away from them | If they hold that one too, you can't turn or stand. ! Putting your free foot close to their hands.
Sit your hips toward them | It loosens the lock and gives your knee room to bend. ! Leaning away with a straight leg.
Push the locking foot out from behind their knee | Use your free foot or your hand. ! Pushing on their shin near the knee.
Slide your knee out and turn to face them | Come up on top as the lock opens. ! Turning your back with your heel out.
tip Hands, heel, hips. Then the legs.
why The saddle holds your hip and knee together. Opening the triangle lets your hip turn, and your knee follows.
warn This position leads to heel hooks. If the heel is caught, tap right away.
- They take your second leg > Pull that knee to your chest first > open-top
- They go to the kneebar > Bend your knee and hug their leg > open-top
@b200 | open-top | Kneebar defense | They hug your straight leg to their chest | open-top | Escape leg locks
Bend your knee right away | Pull your heel to your backside. ! Trying to stand with it straight.
Lock your feet together or hook behind your own knee | Your legs help each other. ! Leaving the caught leg by itself.
Grab their leg or hip and come closer | They need space to stretch you. ! Leaning away.
Pull your knee back past their hips | Push their hips down toward your foot, so all they hold is your shin. ! Fighting at the foot.
Pull your leg back and come up on top | They're on their side, so you're ready to pass. ! Resting beside them.
tip A bent knee can't be kneebarred.
why It's an armbar on your leg. If their hips aren't right above your knee, there's nothing to bend it over.
- They switch to a toe hold > Hide your toes and fight that hand > open-top
- They roll through > Follow and stay heavy on top > side-top
@b201 | open-bot | Toe hold defense | They grab the toes of your foot across your body | open-bot | Escape leg locks
Straighten your leg hard | Push your heel through their hands. ! Curling the foot up toward you.
Grab the hand on your toes | Two on one. Peel it from the little finger side. ! Pulling on their elbow.
Move your hips the way they're twisting | It takes the pressure out while you work. ! Turning against it.
Kick the foot out between their arms | Straight line, away from their chest. ! Pulling it back to you.
Put both feet on their hips | Get your guard back. ! Leaving a foot crossed over your body again.
tip Straighten first, fight the hand second.
why They need your knee bent to turn the foot. With a straight leg, there's nothing to turn against.
warn Toe holds can hurt your ankle and knee quickly. If you can't straighten the leg, tap.
- They fall back with it > Come up on top and keep straightening > open-top
- They give up and pass > Bring your knee between you > half-bot
@b202 | open-bot | Outside heel hook | You have outside ashi and their heel is showing | tap | Leg locks
Pinch your knees above theirs | If their knee slides out, stop and go back to this. ! Reaching for the heel with loose legs.
Trap their toes behind your armpit | Squeeze your elbow down so the foot can't turn. ! Holding the foot with your hands only.
Put your forearm under the heel | The heel sits in the bend of your elbow or on the wrist bone. ! Gripping the ankle.
Lock your hands and pull them to your chest | Tight to you, with no space. ! Holding your hands away from your body.
Turn your shoulders a little and wait for the tap | Use your body, very slowly. In training, catch it and stop. ! Jerking it.
tip Catch it, hold it, let them tap.
why Your legs hold the thigh still while your chest turns the foot. The knee is caught in between.
warn This can tear a knee before it hurts. Only use it if your coach and partner allow it. Many gyms and rule sets don't, mostly for newer belts and in the gi.
- They hide the heel > Switch to the straight ankle lock > tap
- They turn their knee in > Follow with your legs into the saddle > open-bot
@b203 | open-bot | Inside heel hook | You have the saddle and their heel is in front of you | tap | Leg locks
Lock your triangle high on their thigh | Your knees stay closed the whole time. ! Letting the lock slip below the knee.
Hold their other foot | Under your arm or by the heel, so they can't turn or stand. ! Going for the heel while they can still move.
Bring their caught foot across your chest | Toes go behind your armpit on the far side. ! Leaving the foot by your belly.
Get your wrist under the heel and lock your hands | Tight to your chest. ! Squeezing the toes.
Turn your shoulders very slowly and wait for the tap | In training, stop when you have the heel. ! Going fast because they're fighting it.
tip Control the hips first. The heel comes later.
why The saddle holds their hip, so they can't turn with it. All of it goes to the knee.
warn This is the most dangerous leg lock. It can tear a knee before it hurts. Only use it if your coach and partner allow it, and let go at the first tap.
- They hide the heel > Go back to holding both legs > open-bot
- They straighten the leg > Switch to the kneebar from the saddle > tap
@b204 | open-bot | Kneebar from the saddle | They straighten their leg to pull the heel away | tap | Leg locks
Hug the straight leg to your chest | Their foot goes beside your ear. ! Holding it at the shin with your arms out.
Move your hips up above their knee | Their kneecap faces your hips. ! Staying low. Then you only bend the calf.
Pinch your knees together | It keeps their knee from turning. ! Letting your knees open to move.
Trap the foot with your head and shoulder | It can't slide down. ! Leaving a gap at the ankle.
Push your hips forward slowly | It's an armbar for the leg. ! Pulling only with your arms.
tip Hips above the knee, always.
why Your hips are the point it bends over, and your whole back pulls the other end.
warn Go slowly and let go at the tap. Many rule sets keep kneebars for higher belts.
- They bend the knee again > Go back to the saddle > open-bot
- They turn away on their belly > Follow and stay tight to the thigh > tap
@b205 | open-bot | Saddle entry | They turn their knee in when you have their leg | open-bot
Hold the leg to your chest | Stay glued to it as they move. ! Letting go to move your legs.
Take your foot off their hip | That leg is about to cross over. ! Taking it off before you own the leg.
Swing it over their thigh to the far hip | It goes across the top of their leg. ! Going over their knee. Too low.
Lock your legs in a triangle | Your foot goes behind your own knee. ! Just crossing your ankles.
Reach for their other foot | It stops them from turning or standing. ! Going for the heel first.
tip Position first. Nobody escapes both legs.
why They turn in to hide the outside of the leg, and that opens the inside.
warn This position leads to heel hooks. Check with your coach and partner before you use it.
- They pull the knee out > Sit up and come on top > open-top
- They hold your feet and lean on you > Go back to single-leg X > open-bot
@b206 | open-bot | Come up from the legs | They sit back to save their foot | open-top
Keep their foot under your arm | You own a leg, so they can't stand up. ! Letting go to stand.
Sit up toward them | Put your other hand on the mat behind you. ! Lying back for the submission that's gone.
Bring your inside knee under you | You're on one knee and one foot. ! Leaving your legs tangled in theirs.
Drive your chest over their leg | Their back goes to the mat. ! Standing up tall while they're still sitting.
Start your pass with the leg in your hand | Fold it or drag it across. ! Letting them put their feet back on you.
tip If they sit, you stand.
why All they can do is defend their foot. They gave you the top to save it.
- They come up at the same time > Pull the leg and tip them back over > open-top
- They pull the foot free > Get your grips and stay on top > open-top
@b207 | back-top | Calf slicer | They're on their knees and you've laced one of their legs between yours | tap | Leg locks
Lock your legs around the leg you have | Your shin sits right behind their knee. ! Having your shin down at the ankle.
Roll to your side with them | Their back is to you and their hips can't turn. ! Rolling before the lock.
Reach for their foot with both hands | Hold it by the toes or the instep. ! Reaching for their arm.
Pull their heel toward their backside | The leg folds over your shin. ! Pulling to the side.
Lift your shin and squeeze slowly | You feel it close like a nutcracker. ! Jerking.
tip Shin deep behind the knee.
why Your shin is a wedge. Folding their leg over it squeezes the calf and stretches the knee.
warn It can hurt the knee as well as the calf. Go slowly, and check that your gym allows it.
- They push your lock off > Go to the back with hooks > back-top
- They sit up and turn > Ride them to the seatbelt > back-top
@b208 | highmount | Ride the bridge | They bridge hard to throw you forward | highmount
Sit tall with your knees tight in their armpits | Squeeze your knees together. They keep you on, not your hands. ! Loose knees. Their elbows drop back inside when they land.
Let the bridge lift you | Your hips go up with theirs, and your weight goes toward your hands. ! Trying to press them back down. Stiff and tall is easy to throw.
Post both hands on the mat past their head | Wide, with your fingers out. ! Posting on their chest. They trap that arm and roll you.
Come down with them and stay low for a breath | Your hips land when theirs do. ! Sitting up while they're still moving. The second bridge gets you.
Walk your knees back up and sit tall again | Take the elbows with you, the same way you climbed the first time. ! Staying low because it feels safe. The elbows come back in.
tip Hands out front, knees tight. Then climb again while they rest.
why You sit above their hips up here, so a bridge tips you forward over their head. Two hands on the mat past the head are all it takes to stop that.
- They trap an arm as you post > Settle back to mount > mount-top
- They turn onto their side as they land > Go to technical mount > back-top
@b209 | highmount | Slide to S-mount | You hug one arm tight to your chest | smount
Hug one arm tight to your chest | Both forearms wrap theirs, with their hand up by your neck. ! Holding only the wrist. They pull the elbow down and out.
Slide your hips toward that shoulder and take the knee around it | Your knee goes around the outside of the shoulder, along the mat. ! Lifting off their chest to step over. They turn or sit up into the space.
Bring that knee all the way up to their ear | It touches. Your shin folds in behind their shoulder. ! Stopping at the shoulder. That gap is where the arm gets out.
Step your other foot in under the far armpit | Their free arm reaches over to help, and that's what opens the space. ! Planting the foot out wide or down by their hip.
Sit on the shoulder and squeeze everything in | Heel to the ribs, knees pinched on the arm, chest over it. ! Sitting on the belly. You feel balanced, but the shoulder is free to turn.
tip Knee to the ear, heel to the ribs, seat on the shoulder.
why Your legs close around one shoulder and the head, so they can't turn either way. Your hips are already where the armbar needs them, so there's no gap left to escape through.
- They pull the arm out as you slide > Stay in high mount and catch it again > highmount
- They turn away from you > Take the back > back-top
@b210 | highmount | Settle back to mount | They get an elbow back inside your knee | mount-top
Post both hands out past their head | It keeps you on top while your legs move. ! Grabbing at the elbow with both hands. Nothing is left to post with.
Let the elbow go and stay over them | You're giving up a little height, not the mount. ! Fighting for it until their knee comes in too.
Slide your knees back down along their ribs | Keep them tight the whole way. ! Lifting your knees off. That gap is half guard.
Bring your hips down onto theirs | It covers the hips they need to shrimp with. ! Stopping on the belly, where you're easiest to roll.
Tuck your feet in and get heavy again | Your feet stay tight to their legs. ! Resting with your feet out wide. They catch one.
tip Go down early, while it's your choice.
why One elbow inside is the start of their elbow-knee escape. If your hips get back on theirs first, the knee has nowhere to go.
- They get the knee in first > Flatten them and pass half guard > half-top
- They go flat to rest > Climb back to high mount > highmount
`);
