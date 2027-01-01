# Jogos.github.io

## Saving game progress

Games hosted in `jogos/` share this site's browser origin. The browser keeps `localStorage` data across visits on the same device and browser; it is not synced between devices and is not stored in the GitHub repository.

Load the shared helper from a game HTML file with `<script src="free-games-storage.js"></script>`, then save and restore JSON data using a stable game ID:

```js
const saved = FreeGamesStorage.load('my-game') || {};
FreeGamesStorage.save('my-game', { ...saved, level: 3 });
```

Call `save` whenever the game state should persist. External games embedded from another origin cannot use this site's storage because browsers isolate iframe origins; those games need their own save support or a cooperating platform SDK.

Geometry Dash stores its personal best, collected coins, and Scratch cloud-score data in this browser. Scores are local to the browser and are not shared through Scratch's online leaderboard.