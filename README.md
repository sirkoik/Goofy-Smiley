# Goofy Smiley

A low-poly smiley you can poke, fling and tickle. It dresses for the season and follows your local time of day.

![The smiley in winter, spring, summer and autumn](preview.jpg)

## Things to try

- **Tap** for a random reaction. The number at the top counts your swipes and pokes. Every 25 set off a party and make it dance.
- **Swipe** in any direction to send it tumbling that way.
- **Drag** to stretch it, or wiggle side to side to tickle it.
- In autumn, leaves bounce off its face, and 100 swipes and pokes turn it into a jack-o'-lantern.
- In winter, **press and hold** a present under the tree to hear a carol.
- On **New Year's Eve** it puts on a party hat and glasses with the new year on them, and counts down to midnight. Tap the number to count in seconds or milliseconds instead. Stay up for the rockets and fireworks, which carry on in the sky all New Year's Day.
- **Settings** (the gear) has a Christmas playlist and a wind control. Try holding a present while the playlist is on.
- **Install it:** Settings has an **Install app** button where the browser allows it. On an iPhone, tap Share, then Add to Home Screen. It works offline too.

The season and time of day come from your device. To pick them yourself, add them to the link:
`?season=spring|summer|autumn|winter` and `&time=day|night`.

To see New Year early, add `?newyear=75` (75 seconds before midnight, or any number you like), `?newyear=eve` or `?newyear=day`.

## How it's built

One `index.html` with no build step. `manifest.webmanifest`, `sw.js` and `icons/` are only there so it can be installed and opened offline. [Three.js](https://threejs.org) r128 loads from cdnjs. All models are built in code, and all sound is synthesized with the Web Audio API.
