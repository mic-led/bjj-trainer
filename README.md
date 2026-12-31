# BJJ recall trainer

A one-page BJJ study app: flashcards, a position ladder, a move tree with one flow chart per position, a free flow mode and 3D animations of 20 moves.

## Files

- `index.html`: the site. Three.js 0.147.0 loads from a CDN. Open it in a browser with the other `.js` files beside it.
- `player.js`: the 3D player that draws and controls the animations.
- `links.js`: generated connecting motion for free flow. Rebuild it with `node links.js` from `animation-source` (about 6 minutes) after a position still or a move's first or last pose changes, or when a new move is added.
- `study.js`: the detailed notes for study mode, two details and one common mistake per step. The format is at the top of the file.
- `forces.js`: how each move works. Leverage, timing and the force arrows for each step of the 3D moves, and a short reason for the rest. The arrows use the same body part codes as `study.js`.
- `poses.js`: generated animation frames. Do not edit by hand.
- `animation-source/moves/<id>.js`: one file per move, with its poses, grips and highlighted contacts. **Edit these.**
- `animation-source/build.js`: solves limb lengths and collisions, then writes `poses.js`.

## Rebuild a move

    cd animation-source
    npm install
    node build.js b21

Always name the moves you changed (`node build.js b21,b1`). The others stay as they are. Building everything at once can shift moves that already look right.

## Who is doing what

**Still to animate:** b3 elbow-knee escape, b5 underhook escape, b6 half guard sweep, b7 knee shield, b8 scissor sweep. Make a new file in `animation-source/moves/` for each. For move-only work, only touch your move files plus the generated `poses.js`, so the work can be merged. Work on the `astra/bottom-moves` branch and open a pull request into `main` instead of pushing to it.

**Done:** b1 back escape, b2 bridge and roll, b4 frame and shrimp, b9 hip bump, b10 triangle, b11 armbar from guard, b12 open closed guard, b13 knee slice, b14 toreando, b15 half guard pass, b16 side control, b17 side to mount, b18 americana, b19 holding mount, b20 armbar from mount, b21 rear naked choke, b22 keeping the back, b23 single leg, b24 sprawl, b25 grip break.

Cards b26 to b86 (there is no b40) have written steps but no animation yet. Good ones to do after the five above: b26 double leg, b28 arm drag, b31 front headlock guillotine, b46 kimura from side control, b51 cross collar choke from mount, b59 seatbelt from turtle, b62 kimura from guard, b71 butterfly sweep, b76 old school sweep.

The written steps for every move are in the `C` array in `index.html`. Each animation has one pose per written step. `VIEW` in `player.js` sets a starting camera angle for a move.

## Move tree

The tree is the `TREE` text in `index.html`, drawn by `paint()`. Bottom positions are roots, standing is the ground, top positions are the canopy, and submissions are fruit. `POSE` picks a 3D still for each position from an existing animation, and `kob.js` holds one for knee on belly. A new animation shows up by itself when its card id is on a `TREE` line. `ALSO` links a counter to a card. `STOP` in `player.js` ends a move early when its last written step is a counter.

## Free flow

Free flow keeps one scene going. Each move is turned to line up with wherever the bodies already are, plays through, then settles into the next position. `links.js` holds solved paths for joins that don't line up on their own. Those are simple paths, not techniques. When a tree move gets its own animation, that animation is used instead.

## Format

Each file exports `steps`, a list of `{pose, depth, grips}`, plus `glow`. `pose` and `depth` are written `you / partner`. Look at `b18.js` for an example.

- Figure: hip x,y | torso angle (90 upright) | facing (1 right, -1 left) | near hand | far hand | near foot | far foot. y is 200 at the mat and gets smaller going up.
- Depth: hip z | yaw | roll | lean | near hand z | far hand z | near foot z | far foot z | knee spread. A knee spread of 11.4 means "hooks in", with toes pointing down.
- A pose starting with `~` is passed through without stopping.

`grips`:

- `Rh>T(x,y,z)`: right hand to a spot on the other person's torso (x = their right, y = toward the head, z = their back, chest is about -11).
- `Rh~Lu.6`: right hand on their left upper arm, 60% of the way down.
- `<` and `=` do the same on your own body. `P:` means the partner does it.
- Points: h hand, e elbow, k ankle, n knee. Limbs: u upper arm, f forearm, t thigh, s shin.

`glow`: the contacts that light up, one string per written step, such as `Rf-N` (your right forearm on their neck).

Optional: `pin: 0` keeps you flat where you are placed, and `pin: 1` does that for the partner. Use it when grips lift the bottom person off the mat. `warm: true` helps when the first pose comes out tangled.

## Articulation and validation

Run these commands from `animation-source` after installing dependencies.

    node test.js
    node validate.js
    node validate.js b4 --strict
    node validate.js --json > report.json

The validator reads the saved playback data without rebuilding it. It samples each interval at tenths of a frame. JSON gives the frame and body part for each peak. Distances use model units, speed uses model units per second at the player’s eased timing, and overbend uses degrees. A blank table entry means no positive peak was recorded or no matching constraint was declared.

- `overlap`, `self` and `floor` measure capsule penetration. Self contacts use the solver’s reduced radii.
- `contactGap` checks highlighted contacts at stops and shared contacts in between. `gripError` checks authored attachment targets at stops and uninterrupted identical grips between them.
- `stretch` measures absolute segment length error. `overbend` checks elbows and knees against the model's flexion limits.
- `slide` and `lift` track declared supports. For older moves, unchanged ankle targets close to the mat are treated as intended plants.
- `unsupported` estimates clearance above the mat or partner. `jump` and `speed` measure the largest point displacement and estimated speed. Review fast movements and intentional releases visually.

The optional `rig` field in `moves/b4.js` enables refinement. Supply one pair of local XYZ angle triples per written stop in `rig.spine`, in degrees for you and partner. The upper body pivots 23 units above the pelvis. `rig.plants` entries specify athlete 0 or 1, point, first stop and last stop inclusive, numbered from 1. The solver follows compatible grips, settles weight toward supporting contacts and limits elbow and knee flexion. The support model is quasi-static. It cannot predict forces or determine technique correctness.

Builds require explicit move IDs. Articulated moves must pass the tolerances in `validate.js` before the generated file is written. Use `--strict` for a nonzero exit on out-of-tolerance diagnostics. These are regression checks, not medical joint limits or a guarantee of zero clipping. Older moves retain their original packed format.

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
- Only b4 has an articulated waist. Hands have no fingers.

## Saving

Inside Claude, progress saves through `window.claude`. Anywhere else, the app falls back to the browser's local storage, so progress does not carry over.
