(() => {
    const keyFor = gameId => {
        if (typeof gameId !== 'string' || !/^[a-z0-9-]+$/.test(gameId)) {
            throw new TypeError('Game ID must contain only lowercase letters, numbers, and hyphens.');
        }
        return `freegames:save:${gameId}`;
    };

    window.FreeGamesStorage = Object.freeze({
        load(gameId) {
            const saved = localStorage.getItem(keyFor(gameId));
            return saved === null ? null : JSON.parse(saved);
        },
        save(gameId, data) {
            const serialized = JSON.stringify(data);
            if (serialized === undefined) {
                throw new TypeError('Save data must be JSON-serializable.');
            }
            localStorage.setItem(keyFor(gameId), serialized);
        },
        remove(gameId) {
            localStorage.removeItem(keyFor(gameId));
        }
    });
})();
