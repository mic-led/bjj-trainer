# BJJ recall trainer

A one-page BJJ study app: flashcards, a position ladder, a move tree, a class log and 3D animations of 20 moves.

## Files

- `index.html`: the whole app. Three.js 0.147.0 loads from a CDN. Open it in a browser with `poses.js` beside it.
- `poses.js`: generated animation frames. Do not edit by hand.
- `animation-source/moves/<id>.js`: one file per move, with its poses, grips and highlighted contacts. **Edit these.**
- `animation-source/build.js`: solves limb lengths and collisions, then writes `poses.js`.

## Rebuild a move

    cd animation-source
    npm install
    node build.js b21

Always name the moves you changed (`node build.js b21,b1`). The others stay as they are. Building everything at once can shift moves that already look right.

## Who is doing what

**Still to animate:** b3 elbow-knee escape, b5 underhook escape, b6 half guard sweep, b7 knee shield, b8 scissor sweep. Make a new file in `animation-source/moves/` for each. Only touch those five files plus the generated `poses.js`, so the work can be merged. Work on the `astra/bottom-moves` branch and open a pull request into `main` instead of pushing to it.

**Done:** b1 back escape, b2 bridge and roll, b4 frame and shrimp, b9 hip bump, b10 triangle, b11 armbar from guard, b12 open closed guard, b13 knee slice, b14 toreando, b15 half guard pass, b16 side control, b17 side to mount, b18 americana, b19 holding mount, b20 armbar from mount, b21 rear naked choke, b22 keeping the back, b23 single leg, b24 sprawl, b25 grip break.

The written steps for every move are in the `C` array in `index.html`. Each animation has one pose per written step. `VIEW` in `index.html` sets a starting camera angle for a move.

## Move tree

The tree is the `TREE` text in `index.html`. `POSE` picks a 3D still for each position from an existing animation, and `kob.js` holds one for knee on belly. A new animation shows up in the tree by itself when its card id is on a `TREE` line. `ALSO` links a counter to a card. `STOP` ends a move early in the tree when its last written step is a counter.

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
- Torsos do not bend, and hands have no fingers.

## Saving

Inside Claude, progress saves through `window.claude`. Anywhere else, the app falls back to the browser's local storage, so progress does not carry over.
