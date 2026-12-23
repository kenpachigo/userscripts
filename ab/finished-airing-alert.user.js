// ==UserScript==
// @name        AB - Finished Airing Alert
// @description Script to alert when an already finished airing anime change the status and it is allowed to upload torrents.
// @match       https://animebytes.tv/torrents.php?*id=*
// @icon        https://animebytes.tv/favicon.ico
// @grant       none
// @version     1.0
// @author      kenpachigo
// @downloadURL https://raw.githubusercontent.com/kenpachigo/userscripts/refs/heads/main/ab/finished-airing-alert.user.js
// ==/UserScript==

(function () {
    'use strict';

    const DEBUG = false; // set to `true` for debugging
    const RELOAD_DELAY = 15_000
    const ALERT_INTERVAL = 5_000
    const AUDIO_FILE = "https://raw.githubusercontent.com/kenpachigo/userscripts/refs/heads/main/assets/audio/alert.mp3"

    const logger = (() => {
        const prefix = "[AB Finished Airing Alert]";

        return {
            log: console.log.bind(console, prefix),
            debug: console.debug.bind(console, prefix),
            warn: console.warn.bind(console, prefix),
            error: console.error.bind(console, prefix),
        }
    })();

    function isSeriesAiring() {
        const title = document.querySelector("div:has(> div.linkbox) > h2");
        return title?.textContent.includes("[Airing]") || false
    }

    const sound = new Audio(AUDIO_FILE)

    if (isSeriesAiring()) {
        if (DEBUG) logger.log("The anime is currently airing");
        setTimeout(() => location.reload(), RELOAD_DELAY);
        return;
    }

    if (DEBUG) logger.log("The anime is ready to upload the torrent");
    sound.play()
    setInterval(() => sound.play(), ALERT_INTERVAL);
})();
