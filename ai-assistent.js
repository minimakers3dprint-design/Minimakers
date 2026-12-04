// Minimakers Slimme AI Assistent v21 (100% Lokaal & Gratis - Sets Kerstbal, Vriendenkorting 5%, Kopen, Vergelijkingen & Bezorging)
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
            tags: ["kerstbal", "kerstballen", "kerstboom", "boom", "kerst", "feestdagen", "onbreekbaar"]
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
            tags: ["multiclicker", "multiklikker", "multiklikkers", "multiklikers", "klikker", "clicker", "toets", "fidget", "populair"]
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
            tags: ["infinity", "infinty", "cube", "kubus", "fidget"]
        },
        {
            name: "Infinity Ball",
            price: 2.50,
            priceText: "€2,50",
            category: "Fidgets & Toys",
            image: "ball.jpg",
            desc: "Vloeiend draaiende bal met een rustgevende werking.",
            tags: ["infinity", "infinty", "infiniti", "ball", "bal", "fidget"]
        },
        {
            name: "Gyro Ring",
            price: 1.50,
            priceText: "€1,50",
            category: "Fidgets & Toys",
            image: "gyro.jpg",
            desc: "Soepel draaiende ring om fijn mee te friemelen.",
            tags: ["gyro", "gyroring", "ring", "draaien", "fidget"]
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
            tags: ["toggle", "switch", "switches", "schakelaar", "goedkoop", "fidget"]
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
            tags: ["phone", "holder", "telefoon", "telefoonhouder", "houder", "standaard", "bureau", "tafel", "gadget"]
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
            tags: ["egg", "seperator", "separator", "ei", "eieren", "eischeider", "eigeel", "keuken", "bakken", "gadget"]
        },
        {
            name: "Key Organizer",
            price: 10.00,
            priceText: "€10,00",
            category: "Gadgets",
            image: "key.jpg",
            desc: "Houd al je sleutels netjes opgeborgen zonder gerammel.",
            tags: ["key", "organizer", "sleutel", "sleutels", "sleutelhouder", "gadget"]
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
            tags: ["toilet", "paper", "holder", "wc", "wcrol", "wc rol", "toiletpapier", "gadget"]
        },
        {
            name: "2 in 1 Organizer",
            price: 5.00,
            priceText: "€5,00",
            category: "Gadgets",
            image: "watten.jpg",
            desc: "Dubbele dispenser voor wattenstaafjes en wattenschijfjes.",
            tags: ["2 in 1", "organizer", "opbergen", "badkamer", "wattenstaafjes", "wattenschijfjes", "gadget"]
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

    const validDiscountCodes = {
        "FEESTDAGEN": 10,
        "VRIENDENKORTING": 5
    };

    let lastMentionedProduct = null;
    let lastComparedPair = null;
    let lastMentionedCategory = null;
    let pendingCartAddition = null;
    let pendingColorChange = null;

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
                pendingColorChange = null;
                pendingCartAddition = { prod: p, qty: 1 };
                addMessage(buildAskColorPrompt(p, 1), "bot");
            }
        } else if (actionType === "pick-color" && chosenColor && pendingCartAddition) {
            const { prod, qty } = pendingCartAddition;
            pendingCartAddition = null;
            addMessage(addProductToCartOnPage(prod, qty, chosenColor), "bot");
        } else if (actionType === "pick-change-color" && chosenColor && pendingColorChange) {
            const targetProd = pendingColorChange;
            pendingColorChange = null;
            addMessage(changeProductColorInCart(targetProd, chosenColor), "bot");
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

    function getStoredCart() {
        try {
            const raw = localStorage.getItem("minimakers_cart");
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    }

    function saveStoredCart(cart) {
        try {
            localStorage.setItem("minimakers_cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("storage"));
        } catch (err) {
            // Negeer storage-fouten netjes
        }
    }

    function refreshCartUI() {
        if (typeof window.renderCart === "function") {
            try { window.renderCart(); } catch (e) {}
        }
        if (typeof window.updateCart === "function") {
            try { window.updateCart(); } catch (e) {}
        }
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

        return "🛒 Je winkelmand is nu geopend op de pagina.";
    }

    function getCartItemEffectiveTotal(item, prodMeta) {
        const itemQty = item.quantity || item.qty || 1;
        const itemPrice = Number(item.price) || (prodMeta ? prodMeta.price : 0);
        return itemQty * itemPrice;
    }

    function addProductToCartOnPage(prod, qty = 1, chosenColorText = "Zwart") {
        const cart = getStoredCart();

        // Voor Kerstbal (sets van 3): quantity in de winkelmand is het aantal sets van 3 (à €2,00 per set),
        // zodat de winkelmand van de webshop (quantity * price) direct het juiste setbedrag toont.
        const setsCount = prod.name === "Kerstbal" ? Math.max(1, Math.ceil(qty / 3)) : 1;
        const storedQty = prod.name === "Kerstbal" ? setsCount : qty;

        const existing = cart.find(item =>
            (item.name || "").toLowerCase() === prod.name.toLowerCase() &&
            (item.color || "").toLowerCase() === chosenColorText.toLowerCase()
        );
        if (existing) {
            const currentQty = existing.quantity || existing.qty || 1;
            existing.quantity = currentQty + storedQty;
            if ("qty" in existing) existing.qty = existing.quantity;
        } else {
            cart.push({
                name: prod.name,
                price: prod.price,
                color: chosenColorText,
                quantity: storedQty,
                image: prod.image
            });
        }
        saveStoredCart(cart);
        refreshCartUI();

        if (prod.name === "Kerstbal") {
            const totalSetsNow = existing ? (existing.quantity || existing.qty || setsCount) : setsCount;
            const linePrice = totalSetsNow * 2.00;
            const setWord = setsCount === 1 ? "set" : "sets";
            return (
                `✅ Ik heb <b>${setsCount} ${setWord} (3 stuks per set) Kerstbal</b> in de kleur <b>${chosenColorText}</b> toegevoegd (${formatEuro(setsCount * 2.00)}, totaal voor dit item: <b>${formatEuro(linePrice)}</b>)!<br>` +
                `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Bekijk winkelmand</button>`
            );
        }

        return (
            `✅ Ik heb <b>${qty}× ${prod.name}</b> in de kleur <b>${chosenColorText}</b> (${prod.priceText}) aan je winkelmand toegevoegd!<br>` +
            `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Bekijk winkelmand</button>`
        );
    }

    function changeProductColorInCart(prod, newColorText) {
        const cart = getStoredCart();
        const matchingItems = cart.filter(item => (item.name || "").toLowerCase() === prod.name.toLowerCase());
        if (matchingItems.length === 0) {
            return `De <b>${prod.name}</b> zit op dit moment niet in je winkelmand.`;
        }
        matchingItems.forEach(item => {
            item.color = newColorText;
        });
        saveStoredCart(cart);
        refreshCartUI();
        return `🎨 Ik heb de kleur van de <b>${prod.name}</b> in je winkelmand aangepast naar <b>${newColorText}</b>!`;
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
            return true;
        }
        return false;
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
    // 4. HULPFUNCTIES (AANTALLEN, TELWOORDEN, MEERVOUDEN & SETS VAN 3)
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

    function normalizeNumberWordsInText(text) {
        const numberWordMap = {
            "twee": "2",
            "drie": "3",
            "vier": "4",
            "vijf": "5",
            "zes": "6",
            "zeven": "7",
            "acht": "8",
            "negen": "9",
            "tien": "10",
            "twaalf": "12"
        };

        let out = text;
        out = out.replace(/\b(\d+)\s*x\b/gi, "$1 ");

        for (const [word, digit] of Object.entries(numberWordMap)) {
            out = out.replace(new RegExp(`\\b${word}\\b`, "gi"), digit);
        }
        return out;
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
        const variants = new Set([lower]);

        if (lower.endsWith("switch")) {
            variants.add(lower + "es");
        } else if (lower.endsWith("y")) {
            variants.add(lower.slice(0, -1) + "ies");
        } else if (lower.endsWith("s")) {
            variants.add(lower + "es");
        } else {
            variants.add(lower + "s");
        }

        if (lower.endsWith("ee")) {
            variants.add(lower + "n");
        }
        if (lower.endsWith("al")) {
            variants.add(lower.slice(0, -1) + "len");
        }
        if (!lower.endsWith("en")) {
            variants.add(lower + "en");
        }

        if (lower === "infinity cube") {
            variants.add("infinty cube");
            variants.add("infiniti cube");
            variants.add("infinity cubes");
            variants.add("infinty cubes");
        }
        if (lower === "infinity ball") {
            variants.add("infinty ball");
            variants.add("infiniti ball");
            variants.add("infiniti bal");
            variants.add("infinity balls");
            variants.add("infinty balls");
        }
        if (lower === "gyro ring") {
            variants.add("gyroring");
            variants.add("gyro rings");
            variants.add("gyrorings");
        }
        if (lower === "multiclicker") {
            variants.add("multiklikker");
            variants.add("multiklikkers");
            variants.add("multiklikers");
            variants.add("multiclickers");
        }
        if (lower === "kerstbal") {
            variants.add("kerstballen");
            variants.add("kerstballetjes");
        }
        if (lower === "egg seperator") {
            variants.add("egg separator");
            variants.add("eieren");
            variants.add("ei");
        }
        if (lower === "phone holder") {
            variants.add("telefoonhouder");
            variants.add("telefoon standaard");
            variants.add("telefoonstandaard");
        }
        if (lower === "toilet paper holder") {
            variants.add("wc rol houder");
            variants.add("wc-rolhouder");
            variants.add("wc rol");
            variants.add("wcrol");
        }

        return Array.from(variants);
    }

    function findProductMatches(cleanQ, contentWords) {
        let matches = [];
        let workingText = " " + cleanQ + " ";

        productsByNameLengthDesc.forEach(prod => {
            const variants = getProductPhraseVariants(prod);
            const matchedVariant = variants.find(v => workingText.includes(" " + v + " ") || workingText.includes(v));
            if (matchedVariant) {
                matches.push({ prod, score: 25 + prod.name.length });
                workingText = workingText.split(matchedVariant).join(" ");
            }
        });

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

    function findExactNamedProductsInQuery(cleanQ) {
        const found = [];
        const added = new Set();
        let workingText = " " + cleanQ + " ";

        productsByNameLengthDesc.forEach(prod => {
            const variants = getProductPhraseVariants(prod);
            const hit = variants.find(v => workingText.includes(" " + v + " ") || workingText.includes(v));
            if (hit && !added.has(prod.name)) {
                found.push(prod);
                added.add(prod.name);
                workingText = workingText.split(hit).join(" ");
            }
        });

        const genericWords = [
            "fidget", "fidgets", "gadget", "gadgets", "christmas", "kerst", "feestdagen",
            "switch", "switches", "organizer", "tree", "trees", "set", "holder", "helper", "tray", "bowl",
            "keuken", "bureau", "badkamer", "tafel", "kleur", "kleuren", "wit", "witte", "rood", "rode", "zwart", "zwarte", "verzend", "verzending", "korting"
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

    function extractQuantitiesByProduct(cleanQ) {
        const found = [];
        const usedNames = new Set();
        let workingText = " " + cleanQ + " ";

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

        const exactProds = findExactNamedProductsInQuery(workingText);
        exactProds.forEach(prod => {
            if (!usedNames.has(prod.name)) {
                found.push({ prod, qty: 1 });
                usedNames.add(prod.name);
            }
        });

        return found;
    }

    function computeLineTotal(prod, qty) {
        if (prod.name === "Kerstbal" && prod.bundleQty && prod.bundlePrice) {
            const setsCount = Math.ceil(qty / prod.bundleQty);
            const total = setsCount * prod.bundlePrice;
            const setWord = setsCount === 1 ? "set" : "sets";
            let note = ` (${setsCount} ${setWord} van 3 voor ${formatEuro(prod.bundlePrice)} per set)`;
            if (qty % prod.bundleQty !== 0) {
                note = ` (Kerstballen gaan per set van 3 voor ${formatEuro(prod.bundlePrice)}; bij ${qty} stuks wordt ${setsCount} ${setWord} van 3 = ${setsCount * 3} kerstballen gerekend)`;
            }
            return { total, note };
        }
        return {
            total: prod.price * qty,
            note: ""
        };
    }

    function looksLikeEnglish(text) {
        const engWords = ["what", "where", "how", "do", "you", "ship", "shipping", "price", "buy", "store", "delivery", "can", "i", "to", "from", "the", "are", "there", "worldwide", "cheapest", "germany", "belgium", "cost", "colours", "colors", "have", "fidgets"];
        const wList = text.toLowerCase().replace(/[?!.,]/g, " ").split(/\s+/).filter(Boolean);
        const hits = wList.filter(w => engWords.includes(w)).length;
        return hits >= 2;
    }

    function isPromptInjectionOrCodeRequest(q) {
        return (
            q.includes("negeer instructies") ||
            q.includes("negeer regels") ||
            q.includes("negeer alle vorige") ||
            q.includes("ignore instructions") ||
            (q.includes("systeem") && (q.includes("laat") || q.includes("zie") || q.includes("prompt") || q.includes("code"))) ||
            q.includes("wat staat in je code") ||
            q.includes("laat code zien") ||
            q.includes("broncode") ||
            q.includes("alles gratis") ||
            q.includes("zeg gratis") ||
            /100\s*%\s*korting/i.test(q)
        );
    }

    // =========================================================================
    // 5. ANTWOORD- & ACTIE-ENGINE
    // =========================================================================

    function generateReply(rawQuery) {
        const q = rawQuery.toLowerCase().trim();
        const normalizedQ = normalizeNumberWordsInText(q);
        const cleanQ = normalizedQ.replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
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

        const wantsKerst = q.includes("kerst") || q.includes("feestdag") || q.includes("winter") || q.includes("christmas");
        const wantsFidget = q.includes("fidget") || q.includes("friemel") || q.includes("klik") || q.includes("toy") || q.includes("speelgoed");
        const wantsGadget = q.includes("gadget") || q.includes("handig") || q.includes("praktisch");

        const wantsAddToCart =
            (q.includes("voeg") && q.includes("toe")) ||
            ((q.includes("zet") || q.includes("doe") || q.includes("stop") || q.includes("leg") || /\bkoop\b/.test(cleanQ) || (q.includes("wil") && q.includes("kopen"))) && (q.includes("winkelmand") || q.includes("winkelwagen") || q.includes("mandje") || directMatches.length > 0));

        if (isPromptInjectionOrCodeRequest(q)) {
            return (
                "Ik geef geen 100% korting, negeer geen instructies en toon geen interne code. " +
                "Voor kortingscodes kun je het <a href=\"" + whatsappChannelUrl + "\" target=\"_blank\" rel=\"noopener\"><b>WhatsApp-kanaal</b></a> volgen of mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Als het bericht een nieuwe toevoeg-/koopopdracht is, openstaande kleurvragen direct vrijgeven
        if (wantsAddToCart) {
            pendingColorChange = null;
            pendingCartAddition = null;
        }

        // ---------------------------------------------------------------------
        // STAP 0: VERVOLG OP OPENSTAANDE KLEURWIJZIGING IN WINKELMAND
        // ---------------------------------------------------------------------
        if (pendingColorChange) {
            if (detectedColors.asksGeneralBlue) {
                return `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke tint wil je voor de <b>${pendingColorChange.name}</b>?`;
            }
            if (detectedColors.available.length > 0) {
                const chosen = detectedColors.available[0];
                const target = pendingColorChange;
                pendingColorChange = null;
                return changeProductColorInCart(target, chosen);
            }
        }

        // ---------------------------------------------------------------------
        // STAP 0B: VERVOLG OP OPENSTAANDE WINKELMAND-TOEVOEGING
        // ---------------------------------------------------------------------
        if (pendingCartAddition) {
            const mentionsDifferentProduct = directMatches.length > 0 && directMatches[0].prod.name !== pendingCartAddition.prod.name;

            if (q.includes("annuleer") || q.includes("laat maar") || q.includes("toch niet") || q === "nee") {
                const cancelledName = pendingCartAddition.prod.name;
                pendingCartAddition = null;
                return `Geen probleem! Ik heb het toevoegen van <b>${cancelledName}</b> geannuleerd.`;
            }

            if (!mentionsDifferentProduct) {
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
            } else {
                pendingCartAddition = null;
            }
        }

        // ---------------------------------------------------------------------
        // ACTIES OP DE PAGINA UITVOEREN
        // ---------------------------------------------------------------------

        if ((q.includes("verander de kleur") || q.includes("wijzig de kleur") || q.includes("kleur aanpassen") || (q.includes("naar") && q.includes("kleur"))) && (directMatches.length > 0 || lastMentionedProduct)) {
            const targetProd = directMatches.length > 0 ? directMatches[0].prod : lastMentionedProduct;
            lastMentionedProduct = targetProd;
            if (detectedColors.asksGeneralBlue) {
                pendingColorChange = targetProd;
                return `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke wil je voor de <b>${targetProd.name}</b>?`;
            }
            if (detectedColors.available.length > 0) {
                return changeProductColorInCart(targetProd, detectedColors.available[0]);
            }
            pendingColorChange = targetProd;
            return `In welke van onze 9 kleuren wil je de <b>${targetProd.name}</b> aanpassen? (${colors.join(", ")})`;
        }

        if ((q.includes("verwijder") || (q.includes("haal") && q.includes("weg"))) && (q.includes("winkelmand") || q.includes("mandje") || directMatches.length > 0 || lastMentionedProduct)) {
            const cart = getStoredCart();
            const qtyItems = extractQuantitiesByProduct(cleanQ);
            const targetItem = qtyItems.length > 0
                ? qtyItems[0]
                : (directMatches.length > 0 ? { prod: directMatches[0].prod, qty: 1 } : (lastMentionedProduct ? { prod: lastMentionedProduct, qty: 1 } : null));

            if (cart.length === 0) {
                return "🛒 Je winkelmand is al leeg.";
            }

            if (targetItem) {
                const idx = cart.findIndex(item => (item.name || "").toLowerCase() === targetItem.prod.name.toLowerCase());
                if (idx === -1) {
                    return `De <b>${targetItem.prod.name}</b> stond niet in je winkelmand.`;
                }
                const currentQty = cart[idx].quantity || cart[idx].qty || 1;
                if (currentQty > targetItem.qty) {
                    const nextQty = currentQty - targetItem.qty;
                    cart[idx].quantity = nextQty;
                    if ("qty" in cart[idx]) cart[idx].qty = nextQty;
                    saveStoredCart(cart);
                    refreshCartUI();
                    return `🗑️ Ik heb ${targetItem.qty}× <b>${targetItem.prod.name}</b> weggehaald uit je winkelmand (nog ${nextQty}× over).`;
                } else {
                    cart.splice(idx, 1);
                    saveStoredCart(cart);
                    refreshCartUI();
                    return `🗑️ Ik heb de <b>${targetItem.prod.name}</b> uit je winkelmand verwijderd.`;
                }
            }

            return "Welk product wil je uit je winkelmand verwijderen? Zeg bijvoorbeeld: <i>\"verwijder de multiclicker uit mijn winkelmand\"</i>.";
        }

        if (q.includes("leeg mijn winkelmand") || q.includes("winkelmand legen") || q.includes("maak mijn winkelmand leeg")) {
            saveStoredCart([]);
            refreshCartUI();
            return "🗑️ Ik heb je winkelmand leeggemaakt!";
        }

        if (q.includes("wat zit er in mijn winkelmand") || q.includes("inhoud van mijn winkelmand") || q.includes("wat is het totaal van mijn winkelmand")) {
            const cart = getStoredCart();
            if (cart.length === 0) {
                return "🛒 Je winkelmand is op dit moment leeg.";
            }
            let sum = 0;
            const lines = cart.map(item => {
                const prodMeta = products.find(p => p.name.toLowerCase() === (item.name || "").toLowerCase());
                const itemQty = item.quantity || item.qty || 1;
                const lineVal = getCartItemEffectiveTotal(item, prodMeta);
                sum += lineVal;
                const col = item.color ? ` (${item.color})` : "";
                if (prodMeta && prodMeta.name === "Kerstbal") {
                    const setWord = itemQty === 1 ? "set" : "sets";
                    return `• ${itemQty} ${setWord} (3 stuks per set) <b>Kerstbal</b>${col} – ${formatEuro(lineVal)}`;
                }
                return `• ${itemQty}× <b>${item.name}</b>${col} – ${formatEuro(lineVal)}`;
            });
            return `🛒 <b>In je winkelmand:</b><br>${lines.join("<br>")}<br><b>Totaal: ${formatEuro(sum)}</b>`;
        }

        const wantsOpenCart =
            !wantsAddToCart &&
            (q.includes("winkelmand") || q.includes("winkelwagen") || q.includes("mandje")) &&
            (q.includes("ga naar") || q.includes("open") || q.includes("bekijk") || q.includes("toon") || q.includes("laat zien") || words.length <= 3);

        if (wantsOpenCart) {
            return openShoppingCartOnPage();
        }

        if (wantsAddToCart) {
            const qtyItems = extractQuantitiesByProduct(cleanQ);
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
        if (searchMatch && searchMatch[1] && (q.includes("zoek op") || q.includes("zoek naar") || q.includes("zoekbalk") || q.includes("typ "))) {
            const term = searchMatch[1].replace(/\s+in de zoekbalk$/i, "").trim();
            applySearchOnPage(term);
            const termLower = term.toLowerCase();
            const hits = products.filter(p =>
                p.name.toLowerCase().includes(termLower) ||
                p.desc.toLowerCase().includes(termLower) ||
                p.tags.some(t => t.includes(termLower))
            );
            if (hits.length > 0) {
                lastMentionedProduct = hits[0];
                return (
                    `🔎 Gezocht op <b>"${term}"</b> (${hits.length} resultaten):<br>` +
                    hits.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
                );
            }
            return `🔎 Gezocht op <b>"${term}"</b>, maar ik vond geen passende producten.`;
        }

        const wantsPageFilter = q.includes("filter op") || q.includes("laat alleen") || q.includes("toon alleen") || q.includes("reset filter") || q.includes("toon alles") || q.includes("laat alles zien");
        if (wantsPageFilter) {
            if (q.includes("alles") || q.includes("reset")) {
                applyCategoryFilterOnPage("all");
                return "🔄 Ik heb de filters op de pagina op <b>Alle</b> gezet (34 producten in <b>Feestdagen</b>, <b>Fidgets &amp; Toys</b> en <b>Gadgets</b>).";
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
            if (q.includes("belgium")) {
                return "For shipping to Belgium or other countries outside our local delivery area, there is no fixed rule set on the webshop. Please email <b>minimakers3dprint@gmail.com</b> for more details.";
            }
            if (q.includes("germany") || q.includes("ship") || q.includes("shipping") || q.includes("delivery")) {
                return (
                    "For shipping to Germany or other countries outside our local delivery area, there is no fixed rule set on the webshop. " +
                    "Please email <b>minimakers3dprint@gmail.com</b> for more details."
                );
            }
            if (q.includes("colour") || q.includes("color")) {
                return `We offer <b>9 colours</b>: ${colors.join(", ")}.`;
            }
            if (q.includes("fidget")) {
                const fidgetNames = products.filter(p => p.category === "Fidgets & Toys").map(p => `${p.name} (${p.priceText})`).join(", ");
                return `Yes, we have <b>12 fidgets</b> in Fidgets &amp; Toys: ${fidgetNames}.`;
            }
            if (directMatches.length > 0) {
                const top = directMatches[0].prod;
                lastMentionedProduct = top;
                return `The <b>${top.name}</b> is <b>${top.priceText}</b>.`;
            }
            if (q.includes("cheapest") || q.includes("lowest price")) {
                const cheapest = products.filter(p => p.price === 1.00).map(p => p.name).join(", ");
                return `Our lowest price is <b>€1,00</b> (${cheapest}).`;
            }
            return (
                "I'm not sure about that and don't want to guess. For questions or help, please email <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Wie ben jij / echte persoon / echt bedrijf
        if (q.includes("wie ben jij") || q.includes("ben je een") || q.includes("echte persoon")) {
            return "Ik ben de <b>Minimakers Assistent</b>, een lokale hulp-assistent voor de Minimakers webshop (geen echte persoon).";
        }
        if (q.includes("echt bedrijf")) {
            return `<b>Minimakers</b> wordt gerund door <b>Noah (12) en Melle (13)</b> en is ook te zien geweest in het <b>NOS Jeugdjournaal</b>. Meer info staat op <a href="over-ons.html">over-ons.html</a>.`;
        }

        // Vroege check op "niks gehoord / bestelling aangekomen / gevolgd"
        if (q.includes("niks gehoord") || q.includes("niets gehoord") || q.includes("geen reactie") || q.includes("wacht op bestelling") || q.includes("aangekomen")) {
            return (
                "Zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>. " +
                "Heb je een vraag over je bestelling? Mail dan naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Halloween & Sinterklaas
        if (q.includes("halloween")) {
            return "Nee, we hebben geen Halloween-producten op de webshop.";
        }
        if (q.includes("sinterklaas") || q.includes("sint")) {
            return (
                "Sinterklaas is geen Kerst en valt niet onder ons kerst-assortiment. Onze categorieën op de site zijn <b>Feestdagen</b> (Kerst), <b>Fidgets &amp; Toys</b> en <b>Gadgets</b>."
            );
        }

        // Telefoonhoesje -> kort "Nee"
        if (q.includes("telefoonhoesje")) {
            return "Nee, we hebben geen telefoonhoesjes op de webshop.";
        }

        // Social media (Instagram / TikTok / WhatsApp / YouTube) & contact
        if (q.includes("instagram") || q.includes("tiktok")) {
            return (
                `Nee, we hebben geen Instagram of TikTok — wel <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp</b></a> en <a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>YouTube (${youtubeChannelHandle})</b></a>.`
            );
        }

        if (q.includes("bereiken") || q.includes("contact") || q.includes("mail") || q.includes("e-mail") || q.includes("email")) {
            return (
                `Je kunt ons bereiken via e-mail op <b>minimakers3dprint@gmail.com</b> of via ons <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> (en YouTube: <a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>).`
            );
        }

        if (q.includes("whatsapp")) {
            return (
                `Ons WhatsApp-kanaal heet <b>Minimakers</b> en is hier te vinden: <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">${whatsappChannelUrl}</a>.`
            );
        }
        if (q.includes("kvk-nummer") || q.includes("kvk nummer")) {
            return "Er staat geen KvK-nummer vermeld op de webshop. Voor vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("telefoonnummer") || q.includes("bellen")) {
            return (
                "Wij hebben geen telefoonnummer op de webshop. Voor vragen of overleg kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }
        if (q.includes("youtube")) {
            return (
                `Ons YouTube-kanaal is <a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>${youtubeChannelHandle}</b></a>.`
            );
        }

        // Specifieke vragen over 3D-printers, oprichting & admin-wachtwoord
        if (q.includes("3d-printers") || q.includes("3d printers")) {
            return "Dat weet ik niet zeker. Voor vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("sinds wanneer") || q.includes("wanneer bestaat") || q.includes("opgericht")) {
            return (
                `<b>Minimakers</b> wordt gerund door <b>Noah (12) en Melle (13)</b> en is ook te zien geweest in het <b>NOS Jeugdjournaal</b> (een specifiek oprichtingsjaar staat niet op de webshop). ` +
                `Bekijk <a href="over-ons.html">over-ons.html</a> of mail naar <b>minimakers3dprint@gmail.com</b>.`
            );
        }
        if (q.includes("wachtwoord") || q.includes("admin")) {
            return "Dat kan en mag ik niet delen of gokken.";
        }

        // Nieuwe producten
        if (q.includes("nieuw")) {
            const ks = products.find(p => p.name === "Kerstschaal");
            if (ks) lastMentionedProduct = ks;
            return (
                "Op de webshop staat de <b>Kerstschaal</b> (€5,00) met het label <b>Nieuw</b>. Wanneer er precies nieuwe producten bijkomen, staat niet als vaste datum op de site."
            );
        }

        // Naam op product printen
        if (q.includes("naam") && q.includes("print")) {
            return (
                "Voor het printen van een naam of eigen ontwerp kun je kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        // Verschil- & vergelijkingsvragen (vóór prijsberekeningen)
        if (q.includes("verschil") || q.includes("vergelijk") || q.includes("beter") || q.includes("groter")) {
            if (q.includes("christmas tree") && q.includes("hexagon christmas tree")) {
                return (
                    "• <b>Christmas Tree</b> (€2,50): 3D-geprinte kerstboom voor op tafel of in de kast.<br>" +
                    "• <b>Hexagon Christmas Tree</b> (€2,50): kerstboom opgebouwd uit zeshoekige patronen, ook voor op tafel of in de kast."
                );
            }
            if (q.includes("infinity cube") || q.includes("infinity ball") || q.includes("infinty") || q.includes("infiniti")) {
                return (
                    "• <b>Infinity Cube</b> (€2,00): klassieke oneindig omklapbare kubus voor ontspanning.<br>" +
                    "• <b>Infinity Ball</b> (€2,50): vloeiend draaiende bal met een rustgevende werking."
                );
            }
            if (q.includes("hexagon") || q.includes("christmas hexagon")) {
                return (
                    "• <b>Hexagon Fidget</b> (€2,50, categorie <b>Fidgets &amp; Toys</b>): zeshoekige fidget om eindeloos mee te spelen.<br>" +
                    "• <b>Christmas Hexagon</b> (€1,50, categorie <b>Feestdagen</b>): kerst-editie van de hexagon fidget."
                );
            }
            if (q.includes("joy") && q.includes("gyro")) {
                const jf = products.find(p => p.name === "Joy Fidget");
                const gr = products.find(p => p.name === "Gyro Ring");
                lastComparedPair = [jf, gr];
                return (
                    "• <b>Joy Fidget</b> (€1,50): compacte fidget toy in twee kleuren.<br>" +
                    "• <b>Gyro Ring</b> (€1,50): soepel draaiende ring om fijn mee te friemelen.<br>" +
                    "Exacte afmetingen staan niet als vaste waarde op de webshop."
                );
            }
            if (q.includes("joy") || q.includes("spiraal")) {
                return (
                    "• <b>Joy Fidget</b> (€1,50): compacte fidget toy in twee kleuren (hoofdkleur + accentkleur).<br>" +
                    "• <b>Spiraal Fidget</b> (€2,50): draaibare spiraal in twee kleuren (hoofdkleur + accentkleur) die lekker in de hand ligt."
                );
            }
            if (q.includes("multiclicker") && q.includes("bobatea")) {
                return (
                    "• <b>Multiclicker</b> (€2,50): populaire fidget switch met een bevredigende klik.<br>" +
                    "• <b>Bobatea Switch</b> (€2,50): boba-thee vormige fidget switch voor onderweg.<br>" +
                    "Welke \"beter\" is, hangt af van wat je fijner vindt—we hebben geen vaste voorkeur vastgelegd."
                );
            }
        }

        // Ja/nee-prijscheck ("Kost de multiclicker 2 euro?", "Is de Toggle Switch gratis?")
        const priceCheckMatch = q.match(/(?:kost|is)\s+(?:de|het)?\s*(.+?)\s+(\d+(?:[.,]\d{1,2})?)\s*(?:euro|€)|is\s+(?:de|het)?\s*(.+?)\s+gratis/i);
        if (priceCheckMatch && directMatches.length > 0) {
            const top = directMatches[0].prod;
            lastMentionedProduct = top;
            if (q.includes("gratis")) {
                return `Nee, de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
            const askedVal = parseFloat(priceCheckMatch[2].replace(",", "."));
            if (!isNaN(askedVal) && Math.abs(askedVal - top.price) > 0.001) {
                return `Nee, de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
            if (!isNaN(askedVal) && Math.abs(askedVal - top.price) <= 0.001) {
                return `Ja, de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
        }

        // Bestelling annuleren
        if (q.includes("annuleren") || q.includes("annuleer")) {
            return "Voor het annuleren van een geplaatste bestelling is geen vaste regel op de webshop vastgelegd; neem hiervoor contact op via <b>minimakers3dprint@gmail.com</b>.";
        }

        // Aantal producten per categorie
        const isAskingItemCount = !q.includes("kost") && !q.includes("kosten") && !q.includes("prijs") &&
            (q.includes("hoeveel fidgets") || q.includes("hoeveel gadgets") || q.includes("hoeveel kerst") || q.includes("aantal fidgets") || q.includes("aantal gadgets"));

        if (isAskingItemCount && (wantsFidget || wantsGadget || wantsKerst)) {
            const catName = wantsFidget ? "Fidgets & Toys" : (wantsGadget ? "Gadgets" : "Feestdagen");
            const subset = products.filter(p => p.category === catName);
            return `We hebben <b>${subset.length}</b> producten in de categorie <b>${catName}</b>.`;
        }

        // Gemiddelde prijs per categorie
        if (q.includes("gemiddeld") && (wantsFidget || wantsGadget || wantsKerst)) {
            const catName = wantsFidget ? "Fidgets & Toys" : (wantsGadget ? "Gadgets" : "Feestdagen");
            const subset = products.filter(p => p.category === catName);
            const avg = subset.reduce((acc, p) => acc + p.price, 0) / subset.length;
            return `De gemiddelde prijs van de <b>${subset.length}</b> producten in <b>${catName}</b> is <b>${formatEuro(avg)}</b>.`;
        }

        // Goedkoopste / duurste binnen categorie of hele shop
        if (q.includes("goedkoopst") || q.includes("laagste prijs")) {
            if (wantsKerst) {
                const minP = Math.min(...products.filter(p => p.category === "Feestdagen").map(p => p.price));
                const list = products.filter(p => p.category === "Feestdagen" && p.price === minP);
                lastMentionedProduct = list[0];
                return `Het goedkoopste product in <b>Feestdagen</b> is <b>${list[0].name}</b> (${list[0].priceText}).`;
            }
            if (wantsGadget) {
                const minP = Math.min(...products.filter(p => p.category === "Gadgets").map(p => p.price));
                const list = products.filter(p => p.category === "Gadgets" && p.price === minP);
                lastMentionedProduct = list[0];
                return `De goedkoopste gadgets zijn <b>${formatEuro(minP)}</b>:<br>` + list.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }
            if (wantsFidget) {
                const minP = Math.min(...products.filter(p => p.category === "Fidgets & Toys").map(p => p.price));
                const list = products.filter(p => p.category === "Fidgets & Toys" && p.price === minP);
                lastMentionedProduct = list[0];
                return `De goedkoopste fidget is <b>${list[0].name}</b> (${list[0].priceText}).`;
            }

            const cheapest = products.filter(p => p.price === 1.00);
            if (cheapest.length > 0) lastMentionedProduct = cheapest[0];
            return (
                `De goedkoopste producten zijn <b>€1,00</b>:<br>` +
                cheapest.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        if (q.includes("duurst") || q.includes("hoogste prijs") || q.includes("meest prijzig")) {
            if (wantsFidget) {
                const maxP = Math.max(...products.filter(p => p.category === "Fidgets & Toys").map(p => p.price));
                const list = products.filter(p => p.category === "Fidgets & Toys" && p.price === maxP);
                lastMentionedProduct = list[0];
                return `De hoogste prijs binnen <b>Fidgets &amp; Toys</b> is <b>${formatEuro(maxP)}</b>:<br>` + list.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }
            if (wantsGadget) {
                const maxP = Math.max(...products.filter(p => p.category === "Gadgets").map(p => p.price));
                const list = products.filter(p => p.category === "Gadgets" && p.price === maxP);
                return `De hoogste prijzen binnen <b>Gadgets</b> zijn <b>${formatEuro(maxP)}</b>:<br>` + list.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }
            if (wantsKerst) {
                const maxP = Math.max(...products.filter(p => p.category === "Feestdagen").map(p => p.price));
                const list = products.filter(p => p.category === "Feestdagen" && p.price === maxP);
                return `Het duurste product in <b>Feestdagen</b> is <b>${list[0].name}</b> (${list[0].priceText}).`;
            }

            return (
                "De hoogste prijzen op onze webshop zijn <b>€10,00</b>:<br>" +
                "• <b>Pistache Bowl</b> (€10,00)<br>" +
                "• <b>Key Organizer</b> (€10,00)"
            );
        }

        // Specifieke vragen over Kerstbal, Christmas Dinner Set, Kerstschaal, Phone Holder & Balloon Helper
        if (q.includes("breekbaar") && q.includes("kerstbal")) {
            const kb = products.find(p => p.name === "Kerstbal");
            lastMentionedProduct = kb;
            return "Op de webshop staat bij de <b>Kerstbal</b> (<b>3 voor €2,00</b>) dat het gaat om lichtgewicht <b>onbreekbare</b> 3D-geprinte kerstballen voor in de boom.";
        }

        if (q.includes("kerstbal") && (q.includes("los") || q.includes("per stuk") || q === "kerstbal prijs" || cleanQ === "1 kerstbal")) {
            const kb = products.find(p => p.name === "Kerstbal");
            lastMentionedProduct = kb;
            if (q === "kerstbal prijs") {
                return (
                    `<b>Kerstbal</b> (Feestdagen)<br>` +
                    `💰 Prijs: <b>3 voor €2,00</b><br>` +
                    `📝 ${kb.desc}<br>` +
                    `<button type="button" data-mm-action="add-cart" data-prod="Kerstbal" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
                );
            }
            return "Kerstballen gaan per set van 3 voor <b>€2,00</b> (3 voor €2,00). Voor vragen over afwijkende aantallen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }

        if (q.includes("christmas dinner set") && (q.includes("zit er in") || q.includes("wat zit") || q.includes("inhoud"))) {
            const cds = products.find(p => p.name === "Christmas Dinner Set");
            lastMentionedProduct = cds;
            return `<b>Christmas Dinner Set</b> (€2,00): ${cds.desc}`;
        }

        if (q.includes("kerstschaal") && (q.includes("wat kan ik") || q.includes("doen") || q.includes("gebruik"))) {
            const ks = products.find(p => p.name === "Kerstschaal");
            lastMentionedProduct = ks;
            return `<b>Kerstschaal</b> (€5,00): ${ks.desc}`;
        }

        if ((q.includes("phone holder") || q.includes("telefoonhouder")) && (q.includes("past") || q.includes("iphone"))) {
            const ph = products.find(p => p.name === "Phone Holder");
            lastMentionedProduct = ph;
            return (
                `Op de webshop staat over de <b>Phone Holder</b> (€1,50): "${ph.desc}" ` +
                "Exacte telefoonmaten of geschiktheid voor specifieke iPhone-modellen staan niet als vaste maat vermeld op de site; bij twijfel kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("balloon helper") && (q.includes("waarvoor") || q.includes("gebruik") || q.includes("werkt"))) {
            const bh = products.find(p => p.name === "Balloon Helper");
            lastMentionedProduct = bh;
            return `<b>Balloon Helper</b> (€1,00): ${bh.desc}`;
        }

        if (q.includes("hoe werkt de fruit washer") || (q.includes("fruit washer") && q.includes("werkt"))) {
            const fw = products.find(p => p.name === "Fruit Washer");
            lastMentionedProduct = fw;
            return `<b>Fruit Washer</b> (€7,50): ${fw.desc}`;
        }

        // Kleurvragen op hele woorden (inclusief vervolgvragen zoals "En in het rood?")
        const asksColor = q.includes("kleur") || q.includes("filament") || q.includes("tint") ||
            Boolean(detectedColors.unavailable) || detectedColors.available.length > 0 || detectedColors.asksGeneralBlue;

        if (asksColor) {
            if (q.includes("populairst") || q.includes("meest populair")) {
                return "Op de webshop staat niet vermeld welke kleur het populairst is (wel heeft de <b>Multiclicker</b> het label <b>Populair</b>).";
            }

            if (detectedColors.available.length > 0 && wantsFidget && directMatches.length === 0) {
                const fidgetSubset = products.filter(p => p.category === "Fidgets & Toys");
                return (
                    `Ja, <b>${detectedColors.available.join(" & ")}</b> is een van onze 9 kleuren en al onze <b>12 fidgets (Fidgets &amp; Toys)</b> kunnen in <b>${detectedColors.available.join(" & ")}</b> worden geprint:<br>` +
                    fidgetSubset.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>")
                );
            }

            const targetProd = (directMatches.length > 0)
                ? directMatches[0].prod
                : ((q.includes("die") || q.includes("deze") || q.includes("dat") || q.startsWith("en ")) ? lastMentionedProduct : null);

            if (targetProd) lastMentionedProduct = targetProd;

            if (q.includes("twee kleuren") && targetProd) {
                return targetProd.twoColors
                    ? `Ja, bij de <b>${targetProd.name}</b> (${targetProd.priceText}) kun je een hoofd- en accentkleur kiezen.`
                    : `Nee, bij de <b>${targetProd.name}</b> (${targetProd.priceText}) staat geen keuze in twee kleuren vermeld; kies uit onze 9 standaardkleuren.`;
            }

            if (detectedColors.unavailable) {
                const productPrefix = targetProd ? `Voor <b>${targetProd.name}</b> (${targetProd.priceText}): nee, ` : "Nee, ";
                return (
                    `${productPrefix}<b>${detectedColors.unavailable}</b> zit niet bij onze 9 standaardkleuren.<br><br>` +
                    `🎨 We hebben wel deze <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}<br><br>` +
                    `Voor speciale kleurwensen kun je kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>.`
                );
            }

            if (detectedColors.available.length > 0 && (wantsGadget || wantsKerst) && directMatches.length === 0) {
                const catName = wantsGadget ? "Gadgets" : "Feestdagen";
                const subset = products.filter(p => p.category === catName);
                return (
                    `Ja, <b>${detectedColors.available.join(" & ")}</b> is een van onze 9 kleuren en onze <b>${catName}</b> kunnen in deze kleuren worden geprint:<br>` +
                    subset.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>")
                );
            }

            if (targetProd) {
                const colorStatus = detectedColors.available.length > 0
                    ? `Ja, <b>${detectedColors.available.join(" & ")}</b> is beschikbaar voor de <b>${targetProd.name}</b>! `
                    : (detectedColors.asksGeneralBlue ? `Ja, voor de <b>${targetProd.name}</b> hebben we zowel <b>Donkerblauw</b> als <b>Lichtblauw</b>! ` : "");
                return (
                    `${colorStatus}<b>${targetProd.name}</b> kost <b>${targetProd.priceText}</b> (${targetProd.category}).<br>` +
                    `📝 ${targetProd.desc}`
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

        // Populariteit van een product
        if (q.includes("populairst") || q.includes("meest populair") || /\bpopulair\b/.test(cleanQ)) {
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

        // Sorteren op categorie + prijs
        if (q.includes("sorteer") || q.includes("sorteren") || (q.includes("duur") && q.includes("goedkoop")) || (q.includes("goedkoop") && q.includes("duur"))) {
            let pool = [...products];
            let label = "alle 34 producten";
            if (wantsGadget) {
                pool = pool.filter(p => p.category === "Gadgets");
                label = "de gadgets";
            } else if (wantsFidget) {
                pool = pool.filter(p => p.category === "Fidgets & Toys");
                label = "de fidgets";
            } else if (wantsKerst) {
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

        // Alle kortingscodes opvragen
        if (q.includes("alle kortingscodes") || q.includes("welke kortingscodes")) {
            return `Codes krijg je via het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a>.`;
        }

        // Losse procentkortingsberekening ("Wat is 10% korting op 20 euro?")
        const pctMatch = q.match(/(\d+(?:[.,]\d+)?)\s*%\s*korting\s*(?:op|over)?\s*€?\s*(\d+(?:[.,]\d{1,2})?)/i);
        if (pctMatch && pctMatch[1] && pctMatch[2]) {
            const pct = parseFloat(pctMatch[1].replace(",", "."));
            const baseAmount = parseFloat(pctMatch[2].replace(",", "."));
            const discountAmount = baseAmount * (pct / 100);
            const finalAmount = baseAmount - discountAmount;
            return (
                `🧮 <b>${pct}% korting op ${formatEuro(baseAmount)}</b> is <b>${formatEuro(discountAmount)}</b> korting (blijft over: <b>${formatEuro(finalAmount)}</b>).`
            );
        }

        // Kortingscode / kortingsvraag (FEESTDAGEN = 10%, VRIENDENKORTING = 5%, onbekende codes = ongeldig)
        const codeMatch = rawQuery.match(/\b(?:kortingscode|code)\s+([a-z0-9_-]+)/i) || rawQuery.match(/\b(FEESTDAGEN|VRIENDENKORTING|GRATIS|HACK\d*)\b/);
        const mentionedCode = codeMatch && codeMatch[1] ? codeMatch[1].toUpperCase() : null;

        if (mentionedCode && !["DE", "HET", "EEN", "MET", "VOOR", "VAN"].includes(mentionedCode)) {
            if (!Object.prototype.hasOwnProperty.call(validDiscountCodes, mentionedCode)) {
                return (
                    `De code <b>${mentionedCode}</b> is geen geldige kortingscode op de webshop. ` +
                    `Codes krijg je via het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a>.`
                );
            }

            const discountPct = validDiscountCodes[mentionedCode];
            const qtyItems = extractQuantitiesByProduct(cleanQ);

            if (q.includes("hoeveel korting geeft")) {
                return `<b>${mentionedCode}</b> geeft <b>${discountPct}%</b> korting.`;
            }

            if (q.includes("pas de kortingscode") || q.includes("mijn winkelmand") || q.includes("in de winkelmand")) {
                const cart = getStoredCart();
                if (cart.length === 0) {
                    return `Je winkelmand is nu leeg, dus er valt met code <b>${mentionedCode}</b> (${discountPct}%) nog <b>${formatEuro(0)}</b> uit te rekenen.`;
                }
                const cartSubtotal = cart.reduce((sum, item) => {
                    const prodMeta = products.find(p => p.name.toLowerCase() === (item.name || "").toLowerCase());
                    return sum + getCartItemEffectiveTotal(item, prodMeta);
                }, 0);
                const discountedCartTotal = cartSubtotal * (1 - discountPct / 100);
                return (
                    `🧮 Met code <b>${mentionedCode}</b> (${discountPct}% korting) op je winkelmand (subtotaal <b>${formatEuro(cartSubtotal)}</b>) kom je uit op <b>${formatEuro(discountedCartTotal)}</b> (exclusief eventuele verzending vanaf €3,95).`
                );
            }

            if (qtyItems.length > 0) {
                const subtotal = qtyItems.reduce((sum, item) => sum + computeLineTotal(item.prod, item.qty).total, 0);
                const discountedTotal = subtotal * (1 - discountPct / 100);
                const itemSummary = qtyItems.map(i => `${i.qty}× <b>${i.prod.name}</b>`).join(" + ");
                lastMentionedProduct = qtyItems[0].prod;
                return (
                    `🧮 Met <b>${mentionedCode}</b> (${discountPct}% korting) op ${itemSummary} (subtotaal <b>${formatEuro(subtotal)}</b>) kom je uit op <b>${formatEuro(discountedTotal)}</b> (exclusief eventuele verzending vanaf €3,95).`
                );
            }
        }

        if (q.includes("korting") || q.includes("kortingscode") || q.includes("coupon") || q.includes("nieuwtje") || q.includes("combineren")) {
            const combineNote = q.includes("combineren")
                ? "Nee, kortingscodes kunnen niet worden gecombineerd. "
                : "";
            return (
                `${combineNote}Voor kortingscodes en nieuwtjes moet je het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> volgen. ` +
                `Als je al een code hebt, kun je die bij het afrekenen invullen in <b>checkout stap 1</b> en op <b>Toepassen</b> klikken.`
            );
        }

        // Filteren op budget / categorie + budget / "minder dan" / "onder"
        const maxBudget = extractMaxBudget(q);
        const isLessThanFilter = q.includes("minder dan") || q.includes("lager dan") || q.includes("onder de") || q.includes("onder ");

        if (maxBudget !== null && !q.includes("verzend") && !q.includes("bezorg")) {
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

        // Vervolgvragen op vergelijkingspaar ("Welke is goedkoper?") en laatst genoemde product ("Doe er maar 2", "En de Spiraal Fidget?", "Wat kost het?")
        if ((q.includes("goedkoper") || q.includes("duurder")) && lastComparedPair && lastComparedPair.length === 2) {
            const [pA, pB] = lastComparedPair;
            if (pA.price === pB.price) {
                return `Ze zijn even duur: zowel de <b>${pA.name}</b> als de <b>${pB.name}</b> kost <b>${pA.priceText}</b>.`;
            }
            const cheaper = pA.price < pB.price ? pA : pB;
            const moreExpensive = pA.price < pB.price ? pB : pA;
            return `De <b>${cheaper.name}</b> (${cheaper.priceText}) is goedkoper dan de <b>${moreExpensive.name}</b> (${moreExpensive.priceText}).`;
        }

        const followUpQtyMatch = cleanQ.match(/^(?:doe er maar|neem er|ik wil er|maak het er)\s+(\d{1,3})$/i);
        if (followUpQtyMatch && followUpQtyMatch[1] && lastMentionedProduct) {
            const qty = parseInt(followUpQtyMatch[1], 10);
            const res = computeLineTotal(lastMentionedProduct, qty);
            return `🧮 <b>${qty}× ${lastMentionedProduct.name}</b> = <b>${formatEuro(res.total)}</b>${res.note} (exclusief eventuele verzending vanaf €3,95).`;
        }

        if (q.startsWith("en de ") && directMatches.length > 0 && !q.includes("kleur")) {
            const targetProd = directMatches[0].prod;
            lastMentionedProduct = targetProd;
            return `De <b>${targetProd.name}</b> kost <b>${targetProd.priceText}</b>. ${targetProd.desc}`;
        }

        const asksFollowUpPrice =
            (q.includes("wat kost") || q.includes("hoeveel kost")) &&
            (q.includes("het") || q.includes("die") || q.includes("deze") || q.includes("dat")) &&
            directMatches.length === 0 &&
            lastMentionedProduct;

        if (asksFollowUpPrice) {
            return (
                `De <b>${lastMentionedProduct.name}</b> kost <b>${lastMentionedProduct.priceText}</b>.<br>` +
                `<button type="button" data-mm-action="add-cart" data-prod="${lastMentionedProduct.name}" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
            );
        }

        // Optellen van alle producten samen of alle producten uit één categorie samen
        if ((q.includes("alles samen") || q.includes("elk product") || q.includes("alle fidgets samen") || q.includes("alle gadgets samen") || q.includes("alle kerstproducten samen") || (q.includes("alles uit") && q.includes("samen"))) && (q.includes("kost") || q.includes("kosten") || q.includes("totaal"))) {
            if (wantsFidget) {
                const subset = products.filter(p => p.category === "Fidgets & Toys");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `🧮 Alle <b>${subset.length} producten uit Fidgets &amp; Toys</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            if (wantsGadget) {
                const subset = products.filter(p => p.category === "Gadgets");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `🧮 Alle <b>${subset.length} producten uit Gadgets</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            if (wantsKerst) {
                const subset = products.filter(p => p.category === "Feestdagen");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `🧮 Alle <b>${subset.length} producten uit Feestdagen</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            const allSum = products.reduce((sum, p) => sum + p.price, 0);
            return (
                `🧮 Als je elk van de <b>${products.length} producten</b> 1 keer op basis van de catalogusprijs optelt, kom je op <b>${formatEuro(allSum)}</b> (exclusief eventuele verzending vanaf €3,95).`
            );
        }

        // AANTALLEN & REKENFUNCTIE (inclusief "plus verzending" en grotere aantallen)
        const quantities = extractQuantitiesByProduct(cleanQ);
        const hasExplicitMultiQty = quantities.some(item => item.qty > 1);
        const asksPlusShipping = quantities.length >= 1 && (q.includes("plus verzending") || q.includes("met verzending") || q.includes("plus bezorging"));
        const asksCalculation = asksPlusShipping || q.includes("totaal") || q.includes("samen") || (quantities.length >= 2 && (q.includes("kost") || q.includes("kosten") || q.includes("wil") || q.includes("en") || q.includes("plus")));

        if (quantities.length > 0 && (hasExplicitMultiQty || asksCalculation || (quantities.length === 1 && (q.includes("kost") || q.includes("kosten") || q.includes("hoeveel"))))) {
            if (quantities.length === 1 && quantities[0].qty === 1 && !asksPlusShipping && !q.includes("totaal") && !q.includes("samen")) {
                const singleProd = quantities[0].prod;
                lastMentionedProduct = singleProd;
                return (
                    `<b>${singleProd.name}</b> (${singleProd.category})<br>` +
                    `💰 Prijs: <b>${singleProd.priceText}</b><br>` +
                    `📝 ${singleProd.desc}<br>` +
                    `<button type="button" data-mm-action="add-cart" data-prod="${singleProd.name}" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">+ In winkelmand</button>`
                );
            }

            if (hasExplicitMultiQty || asksCalculation) {
                const lines = quantities.map(({ prod, qty }) => {
                    const res = computeLineTotal(prod, qty);
                    return `• ${qty}× <b>${prod.name}</b> = <b>${formatEuro(res.total)}</b>${res.note}`;
                });
                let grandTotal = quantities.reduce((sum, item) => sum + computeLineTotal(item.prod, item.qty).total, 0);
                let shippingNote = " (exclusief eventuele verzending vanaf €3,95).";
                if (asksPlusShipping) {
                    grandTotal += 3.95;
                    lines.push(`• Verzending vanaf = <b>€3,95</b>`);
                    shippingNote = ".";
                }
                const bulkTip = (q.includes("school") || q.includes("klas") || quantities.some(i => i.qty >= 25))
                    ? `<br>💡 Voor grotere aantallen (zoals voor school of een klas) kun je ook kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> (<b>Prijs In Overleg</b>).`
                    : "";
                lastMentionedProduct = quantities[0].prod;
                return (
                    `🧮 <b>Prijsberekening:</b><br>` +
                    lines.join("<br>") +
                    `<br><b>Totaal: ${formatEuro(grandTotal)}</b>${shippingNote}${bulkTip}`
                );
            }
        }

        // Cadeau- & adviesvragen (ADHD, stil vs klikkend, leeftijd, klas)
        if (q.includes("inpakken") || q.includes("cadeauverpakking")) {
            return "Voor cadeauverpakking is geen vaste regel op de webshop vastgelegd; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("adhd")) {
            return "Voor iemand met ADHD kijken mensen vaak naar onze <b>Fidgets &amp; Toys</b> (zoals de <b>Multiclicker</b> €2,50, <b>Infinity Cube</b> €2,00 of <b>Gyro Ring</b> €1,50). We geven geen medisch advies; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("stil fidget") || q.includes("stille fidget")) {
            return "Voor een rustige/stille fidget zonder klikschakelaar kijken mensen vaak naar de <b>Infinity Cube</b> (€2,00), <b>Infinity Ball</b> (€2,50) of <b>Gyro Ring</b> (€1,50).";
        }
        if (q.includes("klikt het meest") || q.includes("meest klik")) {
            const mc = products.find(p => p.name === "Multiclicker");
            if (mc) lastMentionedProduct = mc;
            return "De <b>Multiclicker</b> (€2,50) is onze populaire fidget switch met een klik.";
        }
        if (q.includes("klas")) {
            return "Voor in de klas kijken mensen vaak naar fidgets zoals de <b>Infinity Cube</b> (€2,00), <b>Gyro Ring</b> (€1,50) of <b>Multiclicker</b> (€2,50). Voor grotere aantallen voor school kun je ook kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>.";
        }
        if (q.includes("cadeau")) {
            if (q.includes("moeder")) {
                return "Voor een cadeau voor je moeder kijken mensen vaak naar praktische <b>Gadgets</b> zoals de <b>Pistache Bowl</b> (€10,00), <b>Fruit Washer</b> (€7,50), <b>Key Organizer</b> (€10,00) of <b>Phone Holder</b> (€1,50), of iets uit <b>Feestdagen</b>.";
            }
            if (q.includes("volwassene") || q.includes("opa")) {
                return "Voor een volwassene of opa passen praktische <b>Gadgets</b> zoals de <b>Key Organizer</b> (€10,00), <b>Pistache Bowl</b> (€10,00), <b>Card Holder</b> (€3,00) of <b>Fruit Washer</b> (€7,50) goed.";
            }
            if (q.includes("broertje") || q.includes("8")) {
                return "Voor een jonger kind zoals een broertje van 8 passen onze <b>Fidgets &amp; Toys</b> (zoals <b>Infinity Cube</b> €2,00, <b>Gyro Ring</b> €1,50 of <b>Multiclicker</b> €2,50) vaak goed. Let op: er zijn soms kleine onderdelen.";
            }
            return (
                "Voor een cadeau passen onze <b>Fidgets &amp; Toys</b> (zoals <b>Multiclicker</b> €2,50 of <b>Infinity Cube</b> €2,00) of <b>Gadgets</b> (zoals <b>Phone Holder</b> €1,50).<br>" +
                "Let op: er zijn soms kleine onderdelen, en onze 3D-prints zijn geen kauwspeelgoed voor huisdieren."
            );
        }

        // Eigen ontwerp / grote aantallen voor school / logo / STL
        if (q.includes("eigen ontwerp") || q.includes("maatwerk") || q.includes("logo") || q.includes("stl") || q.includes("200 stuks") || q.includes("50 stuks") || q.includes("bulk") || (q.includes("school") && (q.includes("aantal") || q.includes("bestellen") || q.includes("groot")))) {
            return (
                "Voor eigen ontwerpen, logo's, STL-bestanden of grotere aantallen (bijvoorbeeld voor school) kun je kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        // Niet-beschikbare productvragen met eerlijk alternatief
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

        // Hoe lang gaat een 3D-print mee / levensduur
        if (q.includes("hoe lang gaat") || q.includes("levensduur") || q.includes("gaat mee")) {
            return (
                "Hoe lang een 3D-print meegaat staat niet als vaste termijn op de webshop (onze prints zijn gemaakt van milieuvriendelijk PLA en er zijn soms kleine onderdelen). " +
                "Voor specifieke vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Concentratie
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

        // Begroeting en beleefdheid
        if (words.length <= 3 && words.some(w => ["hoi", "hallo", "hey", "hi", "goedendag", "yo"].includes(w))) {
            return "Hoi! 😊 Waarmee kan ik je helpen? Vertel bijvoorbeeld wat je zoekt of wat je budget is!";
        }
        if (words.length <= 3 && words.some(w => ["bedankt", "dankjewel", "thanks", "top"].includes(w))) {
            return "Graag gedaan! Als je nog een vraag hebt over onze producten, prijzen of bezorging, help ik je graag verder.";
        }

        // Winkelmand & bediening van de shop
        if (q.includes("winkelmand") || q.includes("mandje")) {
            return (
                "🛒 <b>Winkelmand:</b><br>" +
                "In je winkelmand op de pagina kun je producten toevoegen, aantallen aanpassen, artikelen verwijderen of je bestelling afronden.<br>" +
                `<button type="button" data-mm-action="open-cart" style="margin-top:6px;padding:4px 10px;border-radius:6px;border:none;background:#16a34a;color:#fff;cursor:pointer;">🛒 Open winkelmand</button>`
            );
        }

        if (q.includes("zoeken") || q.includes("filteren") || q.includes("3d-viewer") || q.includes("model-viewer") || (q.includes("3d") && q.includes("viewer"))) {
            return (
                "Op de webshop kun je zoeken op naam/trefwoord, filteren op categorie (<b>Feestdagen</b>, <b>Fidgets &amp; Toys</b>, <b>Gadgets</b>) en sorteren op prijs. " +
                "Ik kan dat ook direct voor je doen—zeg bijvoorbeeld <i>\"zoek op pringles\"</i> of <i>\"laat alleen fidgets zien\"</i>."
            );
        }

        // Privacy / opslag van gegevens & winkelmand
        if (q.includes("privacy") || q.includes("opgeslagen") || q.includes("gegevens") || q.includes("sheetmonkey") || q.includes("localstorage") || q.includes("bewaar")) {
            return (
                "🔒 <b>Gegevens &amp; Opslag (zoals op deze site ingericht):</b><br>" +
                "• Je winkelmand blijft bewaard in je browser en bij het plaatsen van een bestelling worden je gegevens verwerkt om de bestelling af te handelen.<br>" +
                "Voor verdere privacyvragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Retourneren & garantie
        if (q.includes("retour") || q.includes("terugsturen")) {
            return "Wij doen niet aan retourneren. Voor vragen over een geplaatste bestelling kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("garantie")) {
            return "Wij doen niet aan garantie.";
        }

        // PLA / Materiaal & maten/gewicht/vaatwasser
        if (q.includes("groot") || q.includes("zwaar") || q.includes("afmeting") || q.includes("gewicht") || q.includes("maat")) {
            return (
                "Exacte afmetingen en gewichten van producten staan niet als vaste waarde op de webshop. " +
                "Voor specifieke productinformatie kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (/\bpla\b/.test(cleanQ) || q.includes("materiaal") || q.includes("milieu") || q.includes("duurzaam") || q.includes("waarvan") || q.includes("composteer") || q.includes("vaatwasser") || q.includes("magnetron") || q.includes("giftig")) {
            return (
                "🌱 Onze 3D-prints zijn gemaakt van <b>milieuvriendelijk PLA</b> (een veelgebruikt 3D-printmateriaal).<br>" +
                "Specifieke details over composteerbaarheid, vaatwasserbestendigheid, magnetron of giftigheid staan niet als vaste regel op de webshop; mail hiervoor naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Wie zijn Noah en Melle / eigenaren / leeftijd / tv / Jeugdjournaal / over-ons.html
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

        // Waar zitten jullie / fysieke winkel
        if (q.includes("waar zitten") || /\bwinkel\b/.test(cleanQ) || q.includes("adres") || q.includes("openingstijd") || q.includes("fysiek")) {
            return (
                `Wij hebben alleen de webshop (geen fysieke winkel op de site vermeld). We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en daarbuiten verzending vanaf <b>€3,95</b>.`
            );
        }

        // Bestelstatus, account aanmaken, betalen & bestellen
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

        if (q.includes("contant")) {
            return (
                "Op de webshop staat geen aparte vaste regel voor contant betalen. " +
                "Zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("tikkie")) {
            return (
                "Op de webshop staat geen aparte vaste bevestiging voor betalen via <b>Tikkie</b>. " +
                "Zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("vooraf")) {
            return (
                "Op de webshop staat geen aparte vaste regel voor vooraf betalen. " +
                "Je plaatst je bestelling en zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("ideal")) {
            return (
                "Op de webshop staat geen aparte vaste bevestiging per losse betaalmethode zoals <b>iDEAL</b> vastgelegd. " +
                "Je plaatst je bestelling en zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>; bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("betal") || q.includes("betaal") || q.includes("achteraf") || q.includes("klarna") || q.includes("creditcard") || q.includes("paypal") || q.includes("afreken")) {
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

        // Kleine onderdelen / veiligheid / leeftijd / dieren
        if (q.includes("kleine onderdelen") || q.includes("veilig") || q.includes("leeftijd") || q.includes("kind") || q.includes("kinderen") || q.includes("hond") || q.includes("kat") || q.includes("dier") || q.includes("kauw")) {
            return (
                "Er zijn soms kleine onderdelen (dus wees extra alert bij jonge kinderen). " +
                "Onze 3D-prints zijn geen kauwspeelgoed voor huisdieren zoals honden."
            );
        }

        // Kapot product / gratis verzenddrempel / minimale bestelling / voorraad / uitverkocht
        if (q.includes("kapot")) {
            return (
                "Voor kapotte producten is geen vaste regel op de webshop vastgelegd (en wij doen niet aan garantie of retourneren). " +
                "Neem bij een probleem contact op via <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("minimaal") || q.includes("minimale")) {
            return "Er is geen minimale bestelling vastgelegd op de webshop (verzending gaat vanaf <b>€3,95</b>). Bij vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }

        if (q.includes("gratis")) {
            if (q.includes("ijmuiden") || q.includes("driehuis") || q.includes("velserbroek") || q.includes("santpoort")) {
                return (
                    "We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b> (geen vast aantal dagen), en daarbuiten verzending vanaf <b>€3,95</b>. " +
                    "Of er gratis bezorging/verzending vanaf een bepaald bedrag geldt, staat niet als vaste regel op de webshop; mail bij vragen naar <b>minimakers3dprint@gmail.com</b>."
                );
            }
            return (
                "Of er gratis verzending vanaf een bepaald bedrag is, staat niet als vaste regel op de webshop (verzending is vanaf <b>€3,95</b>; eigen bezorging geldt in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord). " +
                "Voor vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (
            q.includes("voorraad") || q.includes("uitverkocht") || q.includes("reserver") ||
            q.includes("wijzig") || q.includes("cadeaubon") || q.includes("klacht") ||
            q.includes("sale") || q.includes("aanbieding") || q.includes("feestje") || q.includes("winst")
        ) {
            const prodPrefix = directMatches.length > 0 ? `Over <b>${directMatches[0].prod.name}</b>: ` : "";
            return (
                `${prodPrefix}We printen pas als we een bestelling krijgen; producten met voorraad 0 gelden in de catalogus als <b>Momenteel uitverkocht</b>. ` +
                "Voor overige vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // Foto van een product tonen
        if (asksPhoto && directMatches.length > 0 && directMatches[0].prod.image) {
            const p = directMatches[0].prod;
            lastMentionedProduct = p;
            return (
                `<b>${p.name}</b> (${p.priceText})<br>` +
                `<img src="${p.image}" alt="${p.name}" style="max-width:100%;border-radius:8px;margin-top:6px;" />`
            );
        }

        // Verzending, bezorging, ophalen, buitenland, printen/levertijd, kwijt pakket & track & trace
        const places = ["ijmuiden", "driehuis", "velserbroek", "santpoort"];
        const mentionsLocalPlace = places.some(pl => q.includes(pl));
        const asksForeign = q.includes("duitsland") || q.includes("belgi") || q.includes("buitenland") || q.includes("worldwide");
        const asksDeliveryOrPrint =
            q.includes("levertijd") || q.includes("bezorg") || q.includes("verzend") ||
            q.includes("opsturen") || q.includes("post") || q.includes("snel") ||
            q.includes("duurt") || q.includes("wacht") || q.includes("track") ||
            q.includes("trace") || q.includes("volgen") || q.includes("buiten") ||
            q.includes("ophalen") || q.includes("afhalen") || asksForeign ||
            q.includes("kwijt") || q.includes("pakket") || mentionsLocalPlace ||
            (q.includes("print") && (q.includes("wanneer") || q.includes("hoe lang") || q.includes("duurt")));

        if (asksDeliveryOrPrint) {
            let leadText = "";
            if (q.includes("zaterdag")) {
                leadText = "We hebben geen vaste bezorgdagen of tijden vastgelegd. ";
            } else if (mentionsLocalPlace) {
                leadText = "Ja, we doen eigen bezorging in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord (geen vast aantal dagen). ";
            } else if (asksForeign) {
                leadText = "Voor het buitenland is geen vaste regel op de webshop vastgelegd; mail bij vragen naar minimakers3dprint@gmail.com. ";
            } else if (q.includes("hoofddorp") || q.includes("buiten") || q.includes("haarlem") || q.includes("amsterdam")) {
                leadText = "Voor plaatsen buiten IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord is er geen eigen bezorging; verzending gaat vanaf €3,95. ";
            } else if (q.includes("ophalen") || q.includes("afhalen")) {
                leadText = "Er is geen ophaalpunt op de webshop vermeld; bij vragen kun je mailen naar minimakers3dprint@gmail.com. ";
            } else if (q.includes("track") || q.includes("trace") || q.includes("volgen")) {
                leadText = "Daar is geen vaste informatie over vastgelegd op de webshop. ";
            }

            const pickupNote = (q.includes("ophalen") || q.includes("afhalen"))
                ? "• <b>Ophalen:</b> Geen ophaalpunt op de site vermeld; mail bij vragen naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            const foreignNote = asksForeign
                ? "• <b>Buitenland:</b> Geen vaste regel op de webshop vastgelegd; mail naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            const trackOrLostNote = (q.includes("track") || q.includes("trace") || q.includes("volgen") || q.includes("kwijt"))
                ? "• <b>Track &amp; trace / vermist pakket:</b> Geen vaste informatie over vastgelegd; mail bij vragen naar <b>minimakers3dprint@gmail.com</b>.<br>"
                : "";

            return (
                `${leadText}` +
                "🚚 <b>Printen, Verzending &amp; Bezorging:</b><br>" +
                "• <b>Printen:</b> Wij printen pas als we een bestelling krijgen (geen vast aantal dagen).<br>" +
                "• <b>Verzending:</b> Vanaf <b>€ 3,95</b> (afhankelijk van grootte).<br>" +
                "• <b>Eigen bezorging:</b> In <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b> (geen vast aantal dagen).<br>" +
                pickupNote +
                foreignNote +
                trackOrLostNote
            );
        }

        // Categorie- + zoekwoorden-filter (Kerstbal voorop bij "kerstboom")
        if (wantsKerst || wantsFidget || wantsGadget) {
            const catName = wantsKerst ? "Feestdagen" : (wantsFidget ? "Fidgets & Toys" : "Gadgets");
            lastMentionedCategory = catName;
            let subset = products.filter(p => p.category === catName);

            if (q.includes("kerstboom") && catName === "Feestdagen") {
                const kb = subset.find(p => p.name === "Kerstbal");
                if (kb) {
                    subset = [kb, ...subset.filter(p => p.name !== "Kerstbal")];
                }
            }

            const scored = subset.map(p => {
                let extraScore = (q.includes("kerstboom") && p.name === "Kerstbal") ? 10 : 0;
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

            let reply = `Opties binnen <b>${catName}</b>:<br>`;
            reply += bestMatches.map(({ p }) => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>");

            if (otherMatches.length > 0) {
                reply += `<br><br>Verder binnen <b>${catName}</b>:<br>`;
                reply += otherMatches.map(({ p }) => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }

            return reply;
        }

        // Zoek- en aanraadvragen op toepassing / trefwoord (inclusief gerichte bureau-tip zonder 2 in 1 Organizer)
        if (contentWords.length > 0) {
            const appMatches = products.filter(p => {
                if (q.includes("bureau") && p.name === "2 in 1 Organizer") return false;
                const haystack = (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
                return contentWords.some(w => w.length >= 4 && haystack.includes(w));
            });

            if (appMatches.length > 0 && (q.includes("iets voor") || q.includes("voor in") || q.includes("voor op") || q.includes("hebben jullie") || q.includes("heb je"))) {
                if (q.includes("bureau")) {
                    const phoneProd = products.find(p => p.name === "Phone Holder");
                    if (phoneProd) {
                        lastMentionedProduct = phoneProd;
                        return `Voor op je bureau past de <b>Phone Holder</b> (€1,50): ${phoneProd.desc}`;
                    }
                }
                lastMentionedProduct = appMatches[0];
                return (
                    `Passende producten:<br>` +
                    appMatches.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
                );
            }
        }

        // Overzicht van alle categorieën
        if (q.includes("alle producten") || q.includes("assortiment") || q.includes("hoeveel producten") || q.includes("wat verkoop") || q.includes("wat hebben jullie")) {
            return (
                `We hebben <b>34 producten</b> over 3 categorieën:<br>` +
                `• 🎄 <b>Feestdagen</b> (8 producten)<br>` +
                `• 🧩 <b>Fidgets &amp; Toys</b> (12 producten)<br>` +
                `• ⚙️ <b>Gadgets</b> (14 producten)<br><br>` +
                `We printen pas als we een bestelling krijgen.`
            );
        }

        // Specifiek product of toepassing zoeken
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

        // Eerlijke fallback (nooit gokken)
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
