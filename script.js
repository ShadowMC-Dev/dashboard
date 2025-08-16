let lang = "en";

function switchLang() {
  lang = (lang === "en") ? "ar" : "en";
  if (lang === "ar") {
    document.getElementById("title").innerText = "شادو إم سي";
    document.getElementById("info").innerText = "صانع الويب: دراكس • مطورو الويب: دراكس";
    document.getElementById("langBtn").innerText = "English";
    document.getElementById("rolesBtn").innerText = "الرتب";
    document.getElementById("applyBtn").innerText = "تقديم للموظفين";
    document.getElementById("discordBtn").innerText = "انضم إلى الديسكورد";
  } else {
    document.getElementById("title").innerText = "ShadowMC";
    document.getElementById("info").innerText = "Website Maker: Dracos • Web Developers: Dracos";
    document.getElementById("langBtn").innerText = "العربية";
    document.getElementById("rolesBtn").innerText = "Roles";
    document.getElementById("applyBtn").innerText = "Staff Apply";
    document.getElementById("discordBtn").innerText = "Join Discord";
  }
}

function showRole(role) {
  const roleInfo = {
    "vip": { price: "5,000 Credit", perks: "VIP kit + Money" },
    "vip+": { price: "20,000 Credit", perks: "VIP+ kit + Money" },
    "mvp": { price: "40,000 Credit", perks: "MVP kit + Money" },
    "legend": { price: "70,000 Credit", perks: "Legend kit + Money" }
  };
  document.getElementById("roleInfo").innerHTML =
    `<h2>${role.toUpperCase()}</h2><p>Price: ${roleInfo[role].price}</p><p>Perks: ${roleInfo[role].perks}</p>`;
}
