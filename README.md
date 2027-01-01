# BJJ recall trainer

A one-page BJJ study app: flashcards, a position ladder, a move tree that opens one position at a time, a free flow mode and 3D animations of 126 moves and pictures of most positions.

## Files

- `index.html`: the site. Three.js 0.147.0 is `three.min.js`. Open it in a browser with the other `.js` files beside it.
- `player.js`: the 3D player that draws and controls the animations.
- `person.js`: generated. The one-piece body in a gi, which is the main one, made from MakeHuman's base body (CC0) by `animation-source/person/build.py`. It reads the same poses as the simple bodies, so new moves work with it by themselves. Its hands are worked out in `grips()` in `player.js`: they go for the contacts marked on each step, so mark a contact (`Rh` on `Ls`, for example) when a hand should hold something. The **Simple** button on the study page brings back the old bodies.
- `links.js`: generated connecting motion for free flow. Rebuild it with `node links.js` from `animation-source` (about 6 minutes) after a position still or a move's first or last pose changes, or when a new move is added.
- `study.js`: the detailed notes for study mode, two details and one common mistake per step. The format is at the top of the file.
- `poses2.js`: generated. 53 position pictures, 103 moves and 3 no-grip versions (`b23o`, `b26o`, `b97o`) brought in from [GrappleMap](https://github.com/Eelis/GrappleMap), a public domain grappling library by Eelis van der Weegen and contributors. `animation-source/library/import.js` writes it. A move with its own file in `moves/` always wins over the library one.
- `moves.js`: 123 moves with written steps (b87 to b210, no b129): steps, details, mistakes, why they work and what to do when they're countered. They join the drills, tree, flow and study pages by themselves. The format is at the top of the file.
- `setups.js`: 72 ties, grips, guards and versions of positions. `TIEUP` in it holds the grip rule: from standing, free flow only offers a takedown once you hold a tie whose `open` list has it. Every new standing move needs a tie that opens it, or a place in `TIEUP.defend`. `TIEUP.open` lists the leg attacks you can also shoot with no grip, each with its own clip that starts from the plain stance. A test checks this. A new one also needs its id in `FAMILY`, `ONTOP` or `STUCK` in `index.html` to show on the tree (ties are added by themselves). It covers how each position works (Russian tie, De La Riva, S-mount and so on), and step details for the moves with no pinned notes in `study.js`.
- `forces.js`: how each move works. Leverage, timing and the force arrows for each step of the 3D moves, and a short reason for the rest. The arrows use the same body part codes as `study.js`.
- `openers.js`: small adjustments that make a stable partner react, what each reaction opens, and arrows for the 3D view. Closed guard so far.
- `sides.js`: the eight types of side control with advantages, disadvantages and switches. The poses are stills in `animation-source/moves/sc*.js`. `node links.js sides` rebuilds only the motion between them, and `node links.js b9` only the motion into and out of one move. `GLIDE` in `animation-source/links.js` lists joins that get a slower, evened-out take on the same path.
- `grips.js`: the gable grip and S-grip, a close-up 3D view of two hands locking, and which moves use each one (`GRIPUSE`).
- `sw.js`, `manifest.webmanifest`, `icon-*.png`, `archivo.woff2`: the Home Screen version. GitHub Pages serves `main` at https://mic-led.github.io/bjj-trainer/. The whole app is kept on the phone for offline use, and a merge to `main` shows up there as "A new version is ready". New `.js` files are picked up from the script tags in `index.html`.
- `poses.js`: generated animation frames. Do not edit by hand.
- `animation-source/moves/<id>.js`: one file per move, with its poses, grips and highlighted contacts. **Edit these.**
- `animation-source/build.js`: solves limb lengths and collisions, then writes `poses.js`.

## Rebuild a move

    cd animation-source
    npm install
    node build.js b21

Always name the moves you changed (`node build.js b21,b1`). The others stay as they are. Building everything at once can shift moves that already look right.

## Bring in library moves

    cd animation-source
    node library/import.js            # everything, about 8 minutes on one core
    node library/import.js b26,dlr    # only these

`library/picks.js` says which GrappleMap positions and transitions make up each picture and move, who is you, and where the five steps fall. `T(...)` means you are the library's first person, `B(...)` the second. `grip:{R:'L',L:'neck'}` puts your hands on the grip when the library leaves them open (places are listed above `grips()` in `import.js`), and `close` moves the partner nearer, in metres. A minus sign plays a transition backwards, and `at(0,.2,.5,.8,1)` moves the steps. `import.js` lines the transitions up, fits them to our bodies, fills in frames and pushes bodies apart. It uses the library pose to know which side of each other two limbs belong on, works out what each hand is holding, and picks a camera side. It prints the overlap, the biggest jump and how far the hands moved from the library, so look at those first.

When the library doesn't have a move, write the missing poses in `library/made/<id>.js` and use `{made:'<id>',k:[...]}` in `picks.js`, where `k` is the frame each step stops at. `library/stick.js` builds a pose from hips, hands, feet and a few directions, with GrappleMap's limb lengths. Its `adjust` moves a library pose's hips, lean and hands without touching the feet, which keeps a real stance (see `made/b25.js`). `made/b3.js` starts from a chain of library moves and seats one arm after the fit. A made move can carry on with real library frames, and the top of the file says which frames are ours. `made/b8.js` (scissor sweep) is the example: our setup, then the roll from transition 1361. `made/b207.js` (calf slicer) shows the optional exports that `import.js` reads after the fit: `hold` puts hands back on a grip, `touch` names the contacts for each step, `soft` lets squeezed flesh give (4 at most), `wrap` turns hands across the limb they hold and moves them straight from one grip to the next, and `pace` sets how many frames each library frame takes. The player's speed follows the frame count, so a step with few frames looks rushed.

These clips are not checked by hand. When one needs a real fix, make `moves/<id>.js` for it as usual and build it, and the new one takes over. Free flow joins (`links.js`) use them too.

`python3 library/view.py b8` draws the five steps with their text. `b8 all` shows the whole motion, `b8:3` shows one step from five sides, and `b8 sticks` shows the raw poses of a made move. Look at all of them before calling a move done.

## Working at the same time

More than one chat can add moves, each with its own list and its own branch.

- Commit only `library/made/<id>.js` and your line in `library/picks.js`. `import.js` also rewrites `poses2.js`, so run `git checkout -- ../poses2.js` before you commit. Don't run or commit `links.js`.
- One chat merges, rebuilds `poses2.js` and `links.js`, runs the tests and updates the app.
- Standing: staggered feet about shoulder width, knees bent, chest leaning forward over the feet, back straight, head up, hands in front. Start from GrappleMap position 94 when you can. Never lean back on the heels.
- In the pull request, list what each pose is based on, every detail you added and anything you're unsure of. No coach has checked these, so don't guess. Say so.

What has gone wrong before, so check for it: you flat on your back when the move is on your hip, a shin beside the body instead of across it, hands that stop short of the grip, the head going up when the step says down, and the wrong person drawn as you.

## Who is doing what

**Still to animate:** b51 cross collar choke from mount (`moves/b51.js` is started, but its head rises at step 3 where the step says to lower it, so it is not in `poses.js` yet), then any move not in `poses.js` or `poses2.js`. Make a new file in `animation-source/moves/` for each. For move-only work, only touch your move files plus the generated `poses.js`, so the work can be merged. Work on the `astra/bottom-moves` branch and open a pull request into `main` instead of pushing to it.

**Done:** b1 back escape, b2 bridge and roll, b4 frame and shrimp, b9 hip bump, b10 triangle, b11 armbar from guard, b12 open closed guard, b13 knee slice, b14 toreando, b16 side control, b17 side to mount, b18 americana, b19 holding mount, b20 armbar from mount, b21 rear naked choke, b22 keeping the back, b24 sprawl, b129 (the S-mount picture only, it is not a move in the app), b133 high mount climb, b7 knee shield, b100 anaconda, b127 cross collar choke, b134 kimura from mount, b135 body triangle.

The library has no gi chokes, lasso or K-guard, so those are the best ones to make by hand.

The written steps for every move are in the `C` array in `index.html`. Each animation has one pose per written step. `VIEW` in `player.js` sets a starting camera angle for a move.

## Move tree

The tree is the `TREE` text in `index.html`, drawn by `paint()`. Bottom positions are roots, standing is the ground, top positions are the canopy, and submissions are fruit. `POSE` picks a 3D still for each position from an existing animation or the library, and `kob.js` holds one for knee on belly. A new animation shows up by itself when its card id is on a `TREE` line. `ALSO` links a counter to a card. `STOP` in `player.js` ends a move early when its last written step is a counter.

## Left and right

Every clip is written for one side and the player can show its mirror image, so **don't make a second file for the other side**. `load(id, true)` in `player.js` reflects the finished frames: z flips, every right limb becomes a left one, and hands, feet, contacts and pressure go with it. Pins and arrows in `study.js` and `forces.js` keep their usual codes (`Rf` is still written as `Rf`), the player swaps them. Camera angles in `VIEW`, `SVIEW`, `TURN` and `v` are written for the first side and turned around the same way.

Keep the written text free of "left" and "right". Say near, far, or "that side", so it reads the same both ways.

The **Other side** button on the 3D view works on every screen and the choice is remembered. In free flow, a position that is nearly the same on both sides (`W.even(ref)` under 15, such as mount or closed guard) lets the next move go either way without a cut. Lopsided ones, such as side control and half guard, fade out and back in on the other side, because nobody can switch in place. Auto roll picks sides at random, and each new round from standing can start on either one.

## Free flow

Free flow keeps one scene going. Each move is turned to line up with wherever the bodies already are, plays through, then settles into the next position. `links.js` holds solved paths for joins that don't line up on their own. Those are simple paths, not techniques. When a tree move gets its own animation, that animation is used instead.

## Format

Each file exports `steps`, a list of `{pose, depth, grips}`, plus `glow`. `pose` and `depth` are written `you / partner`. Look at `b18.js` for an example.

- Figure: hip x,y | torso angle (90 upright) | facing (1 right, -1 left) | near hand | far hand | near foot | far foot. y is 200 at the mat and gets smaller going up.
- Depth: hip z | yaw | roll | lean | near hand z | far hand z | near foot z | far foot z | knee spread. A knee spread of 11.4 means "hooks in". Older clips infer toe direction from that value.
- A pose starting with `~` is passed through without stopping.

`grips`:

- `Rh>T(x,y,z)`: right hand to a spot on the other person's torso (x = their right, y = toward the head, z = their back, chest is about -11).
- `Rh~Lu.6`: right hand on their left upper arm, 60% of the way down.
- `<` and `=` do the same on your own body. `P:` means the partner does it.
- Points: h hand, e elbow, k ankle, n knee. Limbs: u upper arm, f forearm, t thigh, s shin.

In `grips`, a `b` after the number means the back of the limb: `Rh~Ru.7b` cups the triceps 70% of the way down their right upper arm.

`glow`: the contacts that light up, one string per written step, such as `Rf-N` (your right forearm on their neck).

Optional: `pin: 0` keeps you flat where you are placed, and `pin: 1` does that for the partner. `pin: [0, 1]` holds both, for holds where locked legs would pull the top person over. Use it when grips lift the bottom person off the mat. `warm: true` helps when the first pose comes out tangled.

## Articulation and validation

Run these commands from `animation-source` after installing dependencies.

    node test.js
    node validate.js
    node validate.js b4 --strict
    node validate.js --json > report.json
    node check.js
    node check.js --id=b17

The validator reads the saved playback data without rebuilding it. It samples each interval at tenths of a frame. JSON gives the frame and body part for each peak. Distances use model units, speed uses model units per second at the player’s eased timing, and overbend uses degrees. A blank table entry means no positive peak was recorded or no matching constraint was declared.

- `overlap`, `self` and `floor` measure capsule penetration. Self contacts use the solver’s reduced radii.
- `contactGap` checks highlighted contacts at stops and shared contacts in between. `gripError` checks authored attachment targets at stops and uninterrupted identical grips between them.
- `stretch` measures absolute segment length error. `overbend` checks elbows and knees against the model's flexion limits.
- `slide` and `lift` track declared supports. For moves without declared supports, unchanged ankle targets close to the mat are treated as intended plants.
- `unsupported` estimates clearance above the mat or partner. `jump` and `speed` measure the largest point displacement and estimated speed. Review fast movements and intentional releases visually.

- `swept` reports new penetration during linear sweeps of opposing capsules. The solver subdivides suspect intervals and inserts projected frames. The validator repeats the sweep on the packed clip. Endpoint motion is linear in the sweep model. The separate playback samples also check curved motion from joint rotations.
- `swing` measures excess shoulder or hip swing outside the local cone. `joints.js` limits how far an upper arm or thigh can roll about its own axis. `floorLock` checks the hand surface against the mat.

The optional `rig` field enables refinement. Supply one pair of local XYZ angle triples per written stop in `rig.spine`, in degrees for you and partner. The upper body pivots 23 units above the pelvis. `rig.plants` entries specify athlete 0 or 1, point, first stop and last stop inclusive, numbered from 1. The solver follows compatible grips and limits elbow and knee flexion. Damped translation and rotation respond to ground support and opposing contact impulses before the final constraint pass.

- Optional `step.approach` specifies targets to guide a limb into position. A move can supply `rig.finish(rig, frames, stops, holds, lengths)` to resolve the final `grips` after the initial approach. The builder then checks the swept path again. The validator always measures the final grips.
- A move may supply `rig.checkHold(rig, athlete, partner)`. The test suite checks this predicate at tenths of a frame from the penultimate stop through the last.
- `rig.soft` lists pairs of parts, yours first, that may press into each other and by how much, for example `{'Rt/H':5}` for your right thigh against their head. Use it only where a choke or squeeze really compresses flesh, and keep it to 5 or less.
- `rig.resistance` scales the contact response. The default is 0.6. `rig.share` lets the torso rotate to help a constrained socket, with zero as the default.
- `rig.arcs` entries give athlete, point, fractional stop, half-width in stops and world X, Y, Z offsets. A cosine taper guides a hand or foot around an obstacle.
- `rig.floorLocks` uses the same intervals as plants but allows the hand to slide on the mat.
- **Show pressure** displays up to three estimated contact loads. Color and arrow length encode relative load using gap, orientation and closing speed. Arrows point from blue toward red. These are illustrative estimates, with no physical units.

Builds require explicit move IDs and fail on any strict diagnostic by default. For a draft migration, `node build.js b10 --review` prints unresolved diagnostics and allows a preview only if collision, floor, frame jump and hand lock checks pass. Run `node validate.js b10 --strict` before approval. The preview option does not alter validator tolerances. These checks cannot certify technique or guarantee zero clipping.

`check.js` is the quick look: for each move it lists only what a viewer would notice, such as a limb through its own body or a joint rolled past its range. It always uses the full checks. Self contact now covers the neck, the upper arms and crossing thighs (`selfK` in `build.js`).

Back hooks are shared: `rig.hooks` (see the top of `hooks.js`) puts the same hooks in for whoever has the back, so b1, b21 and b22 always match. `hold` and `legs` say how much each hook and each of the other person's legs is in at every step. Optional `base` in a step holds leg grips only the finish pass needs.

Optional `rig.palm`, e.g. `{Lh:[1,1,1,1,1],Rh:[0,0,1,1,1]}`, turns your palm to the mat at each step and puts that hand on top of what it holds (used in b18).

Moves with `loose: true` in `rig` were tuned before those checks existed and still build the old way. To bring one up to date, remove the line, rebuild, and retune the grips until `validate.js --strict` and `check.js` are both clean. b9 has been brought up to date and is a good example. Worst first: b1, b17, b24, b21, b10.

Stills (`still: true`) are poses that never play, such as the types of side control. They go through the same refinement as a move, and only their last pose is checked.

## Human model and contact physics

The Three.js player builds the uniform from a skinned mesh. Pelvis, lumbar and chest bones blend the authored bend. The limbs follow the original shoulder, hip, elbow, knee, wrist and ankle tracks. Hands orient toward nearby limbs or the head and open toward the mat when posting. Finger curl and toe flex are visual estimates. The player caches wrist and foot orientations to limit flips when seeking, swapping roles or playing backwards.

After running `npm install` in `animation-source`, set `rig.physics` to a blend strength greater than zero and at most one to opt a move into the Rapier pass. Omit it to retain the existing solver. Rebuild only the named move and check its packed frames with strict validation. Check every step from three views before migrating another clip.

`anatomy.js` uses one centimetre per model unit and approximate segment masses. Each frame starts from the animated pose. Four 1/120 second steps apply gravity, friction, mat support and contact between the athletes. The spine and proximal joints use ball joints. Elbows, knees, wrists and ankles use hinges. The existing inverse kinematics, socket limits, self-contact checks and move-specific holds still apply after passive corrections. Browser playback reads baked positions without loading Rapier.

This is a short adjustment to a guided movement. Pressure arrows remain estimates. Collision checks use simplified shapes, so small features such as fingers, toes, the chin and uniform fabric still need visual review.

## Accuracy rules

- Seatbelt: one arm over the shoulder, one under the armpit, hands clasped.
- Back control: both hooks stay in, heels inside the thighs, ankles never crossed. A hook comes out only when the step says so.
- Rear naked choke: elbow under the chin, choking hand on the other bicep, free hand behind the head.
- Triangle: one arm in, one arm out, shin behind the neck, ankle locked behind the other knee.
- Americana: their wrist stays on the mat the whole time.
- Mounted armbar: hips tight to the shoulder, one leg over the face, one over the chest, elbow just past your hips.
- Bodies must not pass through each other, including between steps.

## Known issues

- Back escape: the shoulders do not fully reach the mat on step 3.
- Finger closure is estimated. Check grip targets and inferred ankle holds visually. The sprawl transition is fast, and some shoulder and hip swings still exceed the animation cones.

## Saving

Inside Claude, progress saves through `window.claude`. Anywhere else, the app falls back to the browser's local storage, so progress does not carry over.

## Foot orientation

A move can assign two normalized world-space vectors to each body's `feet` in its finishing pass, right then left. They run from the ankle toward the toes. Supply them on both bodies at every frame. The builder, swept collision checks and validator use these directions for the foot capsules. The player interpolates the same tracks and rotates them with the athletes in free flow. Existing clips without tracks keep their original foot placement.

For a move-specific playback check, define `rig.checkFrame(rig, athlete, partner, frame, stops)`. The test suite calls it at tenths of a frame so a release can be checked separately from a sustained contact.

## Joint review

Run `node validate.js --anatomy --json` in `animation-source` to locate the frame and athlete for each peak. Supply move IDs to narrow the report. The extra signals guide review and do not replace or relax the strict collision and contact checks.

- `hipRoll` and `shoulderRoll` estimate degrees beyond a pose-dependent animation envelope. The bend plane cannot distinguish bone twist from rotation at the knee or elbow. The estimate fades near extension.
- `planeChange` measures bend-plane rotation in degrees from the preceding whole frame, excluding near-straight limbs. Check sudden changes from above and from the side.
- `spineExcess` measures degrees outside the authored spine limits. `socketTravel` measures excess shoulder displacement in model units.
- `balance` estimates how far the two athletes' combined center of mass projects beyond their mat contacts. It assumes equal athlete masses and ignores momentum. `airborne` marks samples without mat support. Throws and rolls can trigger either signal.

Named builds use `rig.mobility` from 0 to 1, default 0.65. Set it to 0 to skip the extra swivel and parent compensation. It acts before the contact solver, which can override it to maintain holds. Moves using Rapier also get spring damping near hinge stops. These are animation estimates, not measured anatomical limits or muscle forces.

The player articulates the shoulder girdle, spine, neck, knee caps, forearms, wrists and ankles from existing tracks. A new player does not replace saved hip, knee or hand positions. Rebuild one move at a time, check its grips and planted feet, and compare the report before and after. Keep the existing clip if the result regresses.
