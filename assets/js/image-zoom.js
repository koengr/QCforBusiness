/* Enlarge figures in the chapters: click a figure (or focus it and press Enter) to see it large,
   in a box that fills the screen. Escape, a click anywhere or the close button closes it.

   Uses the browser's own <dialog> element: the browser handles Escape, keeps keyboard focus inside
   the box while it is open and puts focus back on the figure afterwards.
   Without JavaScript, or in a very old browser, figures simply stay as they are.

   Applies to every image that is the content of a paragraph in a chapter (.main-content p > img).
   The caption below a figure (a paragraph with class "caption") is shown below the enlarged figure.
   Loaded in _includes/head_custom.html; styles in _sass/custom/_image-zoom.scss. */

(function () {
    if (typeof HTMLDialogElement !== "function") return;

    var figures = document.querySelectorAll(".main-content p > img");
    if (!figures.length) return;

    /* One box for the whole page, filled with the figure that was clicked */
    var dialog = document.createElement("dialog");
    dialog.className = "image-zoom";
    dialog.setAttribute("aria-label", "Enlarged figure");
    dialog.innerHTML =
        '<button type="button" class="image-zoom-close" aria-label="Close">\u00d7</button>' +
        '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(dialog);

    var bigImage = dialog.querySelector("img");
    var caption = dialog.querySelector("figcaption");

    function open(figure) {
        bigImage.src = figure.currentSrc || figure.src;
        bigImage.alt = figure.alt;
        var next = figure.parentElement.nextElementSibling;
        caption.textContent = next && next.classList.contains("caption") ? next.textContent.trim() : "";
        caption.hidden = !caption.textContent;
        dialog.showModal();
    }

    /* Any click closes the box: on the figure, the dark area around it or the close button */
    dialog.addEventListener("click", function () { dialog.close(); });
    /* Clear the image, so the next figure doesn't briefly show the previous one */
    dialog.addEventListener("close", function () { bigImage.removeAttribute("src"); });

    figures.forEach(function (figure) {
        figure.classList.add("zoomable");
        figure.tabIndex = 0;
        figure.setAttribute("role", "button");
        figure.setAttribute("aria-haspopup", "dialog");
        figure.setAttribute("aria-label", "Enlarge figure: " + figure.alt.trim());
        figure.addEventListener("click", function () { open(figure); });
        figure.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                open(figure);
            }
        });
    });
})();
