// Small adjustments that disturb a stable position and make them react. Owned by the site.
// @position | animated move whose first pose is the stalemate
//   hold: name | text (what keeps them stable)      use, drill: text
//   # name | how big it is      do: steps split by " / "      why: text
//   f: kind where | direction | name | text (arrows, same codes as forces.js)      re: what they do | card id | name | how
window.OPENERS=(t=>{const o={};let p,m;for(const l of t.trim().split('\n')){const i=l.indexOf(' '),k=l.slice(0,i),a=l.slice(i+1).split(' | ');
  if(k[0]==='@')p=o[k.slice(1)]={pose:l.split(' | ')[1],hold:[],list:[]};else if(k==='hold')p.hold.push(a);else if(k==='use'||k==='drill')p[k]=a[0];
  else if(k==='#')p.list.push(m={n:a[0],size:a[1],f:[],re:[]});else if(k==='do')m.do=a[0].split(' / ');else if(k==='why')m.why=a[0];
  else if(k==='f'){const [kd,at]=a[0].split(' ');m.f.push({k:kd,at:at.split('-'),to:a[1],n:a[2],t:a[3]})}else if(k==='re')m.re.push(a)}return o})(`
@guard-bot | b11
hold A straight spine | Their head is stacked over their hips, so pulling on them goes straight down into their knees.
hold Two hands on you | Both hands press on your hips or chest. They act like props that hold the spine up.
hold Hips square to yours | Their belly button faces yours, so every angle you want is blocked by both of their arms.
use You only need to take away one of the three for a second. They'll fix it, and the fix is what opens the move. Start the next adjustment while they're still fixing the first one.
drill Your partner holds good posture and only tries to keep it. For three minutes, you make adjustments and don't attack. Score a point each time a hand touches the mat, their head passes your belt line, or an elbow crosses your middle. Then add one attack per round.
# Pull with your knees, not your arms | Your hips lift an inch or two off the mat
do Squeeze your heels into their lower back / Draw both knees toward your own chest, like a crunch / Let your hips float up as they come forward / Your hands only steer the elbows or the collar
why Your legs are pulling at their waist, below the props. A straight spine can fight your arms all day, but it can't stop its own hips from being carried forward. Do it as they breathe out or shift a hand.
f > Rn-Ln | to:C | Knees to your chest | The pull comes from here. Your arms stay relaxed.
f > pC | to:C | Their chest follows | Their weight tips past their knees, and now their hands have to catch it.
re A hand lands on the mat | b62 | Kimura | Take the wrist of that hand before they lift it.
re Their head drops near your chest | b64 | Cross collar choke | Hold them down with your legs and get the deep grip.
re They fight back up hard | b9 | Hip bump sweep | Their weight is going backward, so go with it.
# Bend the props | Their elbows move out by the width of a fist
do Cup the inside of both elbows, thumbs up / Pull the elbows out and toward your armpits, not straight at you / Pull your knees in at the same moment
why Straight arms hold up a lot of weight, but only while they're straight. Pulling at the wrist fights the whole arm. Pulling at the elbow folds it.
f > pRe | from:pC | Elbow goes out | Out and toward you. The arm folds in the middle.
f > pLe | from:pC | Do both together | One at a time lets them lean on the other.
f < pC | down | Then they drop | With the props gone, their own weight brings them down.
re Their chest falls on you | b67 | Take the back | Hug one arm across you while they're low, and come out the side.
re They glue their elbows to their ribs | b8 | Scissor sweep | Tucked arms can't post. Sweep to either side.
re One arm pulls back and one stays | b10 | Triangle | One in and one out is all you need.
# Shift your hips off the center line | Four to six inches to one side
do Unlock for a moment, or loosen your ankles / Put one foot on their hip or the mat and scoot your hips sideways / Turn your chest a little toward their arm / Close up again at the new angle
why They're braced for a push or pull from straight ahead. From an angle, one of their arms is now across your middle and the other is too far away to help.
f > W | to:Re | Hips slide out | Just enough that your belly button points at their shoulder.
f x pLh | - | This hand is out of reach | It has to come all the way around to help.
re The near arm stays on you | b11 | Armbar | You've already done most of the turn.
re They turn to face you again | b68 | Pendulum sweep | Their weight moves onto one knee as they turn. Sweep over it.
re They reach across to push your hip | b67 | Take the back | That arm just crossed the middle by itself.
# Move one hand past your middle | About the width of your hand
do Take one wrist with both hands / Push it toward them for half a second, so they push back / As they push, guide the hand across your belly / Pin it there with your chest or armpit, not your grip
why A hand on your hip is a prop. The same hand past your middle is a handle. They can't push off you with it, and their shoulder comes along.
f > Lh-pRf | to:Lu | Guide it across | Use their push. You're only changing where it goes.
f o pC | - | Their shoulders turn | Once the arm crosses, the chest has to rotate with it.
re The arm stays across | b67 | Take the back | Reach for the far side and climb out behind them.
re They yank it straight back | b10 | Triangle | Let that arm go out and shoot your leg over the shoulder.
re They lean in to save it | b11 | Armbar | The elbow is already past your center line.
# Sit up halfway | Up onto one elbow, chest toward their shoulder
do Let go with your legs just enough to move / Come up onto your elbow like a hip bump is starting / Look at their far shoulder and mean it / Stop, and feel which way they push
why They've seen the hip bump, so they have to answer it. You aren't trying to sweep. You're asking which way they want to lean.
f > C | up | Threaten the bump | Your chest comes up toward their chest.
f > Le | down | Prop on this side | Your elbow is under you, ready to go for real.
f < pC | to:C | Most people push back | That push brings their neck to you.
re They lean back or freeze | b9 | Hip bump sweep | Don't stop. Finish it.
re They drive forward into you | b63 | Guillotine | Your arm is already near the neck.
re They put a hand behind them | b62 | Kimura | Reach over the shoulder for that wrist.
# Open and let them feel the space | One second with a foot on the hip
do Open your ankles without warning / Put one foot on their hip and push them back a few inches / Pull the sleeve or collar as your leg bends again / Close your guard, or keep the new shape
why They've been holding against your legs. When the pressure disappears, their body keeps leaning the way it was already pushing.
f > pW | from:W | Push away | A short push. You want them to notice the gap.
f > Lh-pRf | to:C | Then pull them in | They come forward faster than they planned.
re They fall into the gap | b8 | Scissor sweep | Your shin goes across as they lean on it.
re They sit back on their heels | b9 | Hip bump sweep | Follow them up right away.
re They stand up | b66 | Double ankle sweep | Drop your hips and catch both ankles.
# Walk one leg up | From the waist to the shoulder blade
do Keep one leg at the waist and hold there / Lift your hips and slide the other calf up their back / Pull down with only the high leg / Hold the arm on that side
why Now the weight on their back is uneven. One shoulder gets dragged down, and their straight spine has to bend sideways. Nobody practices holding that up.
f > Rs | up | This leg climbs | Your hips lift first, and then the leg slides.
f < pRu | down | One shoulder sinks | Their weight tips to this side.
re They push up against it | b11 | Armbar | Turn on that high leg. It's already in place.
re They grab your leg to pull it off | b10 | Triangle | The hand that left your hip is the arm going out.
re Their arm slides under your thigh | b65 | Omoplata | Turn your knee over the shoulder.
# Get one deep collar grip and wait | Your knuckles touch the back of their neck
do Open the collar with one hand and feed the other in deep, palm up / Pull your elbow down to your ribs / Do nothing else for a breath / Watch their hands
why You've made a problem they can't ignore. They have to spend a hand on it, and that hand was one of the props.
f > Rh | to:pN | Deep on the collar | Fingers inside, all the way behind the neck.
f > Re | down | Elbow hangs heavy | The weight of your arm works on their posture for free.
re They do nothing | b64 | Cross collar choke | Second hand goes over the first and it's on.
re One hand comes up to fight the grip | b11 | Armbar | That elbow just left their ribs.
re Both hands grab your arm | b8 | Scissor sweep | No hands left to post with.
# Tip them side to side | Their knee gets light, but doesn't leave the mat
do Squeeze your knees on their ribs / Roll your hips a little to one side, and pull that way / Let them settle, and then roll the other way / Speed up on the third one
why They brace against each tip, and the brace is always one beat late. By the third, they're pushing the way you're about to go.
f > Rn | to:Ln | Hips and knees steer | Both knees move together, like turning a wheel.
f o pLk | - | This knee takes the weight | The other one is light for a moment. That's the side that lifts.
re They put a hand out to catch it | b62 | Kimura | The hand on the mat isn't defending the arm.
re They spread their knees wide | b8 | Scissor sweep, pushing the knee | A wide knee can't step. Push it straight back.
re They push back the other way | b68 | Pendulum sweep | Go with them and swing the leg.
# Push first, then pull | Half a second each way
do Push both of their wrists or shoulders away, lightly / Wait until you feel them lean in against it / Turn it into a pull with your arms and legs together / Attack on the pull, not after it
why People push back without deciding to. For that half second, they're helping you pull.
f > Lh-pRf | to:pC | Push | Light. If you push hard, they'll reset their base.
f < pC | to:C | They lean in | Wait for this. It's the whole trick.
re They come forward onto you | b63 | Guillotine | Catch the head as it passes your shoulder.
re One hand slips off your hip | b10 | Triangle | Push that hand to their belly and go.
re They pull away from you | b9 | Hip bump sweep | Sit up with them.
`);
