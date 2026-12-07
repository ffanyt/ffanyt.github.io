/*
 * Decoration for the liquid-glass skin.
 * Loaded only on pages whose front matter sets `glass: true`. Everything here
 * is additive: without it the page still renders, just without the highlight
 * that follows the cursor, the entrance of each pane, or the drift of the
 * colour field.
 */
(function () {
    "use strict";

    var body = document.body;
    if (!body || body.getAttribute("data-skin") !== "glass") {
        return;
    }

    var reduceMotion = window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    function motionIsWanted() {
        return !(reduceMotion && reduceMotion.matches);
    }

    /* ---- The highlight that follows the cursor ------------------------- */

    var litSelector = ".section, .profile, .research-item";
    var pending = null;

    function paintHighlight(event) {
        var pane = event.target.closest
            ? event.target.closest(litSelector)
            : null;
        if (!pane) {
            return;
        }
        if (pending) {
            window.cancelAnimationFrame(pending);
        }
        pending = window.requestAnimationFrame(function () {
            pending = null;
            var box = pane.getBoundingClientRect();
            if (!box.width || !box.height) {
                return;
            }
            pane.style.setProperty(
                "--mx",
                (((event.clientX - box.left) / box.width) * 100).toFixed(2) + "%"
            );
            pane.style.setProperty(
                "--my",
                (((event.clientY - box.top) / box.height) * 100).toFixed(2) + "%"
            );
        });
    }

    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
        document.addEventListener("pointermove", paintHighlight, {
            passive: true
        });
    }

    /* ---- Panes arrive as they come into view --------------------------- */

    if ("IntersectionObserver" in window && motionIsWanted()) {
        var panes = document.querySelectorAll(
            ".home-layout > div > .section, .home-layout > div > .profile, main > .section"
        );
        var seen = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        seen.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
        );

        Array.prototype.forEach.call(panes, function (pane, index) {
            pane.classList.add("glass-reveal");
            pane.style.transitionDelay = Math.min(index, 4) * 60 + "ms";
            seen.observe(pane);
        });

        /* Anything already on screen should not wait for a scroll. */
        window.requestAnimationFrame(function () {
            Array.prototype.forEach.call(panes, function (pane) {
                var box = pane.getBoundingClientRect();
                if (box.top < window.innerHeight) {
                    pane.classList.add("is-in");
                }
            });
        });
    }

    /* ---- The colour field drifts a little against the page ------------- */

    var ticking = false;

    function onScroll() {
        if (ticking) {
            return;
        }
        ticking = true;
        window.requestAnimationFrame(function () {
            ticking = false;
            var y = window.pageYOffset || document.documentElement.scrollTop;
            body.classList.toggle("is-scrolled", y > 12);
            if (motionIsWanted()) {
                body.style.setProperty(
                    "--field-shift",
                    (-Math.min(y, 2400) * 0.05).toFixed(1) + "px"
                );
            }
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();
