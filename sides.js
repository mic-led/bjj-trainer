// The types of side control: what each is good and bad at, and how to switch between them. Owned by the site.
// @id | 3D pose | short name       best: when to use it      +  advantage     -  disadvantage
// > to | when to switch | how
window.SIDES=(t=>{const o={};let m;for(const l of t.trim().split('\n')){const a=l.split(' | ');if(l[0]==='@'){o[a[0].slice(1)]=m={ref:a[1],n:a[2],pro:[],con:[],sw:[]};continue}
  if(l[0]==='+')m.pro.push(l.slice(2));else if(l[0]==='-')m.con.push(l.slice(2));else if(l[0]==='>')m.sw.push([a[0].slice(2),a[1],a[2]]);else m.best=l.slice(5)}return o})(`
@crosschest | sccross:2:0 | Crossface, knees in
best Your home base. One knee goes under their armpit, the other at their hip, with the crossface.
+ Their elbow and knee can't meet, so the usual shrimp has nowhere to go.
+ The crossface turns the head away, and the far underhook stops them from turning in.
+ You're ready to move: mount, knee on belly and every other type are one step away.
- Some of your weight is on your knees, so it's lighter than having your legs back.
- Your hips are a little higher, so a hard bridge can move you.
- If a knee drifts away from them, the gap opens right there.
> sprawl | They bridge hard. | Shoot both legs back and drop your hips to the mat. Your chest and crossface don't move.
> hipblock | Their near knee starts to come in. | Pull your far arm back and put that forearm on the mat against their near hip. Keep your knee tight behind it.
> kuzure | They push into you with the near arm. | Keep the far armpit. Pull the near arm across your belly, slide the leg closest to their hips through toward their head, and sit on that hip.
> kesa | They lift their head to look for space. | Wrap the head as it comes up. Pull the near arm across your belly and slide your hip through under their shoulder.
> revkesa | Their knees come up to build guard. | Slide the leg closest to their head through toward their legs and sit on that hip. Their near elbow stays trapped behind you.
> kob | They push up on your hips or chest. | Hands on the collar or shoulder and the near hip. Pop up to your toes and slide your shin across the belly.
> northsouth | They turn in toward you. | Walk your toes toward their head. Your chest stays on theirs and turns like a clock hand.
@sprawl | b16:3:0 | Crossface, legs back
best Heavy pressure, and riding out a strong bridge.
+ The heaviest type. Nearly all of your weight goes through your chest.
+ Low hips and long legs make you very hard to roll.
+ Easy to walk around toward north-south.
- Nothing is beside their hip or armpit, so a quick shrimp can bring the knee in.
- You're farther from mount and knee on belly.
- If you relax your toes, the pressure disappears.
> crosschest | They stop bridging and start to shrimp. | Walk your knees back in. Close the hip first, then slide the other knee under the armpit.
> northsouth | They turn in toward you. | You're already on your toes, so walk toward their head and keep your chest down.
> kuzure | They hug your body and bridge again. | Slide the leg closest to their hips through, sit on that hip, and pull their near arm across your belly.
@hipblock | schip:2:0 | Hip block
best Someone who keeps getting their guard back.
+ Their knee has no way in, because your forearm fills the space at the hip.
+ You're already up on your knees, so mount and knee on belly are quick.
+ Your blocking arm can grab the pants or belt and move their hips.
- Their far arm is free to frame or reach.
- They can turn away from you to their knees, because nothing holds the far shoulder.
- If your blocking elbow drifts out, they get an underhook.
> crosschest | They use the far arm to turn or frame. | Keep your shoulder on the jaw. Send the blocking arm across and under the far armpit.
> kob | Both of their hands go to your neck. | Their middle is open. Push the hip down with your blocking hand and bring that knee onto the belly.
> revkesa | Their knees come up to build guard. | Your forearm is already at the hip. Slide the leg closest to their head through toward their legs and sit on that hip.
> northsouth | They turn in toward you. | Keep the arm under the head and walk your toes around toward it. Your chest stays down.
@kuzure | sckuz:2:0 | Modified scarf
best Someone strong who bridges hard.
+ The widest base of all the types, so it's very hard to roll.
+ Your arm under the far armpit stops them from turning in.
+ Safer than the classic scarf hold, because your back is harder to reach.
- Their head is free, so they can lift it and look for space.
- If the near arm slips out from under your armpit, they can come up behind you.
- There are fewer chokes from here.
> kesa | They lift their head off the mat. | Move the arm from the far armpit to around the head. Keep your ribs on theirs while you change.
> crosschest | They start pulling the near arm out. | Let it go before they get it. Turn your chest down, bring your knees in and put your shoulder on the jaw.
@kesa | sckesa:2:0 | Scarf hold
best Tiring someone out, and attacking the head and near arm.
+ Your front thigh is under their elbow, so the head and one arm stay off the mat and their bridge has very little power.
+ Your weight sits on the ribs, and every breath gets harder.
+ The head and arm choke, the straight armlock and the americana with your legs are all right there.
- Your back is open. If the near arm gets free, they can take it.
- Nothing controls their hips, so strong legs can walk around or hook your head.
- If your head is up high, they can bridge and roll you over it.
> kuzure | They bridge you toward your back. | Let go of the head and post that arm under the far armpit. Your base gets wide right when you need it.
> crosschest | The near arm is slipping out. | Turn your chest down to the mat side and get your knees under you before the elbow clears your belly.
> northsouth | They push your head or turn away. | Let go of the arm, keep your chest down, and walk your feet around their head.
@revkesa | screv:2:0 | Reverse scarf
best Someone with busy legs, and stepping to mount.
+ You can see and hold their legs, so guard is very hard to get back.
+ The easiest place to step over to mount.
+ Their near arm is stuck behind your back, where it can't frame.
- You can't see their head or hands.
- If you lean too far toward the legs, they sit up behind you.
- Not many submissions, so treat it as a stop on the way to mount.
> crosschest | They turn toward your back. | Step your back leg out and turn your chest down to theirs. Get the head again before you rest.
> kob | They flatten their legs to stop the step. | Put your near hand on the belly, stand on your front foot and bring the shin across.
@northsouth | scns:2:0 | North-south
best Taking a rest, attacking the arms, and dealing with a good guard player.
+ You're as far from their legs as you can get.
+ Both of their arms are under your chest, so the kimura and the north-south choke are close.
+ You can come back down on either side, whichever is weaker.
- Their hips are completely free, so they can turn to their knees.
- Flexible people can swing their legs up and kick over.
- Mount is far away. You have to go back to the side first.
> crosschest | They bridge or turn to one side. | Walk back down the side they turned away from, and get the shoulder on the jaw as you arrive.
> kesa | One of their arms reaches up to push you. | Catch that arm across your belly and sit your hip down by the shoulder.
@kob | kob:2:0 | Knee on belly
best Making them react when they've gone still, and scoring points.
+ All of your weight goes through one small spot.
+ You can move or stand up in an instant.
+ It opens the far-side armbar, collar chokes and mount.
- The least stable type. One good push on the knee can move you.
- They can hook your near leg and come up on it.
- It only works while you keep changing. If you just sit there, they'll time you.
> crosschest | They push the knee off or turn in. | Slide the knee to the mat right by the hip and drop your chest as it lands.
> northsouth | They turn away from your knee. | Drop your chest over their shoulder and circle to the head.
`);
