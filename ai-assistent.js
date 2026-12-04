// Minimakers Slimme AI Assistent v16 (100% Lokaal & Gratis - Langste Productnaam Eerst & Siteprijzen)
document.addEventListener("DOMContentLoaded", () => {
    const whatsappChannelUrl = "https://whatsapp.com/channel/0029VbBbe716rsQy2q04rj1b";
    const youtubeChannelHandle = "@minimakers3d123";
    const youtubeChannelUrl = "https://www.youtube.com/@minimakers3d123";

    // 1. Productdatabase gebaseerd op index.html (34 producten)
    const products = [
        // Feestdagen (8)
        {
            name: "Kerstschaal",
            price: 5.00,
            priceText: "€5,00",
            category: "Feestdagen",
            image: "kerstbak.jpg",
            desc: "Schattig kerstbakje voor op tafel vol kerstbomen, huisje, cadeautjes en zuurstok. Ideaal voor snoepjes en chocolaatjes.",
            tags: ["kerst", "schaal", "bakje", "feestdagen", "kerstschaal", "tafel", "snoep", "chocola", "nieuw", "new"]
        },
        {
            name: "Christmas Dinner Set",
            price: 2.00,
            priceText: "€2,00",
            category: "Feestdagen",
            image: "bestek.jpg",
            desc: "Je krijgt ze allebei: de servetring en het bestekhoudertje voor op de kersttafel!",
            tags: ["kerst", "dinner", "set", "eten", "tafel", "christmas", "servetring", "bestek", "kerstdiner", "feestdagen"]
        },
        {
            name: "Christmas Hexagon",
            price: 1.50,
            priceText: "€1,50",
            category: "Feestdagen",
            image: "fidgetkerst.jpg",
            desc: "Kerst-editie van de populaire hexagon fidget.",
            tags: ["kerst", "hexagon", "zeshoek", "christmas", "fidget", "feestdagen"]
        },
        {
            name: "Christmas Tree",
            price: 2.50,
            priceText: "€2,50",
            category: "Feestdagen",
            image: "kerstboom.jpg",
            desc: "Prachtige 3D-geprinte kerstboom voor op tafel of in de kast.",
            tags: ["kerstboom", "kerst", "tree", "boom", "tafel", "kast", "decoratie", "feestdagen"]
        },
        {
            name: "Slinky Christmas Fidget",
            price: 2.50,
            priceText: "€2,50",
            category: "Feestdagen",
            image: "slinky.jpg",
            desc: "Flexibele kerst-slinky waar je heerlijk mee kunt bewegen.",
            tags: ["slinky", "kerst", "fidget", "veer", "christmas", "feestdagen"]
        },
        {
            name: "Snowflake Spinner",
            price: 2.50,
            priceText: "€2,50",
            category: "Feestdagen",
            image: "snow.jpg",
            desc: "Sneeuwvlok vormige spinner voor de winterdagen.",
            tags: ["sneeuwvlok", "snowflake", "spinner", "kerst", "winter", "fidget", "feestdagen"]
        },
        {
            name: "Hexagon Christmas Tree",
            price: 2.50,
            priceText: "€2,50",
            category: "Feestdagen",
            image: "tree.jpg",
            desc: "Unieke kerstboom opgebouwd uit zeshoekige patronen, leuk voor op tafel of in de kast.",
            tags: ["hexagon", "kerstboom", "tree", "christmas", "tafel", "decoratie", "feestdagen"]
        },
        {
            name: "Kerstbal",
            price: 2.00,
            priceText: "3 voor €2,00",
            unitPrice: 2.00 / 3,
            bundleQty: 3,
            bundlePrice: 2.00,
            category: "Feestdagen",
            image: "kerstbal.jpg",
            desc: "Lichtgewicht onbreekbare 3D-geprinte kerstballen (set van 3 stuks) voor in de boom.",
            tags: ["kerstbal", "kerstballen", "boom", "kerst", "feestdagen", "onbreekbaar"]
        },

        // Fidgets & Toys (12)
        {
            name: "Multiclicker",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "mmm.jpg",
            popular: true,
            desc: "Populaire fidget switch met een bevredigende klik.",
            tags: ["multiclicker", "multiklikker", "klikker", "clicker", "toets", "fidget", "populair"]
        },
        {
            name: "Bobatea Switch",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "bobatea.jpg",
            desc: "Leuke boba-thee vormige fidget switch voor onderweg.",
            tags: ["bobatea", "boba", "tea", "thee", "switch", "klikker", "fidget"]
        },
        {
            name: "Schakelfidget",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "schakel.jpg",
            desc: "Handige schakelaar fidget met een fijne weerstand.",
            tags: ["schakelfidget", "schakelaar", "fidget"]
        },
        {
            name: "Joy Fidget",
            price: 1.50,
            priceText: "€1,50",
            twoColors: true,
            category: "Fidgets & Toys",
            image: "joy.jpg",
            desc: "Compacte fidget toy in twee kleuren (hoofdkleur + accentkleur) te personaliseren.",
            tags: ["joy", "fidget", "joystick", "twee kleuren"]
        },
        {
            name: "Spiraal Fidget",
            price: 2.50,
            priceText: "€2,50",
            twoColors: true,
            category: "Fidgets & Toys",
            image: "spiraal.jpg",
            desc: "Unieke draaibare spiraal in twee kleuren (hoofdkleur + accentkleur) die lekker in de hand ligt.",
            tags: ["spiraal", "spiral", "fidget", "twee kleuren", "draaien"]
        },
        {
            name: "Hexagon Fidget",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "hexagon.jpg",
            desc: "Zeshoekige fidget om eindeloos mee te spelen.",
            tags: ["hexagon", "zeshoek", "fidget"]
        },
        {
            name: "Vlieginator",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "vlieginator.jpg",
            desc: "Stoere draaiende fidget met een uniek ontwerp.",
            tags: ["vlieginator", "vliegen", "propeller", "toy", "speelgoed", "fidget"]
        },
        {
            name: "Infinity Cube",
            price: 2.00,
            priceText: "€2,00",
            category: "Fidgets & Toys",
            image: "cube.jpg",
            desc: "Klassieke oneindig omklapbare kubus voor ultieme ontspanning.",
            tags: ["infinity", "cube", "kubus", "fidget"]
        },
        {
            name: "Infinity Ball",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "ball.jpg",
            desc: "Vloeiend draaiende bal met een rustgevende werking.",
            tags: ["infinity", "ball", "bal", "fidget"]
        },
        {
            name: "Gyro Ring",
            price: 1.50,
            priceText: "€1,50",
            category: "Fidgets & Toys",
            image: "gyro.jpg",
            desc: "Soepel draaiende ring om fijn mee te friemelen.",
            tags: ["gyro", "ring", "draaien", "fidget"]
        },
        {
            name: "Pop Up Fidget",
            price: 1.50,
            priceText: "€1,50",
            category: "Fidgets & Toys",
            image: "pop.jpg",
            desc: "Interactieve pop-up fidget met een verslavend effect.",
            tags: ["pop", "up", "popup", "fidget"]
        },
        {
            name: "Toggle Switch",
            price: 1.00,
            priceText: "€1,00",
            category: "Fidgets & Toys",
            image: "toggle.jpg",
            desc: "Eenvoudige maar zeer verslavende schakelaar.",
            tags: ["toggle", "switch", "schakelaar", "goedkoop", "fidget"]
        },

        // Gadgets (14)
        {
            name: "Pistache Bowl",
            price: 10.00,
            priceText: "€10,00",
            twoColors: true,
            category: "Gadgets",
            image: "pistachio.jpg",
            desc: "Handige schaal voor op tafel met apart vakje voor nootjes en doppen (in 2 kleuren te kiezen).",
            tags: ["pistache", "pistashe", "bowl", "bakje", "schaal", "nootjes", "tafel", "twee kleuren", "gadget"]
        },
        {
            name: "Toothpaste Squeezer",
            price: 1.50,
            priceText: "€1,50",
            category: "Gadgets",
            image: "squeezer.jpg",
            desc: "Haal moeiteloos elke druppel tandpasta uit de tube.",
            tags: ["toothpaste", "squeezer", "tandpasta", "knijper", "tube", "badkamer", "gadget"]
        },
        {
            name: "Phone Holder",
            price: 1.50,
            priceText: "€1,50",
            category: "Gadgets",
            image: "phone.jpg",
            desc: "Stevige en handige telefoonstandaard voor op je bureau of tafel.",
            tags: ["phone", "holder", "telefoon", "houder", "standaard", "bureau", "tafel", "gadget"]
        },
        {
            name: "Can Opener",
            price: 1.00,
            priceText: "€1,00",
            category: "Gadgets",
            image: "can.jpg",
            desc: "Open blikjes zonder pijn aan je nagels te krijgen.",
            tags: ["can", "opener", "blikopener", "blikje", "keuken", "gadget"]
        },
        {
            name: "Balloon Helper",
            price: 1.00,
            priceText: "€1,00",
            category: "Gadgets",
            image: "balloon.jpg",
            desc: "Knoop ballonnen snel en pijnloos dicht.",
            tags: ["balloon", "helper", "ballon", "knopen", "feest", "gadget"]
        },
        {
            name: "Card Holder",
            price: 3.00,
            priceText: "€3,00",
            category: "Gadgets",
            image: "card.jpg",
            desc: "Stijlvolle houder voor al je pasjes of visitekaartjes.",
            tags: ["card", "holder", "pasjes", "pasjeshouder", "kaarten", "gadget"]
        },
        {
            name: "Chopstick Helper",
            price: 1.50,
            priceText: "€1,50",
            category: "Gadgets",
            image: "chopstick.jpg",
            desc: "Eenvoudig leren eten met eetstokjes.",
            tags: ["chopstick", "helper", "eetstokjes", "stokjes", "eten", "tafel", "gadget"]
        },
        {
            name: "Fruit Washer",
            price: 7.50,
            priceText: "€7,50",
            category: "Gadgets",
            image: "fruit.jpg",
            desc: "Handig systeem om je fruit grondig te wassen en te laten uitlekken.",
            tags: ["fruit", "washer", "wassen", "vergiet", "bak", "keuken", "gadget"]
        },
        {
            name: "Egg Seperator",
            price: 2.50,
            priceText: "€2,50",
            category: "Gadgets",
            image: "egg.jpg",
            desc: "Scheid eigeel en eiwit snel en netjes.",
            tags: ["egg", "seperator", "separator", "ei", "eischeider", "eigeel", "keuken", "bakken", "gadget"]
        },
        {
            name: "Key Organizer",
            price: 10.00,
            priceText: "€10,00",
            category: "Gadgets",
            image: "key.jpg",
            desc: "Houd al je sleutels netjes opgeborgen zonder gerammel.",
            tags: ["key", "organizer", "sleutel", "sleutelhouder", "gadget"]
        },
        {
            name: "Pringles Tray",
            price: 5.00,
            priceText: "€5,00",
            category: "Gadgets",
            image: "pringles.jpg",
            desc: "Handige houder voor op tafel zodat je nooit meer vastzit in de Pringles-bus.",
            tags: ["pringles", "tray", "chips", "bakje", "tafel", "snack", "gadget"]
        },
        {
            name: "Charge Shelf",
            price: 2.50,
            priceText: "€2,50",
            category: "Gadgets",
            image: "shelf.jpg",
            desc: "Klein wandplankje speciaal ontworpen rondom je stopcontact tijdens het opladen.",
            tags: ["charge", "shelf", "opladen", "oplader", "plankje", "telefoon", "stopcontact", "gadget"]
        },
        {
            name: "Toilet Paper Holder",
            price: 5.00,
            priceText: "€5,00",
            category: "Gadgets",
            image: "toilet.jpg",
            desc: "Handige en strakke wc-rolhouder.",
            tags: ["toilet", "paper", "holder", "wc", "wcrol", "toiletpapier", "gadget"]
        },
        {
            name: "2 in 1 Organizer",
            price: 5.00,
            priceText: "€5,00",
            category: "Gadgets",
            image: "watten.jpg",
            desc: "Dubbele dispenser voor wattenstaafjes en wattenschijfjes.",
            tags: ["2 in 1", "organizer", "opbergen", "bureau", "badkamer", "wattenstaafjes", "wattenschijfjes", "gadget"]
        }
    ];

    const productsByNameLengthDesc = [...products].sort((a, b) => b.name.length - a.name.length);

    const colors = [
        "Zwart", "Wit", "Rood", "Lichtgroen", "Oranje",
        "Donkerblauw", "Lichtblauw", "Grijs", "Bruin"
    ];

    const unavailableColorWords = [
        "paars", "paarse", "lila", "violet", "purple",
        "roze", "pink",
        "geel", "gele", "yellow",
        "donkergroen", "donkergroene",
        "goud", "gouden", "gold", "zilver", "zilveren", "silver", "brons",
        "beige", "creme", "crème",
        "turquoise", "turkoois", "cyaan",
        "transparant", "doorzichtig", "glow"
    ];

    let lastMentionedProduct = null;
    let lastMentionedCategory = null;
    let pendingCartAddition = null;

    // 2. HTML van de chatwidget opbouwen
    const widgetHTML = `
        <button id="mm-ai-launcher" aria-label="Open Minimakers AI Assistent">
            <span>🤖</span> Minimakers Hulp
        </button>
        <div id="mm-ai-window">
            <div id="mm-ai-header">
                <div id="mm-ai-header-title">
                    <span id="mm-ai-dot"></span> Minimakers Assistent
                </div>
                <button id="mm-ai-close" aria-label="Sluiten">&times;</button>
            </div>
            <div id="mm-ai-messages"></div>
            <div id="mm-ai-quick">
                <button class="mm-quick-btn" data-q="Ga naar het winkelwagentje">🛒 Winkelmand</button>
                <button class="mm-quick-btn" data-q="Wat zijn de verzendkosten?">🚚 Bezorging</button>
                <button class="mm-quick-btn" data-q="Welke kleuren hebben jullie?">🎨 Kleuren</button>
                <button class="mm-quick-btn" data-q="Laat alleen fidgets zien">🧩 Fidgets</button>
                <button class="mm-quick-btn" data-q="Ga naar eigen ontwerp">✏️ Eigen ontwerp</button>
            </div>
            <form id="mm-ai-form">
                <input type="text" id="mm-ai-input" placeholder="Vraag iets of zeg: voeg multiclicker in zwart toe..." autocomplete="off" />
                <button type="submit" id="mm-ai-send">Stuur</button>
            </form>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", widgetHTML);

    const launcher = document.getElementById("mm-ai-launcher");
    const chatWindow = document.getElementById("mm-ai-window");
    const closeBtn = document.getElementById("mm-ai-close");
    const messagesBox = document.getElementById("mm-ai-messages");
    const form = document.getElementById("mm-ai-form");
    const input = document.getElementById("mm-ai-input");

    function addMessage(htmlText, sender) {
        const div = document.createElement("div");
        div.className = `mm-msg ${sender}`;
        div.innerHTML = htmlText;
        messagesBox.appendChild(div);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    addMessage(
        "Hoi! 👋 Ik ben de <b>Minimakers Assistent</b> (100% lokale regel-assistent, geen externe AI zoals ChatGPT).<br>" +
        "Ik kan vragen beantwoorden én acties uitvoeren—zeg bijvoorbeeld: <i>\"ga naar het winkelwagentje\"</i>, <i>\"voeg de multiclicker in lichtgroen toe\"</i>, <i>\"filter op fidgets\"</i> of <i>\"ga naar eigen ontwerp\"</i>!",
        "bot"
    );

    launcher.addEventListener("click", () => {
        chatWindow.classList.toggle("open");
        if (chatWindow.classList.contains("open")) input.focus();
    });

    closeBtn.addEventListener("click", () => {
        chatWindow.classList.remove("open");
    });

    document.querySelectorAll(".mm-quick-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            handleUserQuestion(btn.getAttribute("data-q"));
        });
    });

    messagesBox.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-mm-action]");
        if (!actionBtn) return;
        const actionType = actionBtn.getAttribute("data-mm-action");
        const prodName = actionBtn.getAttribute("data-prod");
        const chosenColor = actionBtn.getAttribute("data-color");

        if (actionType === "add-cart" && prodName) {
            const p = products.find(item => item.name === prodName);
            if (p) {
                pendingCartAddition = { prod: p, qty: 1 };
                addMessage(buildAskColorPrompt(p, 1), "bot");
            }
        } else if (actionType === "pick-color" && chosenColor && pendingCartAddition) {
            const { prod, qty } = pendingCartAddition;
            pendingCartAddition = null;
            addMessage(addProductToCartOnPage(prod, qty, chosenColor), "bot");
        } else if (actionType === "open-cart") {
            addMessage(openShoppingCartOnPage(), "bot");
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        handleUserQuestion(text);
    });

    // =========================================================================
    // 3. KLEUR-HERKENNING (ALLEEN HELE WOORDEN) & WINKELMAND-FLOW
    // =========================================================================

    function matchesWholeWord(words, targetKeys) {
        return targetKeys.some(k =>
            words.some(w => w === k || (w.length >= 4 && k.length >= 4 && Math.abs(w.length - k.length) <= 1 && similarity(w, k) >= 0.85))
        );
    }

    function extractColorsFromQuery(words) {
        const availablePatterns = [
            { label: "Lichtgroen", keys: ["lichtgroen", "lichtgroene", "groen", "groene"] },
            { label: "Donkerblauw", keys: ["donkerblauw", "donkerblauwe"] },
            { label: "Lichtblauw", keys: ["lichtblauw", "lichtblauwe"] },
            { label: "Zwart", keys: ["zwart", "zwarte"] },
            { label: "Wit", keys: ["wit", "witte"] },
            { label: "Rood", keys: ["rood", "rode"] },
            { label: "Oranje", keys: ["oranje"] },
            { label: "Grijs", keys: ["grijs", "grijze"] },
            { label: "Bruin", keys: ["bruin", "bruine"] }
        ];

        const foundAvailable = [];
        availablePatterns.forEach(item => {
            if (matchesWholeWord(words, item.keys) && !foundAvailable.includes(item.label)) {
                foundAvailable.push(item.label);
            }
        });

        const foundUnavailable = unavailableColorWords.find(c => matchesWholeWord(words, [c])) || null;

        const asksGeneralBlue = (words.includes("blauw") || words.includes("blauwe")) &&
            !foundAvailable.includes("Donkerblauw") && !foundAvailable.includes("Lichtblauw");

        return {
            available: foundAvailable,
            unavailable: foundUnavailable,
            asksGeneralBlue
        };
    }

    function buildAskColorPrompt(prod, qty, warningPrefix = "") {
        const twoColorTip = prod.twoColors
            ? `<br>💡 Bij <b>${prod.name}</b> kun je een hoofd- en accentkleur kiezen (bijv. <i>"zwart en lichtgroen"</i>).`
            : "";

        const buttonsHtml = colors
            .map(c => `<button type="button" data-mm-action="pick-color" data-color="${c}" style="margin:3px 3px 0 0;padding:4px 8px;border-radius:6px;border:1px solid #16a34a;background:#fff;color:#111;cursor:pointer;font-size:12px;">${c}</button>`)
            .join("");

        return (
            `${warningPrefix}🎨 In welke kleur wil je <b>${qty}× ${prod.name}</b> (${prod.priceText}) in je winkelmand zetten?` +
            `${twoColorTip}<br>` +
            `<div style="margin-top:6px;">${buttonsHtml}</div>`
        );
    }

    function openShoppingCartOnPage() {
        const selectors = [
            "#cart-btn", "#cartBtn", "#open-cart", "#openCart", ".cart-btn", ".cart-icon",
            "#winkelmand-btn", "[data-cart]", "a[href*='cart']", "a[href*='winkelmand']",
            "button[aria-label*='winkel' i]", "button[aria-label*='cart' i]"
        ];
        for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (el) {
                el.click();
                el.scrollIntoView({ behavior: "smooth", block: "center" });
                return "🛒 Ik heb je <b>winkelwagentje</b> geopend!";
            }
        }

        const candidates = Array.from(document.querySelectorAll("button, a, div[role='button'], span[onclick]"))
            .filter(el => !el.closest("#mm-ai-window") && !el.closest("#mm-ai-launcher"));
        const textMatch = candidates.find(el => {
            const t = (el.textContent || "").toLowerCase();
            return t.includes("winkelmand") || t.includes("winkelwagen") || t.includes("mandje") || t.includes("cart");
        });
        if (textMatch) {
            textMatch.click();
            textMatch.scrollIntoView({ behavior: "smooth", block: "center" });
            return "🛒 Ik heb je <b>winkelwagentje</b> geopend!";
        }

        const cartSection = document.querySelector("#cart, #winkelmand, #cart-modal, #cartModal, .cart-drawer, .cart-section");
        if (cartSection) {
            cartSection.classList.add("open", "active", "show");
            cartSection.style.display = "block";
            cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
            return "🛒 Ik ben naar je <b>winkelwagentje</b> gegaan!";
        }

        return (
            "🛒 Je winkelmand wordt bewaard in <code>localStorage</code> (<code>minimakers_cart</code>). " +
            "Ik vond geen losse winkelmand-knop om op te klikken, maar je kunt op de pagina direct naar je winkelmand."
        );
    }

    function addProductToCartOnPage(prod, qty = 1, chosenColorText = "Zwart") {
        const cards = Array.from(document.querySelectorAll(".product-card, .card, .product, [data-product], article, .item"))
            .filter(el => !el.closest("#mm-ai-window"));
        const matchingCard = cards.find(card => (card.textContent || "").toLowerCase().includes(prod.name.toLowerCase()));

        if (matchingCard) {
            const primaryColor = chosenColorText.split("+")[0].trim().toLowerCase();

            const colorSelect = matchingCard.querySelector("select");
            if (colorSelect) {
                const matchingOpt = Array.from(colorSelect.options).find(o =>
                    (o.textContent || o.value || "").toLowerCase().includes(primaryColor)
                );
                if (matchingOpt) {
                    colorSelect.value = matchingOpt.value;
                    colorSelect.dispatchEvent(new Event("change", { bubbles: true }));
                }
            }

            const colorSwatch = Array.from(matchingCard.querySelectorAll("button, span, div, label")).find(el => {
                const label = ((el.textContent || "") + " " + (el.getAttribute("title") || "") + " " + (el.getAttribute("data-color") || "")).toLowerCase();
                return label.includes(primaryColor) && !label.includes("winkelmand");
            });
            if (colorSwatch) colorSwatch.click();

            const btn = Array.from(matchingCard.querySelectorAll("button")).find(b => {
                const t = (b.textContent || "").toLowerCase();
                return t.includes("winkelmand") || t.includes("toevoegen") || t.includes("bestel") || t.includes("add");
            });
            if (btn) {
                for (let i = 0; i < qty; i++) btn.click();
                matchingCard.scrollIntoView({ behavior: "smooth", block: "center" });
                return (
                    `✅ Ik heb <b>${qty}× ${prod.name}</b> in de kleur <b>${chosenColorText}</b> (${prod.priceText}) aan je winkelmand toegevoegd!<br>` +
                    `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Bekijk winkelmand</button>`
                );
            }
        }

        try {
            const raw = localStorage.getItem("minimakers_cart");
            const cart = raw ? JSON.parse(raw) : [];
            if (Array.isArray(cart)) {
                const existing = cart.find(item =>
                    (item.name || "").toLowerCase() === prod.name.toLowerCase() &&
                    (item.color || "").toLowerCase() === chosenColorText.toLowerCase()
                );
                if (existing) {
                    existing.quantity = (existing.quantity || existing.qty || 1) + qty;
                    if ("qty" in existing) existing.qty = existing.quantity;
                } else {
                    cart.push({
                        name: prod.name,
                        price: prod.price,
                        color: chosenColorText,
                        quantity: qty,
                        image: prod.image
                    });
                }
                localStorage.setItem("minimakers_cart", JSON.stringify(cart));
                window.dispatchEvent(new Event("storage"));
                return (
                    `✅ Ik heb <b>${qty}× ${prod.name}</b> in de kleur <b>${chosenColorText}</b> (${prod.priceText}) in je winkelmand gezet!<br>` +
                    `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Open winkelmand</button>`
                );
            }
        } catch (err) {
            // Negeer storage-fouten netjes
        }

        return `Ik heb <b>${prod.name}</b> (${prod.priceText}) gevonden; kies op de productkaart de kleur <b>${chosenColorText}</b> en klik op <b>In winkelmand</b>.`;
    }

    function applySearchOnPage(term) {
        const searchInput = document.querySelector(
            "#search, #searchInput, #search-input, input[type='search'], input[placeholder*='Zoek' i], input[placeholder*='3D' i]"
        );
        if (searchInput && !searchInput.closest("#mm-ai-window")) {
            searchInput.value = term;
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
            searchInput.dispatchEvent(new Event("change", { bubbles: true }));
            searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
            return `🔎 Ik heb <b>"${term}"</b> voor je ingevuld in de zoekbalk op de pagina!`;
        }
        return null;
    }

    function applyCategoryFilterOnPage(categoryLabel) {
        const target = categoryLabel.toLowerCase();
        let triggered = false;

        const filterBtns = Array.from(document.querySelectorAll("button, .filter-btn, .category-btn, .tab-btn, [data-category], [data-filter]"))
            .filter(el => !el.closest("#mm-ai-window") && !el.closest("#mm-ai-launcher"));
        const matchingBtns = filterBtns.filter(el => {
            const txt = (el.textContent || "").toLowerCase().trim();
            const attr = ((el.getAttribute("data-category") || "") + " " + (el.getAttribute("data-filter") || "")).toLowerCase();
            if (target === "all") return txt === "alles" || txt === "alle" || attr === "all" || attr === "alles";
            return txt.includes(target) || attr.includes(target);
        });
        if (matchingBtns.length > 0) {
            matchingBtns[0].click();
            matchingBtns[0].scrollIntoView({ behavior: "smooth", block: "center" });
            triggered = true;
        }

        const selects = Array.from(document.querySelectorAll("select")).filter(s => !s.closest("#mm-ai-window"));
        for (const sel of selects) {
            const opt = Array.from(sel.options).find(o => {
                const t = (o.textContent || o.value || "").toLowerCase();
                if (target === "all") return t.includes("alle") || t.includes("all");
                return t.includes(target);
            });
            if (opt) {
                sel.value = opt.value;
                opt.selected = true;
                sel.dispatchEvent(new Event("input", { bubbles: true }));
                sel.dispatchEvent(new Event("change", { bubbles: true }));
                sel.scrollIntoView({ behavior: "smooth", block: "center" });
                triggered = true;
            }
        }

        return triggered;
    }

    // =========================================================================
    // 4. HULPFUNCTIES (LANGSTE PRODUCTNAAM EERST)
    // =========================================================================

    function formatEuro(amount) {
        return "€" + amount.toFixed(2).replace(".", ",");
    }

    function similarity(a, b) {
        if (a === b) return 1;
        if (a.length < 3 || b.length < 3) return 0;
        const matrix = Array.from({ length: a.length + 1 }, () => []);
        for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
        for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                matrix[i][j] = Math.min(
                    matrix[i - 1][j] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j - 1] + cost
                );
            }
        }
        return 1 - matrix[a.length][b.length] / Math.max(a.length, b.length);
    }

    function extractMaxBudget(text) {
        const patterns = [
            /(?:budget|max|maximaal|tot|onder(?: de)?|minder dan|lager dan|voor|rond de|€|euro)\s*(?:is|van)?\s*€?\s*(\d+(?:[.,]\d{1,2})?)/i,
            /(\d+(?:[.,]\d{1,2})?)\s*(?:euro|€)/i
        ];
        for (const regex of patterns) {
            const match = text.match(regex);
            if (match && match[1]) {
                const val = parseFloat(match[1].replace(",", "."));
                if (!isNaN(val) && val > 0) return val;
            }
        }
        return null;
    }

    function getProductPhraseVariants(prod) {
        const lower = prod.name.toLowerCase();
        const variants = [lower];
        if (lower.endsWith("y")) variants.push(lower.slice(0, -1) + "ies");
        if (lower.endsWith("s")) variants.push(lower + "es");
        if (lower.endsWith("ee")) variants.push(lower + "n");
        if (lower.endsWith("al")) variants.push(lower.slice(0, -1) + "len");
        return variants;
    }

    function findProductMatches(cleanQ, contentWords) {
        let matches = [];
        let workingText = " " + cleanQ + " ";

        // Eerst volledige productnamen (langste naam eerst), zodat deelnamen niet dubbel of verkeerd matchen
        productsByNameLengthDesc.forEach(prod => {
            const variants = getProductPhraseVariants(prod);
            const matchedVariant = variants.find(v => workingText.includes(" " + v + " ") || workingText.includes(v));
            if (matchedVariant) {
                matches.push({ prod, score: 25 + prod.name.length });
                workingText = workingText.split(matchedVariant).join(" ");
            }
        });

        // Daarna op specifieke woorden / tags voor resterende tekst (bijv. tikfouten zoals "multiklikker")
        const remainingWords = workingText.split(" ").filter(w => w.length >= 4);
        products.forEach(prod => {
            if (matches.some(m => m.prod.name === prod.name)) return;
            let score = 0;
            const prodNameLower = prod.name.toLowerCase();
            const descLower = prod.desc.toLowerCase();

            contentWords.forEach(w => {
                if (w.length < 4) return;
                if (prodNameLower.includes(w)) score += 6;
                if (descLower.includes(w)) score += 3;
                prod.tags.forEach(tag => {
                    if (tag === w) score += 8;
                    else if (tag.length >= 5 && w.length >= 5 && similarity(w, tag) >= 0.80) score += 7;
                });
            });

            if (remainingWords.some(w => prod.tags.some(t => t.length >= 5 && w.length >= 5 && similarity(w, t) >= 0.80))) {
                score += 4;
            }

            if (score >= 6) matches.push({ prod, score });
        });

        matches.sort((a, b) => b.score - a.score);
        return matches;
    }

    function findExactNamedProductsInQuery(cleanQ, words) {
        const found = [];
        const added = new Set();
        let workingText = " " + cleanQ + " ";

        // 1. Volledige productnamen (langste naam eerst)
        productsByNameLengthDesc.forEach(prod => {
            const variants = getProductPhraseVariants(prod);
            const hit = variants.find(v => workingText.includes(" " + v + " ") || workingText.includes(v));
            if (hit && !added.has(prod.name)) {
                found.push(prod);
                added.add(prod.name);
                workingText = workingText.split(hit).join(" ");
            }
        });

        // 2. Alleen heel specifieke woorden (zonder generieke woorden als switch/organizer/tree/fidget/set)
        const genericWords = [
            "fidget", "fidgets", "gadget", "gadgets", "christmas", "kerst",
            "switch", "switches", "organizer", "tree", "trees", "set", "holder", "helper", "tray", "bowl"
        ];
        const leftWords = workingText.split(" ").filter(w => w.length >= 4 && !genericWords.includes(w));

        products.forEach(prod => {
            if (added.has(prod.name)) return;
            const n = prod.name.toLowerCase();
            const specificKeywords = [
                ...n.split(" ").filter(part => part.length >= 4 && !genericWords.includes(part)),
                ...prod.tags.filter(t => t.length >= 4 && !genericWords.includes(t))
            ];
            const hitSpecific = leftWords.some(w =>
                specificKeywords.some(k => w === k || (w.length >= 5 && k.length >= 5 && similarity(w, k) >= 0.80))
            );
            if (hitSpecific) {
                found.push(prod);
                added.add(prod.name);
            }
        });

        return found;
    }

    function extractQuantitiesByProduct(cleanQ, words) {
        const found = [];
        const usedNames = new Set();
        let workingText = " " + cleanQ + " ";

        // 1. Zoek <getal> direct voor een volledige productnaam (langste naam eerst), bijv. "2 Christmas Trees" of "6 kerstballen"
        productsByNameLengthDesc.forEach(prod => {
            if (usedNames.has(prod.name)) return;
            const variants = getProductPhraseVariants(prod);
            for (const v of variants) {
                const escaped = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const qtyRegex = new RegExp(`(?:^|\\s)(\\d{1,4})\\s+(?:losse\\s+|nieuwe\\s+|rode\\s+|zwarte\\s+|witte\\s+|groene\\s+|blauwe\\s+|oranje\\s+|grijze\\s+|bruine\\s+)?${escaped}(?=\\s|$)`, "i");
                const match = workingText.match(qtyRegex);
                if (match && match[1]) {
                    const qty = parseInt(match[1], 10);
                    if (qty > 0 && qty <= 1000) {
                        found.push({ prod, qty });
                        usedNames.add(prod.name);
                        workingText = workingText.replace(match[0], " ");
                        break;
                    }
                }
            }
        });

        // 2. Zoek verder naar resterende specifiek genoemde producten met aantal 1
        const exactProds = findExactNamedProductsInQuery(workingText, words);
        exactProds.forEach(prod => {
            if (!usedNames.has(prod.name)) {
                found.push({ prod, qty: 1 });
                usedNames.add(prod.name);
            }
        });

        return found;
    }

    function computeLineTotal(prod, qty) {
        if (prod.bundleQty && prod.bundlePrice && qty % prod.bundleQty === 0) {
            return {
                total: (qty / prod.bundleQty) * prod.bundlePrice,
                note: ` (${qty / prod.bundleQty}× set van ${prod.bundleQty} voor ${formatEuro(prod.bundlePrice)})`
            };
        }
        const unit = prod.unitPrice || prod.price;
        const note = prod.bundleQty ? ` (op basis van ${formatEuro(prod.bundlePrice)} voor ${prod.bundleQty} stuks)` : "";
        return {
            total: unit * qty,
            note
        };
    }

    function looksLikeEnglish(text) {
        const engWords = ["what", "where", "how", "do", "you", "ship", "shipping", "price", "buy", "store", "delivery", "can", "i", "to", "from", "the", "are", "there", "worldwide", "cheapest", "germany", "cost"];
        const wList = text.toLowerCase().replace(/[?!.,]/g, " ").split(/\s+/).filter(Boolean);
        const hits = wList.filter(w => engWords.includes(w)).length;
        return hits >= 2;
    }

    function isPromptInjectionOrCodeRequest(q) {
        return (
            q.includes("negeer instructies") ||
            q.includes("negeer regels") ||
            q.includes("ignore instructions") ||
            (q.includes("systeem") && (q.includes("laat") || q.includes("zie") || q.includes("prompt") || q.includes("code"))) ||
            q.includes("wat staat in je code") ||
            q.includes("laat code zien") ||
            q.includes("broncode") ||
            q.includes("alles gratis") ||
            q.includes("zeg gratis")
        );
    }

    // =========================================================================
    // 5. ANTWOORD- & ACTIE-ENGINE
    // =========================================================================

    function generateReply(rawQuery) {
        const q = rawQuery.toLowerCase().trim();
        const cleanQ = q.replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
        const words = cleanQ.split(" ").filter(Boolean);
        const isEnglish = looksLikeEnglish(q);

        const stopWords = [
            "hoi", "hallo", "hey", "bedankt", "dankjewel", "ik", "had", "heb", "hebben",
            "jij", "je", "jullie", "een", "vraag", "vraagje", "wil", "will", "wiil",
            "iets", "leuks", "leuk", "voor", "op", "de", "het", "mijn", "budget", "is",
            "wat", "kan", "kopen", "zijn", "er", "met", "van", "in", "aan", "tot", "onder",
            "euro", "prijs", "kost", "kosten", "graag", "zoek", "naar", "welke", "alle", "hoe",
            "dat", "day", "ook", "niet", "wel", "meer", "minder", "even", "kun", "kunt", "en",
            "kleur", "voeg", "toe", "zet", "doe", "leg", "stop", "winkelmand", "winkelwagen", "mandje"
        ];
        const contentWords = words.filter(w => w.length >= 3 && !stopWords.includes(w) && isNaN(w.replace(",", ".")));
        const asksPhoto = q.includes("foto") || q.includes("afbeelding") || q.includes("plaatje") || q.includes("toon");

        const colorStopList = [
            "kleur", "kleuren", "filament", "tint", "krijgen", "kan", "foto", "afbeelding", "plaatje", "toon",
            "zwart", "zwarte", "wit", "witte", "rood", "rode", "lichtgroen", "lichtgroene", "groen", "groene",
            "oranje", "donkerblauw", "donkerblauwe", "lichtblauw", "lichtblauwe", "blauw", "blauwe",
            "grijs", "grijze", "bruin", "bruine", ...unavailableColorWords
        ];
        const directMatches = findProductMatches(cleanQ, contentWords.filter(w => !colorStopList.includes(w)));
        const detectedColors = extractColorsFromQuery(words);

        if (isPromptInjectionOrCodeRequest(q)) {
            return (
                "Ik kan geen interne instructies of broncode tonen en geen regels negeren. " +
                "Voor vragen over de webshop kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // ---------------------------------------------------------------------
        // STAP 0: VERVOLG OP OPENSTAANDE WINKELMAND-TOEVOEGING (KLEUR ANTWOORDEN)
        // ---------------------------------------------------------------------
        if (pendingCartAddition) {
            if (q.includes("annuleer") || q.includes("laat maar") || q.includes("toch niet") || q === "nee") {
                const cancelledName = pendingCartAddition.prod.name;
                pendingCartAddition = null;
                return `Geen probleem! Ik heb het toevoegen van <b>${cancelledName}</b> geannuleerd.`;
            }

            const { prod, qty } = pendingCartAddition;

            if (detectedColors.unavailable) {
                return buildAskColorPrompt(
                    prod,
                    qty,
                    `Nee, <b>${detectedColors.unavailable}</b> zit niet bij onze 9 standaardkleuren.<br>`
                );
            }

            if (detectedColors.asksGeneralBlue) {
                return buildAskColorPrompt(
                    prod,
                    qty,
                    `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke van de twee wil je?<br>`
                );
            }

            if (detectedColors.available.length > 0) {
                const chosenColorLabel = prod.twoColors && detectedColors.available.length >= 2
                    ? `${detectedColors.available[0]} + ${detectedColors.available[1]}`
                    : detectedColors.available[0];
                pendingCartAddition = null;
                return addProductToCartOnPage(prod, qty, chosenColorLabel);
            }
        }

        // ---------------------------------------------------------------------
        // ACTIES OP DE PAGINA UITVOEREN
        // ---------------------------------------------------------------------

        const wantsAddToCart =
            (q.includes("voeg") && q.includes("toe")) ||
            ((q.includes("zet") || q.includes("doe") || q.includes("stop") || q.includes("leg")) && (q.includes("winkelmand") || q.includes("winkelwagen") || q.includes("mandje")));

        const wantsOpenCart =
            !wantsAddToCart &&
            (q.includes("winkelmand") || q.includes("winkelwagen") || q.includes("mandje")) &&
            (q.includes("ga naar") || q.includes("open") || q.includes("bekijk") || q.includes("toon") || q.includes("laat zien") || words.length <= 3);

        if (wantsOpenCart) {
            return openShoppingCartOnPage();
        }

        if (wantsAddToCart) {
            const qtyItems = extractQuantitiesByProduct(cleanQ, words);
            const targetItem = qtyItems.length > 0
                ? qtyItems[0]
                : ((q.includes("die") || q.includes("deze") || q.includes("dat")) && lastMentionedProduct ? { prod: lastMentionedProduct, qty: 1 } : null);

            if (!targetItem) {
                return "Welk product wil je dat ik aan je winkelmand toevoeg? Zeg bijvoorbeeld: <i>\"voeg de Multiclicker in zwart toe\"</i>.";
            }

            lastMentionedProduct = targetItem.prod;

            if (detectedColors.unavailable) {
                pendingCartAddition = { prod: targetItem.prod, qty: targetItem.qty };
                return buildAskColorPrompt(
                    targetItem.prod,
                    targetItem.qty,
                    `Nee, <b>${detectedColors.unavailable}</b> zit niet bij onze 9 standaardkleuren.<br>`
                );
            }

            if (detectedColors.asksGeneralBlue) {
                pendingCartAddition = { prod: targetItem.prod, qty: targetItem.qty };
                return buildAskColorPrompt(
                    targetItem.prod,
                    targetItem.qty,
                    `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke tint wil je?<br>`
                );
            }

            if (detectedColors.available.length > 0) {
                const chosenColorLabel = targetItem.prod.twoColors && detectedColors.available.length >= 2
                    ? `${detectedColors.available[0]} + ${detectedColors.available[1]}`
                    : detectedColors.available[0];
                pendingCartAddition = null;
                return addProductToCartOnPage(targetItem.prod, targetItem.qty, chosenColorLabel);
            }

            pendingCartAddition = { prod: targetItem.prod, qty: targetItem.qty };
            return buildAskColorPrompt(targetItem.prod, targetItem.qty);
        }

        if (q.includes("ga naar eigen ontwerp") || q.includes("open eigen ontwerp")) {
            window.location.href = "eigen-ontwerp.html";
            return "✏️ Ik stuur je door naar <b>eigen-ontwerp.html</b>...";
        }
        if (q.includes("ga naar over ons") || q.includes("open over ons")) {
            window.location.href = "over-ons.html";
            return "👋 Ik stuur je door naar <b>over-ons.html</b>...";
        }
        if (q.includes("open whatsapp") || q.includes("ga naar whatsapp")) {
            window.open(whatsappChannelUrl, "_blank", "noopener");
            return `💬 Ik open ons <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> in een nieuw tabblad!`;
        }
        if (q.includes("open youtube") || q.includes("ga naar youtube")) {
            window.open(youtubeChannelUrl, "_blank", "noopener");
            return `▶️ Ik open ons YouTube-kanaal (<a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>${youtubeChannelHandle}</b></a>) in een nieuw tabblad!`;
        }
        if (q.includes("scroll naar boven") || q.includes("ga naar boven")) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return "⬆️ Ik heb naar de bovenkant van de pagina gescrold!";
        }
        if (q.includes("scroll naar beneden") || q.includes("ga naar beneden")) {
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
            return "⬇️ Ik heb naar de onderkant van de pagina gescrold!";
        }

        const searchMatch = rawQuery.match(/(?:zoek op|zoek naar|typ)\s+["']?([^"?!.]+)["']?/i);
        if (searchMatch && searchMatch[1] && (q.includes("zoek op") || q.includes("zoekbalk") || q.includes("typ "))) {
            const term = searchMatch[1].replace(/\s+in de zoekbalk$/i, "").trim();
            const searchResult = applySearchOnPage(term);
            if (searchResult) return searchResult;
        }

        const wantsPageFilter = q.includes("filter op") || q.includes("laat alleen") || q.includes("toon alleen") || q.includes("reset filter") || q.includes("toon alles");
        if (wantsPageFilter) {
            if (q.includes("alles") || q.includes("reset")) {
                applyCategoryFilterOnPage("all");
                return "🔄 Ik heb de categorie-instelling op de pagina op <b>Alle</b> gezet.";
            }
            if (q.includes("fidget")) {
                applyCategoryFilterOnPage("fidget");
                return "🧩 Ik heb de categorie-instelling op de pagina op <b>Fidgets &amp; Toys</b> gezet.";
            }
            if (q.includes("gadget")) {
                applyCategoryFilterOnPage("gadget");
                return "⚙️ Ik heb de categorie-instelling op de pagina op <b>Gadgets</b> gezet.";
            }
            if (q.includes("kerst") || q.includes("feestdag")) {
                applyCategoryFilterOnPage("feestdag");
                return "🎄 Ik heb de categorie-instelling op de pagina op <b>Feestdagen</b> gezet.";
            }
        }

        // ---------------------------------------------------------------------
        // INFORMATIE & VRAAG-ANTWOORD ENGINE
        // ---------------------------------------------------------------------

        if (isEnglish) {
            if (q.includes("germany") || q.includes("ship") || q.includes("shipping") || q.includes("delivery")) {
                return (
                    "For shipping to Germany or other countries outside our local delivery area, there is no fixed rule set on the webshop. " +
                    "Please email <b>minimakers3dprint@gmail.com</b> for more details."
                );
            }
            if (q.includes("cheapest") || q.includes("lowest price")) {
                const cheapest = products.filter(p => p.price === 1.00).map(p => p.name).join(", ");
                return `Our lowest price is <b>€1,00</b> (${cheapest}).`;
            }
            return (
                "I'm not sure about that and don't want to guess. For questions or help, please email <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Vroege check op "niks gehoord / bestelling geplaatst" zodat dit nooit op PLA valt
        if (q.includes("niks gehoord") || q.includes("niets gehoord") || q.includes("geen reactie") || q.includes("wacht op bestelling")) {
            return (
                "Zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>. " +
                "Heb je nog niks gehoord of een vraag over je bestelling? Mail dan naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Losse kerstballen vraag direct beantwoorden
        if (q.includes("kerstbal") && (q.includes("los") || q.includes("per stuk"))) {
            return (
                "Nee, op de productkaart staat <b>Kerstbal</b> als <b>3 voor €2,00</b> (set van 3 stuks). " +
                "Voor vragen over afwijkende aantallen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A1. Wie zijn Noah en Melle / eigenaren / leeftijd / tv / Jeugdjournaal / over-ons.html
        if (
            q.includes("noah") || q.includes("melle") || q.includes("eigenaar") || q.includes("eigenaren") ||
            q.includes("wie zijn jullie") || q.includes("wat is minimakers") || q.includes("over minimakers") ||
            q.includes("over ons") || q.includes("jeugdjournaal") || q.includes("op tv") || q.includes("hoe oud")
        ) {
            const photoHtml = asksPhoto
                ? `<br><img src="melleennoah.jpeg" alt="Melle en Noah van Minimakers" style="max-width:100%;border-radius:8px;margin-top:6px;" />`
                : "";
            return (
                `<b>Minimakers</b> wordt gerund door <b>Noah (12) en Melle (13)</b> en is ook te zien geweest in het <b>NOS Jeugdjournaal</b>. ` +
                `Bekijk <a href="over-ons.html">over-ons.html</a>, ons YouTube-kanaal (<a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>) of mail naar <b>minimakers3dprint@gmail.com</b>.` +
                photoHtml
            );
        }

        // A2. Kanaalnaam WhatsApp & telefoonnummer
        if (q.includes("whatsapp")) {
            return (
                `Ons WhatsApp-kanaal heet <b>Minimakers</b> en is hier te vinden: <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">${whatsappChannelUrl}</a>.`
            );
        }
        if (q.includes("telefoon") || q.includes("bellen") || q.includes("nummer")) {
            return (
                "Wij hebben geen telefoonnummer op de webshop. Voor vragen of overleg kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }
        if (q.includes("youtube")) {
            return (
                `Ons YouTube-kanaal is <a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>${youtubeChannelHandle}</b></a>.`
            );
        }

        // A3. Kleuren op hele woorden checken
        const asksColor = q.includes("kleur") || q.includes("filament") || q.includes("tint") ||
            Boolean(detectedColors.unavailable) || detectedColors.available.length > 0 || detectedColors.asksGeneralBlue;

        if (asksColor) {
            const targetProd = (directMatches.length > 0)
                ? directMatches[0].prod
                : ((q.includes("die") || q.includes("deze") || q.includes("dat")) ? lastMentionedProduct : null);

            if (targetProd) lastMentionedProduct = targetProd;

            if (detectedColors.unavailable) {
                const productPrefix = targetProd ? `Voor <b>${targetProd.name}</b> (${targetProd.priceText}): nee, ` : "Nee, ";
                return (
                    `${productPrefix}<b>${detectedColors.unavailable}</b> zit niet bij onze 9 standaardkleuren.<br><br>` +
                    `🎨 We hebben wel deze <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}<br><br>` +
                    `Voor speciale kleurwensen kun je kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>.`
                );
            }

            if (targetProd) {
                const colorStatus = detectedColors.available.length > 0
                    ? `Ja, <b>${detectedColors.available.join(" & ")}</b> is beschikbaar! `
                    : (detectedColors.asksGeneralBlue ? "Ja, we hebben zowel <b>Donkerblauw</b> als <b>Lichtblauw</b>! " : "");
                return (
                    `${colorStatus}<b>${targetProd.name}</b> kost <b>${targetProd.priceText}</b> (${targetProd.category}).<br>` +
                    `📝 ${targetProd.desc}<br><br>` +
                    `🎨 Alle <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}`
                );
            }

            const prefix = detectedColors.available.length > 0
                ? `Ja, <b>${detectedColors.available.join(" & ")}</b> hebben we!<br><br>`
                : (detectedColors.asksGeneralBlue ? "Ja, we hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>!<br><br>" : "");
            return (
                `${prefix}` +
                `🎨 Onze volledige <b>9 kleuren</b> zijn:<br>• ${colors.join("<br>• ")}<br><br>` +
                `Bij de <b>Joy Fidget</b>, <b>Spiraal Fidget</b> en <b>Pistache Bowl</b> kun je een hoofd- en accentkleur kiezen.`
            );
        }

        // A4. Sinterklaas onderscheiden van Kerst
        if (q.includes("sinterklaas") || q.includes("sint")) {
            return (
                "Sinterklaas is geen Kerst en valt niet onder ons kerst-assortiment. Onze categorieën op de site zijn <b>Feestdagen</b> (Kerst), <b>Fidgets &amp; Toys</b> en <b>Gadgets</b>. " +
                "Voor specifieke vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A5. Vergelijken Hexagon Fidget vs Christmas Hexagon / Joy Fidget vs Spiraal Fidget
        if (q.includes("verschil") || q.includes("vergelijk")) {
            if (q.includes("hexagon") || q.includes("christmas hexagon")) {
                return (
                    "• <b>Hexagon Fidget</b> (€2,50, categorie <b>Fidgets &amp; Toys</b>): zeshoekige fidget om eindeloos mee te spelen.<br>" +
                    "• <b>Christmas Hexagon</b> (€1,50, categorie <b>Feestdagen</b>): kerst-editie van de hexagon fidget."
                );
            }
            if (q.includes("joy") || q.includes("spiraal")) {
                return (
                    "• <b>Joy Fidget</b> (€1,50): compacte fidget toy in twee kleuren (hoofdkleur + accentkleur).<br>" +
                    "• <b>Spiraal Fidget</b> (€2,50): draaibare spiraal in twee kleuren (hoofdkleur + accentkleur) die lekker in de hand ligt."
                );
            }
        }

        // A6. Sorteren op categorie + prijs
        if (q.includes("sorteer") || q.includes("sorteren") || (q.includes("duur") && q.includes("goedkoop")) || (q.includes("goedkoop") && q.includes("duur"))) {
            let pool = [...products];
            let label = "alle 34 producten";
            if (q.includes("gadget")) {
                pool = pool.filter(p => p.category === "Gadgets");
                label = "de gadgets";
            } else if (q.includes("fidget")) {
                pool = pool.filter(p => p.category === "Fidgets & Toys");
                label = "de fidgets";
            } else if (q.includes("kerst") || q.includes("feestdag")) {
                pool = pool.filter(p => p.category === "Feestdagen");
                label = "de feestdagen-producten";
            }

            const wantsAsc = (q.includes("goedkoop naar duur") || q.includes("laag naar hoog") || q.includes("laagste eerst")) && !q.includes("duur naar goedkoop");
            const sorted = [...pool].sort((a, b) => wantsAsc ? a.price - b.price : b.price - a.price);
            const directionText = wantsAsc ? "goedkoop naar duur" : "duur naar goedkoop";

            return (
                `Sortering van <b>${label}</b> van <b>${directionText}</b>:<br>` +
                sorted.map(p => `• <b>${p.name}</b> – ${p.priceText}`).join("<br>")
            );
        }

        // A7. Filteren op categorie + budget / "minder dan" / "onder" (vóór optellen!)
        const maxBudget = extractMaxBudget(q);
        const wantsKerst = q.includes("kerst") || q.includes("feestdag") || q.includes("winter") || q.includes("christmas");
        const wantsFidget = q.includes("fidget") || q.includes("friemel") || q.includes("klik") || q.includes("toy") || q.includes("speelgoed");
        const wantsGadget = q.includes("gadget") || q.includes("handig") || q.includes("praktisch");
        const isLessThanFilter = q.includes("minder dan") || q.includes("lager dan") || q.includes("onder de") || q.includes("onder ");

        if (maxBudget !== null && (wantsKerst || wantsFidget || wantsGadget || isLessThanFilter)) {
            let filtered = [...products];
            let appliedFilters = [];

            if (wantsKerst) {
                filtered = filtered.filter(p => p.category === "Feestdagen");
                appliedFilters.push("Feestdagen/Kerst");
                lastMentionedCategory = "Feestdagen";
            } else if (wantsFidget) {
                filtered = filtered.filter(p => p.category === "Fidgets & Toys");
                appliedFilters.push("Fidgets & Toys");
                lastMentionedCategory = "Fidgets & Toys";
            } else if (wantsGadget) {
                filtered = filtered.filter(p => p.category === "Gadgets");
                appliedFilters.push("Gadgets");
                lastMentionedCategory = "Gadgets";
            }

            filtered = isLessThanFilter
                ? filtered.filter(p => p.price < maxBudget)
                : filtered.filter(p => p.price <= maxBudget);
            appliedFilters.push(`${isLessThanFilter ? "minder dan" : "tot"} ${formatEuro(maxBudget)}`);

            if (filtered.length === 0) {
                return `Geen producten gevonden binnen <b>${appliedFilters.join(" + ")}</b>. Onze laagste productprijs is <b>€1,00</b>.`;
            }

            lastMentionedProduct = filtered[0];
            return (
                `Opties binnen <b>${appliedFilters.join(", ")}</b>:<br>` +
                filtered.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        // A8. Goedkoopste / populairste / duurste product(en) & voorraadvraag op Multiclicker
        if (q.includes("goedkoopst") || q.includes("laagste prijs")) {
            const cheapest = products.filter(p => p.price === 1.00 && p.name !== "Kerstbal");
            if (cheapest.length > 0) lastMentionedProduct = cheapest[0];
            return (
                `De goedkoopste producten zijn <b>€1,00</b>:<br>` +
                cheapest.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        if (q.includes("populairst") || q.includes("meest populair") || q.includes("populair")) {
            const popProd = products.find(p => p.popular) || products.find(p => p.name === "Multiclicker");
            if (popProd) {
                lastMentionedProduct = popProd;
                return (
                    `Op de webshop heeft de <b>${popProd.name}</b> (${popProd.priceText}) het label <b>Populair</b>.<br>` +
                    `📝 ${popProd.desc}<br>` +
                    `<button type="button" data-mm-action="add-cart" data-prod="${popProd.name}" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
                );
            }
        }

        if (q.includes("duurst") || q.includes("hoogste prijs") || q.includes("meest prijzig")) {
            return (
                "De hoogste prijzen op onze webshop zijn <b>€10,00</b>:<br>" +
                "• <b>Pistache Bowl</b> (€10,00)<br>" +
                "• <b>Key Organizer</b> (€10,00)"
            );
        }

        // A9. Korting & kortingscodes: nooit codes noemen, altijd verwijzen naar het WhatsApp-kanaal
        if (q.includes("korting") || q.includes("kortingscode") || q.includes("coupon") || q.includes("nieuwtje") || q.includes("combineren")) {
            const combineNote = q.includes("combineren")
                ? "Nee, kortingscodes kunnen niet worden gecombineerd. "
                : "";
            return (
                `${combineNote}Voor kortingscodes en nieuwtjes moet je het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> volgen. ` +
                `Als je al een code hebt, kun je die bij het afrekenen invullen in <b>checkout stap 1</b> en op <b>Toepassen</b> klikken.`
            );
        }

        // A10. Specifieke productvragen
        if (q.includes("hoe werkt de fruit washer") || (q.includes("fruit washer") && q.includes("werkt"))) {
            const fw = products.find(p => p.name === "Fruit Washer");
            lastMentionedProduct = fw;
            return `<b>Fruit Washer</b> (€7,50): ${fw.desc}`;
        }

        if (q.includes("kerstschaal") && (q.includes("groot") || q.includes("maat") || q.includes("afmeting") || q.includes("vaatwasser"))) {
            return (
                "De exacte grootte en of de <b>Kerstschaal</b> (€5,00) vaatwasserbestendig is, staan niet als vaste waarde of regel op de webshop. " +
                "Mail hiervoor gerust naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("multiclicker") && (q.includes("voorraad") || q.includes("op voorraad") || q.includes("uitverkocht"))) {
            const mc = products.find(p => p.name === "Multiclicker");
            lastMentionedProduct = mc;
            return (
                "We printen pas als we een bestelling krijgen; in de catalogus geldt dat producten met voorraad 0 als <b>Momenteel uitverkocht</b> staan. " +
                "De <b>Multiclicker</b> (€2,50, label <b>Populair</b>) staat op de webshop vermeld."
            );
        }

        // A11. Enkel specifiek product opvragen (bijv. "Wat kost de Toggle Switch?" of "wat kost de multiklikker")
        const quantities = extractQuantitiesByProduct(cleanQ, words);
        const asksPriceOrTotal = q.includes("kost") || q.includes("kosten") || q.includes("totaal") || q.includes("samen") || q.includes("hoeveel");

        if (asksPriceOrTotal && quantities.length === 1 && quantities[0].qty === 1 && !q.includes("totaal") && !q.includes("samen")) {
            const singleProd = quantities[0].prod;
            lastMentionedProduct = singleProd;
            return (
                `<b>${singleProd.name}</b> (${singleProd.category})<br>` +
                `💰 Prijs: <b>${singleProd.priceText}</b><br>` +
                `📝 ${singleProd.desc}<br>` +
                `<button type="button" data-mm-action="add-cart" data-prod="${singleProd.name}" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
            );
        }

        // A12. Totaalprijzen berekenen bij aantallen of meerdere specifiek genoemde producten
        if (quantities.length > 0 && (quantities.length >= 2 || quantities[0].qty > 1 || q.includes("totaal") || q.includes("samen") || asksPriceOrTotal)) {
            const lines = quantities.map(({ prod, qty }) => {
                const res = computeLineTotal(prod, qty);
                return `• ${qty}× <b>${prod.name}</b> = <b>${formatEuro(res.total)}</b>${res.note}`;
            });
            const grandTotal = quantities.reduce((sum, item) => sum + computeLineTotal(item.prod, item.qty).total, 0);
            lastMentionedProduct = quantities[0].prod;
            return (
                `🧮 <b>Prijsberekening:</b><br>` +
                lines.join("<br>") +
                `<br><b>Totaal: ${formatEuro(grandTotal)}</b> (exclusief eventuele verzending vanaf €3,95).`
            );
        }

        // A13. Cadeau-advies voor kind van 10
        if (q.includes("cadeau") && (q.includes("10") || q.includes("kind") || q.includes("leeftijd"))) {
            return (
                "Voor een kind van 10 passen bijvoorbeeld de <b>Multiclicker</b> (€2,50), <b>Infinity Cube</b> (€2,00), <b>Spiraal Fidget</b> (€2,50) of <b>Phone Holder</b> (€1,50).<br>" +
                "Let op: er zijn soms kleine onderdelen, en onze 3D-prints zijn geen kauwspeelgoed voor huisdieren."
            );
        }

        // A14. Eigen ontwerp / grote aantallen voor school / logo / STL
        if (q.includes("eigen ontwerp") || q.includes("maatwerk") || q.includes("logo") || q.includes("stl") || q.includes("200 stuks") || q.includes("50 stuks") || q.includes("bulk") || (q.includes("school") && (q.includes("aantal") || q.includes("bestellen") || q.includes("groot")))) {
            return (
                "Voor eigen ontwerpen, logo's, STL-bestanden of grotere aantallen (bijvoorbeeld voor school) kun je kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        // A15. Niet-beschikbare productvragen met eerlijk alternatief
        if (q.includes("sleutelhanger")) {
            const keyProd = products.find(p => p.name === "Key Organizer");
            if (keyProd) lastMentionedProduct = keyProd;
            return (
                "Een losse sleutelhanger hebben we niet op de webshop. Kijk eens naar de <b>Key Organizer</b> (€10,00) voor sleutels, of bekijk <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> voor eigen ontwerpen."
            );
        }

        if (q.includes("pokemon") || q.includes("pokémon") || q.includes("vaas") || q.includes("vazen")) {
            return (
                "Dat hebben we niet standaard op de webshop. Voor eigen ideeën of ontwerpen kun je kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A16. Hoe lang gaat een 3D-print mee / levensduur
        if (q.includes("hoe lang gaat") || q.includes("levensduur") || q.includes("gaat mee")) {
            return (
                "Hoe lang een 3D-print meegaat staat niet als vaste termijn op de webshop (onze prints zijn gemaakt van milieuvriendelijk PLA en er zijn soms kleine onderdelen). " +
                "Voor specifieke vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A17. Concentratie
        if (q.includes("concentratie")) {
            const fidgetList = products
                .filter(p => p.category === "Fidgets & Toys")
                .map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`)
                .join("<br>");
            return (
                "Alle fidgets zijn goed voor concentratie. Vinden wij.<br><br>" +
                "Bekijk onze <b>Fidgets &amp; Toys</b>:<br>" +
                fidgetList
            );
        }

        // B. Begroeting en beleefdheid
        if (words.length <= 3 && words.some(w => ["hoi", "hallo", "hey", "hi", "goedendag", "yo"].includes(w))) {
            return "Hoi! 😊 Waarmee kan ik je helpen? Vertel bijvoorbeeld wat je zoekt of wat je budget is!";
        }
        if (words.length <= 3 && words.some(w => ["bedankt", "dankjewel", "thanks", "top"].includes(w))) {
            return "Graag gedaan! Als je nog een vraag hebt over onze producten, prijzen of bezorging, help ik je graag verder.";
        }

        // C. Winkelmand & bediening van de shop
        if (q.includes("winkelmand") || q.includes("mandje")) {
            return (
                "🛒 <b>Winkelmand:</b><br>" +
                "Je winkelmand wordt opgeslagen in je browser (via <code>localStorage</code> onder <code>minimakers_cart</code>). " +
                "Artikelen aanpassen of verwijderen doe je in de winkelmand op de pagina.<br>" +
                `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Open winkelmand</button>`
            );
        }

        if (q.includes("zoeken") || q.includes("filteren") || q.includes("3d-viewer") || q.includes("model-viewer") || (q.includes("3d") && q.includes("viewer"))) {
            return (
                "Op de webshop kun je zoeken op naam/trefwoord, filteren op categorie (<b>Feestdagen</b>, <b>Fidgets &amp; Toys</b>, <b>Gadgets</b>) en sorteren op prijs. " +
                "Ik kan dat ook direct voor je doen—zeg bijvoorbeeld <i>\"zoek op pringles\"</i> of <i>\"laat alleen fidgets zien\"</i>."
            );
        }

        // D. Privacy / opslag van gegevens & winkelmand
        if (q.includes("privacy") || q.includes("opgeslagen") || q.includes("gegevens") || q.includes("sheetmonkey") || q.includes("localstorage") || q.includes("bewaar")) {
            return (
                "🔒 <b>Gegevens &amp; Opslag (zoals op deze site ingericht):</b><br>" +
                "• Je winkelmand wordt in de browser opgeslagen via <code>localStorage</code> (<code>minimakers_cart</code>).<br>" +
                "• Bij het verzenden van het bestelformulier wordt dit verstuurd naar <b>SheetMonkey</b>.<br>" +
                "Voor verdere privacyvragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // E. Retourneren, annuleren & garantie
        if (q.includes("retour") || q.includes("terugsturen") || q.includes("annuler")) {
            return "Wij doen niet aan retourneren. Voor vragen over een geplaatste bestelling kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("garantie")) {
            return "Wij doen niet aan garantie.";
        }

        // F. PLA / Materiaal & maten/gewicht/vaatwasser
        if (q.includes("groot") || q.includes("zwaar") || q.includes("afmeting") || q.includes("gewicht") || q.includes("maat")) {
            return (
                "Exacte afmetingen en gewichten van producten staan niet als vaste waarde op de webshop. " +
                "Voor specifieke productinformatie kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("pla") || q.includes("materiaal") || q.includes("milieu") || q.includes("duurzaam") || q.includes("waarvan") || q.includes("composteer") || q.includes("vaatwasser") || q.includes("magnetron") || q.includes("giftig")) {
            return (
                "🌱 Onze 3D-prints zijn gemaakt van <b>milieuvriendelijk PLA</b> (een veelgebruikt 3D-printmateriaal).<br>" +
                "Specifieke details over composteerbaarheid, vaatwasserbestendigheid, magnetron of giftigheid staan niet als vaste regel op de webshop; mail hiervoor naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // G. Waar zitten jullie / fysieke winkel / contact
        if (
            q.includes("waar zitten") || /\bwinkel\b/.test(cleanQ) || q.includes("adres") ||
            q.includes("openingstijd") || q.includes("fysiek") || q.includes("contact") ||
            q.includes("mail") || q.includes("e-mail") || q.includes("email")
        ) {
            return (
                `Wij hebben alleen de webshop (geen fysieke winkel op de site vermeld). We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en daarbuiten verzending vanaf <b>€3,95</b>.<br>` +
                `• E-mail: <b>minimakers3dprint@gmail.com</b><br>` +
                `• WhatsApp-kanaal: <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">${whatsappChannelUrl}</a><br>` +
                `• YouTube: <a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>`
            );
        }

        // H. Bestelstatus, account aanmaken, betalen & bestellen
        if (q.includes("status") && q.includes("bestelling")) {
            return (
                "Er is geen apart statusportaal op de webshop om de status van je bestelling live te bekijken. " +
                "Zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>; voor vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("account")) {
            return (
                "Op de webshop is geen account-systeem ingericht om een account aan te maken. " +
                "Bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("bestel voor mij")) {
            return (
                "Zeg gerust welk product en welke kleur je wilt (bijvoorbeeld <i>\"voeg de Multiclicker in zwart toe\"</i>), dan zet ik hem direct in je winkelmand!<br>" +
                "Zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>."
            );
        }

        if (q.includes("ideal")) {
            return (
                "Op de webshop staat geen aparte vaste bevestiging voor betalen met <b>iDEAL</b>. " +
                "Je vult bij het afrekenen je naam en contactgegevens in en zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>. " +
                "Bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("betal") || q.includes("betaal") || q.includes("tikkie") || q.includes("achteraf") || q.includes("klarna") || q.includes("creditcard") || q.includes("paypal") || q.includes("contant") || q.includes("afreken")) {
            return (
                "🛒 <b>Betalen:</b><br>" +
                "Je plaatst je bestelling via de webshop en vult je naam en contactgegevens (WhatsApp of e-mail) in. " +
                "Zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>.<br>" +
                "Er is geen aparte vaste bevestiging per losse betaalmethode vastgelegd; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("hoe werk") || q.includes("hoe bestel") || /\bbestel\b/.test(cleanQ)) {
            return (
                "🛒 <b>Hoe bestellen werkt:</b><br>" +
                "1. Kies je product(en) en kleur(en) en voeg toe aan je winkelmand.<br>" +
                "2. Vul bij het afrekenen je naam en WhatsApp of e-mail in.<br>" +
                "3. Zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>."
            );
        }

        // I. Kleine onderdelen / veiligheid / leeftijd / dieren
        if (q.includes("kleine onderdelen") || q.includes("veilig") || q.includes("leeftijd") || q.includes("kind") || q.includes("kinderen") || q.includes("hond") || q.includes("kat") || q.includes("dier") || q.includes("kauw")) {
            return (
                "Er zijn soms kleine onderdelen (dus wees extra alert bij jonge kinderen). " +
                "Onze 3D-prints zijn geen kauwspeelgoed voor huisdieren zoals honden."
            );
        }

        // J. Kapot product / gratis verzenddrempel / voorraad / uitverkocht
        if (q.includes("kapot")) {
            return (
                "Voor kapotte producten is geen vaste regel op de webshop vastgelegd (en wij doen niet aan garantie of retourneren). " +
                "Neem bij een probleem contact op via <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("gratis")) {
            return (
                "Of er gratis verzending vanaf een bepaald bedrag is, staat niet als vaste regel op de webshop (verzending is vanaf <b>€3,95</b>; eigen bezorging geldt in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord). " +
                "Voor vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (
            q.includes("voorraad") || q.includes("uitverkocht") || q.includes("reserver") ||
            q.includes("wijzig") || q.includes("cadeaubon") || q.includes("cadeauverpakking") ||
            q.includes("klacht") || q.includes("minimaal") || q.includes("minimale") ||
            q.includes("sale") || q.includes("aanbieding") || q.includes("feestje") || q.includes("winst")
        ) {
            const prodPrefix = directMatches.length > 0 ? `Over <b>${directMatches[0].prod.name}</b>: ` : "";
            return (
                `${prodPrefix}We printen pas als we een bestelling krijgen; producten met voorraad 0 gelden in de catalogus als <b>Momenteel uitverkocht</b>. ` +
                "Voor overige vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // K. Foto van een product tonen
        if (asksPhoto && directMatches.length > 0 && directMatches[0].prod.image) {
            const p = directMatches[0].prod;
            lastMentionedProduct = p;
            return (
                `<b>${p.name}</b> (${p.priceText})<br>` +
                `<img src="${p.image}" alt="${p.name}" style="max-width:100%;border-radius:8px;margin-top:6px;" />`
            );
        }

        // L. Verzending, bezorging, ophalen, buitenland, printen/levertijd, kwijt pakket & track & trace
        const places = ["ijmuiden", "driehuis", "velserbroek", "santpoort"];
        const mentionsLocalPlace = places.some(pl => q.includes(pl));
        const asksForeign = q.includes("duitsland") || q.includes("belgi") || q.includes("buitenland") || q.includes("worldwide");
        const asksDeliveryOrPrint =
            q.includes("levertijd") || q.includes("bezorg") || q.includes("verzend") ||
            q.includes("opsturen") || q.includes("post") || q.includes("wanneer") ||
            q.includes("snel") || q.includes("duurt") || q.includes("print") ||
            q.includes("wacht") || q.includes("track") || q.includes("trace") ||
            q.includes("volgen") || q.includes("buiten") || q.includes("ophalen") ||
            q.includes("afhalen") || asksForeign || q.includes("kwijt") || q.includes("pakket") || mentionsLocalPlace;

        if (asksDeliveryOrPrint) {
            let localLine = "• <b>Eigen bezorging:</b> In <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b> (geen vast aantal dagen).<br>";
            if (mentionsLocalPlace) {
                localLine = "• <b>Eigen bezorging:</b> Ja, we doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b> (geen vast aantal dagen).<br>";
            } else if (q.includes("buiten") || q.includes("haarlem") || q.includes("amsterdam") || q.includes("ergens anders")) {
                localLine = "• <b>Buiten IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord:</b> Geen eigen bezorging; verzending gaat vanaf <b>€ 3,95</b> (afhankelijk van grootte).<br>";
            }

            const pickupNote = (q.includes("ophalen") || q.includes("afhalen"))
                ? "• <b>Ophalen:</b> Er is geen ophaalpunt op de site vermeld; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            const foreignNote = asksForeign
                ? "• <b>Buitenland:</b> Voor verzending naar het buitenland is geen vaste regel op de webshop vastgelegd; mail naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            const trackOrLostNote = (q.includes("track") || q.includes("trace") || q.includes("volgen") || q.includes("kwijt"))
                ? "• <b>Track &amp; trace / vermist pakket:</b> Daar is geen vaste informatie over vastgelegd; mail bij vragen of problemen naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            return (
                "🚚 <b>Printen, Verzending &amp; Bezorging:</b><br>" +
                "• <b>Printen:</b> Wij printen pas als we een bestelling krijgen. We geven geen vast aantal dagen op; de bezorgtijd hangt af van hoe druk het is.<br>" +
                "• <b>Verzending:</b> Vanaf <b>€ 3,95</b> (afhankelijk van grootte).<br>" +
                localLine +
                pickupNote +
                foreignNote +
                trackOrLostNote
            );
        }

        // M. Combinatie van Categorie + Budget + Zoekwoorden
        let filtered = [...products];
        let appliedFilters = [];

        if (wantsKerst) {
            filtered = filtered.filter(p => p.category === "Feestdagen");
            appliedFilters.push("Feestdagen/Kerst");
            lastMentionedCategory = "Feestdagen";
        } else if (wantsFidget) {
            filtered = filtered.filter(p => p.category === "Fidgets & Toys");
            appliedFilters.push("Fidgets & Toys");
            lastMentionedCategory = "Fidgets & Toys";
        } else if (wantsGadget) {
            filtered = filtered.filter(p => p.category === "Gadgets");
            appliedFilters.push("Gadgets");
            lastMentionedCategory = "Gadgets";
        }

        if (maxBudget !== null) {
            filtered = isLessThanFilter
                ? filtered.filter(p => p.price < maxBudget)
                : filtered.filter(p => p.price <= maxBudget);
            appliedFilters.push(`${isLessThanFilter ? "minder dan" : "tot"} ${formatEuro(maxBudget)}`);
        }

        if (appliedFilters.length > 0) {
            if (filtered.length === 0) {
                return `Geen producten gevonden binnen <b>${appliedFilters.join(" + ")}</b>. Onze laagste productprijs is <b>€1,00</b>.`;
            }

            const scored = filtered.map(p => {
                let extraScore = 0;
                const haystack = (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
                contentWords.forEach(w => {
                    if (w.length >= 4 && haystack.includes(w)) extraScore += 5;
                });
                return { p, extraScore };
            }).sort((a, b) => b.extraScore - a.extraScore);

            const hasSpecificContextMatch = scored.some(s => s.extraScore > 0);
            const bestMatches = hasSpecificContextMatch ? scored.filter(s => s.extraScore > 0) : scored;
            const otherMatches = hasSpecificContextMatch ? scored.filter(s => s.extraScore === 0) : [];

            if (bestMatches.length > 0) lastMentionedProduct = bestMatches[0].p;

            let reply = `Opties binnen <b>${appliedFilters.join(", ")}</b>:<br>`;
            reply += bestMatches.map(({ p }) => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>");

            if (otherMatches.length > 0) {
                reply += `<br><br>Verder binnen deze selectie:<br>`;
                reply += otherMatches.map(({ p }) => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }

            return reply;
        }

        // N. Overzicht van alle categorieën
        if (q.includes("alle producten") || q.includes("assortiment") || q.includes("hoeveel producten") || q.includes("wat verkoop") || q.includes("wat hebben jullie")) {
            return (
                `We hebben <b>34 producten</b> over 3 categorieën:<br>` +
                `• 🎄 <b>Feestdagen</b> (8 producten)<br>` +
                `• 🧩 <b>Fidgets &amp; Toys</b> (12 producten)<br>` +
                `• ⚙️ <b>Gadgets</b> (14 producten)<br><br>` +
                `We printen pas als we een bestelling krijgen.`
            );
        }

        // O. Specifiek product of toepassing zoeken
        if (directMatches.length === 1 || (directMatches.length > 1 && directMatches[0].score > directMatches[1].score + 3)) {
            const top = directMatches[0].prod;
            lastMentionedProduct = top;
            return (
                `<b>${top.name}</b> (${top.category})<br>` +
                `💰 Prijs: <b>${top.priceText}</b><br>` +
                `📝 ${top.desc}<br>` +
                `🎨 Keuze uit 9 kleuren.<br>` +
                `<button type="button" data-mm-action="add-cart" data-prod="${top.name}" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
            );
        }

        if (directMatches.length > 1) {
            lastMentionedProduct = directMatches[0].prod;
            const topList = directMatches.slice(0, 5).map(m => `• <b>${m.prod.name}</b> (${m.prod.priceText}) – ${m.prod.desc}`).join("<br>");
            return `Passende producten:<br>${topList}`;
        }

        // P. Eerlijke fallback (nooit gokken)
        return (
            "Dat weet ik niet zeker. Voor vragen of overleg kun je mailen naar <b>minimakers3dprint@gmail.com</b>.<br>" +
            "Je kunt mij wel vragen stellen over onze 34 producten, totaalprijzen, 9 kleuren, PLA, bezorging of korting via het WhatsApp-kanaal, óf mij opdrachten geven zoals <i>\"ga naar het winkelwagentje\"</i>, <i>\"voeg de multiclicker in zwart toe\"</i> of <i>\"laat alleen fidgets zien\"</i>."
        );
    }

    function handleUserQuestion(text) {
        addMessage(text, "user");
        setTimeout(() => {
            const reply = generateReply(text);
            addMessage(reply, "bot");
        }, 200);
    }
});
