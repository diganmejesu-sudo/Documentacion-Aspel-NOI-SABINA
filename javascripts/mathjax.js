
window.MathJax = {
  tex: {
    inlineMath: [
      ["\\(", "\\)"]
    ],
    displayMath: [
      ["$$", "$$"],
      ["\\[", "\\]"]
    ],
    processEscapes: true,
    processEnvironments: true
  },

  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  },

  startup: {
    typeset: false
  }
};

document$.subscribe(() => {
  MathJax.startup.promise.then(() => {
    return MathJax.typesetPromise();
  });
});

