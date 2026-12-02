const config = window.NITROTECH;
const byId = (id) => document.getElementById(id);
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const whatsapp = `https://wa.me/${config.whatsapp}`;

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function external(link, url) {
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
}

function contact(link, message) {
  external(link, message ? `${whatsapp}?text=${encodeURIComponent(message)}` : whatsapp);
  return link;
}

const menu = byId("menu");
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (event) => {
  if (!event.target.closest("a") || !menu.classList.contains("open")) return;
  const anchor = event.target.closest("a");
  setMenu(false);
  if (anchor.hash && anchor.origin === location.origin) {
    const section = byId(anchor.hash.slice(1));
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  } else {
    menuButton.focus();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll("[data-contact]").forEach((link) => contact(link));
byId("contact-number").textContent = `WhatsApp ${config.contactLabel}`;
external(byId("instagram"), config.instagram);
external(byId("reel"), config.reel);

const video = document.querySelector("video");
video.poster = config.videoPoster;
video.src = config.videoMp4;

for (const plan of config.plans) {
  const card = element("article", "", plan.featured ? "price-card featured" : "price-card");
  const total = element("p", "", "price");
  total.append(element("strong", money.format(plan.price)), element("span", plan.period));
  const action = contact(
    element("a", "Quero este plano", plan.featured ? "button primary" : "button outline"),
    `Olá! Vi o site da Nitro Tech Academia e gostaria de saber como me matricular no plano ${plan.name.toLowerCase()}.`
  );
  action.setAttribute("aria-label", `Quero este plano: ${plan.name}`);
  card.append(element("h3", plan.name), total);
  if (plan.installments) {
    card.append(element("p", `Em até ${plan.installments}x de ${money.format(plan.installmentPrice)} sem juros`, "terms"));
  }
  card.append(action);
  byId("plan-list").append(card);
}

for (const benefit of config.annualBenefits) {
  byId("annual-benefits").append(element("li", benefit));
}

for (const offer of config.offers) {
  const card = element("article", "", "price-card offer");
  const total = element("p", "", "price");
  total.append(element("s", money.format(offer.previousPrice)), element("strong", money.format(offer.price)));
  const action = contact(
    element("a", "Consultar vaga no WhatsApp", "button outline"),
    `Olá! Vi a promoção da Nitro Tech Academia e gostaria de saber se ainda há vaga para o horário das ${offer.time}.`
  );
  action.setAttribute("aria-label", `Consultar vaga no WhatsApp para ${offer.time}`);
  card.append(element("h3", offer.time), total, element("p", `Tolerância para chegada até ${offer.arrival}.`, "terms"), action);
  byId("offer-list").append(card);
}

for (const assessment of config.assessments) {
  const row = element("div");
  row.append(element("dt", assessment.name), element("dd", money.format(assessment.price)));
  byId("assessments").append(row);
}
byId("discount").textContent = `Quem vem de ${config.discount.places} tem ${money.format(config.discount.amount)} de desconto em todos os planos.`;
contact(byId("discount-link"), `Olá! Vi o site da Nitro Tech Academia e gostaria de consultar o desconto para quem vem de ${config.discount.places}.`);

if (config.address) {
  byId("localizacao").hidden = false;
  byId("location-nav").hidden = false;
  byId("address").textContent = config.address;
  for (const schedule of config.hours) byId("hours").append(element("li", schedule));
  byId("hours").hidden = !config.hours.length;
  if (config.mapsUrl) {
    external(byId("map"), config.mapsUrl);
    byId("map").hidden = false;
  }
}
