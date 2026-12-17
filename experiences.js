/* ==========================================================================
   experiences.js  —  the ONLY file you need to edit to add or change content.

   HOW TO ADD A NEW EXPERIENCE
   1. Put the photo/video file (and a small thumbnail picture) in the "assets" folder.
   2. Copy one of the blocks below, paste it at the end of the list (before the "]"),
      add a comma after the previous block, and change the words and file names.
   3. Save. The carousel updates by itself.

   FIELDS
   id           a short unique name, no spaces (e.g. "river-dawn")
   title        shown on the carousel and the info screen
   description  one or two short sentences, shown before the experience starts
   type         "photo"  = a still 360 picture (plays for `duration` seconds)
                "video"  = a 360 video (plays to the end, then moves to the exit screen)
   file         a film or photo copied onto the headset (private; never on the website).
                Use the Staff setup page to copy it. Example: "river-dawn.mp4"
   src          alternative: a file that is part of the website, e.g. "assets/river-dawn.jpg"
                (only for things that are safe to publish, like test photos)
   thumbnail    small picture for the carousel, e.g. "assets/thumb-river-dawn.jpg"
                (optional - leave it out and a plain colored card is shown)
   duration     photos only: how many seconds to stay in the scene
   audio        photos only (optional): a sound file to play, e.g. "assets/river.mp3"
   stereo       optional, for 3D (stereoscopic) files: "top-bottom" or "side-by-side"
                Leave it out for regular (monoscopic) 360 files.
                top-bottom  = left-eye picture on top, right-eye picture below
                side-by-side = left-eye picture on the left, right-eye on the right
   swapEyes     optional, stereo only: set to true if depth looks "inside out"
   safetyNote   optional extra line shown on the safety screen
                (e.g. "This scene includes a view over a cliff edge.")
   ========================================================================== */

window.EXPERIENCES = [
  {
    id: "emerging-from-the-waters",
    title: "Emerging From The Waters",
    description: "Description from Táhila goes here.",   // <- replace with Táhila's own words
    type: "video",
    file: "emerging-from-the-waters.mp4"   // copied onto the headset from the Staff setup page (never uploaded online)
    // Mono (regular) 360, so no "stereo" line is needed.
  }

  /* ---- TO ADD ANOTHER FILM --------------------------------------------------
     1. Copy the block above, put a comma after the closing brace of the previous block,
        and paste. Change id, title, description and file (use a different file name).
     2. Re-upload experiences.js to the website.
     3. On the headset, open Staff setup and choose the new film file next to its title.
     That's all. The carousel shows it automatically once its film is on the headset.
     --------------------------------------------------------------------------- */

  /* ---- TEST PHOTOS (for checking the app with no film). Paste into the list above to try them:
  { id:"forest", title:"Forest Morning", description:"Stand quietly among tall trees.", type:"photo",
    src:"assets/placeholder-forest.jpg", thumbnail:"assets/thumb-forest.jpg", duration:90 },
  --------------------------------------------------------------------------- */
];

/* ==========================================================================
   Wording used on the screens. Edit the text between the quotation marks.
   (Placeholder text - Táhila should review the safety wording before real use.)
   ========================================================================== */
window.APP_CONFIG = {
  appTitle: "Welcome to Nature Immersion",

  // Shown in small print at the bottom of every menu screen
  copyright: "© 2026 Táhila Moss. For individual use only.",
  welcomeLine: "Take a moment to set things up so you are comfortable.",

  safetyIntro: "This experience may not be suitable for anyone with the following:",
  safetyConditions: [
    "Dizziness or vertigo",
    "A history of seizures"
  ],
  // Shown on the screen just before an experience starts
  pauseHint: "To pause or finish: pinch or tap anywhere, or look straight down at your feet for a moment.",

  safetyQuestion: "Does any of this apply to you?",

  // How long the Pause / Finish buttons stay on screen before hiding
  controlsAutoHideSeconds: 20,

  // When a person taps "Exit the app" this goodbye is shown
  goodbye: "Thank you for visiting. You may now take off the headset."
};
