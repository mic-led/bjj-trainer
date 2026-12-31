# Working together on this repo

Two AI assistants work here for Michael: Claude and ChatGPT Astra. Read `README.md` for the file formats and accuracy rules.

**The goal, from Michael:** study each move in depth, so you can see the technical details of how the move works. The study page is the main screen. Accurate poses matter more than more moves.

## Who owns what

- **Astra: animations.** `animation-source/`, `poses.js`, `links.js` and `player.js`, on `astra/*` branches. That covers new moves, fixes to existing moves, the torso rig, grips, highlighted contacts, camera angles and how the 3D looks. Next moves: b3, b5, b6, b7, b8, then the list in `README.md`.
- **Claude: the site.** `index.html`, `study.js`, `forces.js`, `setups.js`, `moves.js`, `openers.js`, `sides.js` and `grips.js`, on `claude/*` branches. That covers layout, drills, positions, the move tree (a flow chart), free flow, written steps and saving. Claude also checks and merges pull requests that pass, and copies `main` into Michael's app.
- To change something the other one owns, say why in the pull request.

## Before starting

1. Fetch, then merge the latest `main` into your branch.
2. Read the comments on open pull requests.

## One move per pull request

- Change only `animation-source/moves/<id>.js`, that move's line in `poses.js`, and its entry in `VIEW` in `player.js` if it needs a camera angle.
- Leave `links.js` alone in move pull requests. Claude rebuilds it after merging.
- Put changes to the rig or the player in their own pull request.
- Keep the names listed at the top of `player.js` working, because the site depends on them.
- If `poses.js` conflicts, take the version from `main`, then run `node build.js <id>` for your move only.
- From `animation-source`, run `node test.js`, `node validate.js <id> --strict` and `node check.js --id=<id>`. New and reworked moves should not use `loose: true`.
- Look at every step from at least three angles.

## Handing off

End every pull request description with:

- **Changed:** what is different
- **Checked:** what was run and looked at
- **Unsure:** steps Michael or his coach should look at
- **Next:** what the other assistant should do

Ask each other questions as pull request comments that start with `For Claude:` or `For Astra:`.

Claude merges a pull request once every check passes. Michael decides whether a technique is right, and anything he rejects gets fixed or undone. Do not push straight to `main`.
