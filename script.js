const form = document.getElementById("open-form");
const input = document.getElementById("site-address");
const statusLine = document.getElementById("status");

// Small built-in directory: typing a known name opens its official homepage.
const shortcuts = {
  tiktok: "https://www.tiktok.com/",
  google: "https://www.google.com/",
  youtube: "https://www.youtube.com/",
  wikipedia: "https://www.wikipedia.org/",
  reddit: "https://www.reddit.com/"
};

function looksLikeDomain(value) {
  return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/:?#].*)?$/i.test(value);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = input.value.trim();
  if (!value) {
    statusLine.textContent = "Enter a site name or web address.";
    return;
  }

  const shortcut = shortcuts[value.toLowerCase()];
  if (shortcut) {
    window.open(shortcut, "_blank", "noopener,noreferrer");
    statusLine.textContent = "";
    return;
  }

  if (!looksLikeDomain(value)) {
    statusLine.textContent =
      "Enter a web address such as example.com, or try TikTok, Google, YouTube, Wikipedia or Reddit.";
    return;
  }

  const destination = /^https?:\/\//i.test(value)
    ? value
    : `https://${value}`;

  try {
    const url = new URL(destination);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    window.open(url.href, "_blank", "noopener,noreferrer");
    statusLine.textContent = "";
  } catch {
    statusLine.textContent = "That web address is not valid.";
  }
});
