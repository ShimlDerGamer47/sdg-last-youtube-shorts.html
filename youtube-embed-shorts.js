document.addEventListener("DOMContentLoaded", () => {
  try {
    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const none = "none";
    const def = "default";

    (function bodyPropertyToken() {
      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((ev) => {
        if (!ev) return;

        body.addEventListener(ev, (e) => e.preventDefault());
      });

      if (robotoBold) body.style.fontFamily = robotoBold;

      Object.assign(body.style, {
        background: "rgba(0, 0, 0, 0)",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        margin: "0px",
        webkitUserSelect: none,
        userSelect: none,
        cursor: def,
      });
    })();

    const youtubeShortsDiv =
      document.getElementById("youtubeShortsContainerId") ||
      document.querySelector("#youtubeShortsContainerId");

    function ytShortsDivStyleToken() {
      if (robotoBold) {
        Object.assign(youtubeShortsDiv.style, {
          background: "rgba(0, 0, 0, 0)",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "flex",
          alignItems: "center",
          alignContent: "center",
          justifyItems: "center",
          justifyContent: "center",
          border: none,
        });
      }
    }

    const youtubeShorts =
      document.getElementById("youtubeShortsId") ||
      document.querySelector("#youtubeShortsId");

    function ytShortsStyleToken() {
      const cssBorderWidth = getComputedStyle(html)
        .getPropertyValue("--border-width-var")
        .trim();
      const cssBorderStyle = getComputedStyle(html)
        .getPropertyValue("--border-style-var")
        .trim();
      const cssBorderColor = getComputedStyle(html)
        .getPropertyValue("--border-color-var")
        .trim();

      const cssBorder = getComputedStyle(html)
        .getPropertyValue("--border-var")
        .trim();

      if (robotoBold) {
        Object.assign(youtubeShorts.style, {
          fontFamily: robotoBold,
          width: "1080px",
          height: "1920px",
          objectFit: "cover",
          display: "flex",
          alignItems: "center",
          alignContent: "center",
          justifyItems: "center",
          justifyContent: "center",
          border:
            `${cssBorderWidth} ${cssBorderStyle} ${cssBorderColor}` ||
            cssBorder,
          borderRadius: "25px",
          padding: "0px 0px",
          margin: "1.5px 1.5px 1.5px 1.5px",
        });
      }
    }

    function youtubeShortsSecurityToken() {
      ytShortsDivStyleToken();
      ytShortsStyleToken();

      const eventArray = [copy, dragstart, keydown, select];

      [youtubeShortsDiv, youtubeShorts].forEach((el) => {
        if (!el) return;

        eventArray.forEach((ev) => {
          if (!ev) return;

          el.addEventListener(ev, (e) => e.preventDefault());
        });
      });
    }
    youtubeShortsSecurityToken();

    function youtubeEmbedShortsToken() {
      const params = new URLSearchParams(window.location.search);
      const ytShortsVideoId = params.get("videoId");

      let autoplay = false;
      let muted = false;

      if (params.has("autoplay")) {
        const v = (params.get("autoplay") || "").toLocaleLowerCase();
        autoplay = v === "true" || v === "1";
      }

      if (params.has("muted")) {
        const v = (params.get("muted") || "").toLocaleLowerCase();
        muted = v === "true" || v === "1";
      }

      if (autoplay && !muted) {
        console.warn(
          "Autoplay mit Ton wird von vielen Browsern blockiert. 'muted' wird auf true gesetzt (für Autoplay)."
        );
        muted = true;
      }

      const youtubeShortsUrl = `https://www.youtube.com/embed/${ytShortsVideoId}?autoplay=${autoplay}&muted=${muted}`;

      youtubeShorts.src = youtubeShortsUrl;
      youtubeShorts.setAttribute("loading", "eager");
    }
    youtubeEmbedShortsToken();
  } catch (error) {
    console.error("Fehler:", error);
  }
});
