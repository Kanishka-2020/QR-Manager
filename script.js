/* =========================
   EDIT YOUR PROFILE HERE
   Replace the sample links with your actual profile URLs.
   Remove any entry you do not need.
========================= */
const profile = {
  brandName: "Kanishka Computers",
  shortName: "K", // initials shown in the circle
  tagline: "Follow us, message us, and explore our world.",
  footer: "Made to keep you connected.",
  links: [
    { label: "Instagram", icon: "◎", url: "https://www.instagram.com/kanishkacomputers" },
    { label: "Threads", icon: "↗", url: "https://www.threads.net/@kanishkacomputers" },
    { label: "WhatsApp", icon: "◉", url: "https://wa.me/918870514931" },
    { label: "Facebook", icon: "f", url: "https://www.facebook.com/profile.php?id=61586259227213&utm_source=chatgpt.com" },
    //{ label: "YouTube", icon: "▶", url: "https://youtube.com/@yourchannel" },
    { label: "Google Maps", icon: "⌖", url: "https://maps.app.goo.gl/DeA4166DwMYsfp236" },
    //{ label: "Website", icon: "↗", url: "https://yourwebsite.com" }
  ]
};

const brandName = document.getElementById("brand-name");
const brandMark = document.getElementById("brand-mark");
const tagline = document.getElementById("brand-tagline");
const footer = document.getElementById("footer-text");
const linksContainer = document.getElementById("social-links");

brandName.textContent = profile.brandName;
brandMark.textContent = profile.shortName;
tagline.textContent = profile.tagline;
footer.textContent = profile.footer;

profile.links.forEach((item) => {
  const anchor = document.createElement("a");
  anchor.className = "social-link";
  anchor.href = item.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";

  const icon = document.createElement("span");
  icon.className = "link-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = item.icon;

  const label = document.createElement("span");
  label.className = "link-label";
  label.textContent = item.label;

  const arrow = document.createElement("span");
  arrow.className = "link-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  anchor.append(icon, label, arrow);
  linksContainer.appendChild(anchor);
});


// QR code encodes the current page URL. It becomes a shareable QR after hosting.
const currentPageUrl = window.location.href;
if (window.QRCode) {
  new QRCode(document.getElementById("qr-code"), {
    text: currentPageUrl,
    width: 140,
    height: 140,
    colorDark: "#111111",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
} else {
  document.getElementById("qr-code").textContent = "QR library unavailable";
}


// Copy the page address to clipboard
const copyButton = document.getElementById("copy-link");
const copyStatus = document.getElementById("copy-status");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentPageUrl);
    copyStatus.textContent = "Link copied!";
  } catch (error) {
    copyStatus.textContent = "Copy failed. Copy the address from your browser.";
  }
});
