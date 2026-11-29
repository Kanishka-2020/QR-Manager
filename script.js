
/* =========================
   EDIT YOUR PROFILE HERE
   Replace the sample links with your actual profile URLs.
   Remove any entry you do not need.
========================= */

const profile = {
  brandName: "Kanishka Computers",
  shortName: "K",
  tagline: "Follow us, message us, and explore our world.",
  footer: "Made to keep you connected.",

  links: [
    //{label: "Pay via UPI id", icon: "₹",url: "upi://pay?pa=9566853675@ptyes&pn=Kanishka%20Computers%20and%20Mobiles&cu=INR"},
    {
      label: "Instagram",
      icon: "◎",
      url: "https://www.instagram.com/kanishkacomputers"
    },
    {
      label: "Threads",
      icon: "↗",
      url: "https://www.threads.net/@kanishkacomputers"
    },
    {
      label: "WhatsApp",
      icon: "◉",
      url: "https://wa.me/918870514931"
    },
    {
      label: "Facebook",
      icon: "f",
      url: "https://www.facebook.com/profile.php?id=61586259227213"
    },
    
    // { label: "YouTube", icon: "▶", url: "https://youtube.com/@yourchannel" },
    {
      label: "Google Review",
      icon: "⌖",
      url: "https://g.page/r/Ccv-0FxKCWhUEBM/review"
    }
    // { label: "Website", icon: "↗", url: "https://yourwebsite.com" }
  ]
};


// =========================
// GET HTML ELEMENTS
// =========================

const brandName = document.getElementById("brand-name");
const brandMark = document.getElementById("brand-mark");
const tagline = document.getElementById("brand-tagline");
const footer = document.getElementById("footer-text");
const linksContainer = document.getElementById("social-links");


// =========================
// UPDATE BRAND DETAILS
// =========================

brandName.textContent = profile.brandName;
brandMark.textContent = profile.shortName;
tagline.textContent = profile.tagline;
footer.textContent = profile.footer;


// =========================
// GENERATE SOCIAL LINKS
// =========================

profile.links.forEach((item) => {
  const anchor = document.createElement("a");

  anchor.className = "social-link";
  anchor.href = item.url;

  // UPI should open through the phone's payment app handler.
  // Other social links open in a new tab.
  if (item.label === "Pay via UPI") {
    anchor.removeAttribute("target");
  } else {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }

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


// =========================
// GENERATE PAGE QR CODE
// QR encodes the current hosted page URL.
// =========================

const currentPageUrl = window.location.href;
const qrElement = document.getElementById("qr-code");

if (window.QRCode && qrElement) {
  new QRCode(qrElement, {
    text: currentPageUrl,
    width: 140,
    height: 140,
    colorDark: "#111111",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
} else if (qrElement) {
  qrElement.textContent = "QR library unavailable";
}


// =========================
// COPY PAGE LINK
// =========================

const copyButton = document.getElementById("copy-link");
const copyStatus = document.getElementById("copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentPageUrl);
      copyStatus.textContent = "Link copied!";
    } catch (error) {
      copyStatus.textContent =
        "Copy failed. Copy the address from your browser.";
    }
  });
}
