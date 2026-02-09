const content = document.getElementById("content");

function createHeader() {
  const header = document.createElement("header");

  const title = document.createElement("h1");
  title.textContent = "Odin Eats";

  const nav = document.createElement("nav");

  ["Home", "Menu", "Contact"].forEach(tab => {
    const btn = document.createElement("button");
    btn.textContent = tab;
    btn.addEventListener("click", () => loadTab(tab));
    nav.appendChild(btn);
  });

  header.append(title, nav);
  return header;
}

function home() {
  const main = document.createElement("main");
  main.innerHTML = `
    <h2>Welcome to Odin Eats</h2>
    <p>The best food in Valhalla.</p>
  `;
  return main;
}

function menu() {
  const main = document.createElement("main");

  ["Burger", "Pizza", "Ramen"].forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = item;
    main.appendChild(card);
  });

  return main;
}

function contact() {
  const main = document.createElement("main");
  main.innerHTML = `
    <h2>Contact Us</h2>
    <p>📞 555-ODIN</p>
    <p>📍 Asgard</p>
  `;
  return main;
}

function loadTab(tab) {
  content.innerHTML = "";
  content.appendChild(createHeader());

  if (tab === "Home") content.appendChild(home());
  if (tab === "Menu") content.appendChild(menu());
  if (tab === "Contact") content.appendChild(contact());
}

// Initial Load
loadTab("Home");
