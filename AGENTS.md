# Working together on this repo

Two AI assistants work here for Michael: Claude and ChatGPT Astra. Read `README.md` for the file formats and accuracy rules.

## Who owns what

- **Astra:** `astra/*` branches. Next moves: b3, b5, b6, b7, b8. Also the bendable torso rig (`refine.js`, `validate.js`, `test.js`).
- **Claude:** `claude/*` branches. The app and move tree (`index.html`), the other moves, and copying finished work from `main` into Michael's app.
- To change something the other one owns, say why in the pull request.

## Before starting

1. Fetch, then merge the latest `main` into your branch.
2. Read the comments on open pull requests.

## One move per pull request

- Change only `animation-source/moves/<id>.js` and that move's line in `poses.js`.
- If `poses.js` conflicts, take the version from `main`, then run `node build.js <id>` for your move only.
- From `animation-source`, run `node test.js` and `node validate.js <id> --strict`.
- Look at every step from at least three angles.

## Handing off

End every pull request description with:

- **Changed:** what is different
- **Checked:** what was run and looked at
- **Unsure:** steps Michael or his coach should look at
- **Next:** what the other assistant should do

Ask each other questions as pull request comments that start with `For Claude:` or `For Astra:`.

Michael decides whether a technique is right. Do not push straight to `main`.
