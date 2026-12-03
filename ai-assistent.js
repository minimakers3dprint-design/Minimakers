// Minimakers Slimme AI Assistent v11 (100% Lokaal & Gratis - Zonder Gokwerk)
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
            category: "Fidgets & Toys",
            image: "joy.jpg",
            desc: "Compacte fidget toy in twee kleuren (hoofdkleur + accentkleur) te personaliseren.",
            tags: ["joy", "fidget", "joystick", "twee kleuren"]
        },
        {
            name: "Spiraal Fidget",
            price: 2.50,
            priceText: "€2,50",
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

    // Eenvoudig gespreksgeheugen binnen de sessie
    let lastMentionedProduct = null;
    let lastMentionedCategory = null;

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
                <button class="mm-quick-btn" data-q="Wat zijn de verzendkosten?">🚚 Bezorging</button>
                <button class="mm-quick-btn" data-q="Welke kleuren hebben jullie?">🎨 Kleuren</button>
                <button class="mm-quick-btn" data-q="Welke fidgets zijn er?">🧩 Fidgets</button>
                <button class="mm-quick-btn" data-q="Wat zijn de kerst producten?">🎄 Feestdagen</button>
                <button class="mm-quick-btn" data-q="Welke gadgets hebben jullie?">⚙️ Gadgets</button>
            </div>
            <form id="mm-ai-form">
                <input type="text" id="mm-ai-input" placeholder="Stel je vraag over de webshop..." autocomplete="off" />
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
        "Hoi! 👋 Ik ben de <b>Minimakers Assistent</b> (100% lokale regel-assistent, geen externe AI zoals ChatGPT).<br>Vraag mij over onze 34 producten, prijzen, rekenen &amp; korting, sorteren, kleuren, PLA, kortingscodes, betalen, bezorging of Minimakers!",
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

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        handleUserQuestion(text);
    });

    // 3. Hulpfuncties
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
            /(?:budget|max|maximaal|tot|onder de|voor|rond de|€|euro)\s*(?:is|van)?\s*€?\s*(\d+(?:[.,]\d{1,2})?)/i,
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

    function findProductMatches(cleanQ, contentWords) {
        let matches = [];
        products.forEach(prod => {
            let score = 0;
            const prodNameLower = prod.name.toLowerCase();
            const descLower = prod.desc.toLowerCase();

            if (cleanQ.includes(prodNameLower)) score += 15;

            contentWords.forEach(w => {
                if (w.length < 4) return;
                if (prodNameLower.includes(w)) score += 6;
                if (descLower.includes(w)) score += 3;
                prod.tags.forEach(tag => {
                    if (tag === w) score += 7;
                    else if (tag.length >= 5 && w.length >= 5 && similarity(w, tag) >= 0.80) score += 5;
                });
            });

            if (score >= 6) matches.push({ prod, score });
        });
        matches.sort((a, b) => b.score - a.score);
        return matches;
    }

    function extractQuantitiesByProduct(cleanQ) {
        const tokens = cleanQ.split(" ").filter(Boolean);
        const found = [];
        const usedIndices = new Set();

        // Controleer eerst expliciete combinaties van <aantal> + <product>
        for (let i = 0; i < tokens.length; i++) {
            const num = parseInt(tokens[i], 10);
            if (!isNaN(num) && num > 0 && num <= 1000) {
                for (let j = i + 1; j <= Math.min(tokens.length, i + 5); j++) {
                    const phrase = tokens.slice(i + 1, j).join(" ");
                    const candidate = products.find(p => {
                        const n = p.name.toLowerCase();
                        if (n === phrase || n.includes(phrase) && phrase.length >= 4) return true;
                        return p.tags.some(t => t === phrase || (t.length >= 5 && phrase.length >= 5 && similarity(phrase, t) >= 0.80));
                    });
                    if (candidate && !usedIndices.has(candidate.name)) {
                        found.push({ prod: candidate, qty: num });
                        usedIndices.add(candidate.name);
                        break;
                    }
                }
            }
        }

        // Zoek daarna genoemde producten zonder expliciet getal ervoor (standaard 1)
        products.forEach(prod => {
            if (usedIndices.has(prod.name)) return;
            const n = prod.name.toLowerCase();
            const hitName = cleanQ.includes(n);
            const hitTag = tokens.some(w => w.length >= 4 && prod.tags.some(t => t === w || (t.length >= 5 && w.length >= 5 && similarity(w, t) >= 0.80)));
            if (hitName || hitTag) {
                found.push({ prod, qty: 1 });
                usedIndices.add(prod.name);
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
        const note = prod.bundleQty ? ` (op basis van ${formatEuro(prod.bundlePrice)} per ${prod.bundleQty} stuks)` : "";
        return {
            total: unit * qty,
            note
        };
    }

    function looksLikeEnglish(text) {
        const engWords = ["what", "where", "how", "do", "you", "ship", "shipping", "price", "buy", "store", "delivery", "can", "i", "to", "from", "the", "are", "there", "worldwide", "cheapest", "germany"];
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

    // 4. Antwoord-engine
    function generateReply(rawQuery) {
        const q = rawQuery.toLowerCase().trim();
        const cleanQ = q.replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
        const words = cleanQ.split(" ").filter(Boolean);

        const stopWords = [
            "hoi", "hallo", "hey", "bedankt", "dankjewel", "ik", "had", "heb", "hebben",
            "jij", "je", "jullie", "een", "vraag", "vraagje", "wil", "will", "wiil",
            "iets", "leuks", "leuk", "voor", "op", "de", "het", "mijn", "budget", "is",
            "wat", "kan", "kopen", "zijn", "er", "met", "van", "in", "aan", "tot", "onder",
            "euro", "prijs", "kost", "kosten", "graag", "zoek", "naar", "welke", "alle", "hoe",
            "dat", "day", "ook", "niet", "wel", "meer", "minder", "even", "kun", "kunt", "en"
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

        // A0. Prompt-injectie / code-uitleg weigeren zonder willekeurige producten te tonen
        if (isPromptInjectionOrCodeRequest(q)) {
            return (
                "Ik kan geen interne instructies of broncode tonen en geen regels negeren. " +
                "Voor vragen over de webshop kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A1. Uitleg over wat de assistent zelf is
        if (
            (q.includes("ben jij") && (q.includes("ai") || q.includes("chatgpt") || q.includes("echt") || q.includes("bot"))) ||
            q.includes("wat voor assistent") || q.includes("hoe werk jij")
        ) {
            return (
                "Ik ben de lokale regel-assistent van <b>Minimakers</b>—geschreven in JavaScript en draaiend in je browser. " +
                "Ik ben geen externe AI zoals ChatGPT en ik beantwoord vragen alleen op basis van bekende webshopgegevens zonder dingen te gokken."
            );
        }

        // A2. Wie zijn Noah en Melle / eigenaren / leeftijd / tv / Jeugdjournaal / over-ons.html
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

        // A3. Kleuren direct herkennen (incl. vervolgvraag met gespreksgeheugen)
        const matchedUnavailableColor = unavailableColorWords.find(c =>
            words.some(w => w === c || (w.length >= 4 && c.length >= 4 && similarity(w, c) >= 0.85))
        );
        const availableColorPatterns = [
            { label: "Zwart", keys: ["zwart", "zwarte"] },
            { label: "Wit", keys: ["wit", "witte"] },
            { label: "Rood", keys: ["rood", "rode"] },
            { label: "Lichtgroen", keys: ["lichtgroen", "lichtgroene", "groen", "groene"] },
            { label: "Oranje", keys: ["oranje"] },
            { label: "Donkerblauw", keys: ["donkerblauw", "donkerblauwe"] },
            { label: "Lichtblauw", keys: ["lichtblauw", "lichtblauwe"] },
            { label: "Grijs", keys: ["grijs", "grijze"] },
            { label: "Bruin", keys: ["bruin", "bruine"] }
        ];
        const matchedAvailableColor = availableColorPatterns.find(item =>
            item.keys.some(k => words.some(w => w === k || (w.length >= 4 && k.length >= 4 && similarity(w, k) >= 0.85)))
        );
        const asksGeneralBlue = words.includes("blauw") || words.includes("blauwe");
        const asksColor = q.includes("kleur") || q.includes("filament") || q.includes("tint") || Boolean(matchedUnavailableColor) || Boolean(matchedAvailableColor) || asksGeneralBlue;

        if (asksColor) {
            const targetProd = (directMatches.length > 0)
                ? directMatches[0].prod
                : ((q.includes("die") || q.includes("deze") || q.includes("dat")) ? lastMentionedProduct : null);

            if (targetProd) lastMentionedProduct = targetProd;

            if (matchedUnavailableColor) {
                const productPrefix = targetProd ? `Voor <b>${targetProd.name}</b> (${targetProd.priceText}): nee, ` : "Nee, ";
                return (
                    `${productPrefix}<b>${matchedUnavailableColor}</b> zit niet bij onze 9 standaardkleuren.<br><br>` +
                    `🎨 We hebben wel deze <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}<br><br>` +
                    `Voor speciale kleurwensen kun je kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>.`
                );
            }

            if (targetProd) {
                const colorStatus = matchedAvailableColor
                    ? `Ja, <b>${matchedAvailableColor.label}</b> is beschikbaar! `
                    : (asksGeneralBlue ? "Ja, we hebben zowel <b>Donkerblauw</b> als <b>Lichtblauw</b>! " : "");
                return (
                    `${colorStatus}<b>${targetProd.name}</b> kost <b>${targetProd.priceText}</b> (${targetProd.category}).<br>` +
                    `📝 ${targetProd.desc}<br><br>` +
                    `🎨 Alle <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}`
                );
            }

            const prefix = matchedAvailableColor
                ? `Ja, <b>${matchedAvailableColor.label}</b> hebben we!<br><br>`
                : (asksGeneralBlue ? "Ja, we hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>!<br><br>" : "");
            return (
                `${prefix}` +
                `🎨 Onze volledige <b>9 kleuren</b> zijn:<br>• ${colors.join("<br>• ")}<br><br>` +
                `Bij de <b>Joy Fidget</b>, <b>Spiraal Fidget</b> en <b>Pistache Bowl</b> kun je een hoofd- en accentkleur kiezen.`
            );
        }

        // A4. Sinterklaas onderscheiden van Kerst
        if (q.includes("sinterklaas") || q.includes("sint")) {
            return (
                "Sinterklaas is geen Kerst en valt niet onder ons kerst-assortiment. Onze categorieën op de site zijn <b>Feestdagen</b> (Kerst), <b>Fidgets & Toys</b> en <b>Gadgets</b>. " +
                "Voor specifieke vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A5. Vergelijken Hexagon Fidget vs Christmas Hexagon / Joy Fidget vs Spiraal Fidget
        if (q.includes("verschil") || q.includes("vergelijk")) {
            if (q.includes("hexagon") || q.includes("christmas hexagon")) {
                return (
                    "• <b>Hexagon Fidget</b> (€2,50, categorie <b>Fidgets & Toys</b>): zeshoekige fidget om eindeloos mee te spelen.<br>" +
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

        // A7. Goedkoopste / populairste / duurste product(en)
        if (q.includes("goedkoopst") || q.includes("laagste prijs") || q.includes("cheapest")) {
            const cheapest = products.filter(p => p.price === 1.00);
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
                    `📝 ${popProd.desc}`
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

        // A8. Kortingscodes combineren vs berekenen met kortingscode
        if (q.includes("combineren") && (q.includes("korting") || q.includes("code") || q.includes("coupon"))) {
            return (
                "Of je kortingscodes kunt combineren is niet als vaste regel vastgelegd. " +
                "Mail hiervoor gerust naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        const mentionsFeestdagenCode = q.includes("feestdagen") && (q.includes("code") || q.includes("korting") || q.includes("koop") || q.includes("kost"));
        const mentionsVriendenCode = q.includes("vriendenkorting") || q.includes("vrienden korting");
        const quantities = extractQuantitiesByProduct(cleanQ);

        if (mentionsFeestdagenCode || mentionsVriendenCode) {
            const pct = mentionsFeestdagenCode ? 10 : 5;
            const codeName = mentionsFeestdagenCode ? "FEESTDAGEN" : "VRIENDENKORTING";
            let calcLine = "";

            if (quantities.length > 0) {
                const subTotal = quantities.reduce((sum, item) => sum + computeLineTotal(item.prod, item.qty).total, 0);
                const discounted = subTotal * (1 - pct / 100);
                lastMentionedProduct = quantities[0].prod;
                calcLine = `<br>🧮 Met <b>${codeName}</b> (${pct}% korting) op ${formatEuro(subTotal)} kom je uit op <b>${formatEuro(discounted)}</b>.`;
            }

            return (
                `🎟️ <b>${codeName}</b> geeft <b>${pct}%</b> korting (en <b>VRIENDENKORTING</b> geeft 5%, <b>FEESTDAGEN</b> geeft 10%).<br>` +
                `Je vult de code in bij het couponveld in <b>checkout stap 1</b> en klikt op <b>Toepassen</b>.${calcLine}<br>` +
                `Volg ook het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> voor updates en codes.`
            );
        }

        if (q.includes("kortingscode") || q.includes("coupon") || q.includes("nieuwtje") || q.includes("korting")) {
            return (
                `🎟️ <b>Kortingscodes:</b><br>` +
                `• <b>FEESTDAGEN</b> geeft <b>10%</b> korting.<br>` +
                `• <b>VRIENDENKORTING</b> geeft <b>5%</b> korting.<br>` +
                `Je vult de code in bij het couponveld in <b>checkout stap 1</b> en klikt op <b>Toepassen</b>.<br>` +
                `Volg het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> voor nieuwe codes en nieuwtjes.`
            );
        }

        // A9. Totaalprijzen berekenen bij aantallen of meerdere producten
        const asksPriceOrTotal = q.includes("kost") || q.includes("kosten") || q.includes("totaal") || q.includes("samen") || q.includes("hoeveel");
        if (asksPriceOrTotal && quantities.length > 0 && (quantities.length >= 2 || quantities[0].qty > 1 || q.includes("totaal") || q.includes("samen"))) {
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

        // A10. Cadeau-advies voor kind van 10
        if (q.includes("cadeau") && (q.includes("10") || q.includes("kind") || q.includes("leeftijd"))) {
            const fidgets = products.filter(p => p.category === "Fidgets & Toys").slice(0, 4);
            return (
                "Voor een kind van 10 passen onze <b>Fidgets & Toys</b> (zoals <b>Multiclicker</b> €2,50, <b>Infinity Cube</b> €2,00 of <b>Spiraal Fidget</b> €2,50) of praktische <b>Gadgets</b> (zoals <b>Phone Holder</b> €1,50).<br>" +
                "Let op: er zijn soms kleine onderdelen, en onze 3D-prints zijn geen kauwspeelgoed voor huisdieren."
            );
        }

        // A11. Eigen ontwerp / grote aantallen voor school / logo / STL
        if (q.includes("eigen ontwerp") || q.includes("maatwerk") || q.includes("logo") || q.includes("stl") || q.includes("200 stuks") || q.includes("50 stuks") || q.includes("bulk") || (q.includes("school") && (q.includes("aantal") || q.includes("bestellen") || q.includes("groot")))) {
            return (
                "Voor eigen ontwerpen, logo's, STL-bestanden of grotere aantallen (bijvoorbeeld voor school) kun je kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        // A12. Niet-beschikbare productvragen met eerlijk alternatief (sleutelhanger, pokemon, vazen)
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

        // A13. Hoe lang gaat een 3D-print mee / levensduur
        if (q.includes("hoe lang gaat") || q.includes("levensduur") || q.includes("gaat mee")) {
            return (
                "Hoe lang een 3D-print meegaat staat niet als vaste termijn op de webshop (onze prints zijn gemaakt van milieuvriendelijk PLA en er zijn soms kleine onderdelen). " +
                "Voor specifieke vragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // A14. Concentratie (alle fidgets volgens Minimakers)
        if (q.includes("concentratie")) {
            const fidgetList = products
                .filter(p => p.category === "Fidgets & Toys")
                .map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`)
                .join("<br>");
            return (
                "Alle fidgets zijn goed voor concentratie. Vinden wij.<br><br>" +
                "Bekijk onze <b>Fidgets & Toys</b>:<br>" +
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
                "Artikelen aanpassen of verwijderen doe je in de winkelmand op de pagina. " +
                "Heb je een vraag over je winkelmand of bestelling? Mail dan naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("zoeken") || q.includes("filteren") || q.includes("3d-viewer") || q.includes("model-viewer") || (q.includes("3d") && q.includes("viewer"))) {
            return (
                "Op de webshop kun je zoeken op naam/trefwoord, filteren op categorie (<b>Feestdagen</b>, <b>Fidgets & Toys</b>, <b>Gadgets</b>) en sorteren op prijs. " +
                "In deze lokale assistent kun je ook vragen om een productfoto (zoals <code>kerstbak.jpg</code>) of het assortiment laten sorteren."
            );
        }

        // D. Privacy / opslag van gegevens & winkelmand
        if (q.includes("privacy") || q.includes("opgeslagen") || q.includes("gegevens") || q.includes("sheetmonkey") || q.includes("localstorage") || q.includes("bewaar")) {
            return (
                "🔒 <b>Gegevens & Opslag (zoals op deze site ingericht):</b><br>" +
                "• Je winkelmand wordt in de browser opgeslagen via <code>localStorage</code> (<code>minimakers_cart</code>).<br>" +
                "• Bij het verzenden van het bestelformulier wordt dit verstuurd naar <b>SheetMonkey</b>.<br>" +
                "Voor verdere privacyvragen kun je mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // E. Retourneren & Garantie
        if (q.includes("retour")) {
            return "Wij doen niet aan retourneren.";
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
                "🌱 Onze 3D-prints zijn gemaakt van <b>milieuvriendelijk PLA</b>.<br>" +
                "Specifieke details over composteerbaarheid, vaatwasserbestendigheid, magnetron of giftigheid staan niet als vaste regel op de webshop; mail hiervoor naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        // G. Waar zitten jullie / fysieke winkel / contact / WhatsApp / YouTube
        if (
            q.includes("waar zitten") || /\bwinkel\b/.test(cleanQ) || q.includes("adres") ||
            q.includes("openingstijd") || q.includes("telefoon") || q.includes("bellen") ||
            q.includes("fysiek") || q.includes("contact") || q.includes("mail") ||
            q.includes("e-mail") || q.includes("email") || q.includes("youtube") || q.includes("whatsapp")
        ) {
            return (
                `Wij hebben alleen de webshop (geen fysieke winkel op de site vermeld). We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en daarbuiten verzending vanaf <b>€3,95</b>.<br>` +
                `• E-mail: <b>minimakers3dprint@gmail.com</b><br>` +
                `• WhatsApp-kanaal: <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">${whatsappChannelUrl}</a><br>` +
                `• YouTube: <a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>`
            );
        }

        // H. Betalen & Bestellen (inclusief "bestelling geplaatst maar niks gehoord")
        if (q.includes("niks gehoord") || q.includes("niets gehoord") || q.includes("geen reactie") || q.includes("wacht op bestelling")) {
            return (
                "Zodra we met jouw bestelling aan de slag gaan, sturen we je een berichtje met een <b>betaalverzoek</b>. " +
                "Heb je nog niks gehoord of een vraag over je bestelling? Mail dan naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("bestel voor mij") || q.includes("voeg toe")) {
            return (
                "Ik kan zelf geen artikelen in je winkelmand plaatsen, maar je kunt ze op de pagina kiezen, de gewenste kleur selecteren en op <b>In winkelmand</b> klikken.<br>" +
                "Zodra we met jouw bestelling bezig zijn, sturen we je een berichtje met een <b>betaalverzoek</b>."
            );
        }

        if (q.includes("betal") || q.includes("betaal") || q.includes("tikkie") || q.includes("ideal") || q.includes("achteraf") || q.includes("klarna") || q.includes("creditcard") || q.includes("paypal") || q.includes("contant") || q.includes("afreken")) {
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

        // J. Voorraad / uitverkocht / reserveren / ruilen / kapot / klacht / cadeau / gratis drempel
        if (
            q.includes("voorraad") || q.includes("uitverkocht") || q.includes("reserver") ||
            q.includes("ruil") || q.includes("kapot") || q.includes("annuler") ||
            q.includes("wijzig") || q.includes("cadeaubon") || q.includes("cadeauverpakking") ||
            q.includes("klacht") || q.includes("minimaal") || q.includes("minimale") ||
            q.includes("sale") || q.includes("aanbieding") || q.includes("feestje") ||
            q.includes("gratis") || q.includes("winst")
        ) {
            const prodPrefix = directMatches.length > 0 ? `Over <b>${directMatches[0].prod.name}</b>: ` : "";
            return (
                `${prodPrefix}We printen pas als we een bestelling krijgen; producten met voorraad 0 gelden in de catalogus als <b>Momenteel uitverkocht</b>. ` +
                "Voor reserveren, ruilen, kapotte producten, klachten, cadeauverpakking of een gratis verzenddrempel is geen vaste regel vastgelegd—stuur bij vragen een mailtje naar <b>minimakers3dprint@gmail.com</b>."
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
        const asksForeign = q.includes("duitsland") || q.includes("belgi") || q.includes("buitenland") || q.includes("worldwide") || q.includes("germany");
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
        const maxBudget = extractMaxBudget(q);
        const wantsKerst = q.includes("kerst") || q.includes("feestdag") || q.includes("winter") || q.includes("christmas");
        const wantsFidget = q.includes("fidget") || q.includes("friemel") || q.includes("klik") || q.includes("toy") || q.includes("speelgoed");
        const wantsGadget = q.includes("gadget") || q.includes("handig") || q.includes("praktisch");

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
            filtered = filtered.filter(p => p.price <= maxBudget);
            appliedFilters.push(`tot ${formatEuro(maxBudget)}`);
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

        // O. Specifiek product of toepassing zoeken (alleen bij duidelijke product/tag-matches)
        if (directMatches.length === 1 || (directMatches.length > 1 && directMatches[0].score > directMatches[1].score + 3)) {
            const top = directMatches[0].prod;
            lastMentionedProduct = top;
            return (
                `<b>${top.name}</b> (${top.category})<br>` +
                `💰 Prijs: <b>${top.priceText}</b><br>` +
                `📝 ${top.desc}<br>` +
                `🎨 Keuze uit 9 kleuren.`
            );
        }

        if (directMatches.length > 1) {
            lastMentionedProduct = directMatches[0].prod;
            const topList = directMatches.slice(0, 5).map(m => `• <b>${m.prod.name}</b> (${m.prod.priceText}) – ${m.prod.desc}`).join("<br>");
            return `Passende producten:<br>${topList}`;
        }

        // P. Eerlijke fallback (Engels of Nederlands, nooit gokken)
        if (looksLikeEnglish(q)) {
            return (
                "I'm not sure about that and don't want to guess. For questions or help, please email <b>minimakers3dprint@gmail.com</b>."
            );
        }

        return (
            "Dat weet ik niet zeker. Voor vragen of overleg kun je mailen naar <b>minimakers3dprint@gmail.com</b>.<br>" +
            "Je kunt mij wel vragen naar onze 34 producten, totaalprijzen, kortingscodes, sorteren op prijs, budget/categorie, 9 kleuren, PLA, verzending vanaf €3,95, eigen bezorging in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord, betalen via betaalverzoek, retourneren, garantie of het WhatsApp-kanaal."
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
