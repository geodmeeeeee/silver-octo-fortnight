window.mobileAPI = {
  showAd: function (c, f) {},
  trigger: function (e) {
    if (typeof e == "object")
      for (i = 0; i < e.length; i++) $(window).trigger(e[i]);
    else $(window).trigger(e);
  },
  ads: {
    adCallback: function () {
      try {
        window.parent.mobileAPI.adCallback();
      } catch (e) {}
    },
    showAd: function (c, f) {
      try {
        window.parent.mobileAPI.showAd(c, f);
      } catch (e) {
        window.mobileAPI.showAd(c, f);
      }
    },
  },
  redirect: function (url) {
    try {
      window.parent.document.location.href = url;
    } catch (e) {}
  },
  showLeaderBoard: function (s, f) {
    try {
      try {
        window.parent.mobileAPI.showLeaderBoard(s, f);
      } catch (e) {}
    } catch (e) {}
  },
  removeIframe: function (i) {
    try {
      window.parent.mobileAPI.removeIframe(i);
    } catch (e) {}
  },
  events: {
    gameover: function (a, c) {
      try {
        window.parent.mobileAPI.events.gameover(a, c);
      } catch (e) {}
    },
    started: function (a, c) {
      try {
        window.parent.mobileAPI.events.started(a, c);
      } catch (e) {}
    },
    stopped: function (a, c) {
      try {
        window.parent.mobileAPI.events.stopped(a, c);
      } catch (e) {}
    },
    paused: function (a, c) {
      try {
        window.parent.mobileAPI.events.paused(a, c);
      } catch (e) {}
    },
    resume: function (a, c) {
      try {
        window.parent.mobileAPI.events.resume(a, c);
      } catch (e) {}
    },
    levelup: function (a, c) {
      try {
        window.parent.mobileAPI.events.levelup(a, c);
      } catch (e) {}
    },
    scored: function (s) {
      try {
        window.parent.mobileAPI.events.scored(s);
      } catch (e) {}
    },
  },
  getScore: function () {
    try {
      return window.parent.mobileAPI.getScore();
    } catch (e) {
      return 0;
    }
  },
  yoniScore: function (s) {
    try {
      window.parent.mobileAPI.yoniScore(s);
    } catch (e) {}
  },
  setScore: function (s) {
    try {
      window.parent.mobileAPI.setScore(s);
    } catch (e) {}
  },
};
try {
  var hrf = false;
  try {
    hrf = window.parent.document.location.href.length < 1;
  } catch (e) {
    hrf = true;
  }
  if (
    hrf &&
    typeof window.gameID == "number" &&
    document.referrer &&
    document.referrer.indexOf("speeleiland.nl") >= 0
  ) {
    document.location.href =
      "http://cdn.tap.pm/play/?g=" +
      window.gameID +
      "&ref=" +
      encodeURIComponent(document.referrer);
  }
} catch (e) {}
