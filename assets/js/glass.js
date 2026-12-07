/*
 * Interaction for the liquid-glass skin.
 * Loaded only on pages whose front matter sets `glass: true`. Everything here
 * is additive: without the script the page still reads and works, it simply
 * stops answering the pointer.
 */
(function () {
    "use strict";

    var body = document.body;
    if (!body || body.getAttribute("data-skin") !== "glass") {
        return;
    }

    var root = document.documentElement;
    var reduceMotion = window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    var finePointer =
        window.matchMedia && window.matchMedia("(hover: hover)").matches;

    function motionIsWanted() {
        return !(reduceMotion && reduceMotion.matches);
    }

    function frame(fn) {
        return window.requestAnimationFrame(fn);
    }

    /* ---------------------------------------------------------------- */
    /*  The highlight, and the tilt, that follow the pointer             */
    /* ---------------------------------------------------------------- */

    var LIT = ".section, .profile, .research-item";
    var tilted = null;
    var moveQueued = false;
    var lastMove = null;

    function readPointer(event) {
        lastMove = event;
        if (moveQueued) {
            return;
        }
        moveQueued = true;
        frame(applyPointer);
    }

    function applyPointer() {
        moveQueued = false;
        var event = lastMove;
        if (!event || !event.target || !event.target.closest) {
            return;
        }

        var pane = event.target.closest(LIT);
        if (pane) {
            var box = pane.getBoundingClientRect();
            if (box.width && box.height) {
                var px = (event.clientX - box.left) / box.width;
                var py = (event.clientY - box.top) / box.height;
                /* In pixels, because the highlight is a fixed-size circle that
                   the compositor translates rather than a gradient repainted
                   at a new centre. */
                pane.style.setProperty(
                    "--mx",
                    (event.clientX - box.left).toFixed(1) + "px"
                );
                pane.style.setProperty(
                    "--my",
                    (event.clientY - box.top).toFixed(1) + "px"
                );

                if (pane.classList.contains("research-item") && motionIsWanted()) {
                    if (tilted && tilted !== pane) {
                        clearTilt(tilted);
                    }
                    tilted = pane;
                    pane.style.setProperty(
                        "--tilt-y",
                        ((px - 0.5) * 7).toFixed(2) + "deg"
                    );
                    pane.style.setProperty(
                        "--tilt-x",
                        ((0.5 - py) * 5).toFixed(2) + "deg"
                    );
                }
            }
        } else if (tilted) {
            clearTilt(tilted);
            tilted = null;
        }

        var pill = event.target.closest(".pub-link, .profile-links a");
        if (pill && motionIsWanted()) {
            var pillBox = pill.getBoundingClientRect();
            var dx = event.clientX - (pillBox.left + pillBox.width / 2);
            var dy = event.clientY - (pillBox.top + pillBox.height / 2);
            pill.style.setProperty(
                "--pull-x",
                Math.max(-4, Math.min(4, dx * 0.18)).toFixed(1) + "px"
            );
            pill.style.setProperty(
                "--pull-y",
                (Math.max(-3, Math.min(3, dy * 0.18)) - 2).toFixed(1) + "px"
            );
            if (pill !== lastPill) {
                releasePill();
                lastPill = pill;
            }
        } else {
            releasePill();
        }
    }

    var lastPill = null;

    function releasePill() {
        if (!lastPill) {
            return;
        }
        lastPill.style.removeProperty("--pull-x");
        lastPill.style.removeProperty("--pull-y");
        lastPill = null;
    }

    function clearTilt(pane) {
        pane.style.removeProperty("--tilt-x");
        pane.style.removeProperty("--tilt-y");
    }

    if (finePointer) {
        document.addEventListener("pointermove", readPointer, { passive: true });
        document.addEventListener(
            "pointerleave",
            function () {
                if (tilted) {
                    clearTilt(tilted);
                    tilted = null;
                }
                releasePill();
            },
            { passive: true }
        );
    }

    /* ---------------------------------------------------------------- */
    /*  A ripple spreads from where you press                            */
    /* ---------------------------------------------------------------- */

    var RIPPLES = ".pub-link, .profile-links a, .theme-toggle, .btn";

    document.addEventListener(
        "pointerdown",
        function (event) {
            if (!event.target.closest) {
                return;
            }
            var target = event.target.closest(RIPPLES);
            if (!target || !motionIsWanted()) {
                return;
            }
            var box = target.getBoundingClientRect();
            target.style.setProperty(
                "--ripple-x",
                (((event.clientX - box.left) / box.width) * 100).toFixed(1) + "%"
            );
            target.style.setProperty(
                "--ripple-y",
                (((event.clientY - box.top) / box.height) * 100).toFixed(1) + "%"
            );
            target.classList.remove("is-rippling");
            /* Reading a layout value restarts the animation. */
            void target.offsetWidth;
            target.classList.add("is-rippling");
            window.setTimeout(function () {
                target.classList.remove("is-rippling");
            }, 700);
        },
        { passive: true }
    );

    /* ---------------------------------------------------------------- */
    /*  Switching the lights sweeps across the page                      */
    /* ---------------------------------------------------------------- */

    function flipTheme(origin) {
        var current =
            root.getAttribute("data-theme") ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light");
        var next = current === "dark" ? "light" : "dark";

        function commit() {
            root.setAttribute("data-theme", next);
            try {
                window.localStorage.setItem("theme", next);
            } catch (e) {
                /* Private browsing; the choice simply will not be remembered. */
            }
        }

        if (!document.startViewTransition || !motionIsWanted()) {
            commit();
            return;
        }

        if (origin) {
            root.style.setProperty(
                "--sweep-x",
                ((origin.x / window.innerWidth) * 100).toFixed(1) + "%"
            );
            root.style.setProperty(
                "--sweep-y",
                ((origin.y / window.innerHeight) * 100).toFixed(1) + "%"
            );
        }
        document.startViewTransition(commit);
    }

    /* Caught on the way down, so the template's own handler never runs and
       the theme is never flipped twice. */
    document.addEventListener(
        "click",
        function (event) {
            if (!event.target.closest) {
                return;
            }
            var toggle = event.target.closest("#theme-toggle");
            if (!toggle) {
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            var box = toggle.getBoundingClientRect();
            flipTheme({
                x: box.left + box.width / 2,
                y: box.top + box.height / 2
            });
        },
        true
    );

    /* ---------------------------------------------------------------- */
    /*  How far down the page you are, and the way back up               */
    /* ---------------------------------------------------------------- */

    var toTop = document.createElement("button");
    toTop.type = "button";
    toTop.className = "glass-top";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: motionIsWanted() ? "smooth" : "auto" });
    });
    body.appendChild(toTop);

    var nav = document.querySelector(".site-nav");
    var scrollQueued = false;

    /* Measured only when the page can have changed height. Reading
       scrollHeight forces a layout, and doing that on every scroll frame is
       how a scroll handler becomes the thing that makes scrolling slow. */
    var span = 0;

    function measure() {
        span = root.scrollHeight - window.innerHeight;
    }

    function onScroll() {
        if (scrollQueued) {
            return;
        }
        scrollQueued = true;
        frame(function () {
            scrollQueued = false;
            var y = window.pageYOffset || root.scrollTop;

            body.classList.toggle("is-scrolled", y > 12);
            toTop.classList.toggle("is-shown", y > 600);

            if (nav) {
                nav.style.setProperty(
                    "--read",
                    span > 0 ? Math.min(1, y / span).toFixed(4) : "0"
                );
            }
        });
    }

    function remeasure() {
        measure();
        onScroll();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("load", remeasure);
    /* The abstract toggles and the reveal change the page's height. */
    document.addEventListener("click", remeasure, { passive: true });
    remeasure();
})();
