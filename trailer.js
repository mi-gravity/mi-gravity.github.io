// The trailer. Until it is pressed the page holds only a picture and a link to the video on YouTube, so a visit sends
// nothing to YouTube or Google. Pressing it puts in YouTube's player (from youtube-nocookie.com, the privacy-enhanced
// address) and starts the video. Without the script the link simply opens YouTube.
(() => {
  const link = document.querySelector(".trailer-link");
  if (!link) return;
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;   // let "open in a new tab" work
    event.preventDefault();
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(link.dataset.video) + "?autoplay=1&rel=0";
    frame.title = link.dataset.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";   // YouTube's player needs to know which site it is on
    link.replaceWith(frame);
    frame.focus();
  });
})();
