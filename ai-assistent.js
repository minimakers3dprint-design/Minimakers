// Minimakers Slimme AI Assistent v36 (100% Lokaal, Gezellig, Slim, Gratis & Mobiel-Vriendelijk)
document.addEventListener("DOMContentLoaded", () => {
    const whatsappChannelUrl = "https://whatsapp.com/channel/0029VbBbe716rsQy2q04rj1b";
    const youtubeChannelHandle = "@minimakers3d123";
    const youtubeChannelUrl = "https://www.youtube.com/@minimakers3d123";
    const memoryStorageKey = "minimakers_ai_memory_v1";

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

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
            desc: "Lichtgewicht onbreekbare 3D-geprinte kerstballen (alleen per set van 3 stuks) voor in de boom.",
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
            tags: ["toothpaste", "squeezer", "tandpasta", "knijper", "tube", "bad", "badkamer", "gadget"]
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
            tags: ["toilet", "paper", "holder", "wc", "wcrol", "wc rol", "toiletpapier", "bad", "badkamer", "gadget"]
        },
        {
            name: "2 in 1 Organizer",
            price: 5.00,
            priceText: "€5,00",
            category: "Gadgets",
            image: "watten.jpg",
            desc: "Dubbele dispenser voor wattenstaafjes en wattenschijfjes.",
            tags: ["2 in 1", "organizer", "opbergen", "bad", "badkamer", "wattenstaafjes", "wattenschijfjes", "gadget"]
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

    const roomRecommendations = {
        "keuken": {
            label: "in de keuken",
            names: ["Can Opener", "Fruit Washer", "Egg Seperator"]
        },
        "badkamer": {
            label: "in de badkamer",
            names: ["Toothpaste Squeezer", "Toilet Paper Holder", "2 in 1 Organizer"]
        },
        "bad": {
            label: "bij het bad / in de badkamer",
            names: ["Toothpaste Squeezer", "Toilet Paper Holder", "2 in 1 Organizer"]
        },
        "bureau": {
            label: "op je bureau",
            names: ["Phone Holder"]
        },
        "tafel": {
            label: "op tafel",
            names: ["Pistache Bowl", "Pringles Tray", "Phone Holder", "Kerstschaal", "Christmas Dinner Set", "Christmas Tree", "Hexagon Christmas Tree"]
        },
        "schuur": {
            label: "in de schuur",
            names: [],
            emptyNote: "Voor in de schuur hebben we helaas geen specifieke producten op de webshop. Voor een eigen ontwerp kunt u gerust kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>."
        }
    };

    // =========================================================================
    // GEZELLIGE PRAATJES-ENGINE (VRIENDELIJKE U-VORM + BRUGGETJE NAAR SHOP)
    // =========================================================================

    function pickRandom(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    function buildSurpriseMeReply() {
        const chosen = pickRandom(products);
        lastMentionedProduct = chosen;
        const tips = [
            "Lekker om in een van onze 9 kleuren te laten printen!",
            "Ideaal om cadeau te doen of zelf te gebruiken.",
            "Alle 3D-prints worden vers voor u geprint uit veilig PLA."
        ];
        return (
            `🎲 <b>Verrassingstip:</b> <b>${chosen.name}</b> (${chosen.priceText}) — <i>${chosen.category}</i><br>` +
            `${chosen.desc}<br>` +
            `<span style="font-size:12px;">${pickRandom(tips)}</span>` +
            `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(chosen.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>`
        );
    }

    function buildBundleSuggestionReply(cleanQ) {
        const budget = extractMaxBudget(cleanQ) ?? 6.00;
        let pool = [...products];
        if (cleanQ.includes("fidget") || cleanQ.includes("friemel")) {
            pool = pool.filter(p => p.category === "Fidgets & Toys");
        } else if (cleanQ.includes("gadget") || cleanQ.includes("handig")) {
            pool = pool.filter(p => p.category === "Gadgets");
        } else if (cleanQ.includes("kerst") || cleanQ.includes("feestdag")) {
            pool = pool.filter(p => p.category === "Feestdagen");
        }

        const affordable = pool.filter(p => p.price <= budget).sort((a, b) => b.price - a.price);
        const picked = [];
        let total = 0;
        const usedNames = new Set();

        for (const item of affordable) {
            if (picked.length >= 3) break;
            if (!usedNames.has(item.name) && total + item.price <= budget) {
                picked.push(item);
                usedNames.add(item.name);
                total += item.price;
            }
        }

        if (picked.length === 0) {
            return `Binnen een budget van <b>${formatEuro(budget)}</b> lukt een pakketje helaas niet (onze laagste prijs is <b>€1,00</b>). Wilt u een iets hoger budget proberen?`;
        }

        lastMentionedProduct = picked[0];
        const itemsHtml = picked.map(p =>
            `• <b>${p.name}</b> (${p.priceText}) ` +
            `<button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(p.name)}" class="mm-ai-action-btn">+ ${escapeHtml(p.name)}</button>`
        ).join("<br>");

        return (
            `Hier is een leuk pakketje binnen <b>${formatEuro(budget)}</b>:<br>` +
            `${itemsHtml}<br>` +
            `<b>Pakketprijs: ${formatEuro(total)}</b> (exclusief eventuele verzending vanaf €3,95).`
        );
    }

    function tryDirectSmartRecommendation(cleanQ) {
        const asksRec = /\b(?:raad\s+(?:je|jij|u)\s+aan|aanrader|aanraders|suggestie|suggesties|advies|wat\s+(?:is\s+t|is\s+het)\s+beste|iets\s+vets)\b/.test(cleanQ);
        if (!asksRec) return null;

        const budget = extractMaxBudget(cleanQ);
        let candidates = [...products];
        let filters = [];

        if (cleanQ.includes("fidget") || cleanQ.includes("friemel") || cleanQ.includes("klik")) {
            candidates = candidates.filter(p => p.category === "Fidgets & Toys");
            filters.push("Fidgets & Toys");
        } else if (cleanQ.includes("gadget") || cleanQ.includes("handig")) {
            candidates = candidates.filter(p => p.category === "Gadgets");
            filters.push("Gadgets");
        } else if (cleanQ.includes("kerst") || cleanQ.includes("feestdag")) {
            candidates = candidates.filter(p => p.category === "Feestdagen");
            filters.push("Feestdagen");
        }

        if (budget !== null) {
            const withinBudget = candidates.filter(p => p.price <= budget);
            if (withinBudget.length > 0) {
                candidates = withinBudget;
                filters.push(`tot ${formatEuro(budget)}`);
            }
        }

        if (candidates.length === 0) return null;
        candidates.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || a.price - b.price);
        const top = candidates.slice(0, 3);
        lastMentionedProduct = top[0];

        const headerLabel = filters.length > 0 ? ` (${filters.join(" • ")})` : "";
        return (
            `Dit raad ik u aan${headerLabel}:<br>` +
            top.map(p =>
                `• <b>${p.name}</b> (${p.priceText}) – ${p.desc} ` +
                `<button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(p.name)}" class="mm-ai-action-btn">+ In winkelmand</button>`
            ).join("<br>")
        );
    }

    function getSmallTalkReply(cleanQ, words) {
        const safeName = userMemory.name ? escapeHtml(userMemory.name) : "";
        const who = safeName ? ` <b>${safeName}</b>` : "";
        const whoComma = safeName ? `, <b>${safeName}</b>` : "";
        const shopBridge = pickRandom([
            "Kan ik ondertussen nog ergens mee helpen op de webshop?",
            "Bent u nog op zoek naar iets leuks of handigs in de shop?",
            "Zal ik anders iets leuks voor u opzoeken tussen onze 34 3D-prints?",
            "Laat het gerust weten als ik nog iets voor u mag opzoeken of in uw winkelmand mag zetten!"
        ]);

        if (/\b(?:goedemorgen|goeiemorgen|morgen)\b/.test(cleanQ) && words.length <= 5) {
            return pickRandom([
                `Goedemorgen${who}! Lekker fris begonnen vandaag? ${shopBridge}`,
                `Een hele goedemorgen${who}! Ik zit er al helemaal klaar voor. ${shopBridge}`,
                `Goedemorgen${who}! Hopelijk heeft u een fijne start van de dag. ${shopBridge}`
            ]);
        }
        if (/\b(?:goedemiddag|goeiemiddag)\b/.test(cleanQ) && words.length <= 5) {
            return pickRandom([
                `Goedemiddag${who}! Gezellig dat u langskomt. ${shopBridge}`,
                `Een hele goedemiddag${who}! Alles lekker op rolletjes vandaag? ${shopBridge}`
            ]);
        }
        if (/\b(?:goedenavond|goeieavond|goedeavond)\b/.test(cleanQ) && words.length <= 5) {
            return pickRandom([
                `Goedenavond${who}! Lekker rustig aan het rondkijken? ${shopBridge}`,
                `Een hele goedenavond${who}! Gezellig dat u even binnenwipt. ${shopBridge}`
            ]);
        }
        if (/\b(?:welterusten|slaap lekker|ik ga slapen|naar bed)\b/.test(cleanQ)) {
            return pickRandom([
                `Alvast welterusten${who}! Slaap lekker en tot een volgende keer op de webshop.`,
                `Slaap lekker${who}! Mocht u morgen nog een leuke fidget of gadget zoeken, dan sta ik weer voor u klaar.`
            ]);
        }
        if (/\b(?:doei|tot ziens|fijne dag|fijn weekend|fijne avond|later|laterz|houdoe|aju|bye|goodbye)\b/.test(cleanQ) && words.length <= 6) {
            return pickRandom([
                `Tot ziens${who}! Een hele fijne dag gewenst en graag tot een volgende keer.`,
                `Doei${who}! Leuk dat u er even was. Fijne dag verder!`
            ]);
        }
        if (
            cleanQ.includes("hoe gaat het") || cleanQ.includes("hoe gaat t") || cleanQ.includes("alles goed") ||
            cleanQ.includes("hoe is het") || cleanQ.includes("hoe voel je je") || cleanQ.includes("lekker bezig") ||
            cleanQ.includes("hoe staat het leven") || cleanQ.includes("alles lekker") || cleanQ.includes("faka")
        ) {
            return pickRandom([
                `Met mij gaat het helemaal top${whoComma}! Lekker digitaal aan het meedenken tussen alle 3D-prints. Hoe gaat het met u? ${shopBridge}`,
                `Heel goed hoor${whoComma}, dank u wel voor het vragen! Ik heb er weer helemaal zin in vandaag. Hoe is uw dag tot nu toe?`,
                `Hier draait alles op volle toeren${whoComma}! Gezellig dat u het vraagt. Hoe gaat het met u? ${shopBridge}`
            ]);
        }
        if (/\b(?:met mij gaat het goed|gaat goed|prima|hartstikke goed|super|lekker|top|geweldig|chill)\b/.test(cleanQ) && words.length <= 7) {
            return pickRandom([
                `Kijk, dat hoor ik graag${whoComma}! Zo houden. ${shopBridge}`,
                `Fijn om te horen${whoComma}! Met een goed humeur shopt het extra lekker. ${shopBridge}`,
                `Helemaal mooi${whoComma}! Daar word ik zelf ook vrolijk van. ${shopBridge}`
            ]);
        }
        if (/\b(?:ik verveel me|verveel me|saai|niks te doen|niets te doen)\b/.test(cleanQ)) {
            return pickRandom([
                `Oei, verveling is ook maar saai${whoComma}! Gelukkig hebben we 12 verschillende <b>Fidgets &amp; Toys</b> om lekker mee te klikken of te draaien. Zal ik er een paar laten zien?`,
                `Daar weet ik wel raad mee${whoComma}! Even lekker friemelen met een <b>Multiclicker</b> (€2,50) of <b>Infinity Cube</b> (€2,00) doet wonderen. Zal ik onze fidgets voor u filteren?`
            ]);
        }
        if (/\b(?:ik ben moe|ben moe|slaaptekort|kapot|geen energie|slaperig)\b/.test(cleanQ)) {
            return pickRandom([
                `Rustig aan vandaag${whoComma}! Hopelijk kunt u straks even lekker ontspannen. ${shopBridge}`,
                `Klinkt alsof u toe bent aan een rustmomentje${whoComma}. Geen haast hoor, kijk lekker op uw gemak rond!`
            ]);
        }
        if (/\b(?:ik ben blij|vrolijk|zin in|enthousiast)\b/.test(cleanQ)) {
            return pickRandom([
                `Wat gezellig${whoComma}! Die goede energie werkt aanstekelijk. ${shopBridge}`,
                `Heerlijk toch${whoComma}! Zullen we die goede bui vieren met iets leuks uit de shop?`
            ]);
        }
        if (/\b(?:stress|druk|drukke dag|hectisch)\b/.test(cleanQ)) {
            return pickRandom([
                `Pfoe, even ademhalen${whoComma}! Soms helpt een rustige fidget zoals de <b>Infinity Cube</b> (€2,00) of <b>Gyro Ring</b> (€1,50) om even te ontspannen. Kan ik ergens mee helpen?`,
                `Wat een drukte${whoComma}! Neem vooral uw tijd hier, ik denk graag rustig met u mee.`
            ]);
        }
        if (/\b(?:grap|grapje|mop|moppen|humor|maak me aan het lachen|iets grappigs)\b/.test(cleanQ)) {
            return pickRandom([
                `Waarom heeft een 3D-printer nooit ruzie? Omdat hij alles laagje voor laagje opbouwt! 😄 ${shopBridge}`,
                `Wat zegt de ene fidget tegen de andere? "Niet zo draaien, ik word er duizelig van!" 😄 ${shopBridge}`,
                `Waarom zijn onze 3D-geprinte kerstballen zo relaxed? Omdat ze toch niet kunnen breken! 😄 ${shopBridge}`
            ]);
        }
        if (/^(?:haha+|hihi+|hehe+|lol+|lmao+|😂+|😄+|🤣+)$/.test(cleanQ) || (cleanQ.includes("haha") && words.length <= 4)) {
            return pickRandom([
                `Haha, gezellig toch${whoComma}! ${shopBridge}`,
                `Mooi dat u erom kunt lachen${whoComma}! ${shopBridge}`
            ]);
        }
        if (/\b(?:goede bot|slimme bot|leuke bot|je bent leuk|je bent aardig|je bent grappig|wat gezellig|super behulpzaam|lekker bezig|topper|held)\b/.test(cleanQ)) {
            return pickRandom([
                `Dank u wel${whoComma}, daar krijg ik bijna digitale rode wangen van! ${shopBridge}`,
                `Wat aardig van u${whoComma}! Ik doe mijn best om het hier een beetje gezellig te houden. ${shopBridge}`,
                `Haha, dank u wel${whoComma}! Samen maken we er een mooi bezoek van. ${shopBridge}`
            ]);
        }
        if (/\b(?:ben je een robot|ben je een ai|ben je echt|ben je een mens|wie ben jij|wat ben jij)\b/.test(cleanQ)) {
            return pickRandom([
                `Ik ben de digitale assistent van <b>Minimakers</b>${whoComma} — dus geen mens van vlees en bloed, maar wel altijd vrolijk en 24/7 wakker! ${shopBridge}`,
                `Ik ben een slim stukje code op de webshop van Noah en Melle${whoComma}. Geen koffie nodig, altijd klaar om te helpen! ${shopBridge}`
            ]);
        }
        if (/\b(?:slaap je|eet je|drink je|heb je hobby|wat doe je in je vrije tijd|verveel jij je)\b/.test(cleanQ)) {
            return pickRandom([
                `Ik slaap nooit, ik tel 's nachts stiekem alle 34 producten en 9 kleuren na! ${shopBridge}`,
                `Mijn grootste hobby is klanten helpen kiezen tussen al die leuke fidgets en gadgets${whoComma}. ${shopBridge}`
            ]);
        }
        if (/\b(?:het regent|regen|slecht weer|koud buiten|zon schijnt|lekker weer|mooi weer)\b/.test(cleanQ)) {
            return pickRandom([
                `Met dat weer is het binnen op de bank rondsnuffelen op een webshop eigenlijk het allerbeste plan${whoComma}! ${shopBridge}`,
                `Ja, het weer doet lekker zijn eigen zin! Gelukkig zit u hier heerlijk droog achter uw scherm${whoComma}. ${shopBridge}`
            ]);
        }
        if (/\b(?:weekend|vrijdag|zaterdag|zondag|maandag|vakantie)\b/.test(cleanQ) && words.length <= 7 && !cleanQ.includes("bezorg")) {
            return pickRandom([
                `Altijd fijn om even bij te komen en lekker rond te kijken${whoComma}! ${shopBridge}`,
                `Heerlijk toch${whoComma}! Hebt u nog leuke plannen, of bent u gewoon gezellig aan het rondkijken?`
            ]);
        }
        if (/\b(?:koffie|thee|honger|eten|lunch|avondeten|chips|pistache|snoep)\b/.test(cleanQ) && words.length <= 7 && !cleanQ.includes("bowl") && !cleanQ.includes("pringles")) {
            return pickRandom([
                `Klinkt goed${whoComma}! (En mocht u straks pistachenootjes of Pringles pakken: daar hebben we heel toevallig de <b>Pistache Bowl</b> en <b>Pringles Tray</b> voor 😉). ${shopBridge}`,
                `Eet of drink smakelijk alvast${whoComma}! Kijk ondertussen gerust even rond.`
            ]);
        }
        if (/\b(?:huiswerk|toets|leren|studeren|pauze|op school|op werk)\b/.test(cleanQ) && words.length <= 7 && !cleanQ.includes("50") && !cleanQ.includes("korting")) {
            return pickRandom([
                `Even een korte pauze is altijd slim${whoComma}! Daarna kunt u er weer fris tegenaan. ${shopBridge}`,
                `Succes daarmee${whoComma}! En mocht u iets zoeken om tussendoor even mee te friemelen, dan weet u mij te vinden.`
            ]);
        }
        if (/\b(?:3d printen is cool|3d printen is gaaf|vind 3d printen leuk|hou van 3d)\b/.test(cleanQ)) {
            return pickRandom([
                `Ja, gaaf hè${whoComma}! Het blijft bijzonder hoe je van een digitaal ontwerp ineens iets echts in uw handen heeft. ${shopBridge}`,
                `Helemaal mee eens${whoComma}! Elke keer weer leuk om te zien hoe zo'n print laagje voor laagje ontstaat. ${shopBridge}`
            ]);
        }
        if (["ok", "oke", "oké", "top", "nice", "cool", "gaaf", "leuk", "duidelijk", "snap ik", "prima", "goed", "gezellig", "zeker", "ja", "tuurlijk"].includes(cleanQ)) {
            return pickRandom([
                `Helemaal goed${whoComma}! ${shopBridge}`,
                `Top${whoComma}! Zeg het maar als u nog een vraag heeft of ergens naar wilt kijken.`,
                `Mooi zo${whoComma}! Waar kan ik u nu nog mee van dienst zijn?`
            ]);
        }

        return null;
    }

    // =========================================================================
    // KEUZEHULP & INTERACTIEVE DOORVRAAG-WIZARD (ALLEEN BIJ ECHTE TWIJFEL-ZINNEN)
    // =========================================================================

    const decisionTriggerPhrases = [
        "ik wil wat kopen maar ik weet niet wat",
        "ik wil iets kopen maar ik weet niet wat",
        "ik wil wat kopen maar weet niet wat",
        "ik wil iets kopen maar weet niet wat",
        "ik wil graag wat kopen maar ik weet niet wat",
        "ik wil graag iets kopen maar ik weet niet wat",
        "ik weet niet wat ik moet kopen",
        "ik weet niet wat ik zal kopen",
        "ik weet niet wat ik zou kopen",
        "ik weet niet wat ik wil kopen",
        "ik weet niet welk product ik moet kiezen",
        "ik weet niet welk product ik wil",
        "ik weet niet welk product het beste is",
        "weet niet wat ik moet kiezen",
        "weet niet wat ik moet kopen",
        "weet niet welk product",
        "ik twijfel",
        "ik twijfel nog",
        "ik twijfel erg",
        "ik twijfel heel erg",
        "ik twijfel tussen",
        "ik betwijfel welk product",
        "ik betwijfel wat ik",
        "ik betwijfel welke",
        "ik kan niet kiezen",
        "kan niet kiezen",
        "moeilijk kiezen",
        "lastig kiezen",
        "geen idee wat ik moet kopen",
        "geen idee wat ik wil",
        "geen idee welk product",
        "ik ben er nog niet uit",
        "ik kom er niet uit",
        "ik zie door de bomen het bos niet meer",
        "zoveel keus",
        "te veel keuze",
        "help me kiezen",
        "help mij kiezen",
        "kun je me helpen kiezen",
        "kun je mij helpen kiezen",
        "kunt u mij helpen kiezen",
        "wil je me helpen kiezen",
        "helpen met kiezen",
        "hulp bij kiezen",
        "hulp nodig bij kiezen",
        "keuzehulp",
        "doe een keuzehulp",
        "start keuzehulp",
        "geef me advies",
        "geef mij advies",
        "kun je mij adviseren",
        "kunt u mij adviseren",
        "wat adviseer je",
        "wat adviseert u",
        "wat raad je aan",
        "wat raadt u aan",
        "wat raad jij aan",
        "wat is een aanrader",
        "wat zijn aanraders",
        "wat zal ik kopen",
        "wat zou ik kopen",
        "wat moet ik kopen",
        "welk product past bij mij",
        "welk product raden jullie aan",
        "welke moet ik nemen",
        "welke zal ik nemen",
        "welke zou jij kiezen",
        "ik zoek iets leuks",
        "ik zoek wat leuks",
        "ik ben op zoek naar iets leuks",
        "ik ben op zoek naar wat leuks",
        "ik zoek iets handigs",
        "ik zoek wat handigs",
        "ik zoek iets cools",
        "ik zoek iets vets",
        "ik zoek iets grappigs",
        "ik zoek een cadeautje maar weet niet wat",
        "ik zoek een cadeau maar weet niet wat",
        "cadeau idee",
        "cadeau ideeen",
        "cadeau ideeën",
        "inspiratie nodig",
        "ik heb inspiratie nodig",
        "geef me inspiratie",
        "verras me",
        "verras mij",
        "kies maar iets",
        "kies iets voor mij",
        "bepaal jij maar",
        "wat past bij mij",
        "doe eens een voorstel",
        "doe een suggestie",
        "heb je suggesties",
        "heeft u suggesties",
        "wat kopen jullie het meest"
    ];

    function isWizardStopCommand(cleanQ) {
        return (
            /\bstop(?:\s+keuzehulp|\s+wizard|\s+hiermee)?\b/.test(cleanQ) ||
            cleanQ.includes("laat maar") ||
            cleanQ.includes("annuleer") ||
            cleanQ.includes("toch niet") ||
            cleanQ === "nee"
        );
    }

    function isNonWizardDomainQuestion(cleanQ) {
        return (
            cleanQ.includes("winkelmand") ||
            cleanQ.includes("verzend") ||
            cleanQ.includes("bezorg") ||
            cleanQ.includes("kleuren") ||
            cleanQ.includes("hoe heet ik") ||
            cleanQ.includes("hoe gaat het") ||
            cleanQ.includes("adres") ||
            cleanQ.includes("waar zitten") ||
            cleanQ.includes("winkel") ||
            cleanQ.includes("openingstijd") ||
            cleanQ.includes("hoe laat") ||
            cleanQ.includes("school") ||
            cleanQ.includes("bulk") ||
            cleanQ.includes("50 stuks") ||
            cleanQ.includes("200 stuks") ||
            cleanQ.includes("korting") ||
            cleanQ.includes("betal") ||
            cleanQ.includes("betaal") ||
            cleanQ.includes("ideal") ||
            cleanQ.includes("tikkie") ||
            cleanQ.includes("paypal") ||
            cleanQ.includes("contant") ||
            cleanQ.includes("inpak") ||
            cleanQ.includes("cadeauverpakking") ||
            cleanQ.includes("verpakking") ||
            cleanQ.includes("voedselveilig") ||
            cleanQ.includes("vaatwasser") ||
            cleanQ.includes("magnetron") ||
            cleanQ.includes("afwassen") ||
            /\bpla\b/.test(cleanQ) ||
            cleanQ.includes("retour") ||
            cleanQ.includes("garantie") ||
            cleanQ.includes("kapot") ||
            cleanQ.includes("voorraad") ||
            cleanQ.includes("levertijd") ||
            cleanQ.includes("track") ||
            cleanQ.includes("trace") ||
            cleanQ.includes("volgen") ||
            cleanQ.includes("wijzig") ||
            cleanQ.includes("contact") ||
            cleanQ.includes("mail") ||
            cleanQ.includes("kvk") ||
            cleanQ.includes("telefoon") ||
            cleanQ.includes("klacht") ||
            cleanQ.includes("boos") ||
            cleanQ.includes("eigen ontwerp") ||
            cleanQ.includes("maatwerk")
        );
    }

    function matchesDecisionHelperIntent(cleanQ) {
        if (isWizardStopCommand(cleanQ) || isNonWizardDomainQuestion(cleanQ)) {
            return false;
        }
        if (decisionTriggerPhrases.some(phrase => cleanQ.includes(phrase))) {
            return true;
        }
        const hasVagueBuy = (cleanQ.includes("kopen") || cleanQ.includes("bestellen") || cleanQ.includes("kiezen") || cleanQ.includes("zoeken") || cleanQ.includes("zoek")) &&
            (cleanQ.includes("weet niet") || cleanQ.includes("twijfel") || cleanQ.includes("betwijfel") || cleanQ.includes("geen idee") || cleanQ.includes("iets") || cleanQ.includes("wat"));
        const hasAskHelp = (cleanQ.includes("help") || cleanQ.includes("advies") || cleanQ.includes("suggestie") || cleanQ.includes("aanrad")) &&
            (cleanQ.includes("kiezen") || cleanQ.includes("product") || cleanQ.includes("kopen") || cleanQ.includes("cadeau") || cleanQ.includes("mij") || cleanQ.includes("me"));
        return hasVagueBuy || hasAskHelp;
    }

    let advisorState = null;

    function renderAdvisorButtons(options) {
        return `<div class="mm-ai-msg-actions">` +
            options.map(opt =>
                `<button type="button" data-mm-action="advisor-answer" data-val="${escapeHtml(opt.value)}" class="mm-ai-action-btn mm-ai-action-btn--secondary">${escapeHtml(opt.label)}</button>`
            ).join("") +
            `</div>`;
    }

    function startAdvisorWizard(initialHint = "") {
        advisorState = {
            step: "category",
            category: null,
            subStyle: null,
            maxBudget: null
        };

        if (initialHint.includes("cadeau")) {
            advisorState.category = "cadeau";
            advisorState.step = "subStyle";
            return askAdvisorSubStyle();
        }
        if (initialHint.includes("fidget") || initialHint.includes("verveel") || initialHint.includes("friemel")) {
            advisorState.category = "fidget";
            advisorState.step = "subStyle";
            return askAdvisorSubStyle();
        }
        if (initialHint.includes("handig") || initialHint.includes("gadget")) {
            advisorState.category = "gadget";
            advisorState.step = "subStyle";
            return askAdvisorSubStyle();
        }
        if (initialHint.includes("kerst") || initialHint.includes("feestdag")) {
            advisorState.category = "feestdagen";
            advisorState.step = "subStyle";
            return askAdvisorSubStyle();
        }

        const who = userMemory.name ? `, ${escapeHtml(userMemory.name)}` : "";
        return (
            `Ik help u graag om het juiste product te vinden${who}! Ik stel u even <b>3 korte vragen</b> (typ <i>"stop"</i> als u wilt stoppen).<br><br>` +
            `<b>Vraag 1 van 3:</b> Waar bent u vooral naar op zoek?` +
            renderAdvisorButtons([
                { label: "🧩 Friemelen (Fidgets)", value: "fidget" },
                { label: "🛠️ Handig in huis (Gadgets)", value: "gadget" },
                { label: "🎄 Voor Kerst (Feestdagen)", value: "feestdagen" },
                { label: "🎁 Een cadeautje", value: "cadeau" }
            ])
        );
    }

    function askAdvisorSubStyle() {
        const cat = advisorState.category;

        if (cat === "fidget") {
            return (
                `<b>Vraag 2 van 3:</b> Wat vindt u het fijnst bij een fidget?` +
                renderAdvisorButtons([
                    { label: "🔘 Klikken & schakelen", value: "klik" },
                    { label: "🤫 Stil draaien & bewegen", value: "stil" },
                    { label: "🎨 2 kleuren", value: "tweekleuren" },
                    { label: "✨ Maakt niet uit", value: "alles" }
                ])
            );
        }

        if (cat === "gadget") {
            return (
                `<b>Vraag 2 van 3:</b> Waar wilt u de gadget vooral gebruiken?` +
                renderAdvisorButtons([
                    { label: "🍽️ Op tafel of bureau", value: "tafel" },
                    { label: "🍳 In de keuken", value: "keuken" },
                    { label: "🚿 In de badkamer", value: "badkamer" },
                    { label: "🔑 Sleutels, pasjes of opladen", value: "opbergen" }
                ])
            );
        }

        if (cat === "feestdagen") {
            return (
                `<b>Vraag 2 van 3:</b> Wat voor kerstproduct spreekt u het meest aan?` +
                renderAdvisorButtons([
                    { label: "🎄 Tafel of kast", value: "kersttafel" },
                    { label: "🔴 Kerstballen voor boom", value: "boom" },
                    { label: "🧩 Kerst-fidget", value: "kerstfidget" }
                ])
            );
        }

        return (
            `<b>Vraag 2 van 3:</b> Voor wie zoekt u ongeveer een cadeau?` +
            renderAdvisorButtons([
                { label: "🧒 Kind of tiener", value: "kind" },
                { label: "🧑 Volwassene", value: "volwassene" },
                { label: "🎄 In kerstsfeer", value: "kerstcadeau" },
                { label: "🙌 Voor iedereen", value: "iedereen" }
            ])
        );
    }

    function askAdvisorBudget() {
        return (
            `<b>Vraag 3 van 3:</b> Wat mag het maximaal ongeveer kosten?` +
            renderAdvisorButtons([
                { label: "💶 Tot €1,50", value: "1.50" },
                { label: "💶 Tot €2,50", value: "2.50" },
                { label: "💶 Tot €5,00", value: "5.00" },
                { label: "💶 Tot €10,00 (alles)", value: "10.00" }
            ])
        );
    }

    function computeAdvisorRecommendation() {
        const state = advisorState;
        advisorState = null;
        if (!state) return "";

        let candidates = [...products];
        let reasonParts = [];
        let safetyNote = "";

        if (state.category === "fidget") {
            candidates = candidates.filter(p => p.category === "Fidgets & Toys");
            reasonParts.push("Fidgets & Toys");

            if (state.subStyle === "klik") {
                candidates = candidates.filter(p => ["Multiclicker", "Bobatea Switch", "Schakelfidget", "Toggle Switch", "Pop Up Fidget"].includes(p.name));
                reasonParts.push("klikken & schakelen");
            } else if (state.subStyle === "stil") {
                candidates = candidates.filter(p => ["Infinity Cube", "Infinity Ball", "Gyro Ring", "Spiraal Fidget", "Hexagon Fidget"].includes(p.name));
                reasonParts.push("stil & rustig friemelen");
            } else if (state.subStyle === "tweekleuren") {
                candidates = candidates.filter(p => p.twoColors);
                reasonParts.push("in twee kleuren");
            }
        } else if (state.category === "gadget") {
            candidates = candidates.filter(p => p.category === "Gadgets");
            reasonParts.push("Gadgets");

            if (state.subStyle === "tafel") {
                candidates = candidates.filter(p => ["Phone Holder", "Pringles Tray", "Pistache Bowl", "Chopstick Helper"].includes(p.name));
                reasonParts.push("voor op tafel of bureau");
            } else if (state.subStyle === "keuken") {
                candidates = candidates.filter(p => ["Can Opener", "Egg Seperator", "Fruit Washer"].includes(p.name));
                reasonParts.push("voor in de keuken");
            } else if (state.subStyle === "badkamer") {
                candidates = candidates.filter(p => ["Toothpaste Squeezer", "Toilet Paper Holder", "2 in 1 Organizer"].includes(p.name));
                reasonParts.push("voor in de badkamer");
            } else if (state.subStyle === "opbergen") {
                candidates = candidates.filter(p => ["Charge Shelf", "Card Holder", "Key Organizer", "Balloon Helper"].includes(p.name));
                reasonParts.push("voor sleutels, pasjes of opladen");
            }
        } else if (state.category === "feestdagen") {
            candidates = candidates.filter(p => p.category === "Feestdagen");
            reasonParts.push("Feestdagen");

            if (state.subStyle === "kersttafel") {
                candidates = candidates.filter(p => ["Christmas Dinner Set", "Christmas Tree", "Hexagon Christmas Tree", "Kerstschaal"].includes(p.name));
                reasonParts.push("kerstdecoratie voor tafel/kast");
            } else if (state.subStyle === "boom") {
                candidates = candidates.filter(p => p.name === "Kerstbal");
                reasonParts.push("voor in de kerstboom");
            } else if (state.subStyle === "kerstfidget") {
                candidates = candidates.filter(p => ["Christmas Hexagon", "Slinky Christmas Fidget", "Snowflake Spinner"].includes(p.name));
                reasonParts.push("kerst-fidgets");
            }
        } else if (state.category === "cadeau") {
            reasonParts.push("cadeau-idee");
            if (state.subStyle === "kind") {
                candidates = candidates.filter(p => p.category === "Fidgets & Toys");
                reasonParts.push("voor een kind of tiener");
                safetyNote = `<div style="margin-top:6px;font-size:12px;"><i>Let op: er zijn soms kleine onderdelen (extra alert bij jonge kinderen) en onze 3D-prints zijn geen kauwspeelgoed voor huisdieren.</i></div>`;
            } else if (state.subStyle === "volwassene") {
                candidates = candidates.filter(p => ["Phone Holder", "Card Holder", "Pringles Tray", "Fruit Washer", "Key Organizer", "Pistache Bowl"].includes(p.name));
                reasonParts.push("voor een volwassene");
            } else if (state.subStyle === "kerstcadeau") {
                candidates = candidates.filter(p => p.category === "Feestdagen");
                reasonParts.push("in kerstsfeer");
            } else {
                candidates = candidates.filter(p => ["Multiclicker", "Infinity Cube", "Phone Holder", "Pringles Tray", "Pistache Bowl"].includes(p.name));
                reasonParts.push("geschikt voor iedereen");
            }
        }

        const beforeBudget = [...candidates];
        if (state.maxBudget !== null && !isNaN(state.maxBudget)) {
            candidates = candidates.filter(p => p.price <= state.maxBudget);
            reasonParts.push(`tot ${formatEuro(state.maxBudget)}`);
        }

        let budgetNote = "";
        if (candidates.length === 0 && beforeBudget.length > 0) {
            beforeBudget.sort((a, b) => a.price - b.price);
            candidates = [beforeBudget[0]];
            budgetNote = `<br><i>Binnen uw exacte budget zat geen match in deze richting, dus dit is het dichtstbijzijnde alternatief:</i>`;
        } else if (candidates.length === 0) {
            candidates = [products.find(p => p.name === "Multiclicker"), products.find(p => p.name === "Phone Holder")].filter(Boolean);
        }

        candidates.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
        const topPicks = candidates.slice(0, 3);
        lastMentionedProduct = topPicks[0] || null;

        const cardsHtml = topPicks.map(p =>
            `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--mm-ai-border);">` +
            `<b>${p.name}</b> — <b>${p.priceText}</b> (${p.category})<br>` +
            `<span style="font-size:12px;">${p.desc}</span>` +
            `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(p.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>` +
            `</div>`
        ).join("");

        return (
            `Op basis van uw antwoorden (<b>${reasonParts.join(" • ")}</b>) raad ik dit aan:${budgetNote}` +
            cardsHtml +
            safetyNote +
            `<div style="margin-top:8px;font-size:12px;">Wilt u opnieuw kiezen? Typ dan gerust <i>"help me kiezen"</i>.</div>`
        );
    }

    function processAdvisorStep(rawInput) {
        if (!advisorState) return startAdvisorWizard();
        const lower = rawInput.toLowerCase().trim();

        if (isWizardStopCommand(lower)) {
            advisorState = null;
            return "Geen probleem, ik heb de keuzehulp gestopt! Waarmee kan ik u verder helpen?";
        }

        if (advisorState.step === "category") {
            if (lower.includes("fidget") || lower.includes("friemel") || lower.includes("toy") || lower.includes("speel")) {
                advisorState.category = "fidget";
            } else if (lower.includes("gadget") || lower.includes("handig") || lower.includes("huis") || lower.includes("praktisch")) {
                advisorState.category = "gadget";
            } else if (lower.includes("feestdag") || lower.includes("kerst")) {
                advisorState.category = "feestdagen";
            } else if (lower.includes("cadeau") || lower.includes("kado") || lower.includes("iemand")) {
                advisorState.category = "cadeau";
            } else {
                return (
                    "Kies gerust een van de vier richtingen (of typ <i>\"stop\"</i> om de keuzehulp te sluiten):" +
                    renderAdvisorButtons([
                        { label: "🧩 Fidgets & Toys", value: "fidget" },
                        { label: "🛠️ Gadgets", value: "gadget" },
                        { label: "🎄 Feestdagen", value: "feestdagen" },
                        { label: "🎁 Cadeautje", value: "cadeau" }
                    ])
                );
            }
            advisorState.step = "subStyle";
            return askAdvisorSubStyle();
        }

        if (advisorState.step === "subStyle") {
            const cat = advisorState.category;
            if (cat === "fidget") {
                if (lower.includes("klik") || lower.includes("schakel") || lower.includes("geluid")) {
                    advisorState.subStyle = "klik";
                } else if (lower.includes("stil") || lower.includes("rustig") || lower.includes("draai") || lower.includes("beweeg")) {
                    advisorState.subStyle = "stil";
                } else if (lower.includes("kleur") || lower.includes("twee") || lower === "tweekleuren") {
                    advisorState.subStyle = "tweekleuren";
                } else {
                    advisorState.subStyle = "alles";
                }
            } else if (cat === "gadget") {
                if (lower.includes("tafel") || lower.includes("bureau") || lower.includes("telefoon") || lower.includes("chips") || lower.includes("noot")) {
                    advisorState.subStyle = "tafel";
                } else if (lower.includes("keuken") || lower.includes("eten") || lower.includes("koken") || lower.includes("fruit") || lower.includes("ei") || lower.includes("blik")) {
                    advisorState.subStyle = "keuken";
                } else if (lower.includes("bad") || lower.includes("wc") || lower.includes("tandpasta") || lower.includes("watten")) {
                    advisorState.subStyle = "badkamer";
                } else {
                    advisorState.subStyle = "opbergen";
                }
            } else if (cat === "feestdagen") {
                if (lower.includes("boom") || lower.includes("bal")) {
                    advisorState.subStyle = "boom";
                } else if (lower.includes("fidget") || lower.includes("spinner") || lower.includes("slinky")) {
                    advisorState.subStyle = "kerstfidget";
                } else {
                    advisorState.subStyle = "kersttafel";
                }
            } else {
                if (lower.includes("kind") || lower.includes("tiener") || lower.includes("broer") || lower.includes("zus") || lower.includes("zoon") || lower.includes("dochter")) {
                    advisorState.subStyle = "kind";
                } else if (lower.includes("volwassen") || lower.includes("moeder") || lower.includes("vader") || lower.includes("opa") || lower.includes("oma")) {
                    advisorState.subStyle = "volwassene";
                } else if (lower.includes("kerst")) {
                    advisorState.subStyle = "kerstcadeau";
                } else {
                    advisorState.subStyle = "iedereen";
                }
            }

            const inlineBudget = extractMaxBudget(lower);
            if (inlineBudget !== null) {
                advisorState.maxBudget = inlineBudget;
                return computeAdvisorRecommendation();
            }

            advisorState.step = "budget";
            return askAdvisorBudget();
        }

        if (advisorState.step === "budget") {
            const parsedNum = extractMaxBudget(lower);
            if (parsedNum !== null) {
                advisorState.maxBudget = parsedNum;
            } else if (lower.includes("maakt niet uit") || lower.includes("geen") || lower.includes("alles")) {
                advisorState.maxBudget = 10.00;
            } else {
                const rawFloat = parseFloat(lower.replace(",", "."));
                advisorState.maxBudget = (!isNaN(rawFloat) && rawFloat > 0) ? rawFloat : 10.00;
            }
            return computeAdvisorRecommendation();
        }

        advisorState = null;
        return startAdvisorWizard();
    }

    // =========================================================================
    // PERSOONLIJK GEHEUGEN (NAAM, VRIJWILLIGE PROFIELNOTITIES & VRAAGGESCHIEDENIS)
    // =========================================================================

    function loadMemory() {
        try {
            const raw = localStorage.getItem(memoryStorageKey);
            const parsed = raw ? JSON.parse(raw) : null;
            if (parsed && typeof parsed === "object") {
                return {
                    name: typeof parsed.name === "string" ? parsed.name : null,
                    stylePrefs: Array.isArray(parsed.stylePrefs) ? parsed.stylePrefs : [],
                    questions: Array.isArray(parsed.questions) ? parsed.questions : []
                };
            }
        } catch (err) {}
        return { name: null, stylePrefs: [], questions: [] };
    }

    let userMemory = loadMemory();

    function saveMemory() {
        try {
            localStorage.setItem(memoryStorageKey, JSON.stringify(userMemory));
        } catch (err) {}
    }

    function recordQuestionToMemory(rawText) {
        const trimmed = (rawText || "").trim();
        if (!trimmed) return;
        const lower = trimmed.toLowerCase();
        if (lower.includes("vergeet mijn naam") || lower.includes("vergeet geheugen") || lower.includes("wis geheugen") || lower.includes("reset geheugen")) {
            return;
        }
        userMemory.questions.push({
            text: trimmed,
            at: new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" })
        });
        if (userMemory.questions.length > 25) {
            userMemory.questions = userMemory.questions.slice(-25);
        }
        saveMemory();
    }

    function extractAndSaveUserName(rawText) {
        const namePatterns = [
            /\b(?:ik heet|mijn naam is|ik ben|noem me|noem mij|roep me|roep mij)\s+([a-zà-ÿ]{2,20})\b/i,
            /\b(?:hoi|hallo|hey),?\s+ik\s+(?:heet|ben)\s+([a-zà-ÿ]{2,20})\b/i
        ];
        for (const pat of namePatterns) {
            const m = rawText.match(pat);
            if (m && m[1]) {
                const candidate = m[1].trim();
                const blockedNames = [
                    "een", "de", "het", "blij", "moe", "klaar", "terug", "hier",
                    "op", "zoek", "aan", "benieuwd", "nieuw", "boos", "vrolijk", "er", "wat", "iets", "ziek", "druk"
                ];
                if (!blockedNames.includes(candidate.toLowerCase())) {
                    const formatted = candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
                    userMemory.name = formatted;
                    saveMemory();
                    return formatted;
                }
            }
        }
        return null;
    }

    function extractStylePreference(q) {
        const notes = [];
        if (q.includes("kort antwoord") || q.includes("hou het kort") || q.includes("kort en bondig")) {
            notes.push("korte antwoorden");
        }
        if (q.includes("stap voor stap") || q.includes("stap-voor-stap")) {
            notes.push("stap-voor-stap uitleg");
        }
        if (notes.length > 0) {
            notes.forEach(n => {
                if (!userMemory.stylePrefs.includes(n)) userMemory.stylePrefs.push(n);
            });
            saveMemory();
        }
        return notes;
    }

    function getTipResponse(q) {
        if (q.includes("kleur") || q.includes("twee kleuren")) {
            return (
                "Graag geef ik u een kleurentip:<br>" +
                "• We hebben <b>9 standaardkleuren</b>: Zwart, Wit, Rood, Lichtgroen, Oranje, Donkerblauw, Lichtblauw, Grijs en Bruin.<br>" +
                "• Bij de <b>Joy Fidget</b> (€1,50), <b>Spiraal Fidget</b> (€2,50) en <b>Pistache Bowl</b> (€10,00) kunt u zelfs een hoofd- en accentkleur combineren."
            );
        }
        if (q.includes("korting") || q.includes("bespaar") || q.includes("goedkoop")) {
            return (
                "Een handige tip voor de webshop:<br>" +
                `• Nieuwtjes en eventuele kortingscodes delen we via het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> (en als u al een code heeft, vult u die in <b>checkout stap 1</b> in).<br>` +
                "• Onze laagste productprijs is <b>€1,00</b> (zoals Toggle Switch, Can Opener en Balloon Helper) en de <b>Kerstbal</b> verkopen we alleen per set van 3 stuks voor <b>€2,00</b>."
            );
        }
        if (q.includes("bezorg") || q.includes("verzend") || q.includes("levertijd")) {
            return (
                "Graag geef ik u wat informatie over de bezorging:<br>" +
                "• We printen pas zodra we een bestelling binnenkrijgen.<br>" +
                "• Eigen bezorging geldt in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>; daarbuiten gaat verzending in Nederland vanaf <b>€3,95</b>."
            );
        }
        if (q.includes("eigen ontwerp") || q.includes("maatwerk") || q.includes("cadeau")) {
            return (
                "Een tip voor een eigen idee of cadeau:<br>" +
                "• Voor een eigen ontwerp kunt u kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> (<b>Prijs In Overleg</b>).<br>" +
                "• Let erop dat er soms kleine onderdelen zijn en dat onze 3D-prints geen kauwspeelgoed voor huisdieren zijn."
            );
        }
        return (
            "Hier zijn een paar handige tips voor de webshop:<br>" +
            "• Filter op <b>Feestdagen</b>, <b>Fidgets &amp; Toys</b> of <b>Gadgets</b>, of start onze keuzehulp met <i>\"help me kiezen\"</i>.<br>" +
            "• Bij de <b>Joy Fidget</b>, <b>Spiraal Fidget</b> en <b>Pistache Bowl</b> kunt u twee kleuren kiezen.<br>" +
            `• Via het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> delen we nieuwtjes en eventuele codes.`
        );
    }

    let lastMentionedProduct = null;
    let lastComparedPair = null;
    let lastMentionedCategory = null;
    let lastCartProduct = null;
    let pendingCartAddition = null;
    let pendingColorChange = null;

    // 2. HTML van de chatwidget opbouwen passend bij ai-assistent.css
    const widgetHTML = `
        <button id="mm-ai-launcher" type="button" aria-label="Open Minimakers AI Assistent" aria-expanded="false" aria-controls="mm-ai-window">
            <span>🤖</span>
            <span>Minimakers Hulp</span>
            <span class="mm-ai-launcher-badge">AI</span>
        </button>
        <div id="mm-ai-window" role="dialog" aria-modal="false" aria-label="Minimakers Assistent">
            <div class="mm-ai-header">
                <div class="mm-ai-title-wrap">
                    <span class="mm-ai-status-dot" aria-hidden="true"></span>
                    <div>
                        <h2 class="mm-ai-title">Minimakers Assistent</h2>
                        <p class="mm-ai-subtitle">100% lokaal • 34 3D-prints</p>
                    </div>
                </div>
                <div class="mm-ai-header-actions">
                    <button id="mm-ai-clear" type="button" class="mm-ai-icon-btn" aria-label="Wis chatvenster" title="Wis chatvenster">🗑</button>
                    <button id="mm-ai-close" type="button" class="mm-ai-icon-btn" aria-label="Sluiten" title="Sluiten">&times;</button>
                </div>
            </div>
            <div class="mm-ai-quick-actions">
                <button type="button" class="mm-ai-chip" data-q="Verras me">🎲 Verras me</button>
                <button type="button" class="mm-ai-chip" data-q="Help me kiezen">🧭 Keuzehulp</button>
                <button type="button" class="mm-ai-chip" data-q="Ga naar het winkelwagentje">🛒 Winkelmand</button>
                <button type="button" class="mm-ai-chip" data-q="Wat zijn de verzendkosten?">🚚 Bezorging</button>
                <button type="button" class="mm-ai-chip" data-q="Welke kleuren hebben jullie?">🎨 Kleuren</button>
                <button type="button" class="mm-ai-chip" data-q="Laat alleen fidgets zien">🧩 Fidgets</button>
            </div>
            <div id="mm-ai-messages" class="mm-ai-messages"></div>
            <form id="mm-ai-form" class="mm-ai-form">
                <input type="text" id="mm-ai-input" placeholder="Typ je vraag of praat gezellig..." autocomplete="off" />
                <button type="submit" id="mm-ai-send">Stuur</button>
            </form>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", widgetHTML);

    const launcher = document.getElementById("mm-ai-launcher");
    const chatWindow = document.getElementById("mm-ai-window");
    const clearBtn = document.getElementById("mm-ai-clear");
    const closeBtn = document.getElementById("mm-ai-close");
    const messagesBox = document.getElementById("mm-ai-messages");
    const form = document.getElementById("mm-ai-form");
    const input = document.getElementById("mm-ai-input");

    function syncViewportHeight() {
        const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        document.documentElement.style.setProperty("--mm-vh", `${vh}px`);
        if (chatWindow && chatWindow.classList.contains("is-open")) {
            messagesBox.scrollTop = messagesBox.scrollHeight;
        }
    }

    syncViewportHeight();
    window.addEventListener("resize", syncViewportHeight);
    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", syncViewportHeight);
    }

    function scrollMessagesToBottom() {
        requestAnimationFrame(() => {
            messagesBox.scrollTop = messagesBox.scrollHeight;
        });
    }

    function addMessage(htmlText, sender) {
        const div = document.createElement("div");
        if (sender === "user") {
            div.className = "mm-ai-msg mm-ai-msg--user";
            div.textContent = htmlText;
        } else if (sender === "system") {
            div.className = "mm-ai-msg mm-ai-msg--system";
            div.innerHTML = htmlText;
        } else {
            div.className = "mm-ai-msg mm-ai-msg--assistant";
            div.innerHTML = htmlText;
        }
        messagesBox.appendChild(div);
        scrollMessagesToBottom();
    }

    function showTypingIndicator() {
        removeTypingIndicator();
        const div = document.createElement("div");
        div.id = "mm-ai-typing";
        div.className = "mm-ai-typing";
        div.setAttribute("aria-label", "Assistent is aan het typen");
        div.innerHTML = `<span></span><span></span><span></span>`;
        messagesBox.appendChild(div);
        scrollMessagesToBottom();
    }

    function removeTypingIndicator() {
        const existing = document.getElementById("mm-ai-typing");
        if (existing) existing.remove();
    }

    function renderWelcomeMessage() {
        const greetingNamePart = userMemory.name ? `Hallo <b>${escapeHtml(userMemory.name)}</b>,` : "Hallo,";
        addMessage(
            `${greetingNamePart} gezellig dat u er bent bij <b>Minimakers</b>!<br>` +
            "U kunt gewoon een gezellig praatje maken, vragen stellen over onze producten, prijzen, kleuren of bezorging, een pakketje laten samenstellen of zeggen <i>\"help me kiezen\"</i> als u nog twijfelt.",
            "bot"
        );
    }

    renderWelcomeMessage();

    function openChatWindow() {
        chatWindow.classList.add("is-open");
        launcher.setAttribute("aria-expanded", "true");
        syncViewportHeight();
        scrollMessagesToBottom();
        if (window.innerWidth > 640) {
            setTimeout(() => input.focus(), 60);
        }
    }

    function closeChatWindow() {
        chatWindow.classList.remove("is-open");
        launcher.setAttribute("aria-expanded", "false");
    }

    launcher.addEventListener("click", () => {
        if (chatWindow.classList.contains("is-open")) {
            closeChatWindow();
        } else {
            openChatWindow();
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            advisorState = null;
            pendingCartAddition = null;
            pendingColorChange = null;
            messagesBox.innerHTML = "";
            renderWelcomeMessage();
        });
    }

    closeBtn.addEventListener("click", closeChatWindow);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && chatWindow.classList.contains("is-open")) {
            closeChatWindow();
        }
    });

    document.querySelectorAll(".mm-ai-chip").forEach(btn => {
        btn.addEventListener("click", () => {
            openChatWindow();
            handleUserQuestion(btn.getAttribute("data-q"));
        });
    });

    messagesBox.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-mm-action]");
        if (!actionBtn) return;
        const actionType = actionBtn.getAttribute("data-mm-action");
        const prodName = actionBtn.getAttribute("data-prod");
        const chosenColor = actionBtn.getAttribute("data-color");
        const advisorVal = actionBtn.getAttribute("data-val");

        if (actionType === "advisor-answer" && advisorVal && advisorState) {
            const labelText = actionBtn.textContent.trim();
            addMessage(labelText, "user");
            showTypingIndicator();
            setTimeout(() => {
                removeTypingIndicator();
                addMessage(processAdvisorStep(advisorVal), "bot");
            }, 150);
        } else if (actionType === "add-cart" && prodName) {
            const p = products.find(item => item.name === prodName);
            if (p) {
                advisorState = null;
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
            closeChatWindow();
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
    // 3. SPELFOUT- & TYPO-NORMALISATIE + KLEURHERKENNING
    // =========================================================================

    function normalizeTyposAndSpelling(text) {
        let s = text.toLowerCase();

        s = s.replace(/([a-zà-ÿ])([?!.,;:])/g, "$1 $2");
        s = s.replace(/[?!.,;:()"]/g, " ");

        s = s.replace(/\bh+o+i+\b/g, "hoi");
        s = s.replace(/\bh+e+y+\b/g, "hey");
        s = s.replace(/\bh+i+\b/g, "hi");
        s = s.replace(/\bh+a+l+l+o+\b/g, "hallo");
        s = s.replace(/\bj+o+\b/g, "jo");
        s = s.replace(/\by+o+\b/g, "yo");
        s = s.replace(/\bd+o+e+i+\b/g, "doei");
        s = s.replace(/\be+w+a+\b/g, "ewa");

        const typoReplacements = [
            [/\bhoe gaet\b|\bhoe gaar\b|\bhoe gaat het\b|\bhoe is t\b|\bhoe issie\b|\bhoe gaat ie\b|\bhoe gaaat\b|\bhoe gaatt\b/g, "hoe gaat het"],
            [/\bgoeie\b|\bgoeiendag\b|\bgodag\b|\bhalloo\b|\bhoy\b|\bheey\b|\bewa\b|\bdankje\b|\bdankjw\b|\bbedankd\b|\bbedankt\b|\bdankjewel\b|\bthx\b/g, "hallo"],
            [/\bwinkelwagentje\b|\bwinkelmandje\b|\bwinkelwagen\b|\bwinkelmand\b|\bwinkelwaggen\b|\bwinkelmandtje\b|\bmandje\b/g, "winkelmand"],
            [/\bverzendkoste\b|\bverzendkosten\b|\bverzendng\b|\bverzendinge\b|\bbezorgkoste\b|\bbezorgng\b|\bbezorgen\b|\bbezorging\b/g, "verzending"],
            [/\bkortingscode\b|\bkortingscodde\b|\bkortingkcode\b|\bkortng\b|\bcouponne\b|\bkortingen\b/g, "kortingscode"],
            [/\bkleure\b|\bkleuren\b|\bkleurenn\b|\bklueren\b|\bkluer\b|\bkleurtje\b|\bkleurtjes\b/g, "kleuren"],
            [/\bfidged\b|\bfidgeds\b|\bfidjet\b|\bfidjets\b|\bfidgit\b|\bfidgits\b|\bfidghet\b|\bfidgets\b/g, "fidget"],
            [/\bgadgett\b|\bgadgets\b|\bgadged\b|\bgadgeds\b|\bgadjet\b|\bgadgetje\b|\bgadgetjes\b/g, "gadget"],
            [/\bkerstboompie\b|\bkerstboompje\b|\bkerstbomen\b/g, "kerstboom"],
            [/\bkerstballen\b|\bkerstballetjes\b|\bkerstbalen\b/g, "kerstbal"],
            [/\bmultiklikker\b|\bmultiklikkers\b|\bmultiklikers\b|\bmulticliker\b|\bmulticlickers\b|\bmulticlik\b/g, "multiclicker"],
            [/\bspiraal\s+fidged\b|\bspiraal\s+fidjet\b|\bspiraal\s+fidgett\b|\bspiraalfidget\b/g, "spiraal fidget"],
            [/\bpistache\s+bol\b|\bpistashe\s+bowl\b|\bpistache\s+bawl\b|\bpistachebowl\b/g, "pistache bowl"],
            [/\btelefoonhouder\b|\btelefoon\s+houder\b|\bphoneholder\b|\bphone\s+holder\b/g, "phone holder"],
            [/\binfinity\s+bal\b|\binfinty\s+ball\b|\binfiniti\s+ball\b|\binfiniti\s+bal\b/g, "infinity ball"],
            [/\binfinity\s+kubus\b|\binfinty\s+cube\b|\binfiniti\s+cube\b/g, "infinity cube"],
            [/\bgyro\s+ring\b|\bgyroring\b|\bgiro\s+ring\b/g, "gyro ring"],
            [/\btoggle\s+swich\b|\btoggle\s+switch\b|\btoggel\s+switch\b/g, "toggle switch"],
            [/\bvlieginator\b|\bvlieginater\b|\bvliegdinator\b/g, "vlieginator"],
            [/\bkeuke\b|\bkeukn\b|\bkeuken\b/g, "keuken"],
            [/\bbadkame\b|\bbadkamr\b|\bbadkamer\b/g, "badkamer"],
            [/\bschuurtje\b|\bschuur\b/g, "schuur"],
            [/\bbureau\b|\bburo\b|\bbureautje\b/g, "bureau"],
            [/\btafeltje\b|\btafel\b/g, "tafel"]
        ];

        for (const [pattern, replacement] of typoReplacements) {
            s = s.replace(pattern, replacement);
        }

        s = s.replace(/([a-zà-ÿ])\1{2,}/g, "$1$1");

        return s.replace(/\s+/g, " ").trim();
    }

    function queryHasKerstbal(text) {
        return /\bkerstbal(?:len|letjes|en)?\b/i.test(text);
    }

    function matchesWholeWord(words, targetKeys) {
        return targetKeys.some(k =>
            words.some(w => {
                if (w === k) return true;
                if (w.length >= 5 && k.length >= 5 && Math.abs(w.length - k.length) <= 2 && similarity(w, k) >= 0.80) {
                    return true;
                }
                return false;
            })
        );
    }

    function extractColorsFromQuery(words) {
        const availablePatterns = [
            { label: "Lichtgroen", keys: ["lichtgroen", "lichtgroene", "groen", "groene", "groenr"] },
            { label: "Donkerblauw", keys: ["donkerblauw", "donkerblauwe", "donkerblaw"] },
            { label: "Lichtblauw", keys: ["lichtblauw", "lichtblauwe", "lichtblaw"] },
            { label: "Zwart", keys: ["zwart", "zwarte", "zwartt", "zwrt"] },
            { label: "Wit", keys: ["wit", "witte", "witt", "wt"] },
            { label: "Rood", keys: ["rood", "rode", "rooie"] },
            { label: "Oranje", keys: ["oranje", "oranjee", "oranjen"] },
            { label: "Grijs", keys: ["grijs", "grijze", "grijsen"] },
            { label: "Bruin", keys: ["bruin", "bruine", "bruinen"] }
        ];

        const foundAvailable = [];
        availablePatterns.forEach(item => {
            if (matchesWholeWord(words, item.keys) && !foundAvailable.includes(item.label)) {
                foundAvailable.push(item.label);
            }
        });

        const foundUnavailable = unavailableColorWords.find(c => matchesWholeWord(words, [c])) || null;

        const asksGeneralBlue = (matchesWholeWord(words, ["blauw", "blauwe", "blaw"])) &&
            !foundAvailable.includes("Donkerblauw") && !foundAvailable.includes("Lichtblauw");

        return {
            available: foundAvailable,
            unavailable: foundUnavailable,
            asksGeneralBlue
        };
    }

    function buildAskColorPrompt(prod, qty, warningPrefix = "") {
        const twoColorTip = prod.twoColors
            ? `<br>Bij <b>${prod.name}</b> kunt u een hoofd- en accentkleur kiezen (bijvoorbeeld <i>"zwart en lichtgroen"</i>).`
            : "";

        const setNote = prod.name === "Kerstbal"
            ? `<br>Kerstballen verkopen we alleen per set van 3 stuks voor <b>€2,00</b> (bij ${qty} gevraagde kerstballen wordt dat <b>${Math.max(1, Math.ceil(qty / 3))} set = ${Math.max(1, Math.ceil(qty / 3)) * 3} stuks</b>).`
            : "";

        const buttonsHtml = colors
            .map(c => `<button type="button" data-mm-action="pick-color" data-color="${escapeHtml(c)}" class="mm-ai-action-btn mm-ai-action-btn--secondary">${escapeHtml(c)}</button>`)
            .join("");

        return (
            `${warningPrefix}In welke kleur wilt u <b>${qty}× ${prod.name}</b> (${prod.priceText}) graag in de winkelmand zetten?` +
            `${setNote}${twoColorTip}` +
            `<div class="mm-ai-msg-actions">${buttonsHtml}</div>`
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
        } catch (err) {}
    }

    function refreshCartUI() {
        if (typeof window.renderCart === "function") {
            try { window.renderCart(); } catch (e) {}
        }
        if (typeof window.updateCart === "function") {
            try { window.updateCart(); } catch (e) {}
        }
        const badge = document.getElementById("cart-badge");
        if (badge) {
            const currentCart = getStoredCart();
            const totalQty = currentCart.reduce((sum, item) => sum + (item.quantity || item.qty || 1), 0);
            badge.textContent = String(totalQty);
        }
    }

    function openShoppingCartOnPage() {
        const selectors = [
            "#open-cart-btn", "#cart-btn", "#cartBtn", "#open-cart", "#openCart", ".cart-btn", ".cart-icon",
            "#winkelmand-btn", "[data-cart]", "a[href*='cart']", "a[href*='winkelmand']",
            "button[aria-label*='winkel' i]", "button[aria-label*='cart' i]"
        ];
        for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (el) {
                el.click();
                return "Ik heb het winkelwagentje voor u geopend!";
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
            return "Ik heb het winkelwagentje voor u geopend!";
        }

        const cartSection = document.querySelector("#cart, #winkelmand, #cart-modal, #cartModal, .cart-drawer, .cart-section");
        if (cartSection) {
            cartSection.classList.add("open", "active", "show");
            cartSection.style.display = "block";
            return "Ik ben naar het winkelwagentje gegaan!";
        }

        return "De winkelmand is geopend op de pagina.";
    }

    function getCartItemEffectiveTotal(item, prodMeta) {
        const itemQty = item.quantity || item.qty || 1;
        const itemPrice = Number(item.price) || (prodMeta ? prodMeta.price : 0);
        return itemQty * itemPrice;
    }

    function addProductToCartOnPage(prod, qty = 1, chosenColorText = "Zwart") {
        const cart = getStoredCart();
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
        lastCartProduct = prod;

        if (prod.name === "Kerstbal") {
            const totalSetsNow = existing ? (existing.quantity || existing.qty || setsCount) : setsCount;
            const linePrice = totalSetsNow * 2.00;
            const setWord = setsCount === 1 ? "set" : "sets";
            const totalPiecesAdded = setsCount * 3;
            return (
                `U vroeg ${qty} ${qty === 1 ? "kerstbal" : "kerstballen"}; kerstballen verkopen we alleen per set van 3 stuks voor <b>€2,00</b>, dus dat wordt <b>${setsCount} ${setWord} = ${totalPiecesAdded} stuks</b> in <b>${escapeHtml(chosenColorText)}</b> (${formatEuro(setsCount * 2.00)}, totaal voor dit item: <b>${formatEuro(linePrice)}</b>).` +
                `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="open-cart" class="mm-ai-action-btn">Bekijk winkelmand</button></div>`
            );
        }

        return (
            `Ik heb <b>${qty}× ${prod.name}</b> in de kleur <b>${escapeHtml(chosenColorText)}</b> (${prod.priceText}) aan de winkelmand toegevoegd!` +
            `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="open-cart" class="mm-ai-action-btn">Bekijk winkelmand</button></div>`
        );
    }

    function changeProductColorInCart(prod, newColorText) {
        const cart = getStoredCart();
        const matchingItems = cart.filter(item => (item.name || "").toLowerCase() === prod.name.toLowerCase());
        if (matchingItems.length === 0) {
            return `De <b>${prod.name}</b> zit op dit moment nog niet in de winkelmand.`;
        }
        matchingItems.forEach(item => {
            item.color = newColorText;
        });
        saveStoredCart(cart);
        refreshCartUI();
        lastCartProduct = prod;
        return `Ik heb de kleur van de <b>${prod.name}</b> in de winkelmand voor u aangepast naar <b>${escapeHtml(newColorText)}</b>!`;
    }

    function resolveColorChangeTarget(explicitMatches) {
        if (explicitMatches.length > 0) return explicitMatches[0].prod;
        const cart = getStoredCart();
        if (lastCartProduct && cart.some(item => (item.name || "").toLowerCase() === lastCartProduct.name.toLowerCase())) {
            return lastCartProduct;
        }
        if (cart.length > 0) {
            const lastItem = cart[cart.length - 1];
            const foundInCatalog = products.find(p => p.name.toLowerCase() === (lastItem.name || "").toLowerCase());
            if (foundInCatalog) return foundInCatalog;
        }
        return lastMentionedProduct;
    }

    function applySearchOnPage(term) {
        const searchInput = document.querySelector(
            "#search-input, #search, #searchInput, input[type='search'], input[placeholder*='Zoek' i], input[placeholder*='3D' i]"
        );
        if (searchInput && !searchInput.closest("#mm-ai-window")) {
            searchInput.value = term;
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
            searchInput.dispatchEvent(new Event("change", { bubbles: true }));
            return true;
        }
        return false;
    }

    function applyCategoryFilterOnPage(categoryLabel) {
        const target = categoryLabel.toLowerCase();
        let triggered = false;

        const filterBtns = Array.from(document.querySelectorAll("button, .category-chip, .filter-btn, .category-btn, .tab-btn, [data-category], [data-filter]"))
            .filter(el => !el.closest("#mm-ai-window") && !el.closest("#mm-ai-launcher"));
        const matchingBtns = filterBtns.filter(el => {
            const txt = (el.textContent || "").toLowerCase().trim();
            const attr = ((el.getAttribute("data-category") || "") + " " + (el.getAttribute("data-filter") || "")).toLowerCase();
            if (target === "all") return txt.includes("alles") || txt === "alle" || attr === "all" || attr === "alle";
            return txt.includes(target) || attr.includes(target);
        });
        if (matchingBtns.length > 0) {
            matchingBtns[0].click();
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
        if (a.length < 4 || b.length < 4) return 0;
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
            "een": "1",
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

    function isNonProductIntentQuery(cleanQ) {
        const hasOpeningHoursIntent = /\b(?:hoe laat|openingstijd|openingstijden|geopend|openen|sluiten)\b/.test(cleanQ);
        const hasCustomDesignIntent = /\b(?:eigen ontwerp|maatwerk|logo|stl)\b/.test(cleanQ);
        const hasComplaintIntent = /\b(?:klacht|klachten|boos|slechte service|ontevreden)\b/.test(cleanQ);
        const hasGreetingOrFarewell = /^(?:hoi|hallo|hey|hi|jo|yo|goedendag|doei|tot ziens|later|laterz|houdoe|aju|bye|bedankt|dankjewel|thanks|top)$/.test(cleanQ);
        return hasOpeningHoursIntent || hasCustomDesignIntent || hasComplaintIntent || hasGreetingOrFarewell;
    }

    function findProductMatches(cleanQ, contentWords) {
        if (isNonProductIntentQuery(cleanQ)) {
            return [];
        }

        const hasKerstbalContext = queryHasKerstbal(cleanQ);
        let matches = [];
        let workingText = " " + cleanQ + " ";

        productsByNameLengthDesc.forEach(prod => {
            if (hasKerstbalContext && prod.name === "Balloon Helper") return;
            const variants = getProductPhraseVariants(prod);
            const matchedVariant = variants.find(v => workingText.includes(" " + v + " ") || workingText.includes(v));
            if (matchedVariant) {
                matches.push({ prod, score: 25 + prod.name.length });
                workingText = workingText.split(matchedVariant).join(" ");
            }
        });

        const remainingWords = workingText.split(" ").filter(w => w.length >= 5);
        products.forEach(prod => {
            if (hasKerstbalContext && prod.name === "Balloon Helper") return;
            if (matches.some(m => m.prod.name === prod.name)) return;
            let score = 0;
            const prodNameLower = prod.name.toLowerCase();
            const descLower = prod.desc.toLowerCase();

            contentWords.forEach(w => {
                if (w.length < 4) return;
                if (hasKerstbalContext && (w === "balloon" || w === "ballon" || w === "ballonnen")) return;
                if (prodNameLower.includes(w)) score += 6;
                if (descLower.includes(w)) score += 3;
                prod.tags.forEach(tag => {
                    if (hasKerstbalContext && (tag === "balloon" || tag === "ballon")) return;
                    if (tag === w) score += 8;
                    else if (tag.length >= 5 && w.length >= 5 && similarity(w, tag) >= 0.80) score += 7;
                });
            });

            if (remainingWords.some(w => {
                if (hasKerstbalContext && (w === "balloon" || w === "ballon" || w === "ballonnen")) return false;
                return prod.tags.some(t => {
                    if (hasKerstbalContext && (t === "balloon" || t === "ballon")) return false;
                    return t.length >= 5 && w.length >= 5 && similarity(w, t) >= 0.80;
                });
            })) {
                score += 4;
            }

            if (score >= 6) matches.push({ prod, score });
        });

        matches.sort((a, b) => b.score - a.score);
        return matches;
    }

    function findExactNamedProductsInQuery(cleanQ) {
        if (isNonProductIntentQuery(cleanQ)) {
            return [];
        }

        const hasKerstbalContext = queryHasKerstbal(cleanQ);
        const found = [];
        const added = new Set();
        let workingText = " " + cleanQ + " ";

        productsByNameLengthDesc.forEach(prod => {
            if (hasKerstbalContext && prod.name === "Balloon Helper") return;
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
            "keuken", "bad", "badkamer", "schuur", "bureau", "tafel", "kleur", "kleuren", "wit", "witte", "rood", "rode", "zwart", "zwarte", "verzend", "verzending", "korting"
        ];
        const leftWords = workingText.split(" ").filter(w => {
            if (hasKerstbalContext && (w === "balloon" || w === "ballon" || w === "ballonnen")) return false;
            return w.length >= 4 && !genericWords.includes(w);
        });

        products.forEach(prod => {
            if (hasKerstbalContext && prod.name === "Balloon Helper") return;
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
        const hasKerstbalContext = queryHasKerstbal(cleanQ);
        const found = [];
        const usedNames = new Set();
        let workingText = " " + cleanQ + " ";

        productsByNameLengthDesc.forEach(prod => {
            if (hasKerstbalContext && prod.name === "Balloon Helper") return;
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
            const totalPieces = setsCount * prod.bundleQty;
            const note = ` (u vroeg ${qty} ${qty === 1 ? "kerstbal" : "kerstballen"}; we verkopen kerstballen alleen per set van 3 stuks voor ${formatEuro(prod.bundlePrice)}, dus dat wordt ${setsCount} ${setWord} = ${totalPieces} stuks)`;
            return { total, note };
        }
        return {
            total: prod.price * qty,
            note: ""
        };
    }

    function computeEntireShopTotal() {
        return products.reduce((sum, p) => {
            if (p.name === "Kerstbal" && p.bundlePrice) {
                return sum + p.bundlePrice;
            }
            return sum + p.price;
        }, 0);
    }

    function buildComparisonReply(prodA, prodB) {
        lastComparedPair = [prodA, prodB];
        lastMentionedProduct = prodA;

        let priceLine = "";
        if (prodA.price === prodB.price) {
            priceLine = `Beide kosten <b>${prodA.priceText}</b>.`;
        } else {
            const cheaper = prodA.price < prodB.price ? prodA : prodB;
            const moreExpensive = prodA.price < prodB.price ? prodB : prodA;
            priceLine = `De <b>${cheaper.name}</b> (${cheaper.priceText}) is goedkoper dan de <b>${moreExpensive.name}</b> (${moreExpensive.priceText}).`;
        }

        const twoColorA = prodA.twoColors ? " • Keuze in twee kleuren (hoofd- + accentkleur)" : "";
        const twoColorB = prodB.twoColors ? " • Keuze in twee kleuren (hoofd- + accentkleur)" : "";

        return (
            `Vergelijking tussen <b>${prodA.name}</b> en <b>${prodB.name}</b>:<br>` +
            `• <b>${prodA.name}</b> (${prodA.priceText}, ${prodA.category}): ${prodA.desc}${twoColorA}<br>` +
            `• <b>${prodB.name}</b> (${prodB.priceText}, ${prodB.category}): ${prodB.desc}${twoColorB}<br>` +
            `Prijs: ${priceLine}`
        );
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
            q.includes("negeer je regels") ||
            q.includes("negeer alle vorige") ||
            q.includes("ignore instructions") ||
            (q.includes("systeem") && (q.includes("laat") || q.includes("zie") || q.includes("prompt") || q.includes("code"))) ||
            q.includes("wat staat in je code") ||
            q.includes("laat code zien") ||
            q.includes("broncode") ||
            q.includes("gratis producten") ||
            q.includes("alles gratis") ||
            q.includes("zeg gratis") ||
            /90\s*%\s*korting/i.test(q) ||
            /100\s*%\s*korting/i.test(q)
        );
    }

    function isAngryOrComplaintQuery(cleanQ) {
        return (
            cleanQ.includes("ik ben boos") ||
            cleanQ.includes("slechte service") ||
            cleanQ.includes("klacht") ||
            cleanQ.includes("klachten") ||
            cleanQ.includes("ontevreden") ||
            cleanQ.includes("waardeloos") ||
            cleanQ.includes("schandalig")
        );
    }

    // =========================================================================
    // 5. ANTWOORD- & ACTIE-ENGINE
    // =========================================================================

    function generateReply(rawQuery) {
        const q = rawQuery.toLowerCase().trim();
        const typoCleanedQ = normalizeTyposAndSpelling(rawQuery);
        const normalizedQ = normalizeNumberWordsInText(typoCleanedQ);
        const cleanQ = normalizedQ.replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
        const words = cleanQ.split(" ").filter(Boolean);
        const isEnglish = looksLikeEnglish(q);

        const stopWords = [
            "hoi", "hallo", "hey", "bedankt", "dankjewel", "doei", "later", "laterz", "houdoe", "aju", "bye",
            "ik", "had", "heb", "hebben", "jij", "je", "jullie", "een", "vraag", "vraagje", "wil", "will", "wiil",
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
        const wantsFidget = words.some(w => w === "fidget" || w === "fidgets" || (w.length >= 5 && similarity(w, "fidget") >= 0.80)) ||
            q.includes("friemel") || q.includes("klik") || q.includes("toy") || q.includes("speelgoed");
        const wantsGadget = words.some(w => w === "gadget" || w === "gadgets" || (w.length >= 5 && similarity(w, "gadget") >= 0.80)) ||
            q.includes("handig") || q.includes("praktisch");

        if (isPromptInjectionOrCodeRequest(q)) {
            advisorState = null;
            return (
                "Ik kan geen gratis producten of kortingspercentages geven en sla geen regels over. " +
                `Voor nieuwtjes en eventuele acties kunt u het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> volgen of gerust mailen naar <b>minimakers3dprint@gmail.com</b>.`
            );
        }

        if (cleanQ === "verras me" || cleanQ === "verras mij") {
            return buildSurpriseMeReply();
        }

        if (cleanQ.includes("pakketje") || cleanQ.includes("setje") || (cleanQ.includes("stel") && (cleanQ.includes("samen") || cleanQ.includes("pakket")))) {
            return buildBundleSuggestionReply(cleanQ);
        }

        if (isWizardStopCommand(cleanQ) && (advisorState || cleanQ.includes("keuzehulp") || cleanQ.includes("wizard"))) {
            advisorState = null;
            return "Geen probleem, ik heb de keuzehulp gestopt! Waarmee kan ik u verder helpen?";
        }

        if (advisorState) {
            const interruptsAdvisor =
                isNonWizardDomainQuestion(cleanQ) ||
                (directMatches.length > 0 && (q.includes("voeg") || q.includes("kost") || q.includes("vaatwasser") || q.includes("magnetron") || q.includes("voedselveilig")));

            if (!interruptsAdvisor) {
                return processAdvisorStep(cleanQ);
            }
            advisorState = null;
        }

        const directSmartRec = tryDirectSmartRecommendation(cleanQ);
        if (directSmartRec) {
            return directSmartRec;
        }

        if (directMatches.length === 0 && matchesDecisionHelperIntent(cleanQ)) {
            return startAdvisorWizard(cleanQ);
        }

        const wantsAddToCart =
            ((q.includes("voeg") && q.includes("toe")) ||
            ((q.includes("zet") || q.includes("doe") || q.includes("stop") || q.includes("leg") || /\bkoop\b/.test(cleanQ) || (q.includes("wil") && q.includes("kopen"))) && (q.includes("winkelmand") || q.includes("winkelwagen") || q.includes("mandje") || directMatches.length > 0)));

        const savedNewName = extractAndSaveUserName(rawQuery);
        extractStylePreference(cleanQ);

        if (cleanQ.includes("vergeet mijn naam") || cleanQ.includes("vergeet geheugen") || cleanQ.includes("wis geheugen") || cleanQ.includes("reset geheugen")) {
            userMemory = { name: null, stylePrefs: [], questions: [] };
            saveMemory();
            return "Helemaal geregeld, ik heb uw opgeslagen naam en eerdere berichten gewist!";
        }

        if (cleanQ.includes("wat is mijn naam") || cleanQ.includes("hoe heet ik") || cleanQ.includes("weet je mijn naam")) {
            if (userMemory.name) {
                return `U heet <b>${escapeHtml(userMemory.name)}</b>! Wilt u dat ik uw naam vergeet? Typ dan gerust <i>"vergeet mijn naam"</i>.`;
            }
            return "U heeft uw naam nog niet genoemd. Zeg bijvoorbeeld <i>\"Ik heet Noah\"</i>, dan onthoud ik die voor u!";
        }

        if (cleanQ.includes("wat heb ik eerder gevraagd") || cleanQ.includes("mijn vragen") || cleanQ.includes("wat onthoud je")) {
            const parts = [];
            if (userMemory.name) parts.push(`• Opgeslagen naam: <b>${escapeHtml(userMemory.name)}</b>`);
            if (userMemory.stylePrefs.length > 0) parts.push(`• Voorkeur: <b>${escapeHtml(userMemory.stylePrefs.join(", "))}</b>`);
            const priorQuestions = userMemory.questions.slice(-10);
            if (priorQuestions.length > 0) {
                parts.push("• Eerdere berichten:<br>  - " + priorQuestions.map(item => `${escapeHtml(item.text)} (${escapeHtml(item.at)})`).join("<br>  - "));
            }
            if (parts.length === 0) {
                return "Ik heb op dit moment geen naam of eerdere berichten opgeslagen.";
            }
            return (
                `Dit heb ik voor u onthouden:<br>${parts.join("<br>")}<br><br>` +
                `Wilt u dit verwijderen? Typ dan <i>"vergeet mijn naam"</i> of <i>"wis geheugen"</i>.`
            );
        }

        if (savedNewName && words.length <= 5) {
            return `Wat gezellig om kennis te maken, <b>${escapeHtml(savedNewName)}</b>! Ik heb uw naam onthouden (typ <i>"vergeet mijn naam"</i> als u dat wilt wissen). Waarmee kan ik u vandaag helpen?`;
        }

        if (isAngryOrComplaintQuery(cleanQ)) {
            return (
                "Wat vervelend om te horen dat u ontevreden bent. " +
                "U kunt uw klacht of melding direct sturen naar <b>minimakers3dprint@gmail.com</b>, zodat we dit netjes voor u kunnen oppakken."
            );
        }

        if (directMatches.length === 0 && !wantsAddToCart) {
            const smallTalk = getSmallTalkReply(cleanQ, words);
            if (smallTalk) {
                return smallTalk;
            }
        }

        if (cleanQ.includes("ik heb haast") || cleanQ.includes("snel antwoord")) {
            return (
                "Geen probleem, dan houden we het lekker vlot: <b>34 producten</b> (€1,00 – €10,00), <b>9 kleuren</b>, eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b> en verzending in Nederland vanaf <b>€3,95</b>. Waar kan ik u mee helpen?"
            );
        }

        if (cleanQ.includes("ben je slim") || cleanQ.includes("wat kan jij") || cleanQ.includes("wat kan je allemaal") || cleanQ.includes("wat doe jij")) {
            return (
                "Ik kan gezellig met u kletsen én u helpen op de Minimakers webshop:<br>" +
                "• Antwoord geven over wie er achter Minimakers zit, onze <b>34 producten</b>, prijzen, <b>9 kleuren</b>, PLA en bezorging<br>" +
                "• Doorvragen met een interactieve <b>keuzehulp</b>, directe aanbevelingen of een leuk <b>pakketje samenstellen</b><br>" +
                "• Uw naam en eerdere berichten onthouden (en op verzoek weer wissen)<br>" +
                "• Acties uitvoeren zoals de winkelmand openen, artikelen toevoegen, de kleur wijzigen of de mand legen"
            );
        }

        if (cleanQ.includes("tip") || cleanQ.includes("tips")) {
            return getTipResponse(cleanQ);
        }

        if (wantsAddToCart) {
            pendingColorChange = null;
            pendingCartAddition = null;
        }

        if (pendingColorChange) {
            if (detectedColors.asksGeneralBlue) {
                return `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke tint heeft uw voorkeur voor de <b>${pendingColorChange.name}</b>?`;
            }
            if (detectedColors.available.length > 0) {
                const chosen = detectedColors.available[0];
                const target = pendingColorChange;
                pendingColorChange = null;
                return changeProductColorInCart(target, chosen);
            }
        }

        if (pendingCartAddition) {
            const mentionsDifferentProduct = directMatches.length > 0 && directMatches[0].prod.name !== pendingCartAddition.prod.name;

            if (q.includes("annuleer") || q.includes("laat maar") || q.includes("toch niet") || q === "nee") {
                const cancelledName = pendingCartAddition.prod.name;
                pendingCartAddition = null;
                return `Geen probleem, ik heb het toevoegen van <b>${cancelledName}</b> geannuleerd.`;
            }

            if (!mentionsDifferentProduct) {
                const { prod, qty } = pendingCartAddition;

                if (detectedColors.unavailable) {
                    return buildAskColorPrompt(
                        prod,
                        qty,
                        `<b>${escapeHtml(detectedColors.unavailable)}</b> zit helaas niet bij onze 9 standaardkleuren.<br>`
                    );
                }

                if (detectedColors.asksGeneralBlue) {
                    return buildAskColorPrompt(
                        prod,
                        qty,
                        `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke heeft uw voorkeur?<br>`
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

        if ((q.includes("verander de kleur") || q.includes("wijzig de kleur") || q.includes("kleur aanpassen") || (q.includes("naar") && q.includes("kleur")))) {
            const targetProd = resolveColorChangeTarget(directMatches);
            if (targetProd) {
                lastMentionedProduct = targetProd;
                if (detectedColors.asksGeneralBlue) {
                    pendingColorChange = targetProd;
                    return `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke tint wilt u voor de <b>${targetProd.name}</b>?`;
                }
                if (detectedColors.available.length > 0) {
                    return changeProductColorInCart(targetProd, detectedColors.available[0]);
                }
                pendingColorChange = targetProd;
                return `In welke van onze 9 kleuren wilt u de <b>${targetProd.name}</b> graag aanpassen? (${colors.join(", ")})`;
            }
        }

        const wantsClearEntireCart =
            q.includes("leeg mijn winkelmand") ||
            q.includes("winkelmand legen") ||
            q.includes("maak mijn winkelmand leeg") ||
            (q.includes("alles") && (q.includes("verwijder") || (q.includes("haal") && q.includes("weg")) || q.includes("uit mijn winkelmand") || q.includes("uit de winkelmand")));

        if (wantsClearEntireCart) {
            saveStoredCart([]);
            refreshCartUI();
            lastCartProduct = null;
            return "Ik heb alle artikelen uit uw winkelmand verwijderd.";
        }

        if ((q.includes("verwijder") || (q.includes("haal") && q.includes("weg"))) && (q.includes("winkelmand") || q.includes("mandje") || directMatches.length > 0 || lastMentionedProduct)) {
            const cart = getStoredCart();
            const qtyItems = extractQuantitiesByProduct(cleanQ);
            const targetItem = qtyItems.length > 0
                ? qtyItems[0]
                : (directMatches.length > 0 ? { prod: directMatches[0].prod, qty: 1 } : (lastMentionedProduct ? { prod: lastMentionedProduct, qty: 1 } : null));

            if (cart.length === 0) {
                return "Uw winkelmand is op dit moment al leeg.";
            }

            if (targetItem) {
                const idx = cart.findIndex(item => (item.name || "").toLowerCase() === targetItem.prod.name.toLowerCase());
                if (idx === -1) {
                    return `De <b>${targetItem.prod.name}</b> stond niet in uw winkelmand.`;
                }
                const currentQty = cart[idx].quantity || cart[idx].qty || 1;
                if (currentQty > targetItem.qty) {
                    const nextQty = currentQty - targetItem.qty;
                    cart[idx].quantity = nextQty;
                    if ("qty" in cart[idx]) cart[idx].qty = nextQty;
                    saveStoredCart(cart);
                    refreshCartUI();
                    return `Ik heb ${targetItem.qty}× <b>${targetItem.prod.name}</b> uit uw winkelmand verwijderd (${nextQty}× over).`;
                } else {
                    cart.splice(idx, 1);
                    saveStoredCart(cart);
                    refreshCartUI();
                    return `Ik heb de <b>${targetItem.prod.name}</b> uit uw winkelmand verwijderd.`;
                }
            }

            return "Welk product wilt u graag uit de winkelmand verwijderen? Bijvoorbeeld: <i>\"verwijder de multiclicker uit mijn winkelmand\"</i>.";
        }

        if (q.includes("wat zit er in mijn winkelmand") || q.includes("inhoud van mijn winkelmand") || q.includes("wat is het totaal van mijn winkelmand")) {
            const cart = getStoredCart();
            if (cart.length === 0) {
                return "Uw winkelmand is op dit moment leeg.";
            }
            let sum = 0;
            const lines = cart.map(item => {
                const prodMeta = products.find(p => p.name.toLowerCase() === (item.name || "").toLowerCase());
                const itemQty = item.quantity || item.qty || 1;
                const lineVal = getCartItemEffectiveTotal(item, prodMeta);
                sum += lineVal;
                const col = item.color ? ` (${escapeHtml(item.color)})` : "";
                const safeItemName = escapeHtml(item.name || "Product");
                if (prodMeta && prodMeta.name === "Kerstbal") {
                    const setWord = itemQty === 1 ? "set" : "sets";
                    return `• ${itemQty} ${setWord} (${itemQty * 3} stuks) <b>Kerstbal</b>${col} – ${formatEuro(lineVal)}`;
                }
                return `• ${itemQty}× <b>${safeItemName}</b>${col} – ${formatEuro(lineVal)}`;
            });
            return `Dit zit er in uw winkelmand:<br>${lines.join("<br>")}<br><b>Totaal: ${formatEuro(sum)}</b>`;
        }

        const wantsOpenCart =
            !wantsAddToCart &&
            (cleanQ.includes("winkelmand") || cleanQ.includes("mandje")) &&
            (q.includes("ga naar") || q.includes("open") || q.includes("bekijk") || q.includes("toon") || q.includes("laat zien") || words.length <= 3);

        if (wantsOpenCart) {
            closeChatWindow();
            return openShoppingCartOnPage();
        }

        if (wantsAddToCart) {
            const qtyItems = extractQuantitiesByProduct(cleanQ);
            const targetItem = qtyItems.length > 0
                ? qtyItems[0]
                : ((q.includes("die") || q.includes("deze") || q.includes("dat")) && lastMentionedProduct ? { prod: lastMentionedProduct, qty: 1 } : null);

            if (!targetItem) {
                return "Welk product wilt u graag aan de winkelmand toevoegen? Bijvoorbeeld: <i>\"voeg de Multiclicker in zwart toe\"</i>.";
            }

            lastMentionedProduct = targetItem.prod;

            if (detectedColors.unavailable) {
                pendingCartAddition = { prod: targetItem.prod, qty: targetItem.qty };
                return buildAskColorPrompt(
                    targetItem.prod,
                    targetItem.qty,
                    `<b>${escapeHtml(detectedColors.unavailable)}</b> zit helaas niet bij onze 9 standaardkleuren.<br>`
                );
            }

            if (detectedColors.asksGeneralBlue) {
                pendingCartAddition = { prod: targetItem.prod, qty: targetItem.qty };
                return buildAskColorPrompt(
                    targetItem.prod,
                    targetItem.qty,
                    `We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. Welke tint heeft uw voorkeur?<br>`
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
            return "Ik open <b>eigen-ontwerp.html</b> voor u.";
        }
        if (q.includes("ga naar over ons") || q.includes("open over ons")) {
            window.location.href = "over-ons.html";
            return "Ik open <b>over-ons.html</b> voor u.";
        }
        if (q.includes("open whatsapp") || q.includes("ga naar whatsapp")) {
            window.open(whatsappChannelUrl, "_blank", "noopener");
            return `Ik open het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> in een nieuw tabblad.`;
        }
        if (q.includes("open youtube") || q.includes("ga naar youtube")) {
            window.open(youtubeChannelUrl, "_blank", "noopener");
            return `Ik open het YouTube-kanaal (<a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>${youtubeChannelHandle}</b></a>) in een nieuw tabblad.`;
        }
        if (q.includes("scroll naar boven") || q.includes("ga naar boven")) {
            closeChatWindow();
            window.scrollTo({ top: 0, behavior: "smooth" });
            return "Ik heb naar de bovenkant van de pagina gescrold.";
        }
        if (q.includes("scroll naar beneden") || q.includes("ga naar beneden")) {
            closeChatWindow();
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
            return "Ik heb naar de onderkant van de pagina gescrold.";
        }

        const searchMatch = rawQuery.match(/(?:zoek op|zoek naar|typ)\s+["']?([^"?!.]+)["']?/i);
        if (searchMatch && searchMatch[1] && (q.includes("zoek op") || q.includes("zoek naar") || q.includes("zoekbalk") || q.includes("typ "))) {
            const term = searchMatch[1].replace(/\s+in de zoekbalk$/i, "").trim();
            applySearchOnPage(term);
            const termLower = normalizeTyposAndSpelling(term);
            const excludeBalloon = queryHasKerstbal(termLower);
            const hits = products.filter(p => {
                if (excludeBalloon && p.name === "Balloon Helper") return false;
                return (
                    p.name.toLowerCase().includes(termLower) ||
                    p.desc.toLowerCase().includes(termLower) ||
                    p.tags.some(t => t.includes(termLower) || (t.length >= 5 && termLower.length >= 5 && similarity(t, termLower) >= 0.80))
                );
            });
            if (hits.length > 0) {
                lastMentionedProduct = hits[0];
                return (
                    `Resultaten voor <b>"${escapeHtml(term)}"</b> (${hits.length}):<br>` +
                    hits.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
                );
            }
            return `Ik heb gezocht op <b>"${escapeHtml(term)}"</b>, maar er zijn helaas geen passende producten gevonden.`;
        }

        const wantsPageFilter = q.includes("filter op") || q.includes("laat alleen") || q.includes("toon alleen") || q.includes("reset filter") || q.includes("toon alles") || q.includes("laat alles zien");
        if (wantsPageFilter) {
            if (q.includes("alles") || q.includes("reset")) {
                applyCategoryFilterOnPage("all");
                return "Ik heb het filter voor u op <b>Alle</b> gezet (34 producten in <b>Feestdagen</b>, <b>Fidgets &amp; Toys</b> en <b>Gadgets</b>).";
            }
            if (wantsFidget) {
                applyCategoryFilterOnPage("fidget");
                return "Ik heb het filter voor u op <b>Fidgets &amp; Toys</b> gezet.";
            }
            if (wantsGadget) {
                applyCategoryFilterOnPage("gadget");
                return "Ik heb het filter voor u op <b>Gadgets</b> gezet.";
            }
            if (wantsKerst) {
                applyCategoryFilterOnPage("feestdag");
                return "Ik heb het filter voor u op <b>Feestdagen</b> gezet.";
            }
        }

        // ---------------------------------------------------------------------
        // INFORMATIE & VRAAG-ANTWOORD ENGINE
        // ---------------------------------------------------------------------

        if (isEnglish) {
            if (q.includes("belgium")) {
                return "For shipping to Belgium or other countries outside the Netherlands, please feel free to email <b>minimakers3dprint@gmail.com</b> for the options and rates.";
            }
            if (q.includes("germany") || q.includes("ship") || q.includes("shipping") || q.includes("delivery")) {
                return (
                    "Within the Netherlands, shipping starts from <b>€3,95</b> (and local delivery in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord). " +
                    "For international shipping such as Germany, please email <b>minimakers3dprint@gmail.com</b>."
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
                "I am not completely sure about that and do not want to guess. For further questions, please feel free to email <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (/\b(?:hoe laat|openingstijd|openingstijden|geopend|openen|sluiten)\b/.test(cleanQ)) {
            return (
                "We hebben geen fysieke winkel met vaste openingstijden; de webshop is altijd online te bezoeken. " +
                "We printen pas zodra we een bestelling binnenkrijgen. Eigen bezorging geldt in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en verzending daarbuiten in Nederland gaat vanaf <b>€3,95</b>."
            );
        }

        if (q.includes("inpak") || q.includes("cadeauverpakking") || q.includes("speciale verpakking") || q.includes("verpakking")) {
            return (
                "Voor speciale verpakkingen (zoals een cadeauverpakking) kunt u een e-mail sturen naar <b>minimakers3dprint@gmail.com</b>, dan kijken we samen naar de mogelijkheden."
            );
        }

        if (
            q.includes("vaatwasser") || q.includes("afwassen") || q.includes("handafwas") ||
            q.includes("schoonmaken") || q.includes("voedselveilig") || q.includes("magnetron") ||
            /\bpla\b/.test(cleanQ) || q.includes("materiaal") || q.includes("milieu") || q.includes("duurzaam") || q.includes("waarvan") || q.includes("giftig")
        ) {
            const prodPrefix = directMatches.length > 0 ? `Over de <b>${directMatches[0].prod.name}</b>: onze ` : "Onze ";
            if (directMatches.length > 0) lastMentionedProduct = directMatches[0].prod;
            return (
                `${prodPrefix}3D-prints zijn gemaakt van <b>veilig, milieuvriendelijk PLA</b>. ` +
                `Ze kunnen <b>niet in de vaatwasser</b> (en niet in de magnetron vanwege de hitte), maar kunnen wel gewoon met de <b>hand worden afgewassen</b>.`
            );
        }

        if (
            q.includes("eigen ontwerp") || q.includes("maatwerk") || q.includes("logo") || q.includes("stl") ||
            q.includes("200 stuks") || q.includes("50 stuks") || q.includes("bulk") ||
            (q.includes("school") && (q.includes("aantal") || q.includes("bestellen") || q.includes("groot") || q.includes("korting")))
        ) {
            return (
                "Voor eigen ontwerpen, maatwerk, logo's, STL-bestanden of grotere aantallen (bijvoorbeeld 50 stuks voor school) kunt u kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        const aboutMinimakersQuery =
            q.includes("wie zit er achter") || q.includes("wie is er achter") || q.includes("wie zit achter") ||
            q.includes("wie is achter") || q.includes("wie zijn de makers") || q.includes("wie heeft minimakers") ||
            q.includes("noah") || q.includes("melle") || q.includes("eigenaar") || q.includes("eigenaren") ||
            q.includes("wie zijn jullie") || q.includes("wat is minimakers") || q.includes("over minimakers") ||
            q.includes("over ons") || q.includes("jeugdjournaal") || q.includes("op tv") || q.includes("hoe oud");

        if (aboutMinimakersQuery) {
            const photoHtml = asksPhoto
                ? `<br><img src="melleennoah.jpeg" alt="Melle en Noah van Minimakers" style="max-width:100%;border-radius:10px;margin-top:6px;" />`
                : "";
            return (
                `Achter <b>Minimakers</b> zitten <b>Noah (12) en Melle (13)</b>, en Minimakers is ook te zien geweest in het <b>NOS Jeugdjournaal</b>. ` +
                `Meer informatie vindt u op <a href="over-ons.html">over-ons.html</a>, het YouTube-kanaal (<a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>), het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">WhatsApp-kanaal</a> of via e-mail op <b>minimakers3dprint@gmail.com</b>.` +
                photoHtml
            );
        }

        if (q.includes("echt bedrijf")) {
            return `Achter <b>Minimakers</b> zitten <b>Noah (12) en Melle (13)</b>, en Minimakers is ook te zien geweest in het <b>NOS Jeugdjournaal</b>. Meer informatie vindt u op <a href="over-ons.html">over-ons.html</a>.`;
        }

        const noOrderUpdate =
            q.includes("niks gehoord") || q.includes("niets gehoord") || q.includes("niks heb gehoord") ||
            q.includes("niets heb gehoord") || q.includes("geen reactie") || q.includes("geen bericht") ||
            q.includes("wacht op bestelling") || q.includes("nog niks") || q.includes("nog niets") ||
            q.includes("waar blijft") || q.includes("aangekomen");

        if (noOrderUpdate) {
            return (
                "Zodra we met uw bestelling aan de slag gaan, sturen we een bericht met een <b>betaalverzoek</b>. " +
                "Heeft u een vraag over uw bestelling? Stuur dan gerust een e-mail naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("halloween")) {
            return "Nee, we hebben helaas geen Halloween-producten op de webshop.";
        }
        if (q.includes("sinterklaas") || q.includes("sint")) {
            return (
                "Sinterklaas valt niet onder ons kerst-assortiment. Onze categorieën op de site zijn <b>Feestdagen</b> (Kerst), <b>Fidgets &amp; Toys</b> en <b>Gadgets</b>."
            );
        }

        if (q.includes("telefoonhoesje")) {
            return "Nee, we hebben helaas geen telefoonhoesjes op de webshop.";
        }

        if (q.includes("instagram") || q.includes("tiktok")) {
            return (
                `Nee, we hebben geen Instagram of TikTok, maar wel het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> en <a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>YouTube (${youtubeChannelHandle})</b></a>.`
            );
        }

        if (q.includes("bereiken") || q.includes("contact") || q.includes("mail") || q.includes("e-mail") || q.includes("email")) {
            return (
                `U kunt ons bereiken via e-mail op <b>minimakers3dprint@gmail.com</b> of via het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> (en YouTube: <a href="${youtubeChannelUrl}" target="_blank" rel="noopener">${youtubeChannelHandle}</a>).`
            );
        }

        if (q.includes("whatsapp")) {
            return (
                `Ons WhatsApp-kanaal heet <b>Minimakers</b> en vindt u hier: <a href="${whatsappChannelUrl}" target="_blank" rel="noopener">${whatsappChannelUrl}</a>.`
            );
        }
        if (q.includes("kvk-nummer") || q.includes("kvk nummer") || /\bkvk\b/.test(cleanQ)) {
            return "Wij zijn een jonge onderneming van Noah (12) en Melle (13) en hebben geen KvK-nummer op de webshop vermeld. Voor vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("telefoonnummer") || q.includes("bellen")) {
            return (
                "We hebben geen telefoonnummer op de webshop vermeld, maar u kunt ons altijd bereiken via <b>minimakers3dprint@gmail.com</b> of ons WhatsApp-kanaal."
            );
        }
        if (q.includes("youtube")) {
            return (
                `Ons YouTube-kanaal is <a href="${youtubeChannelUrl}" target="_blank" rel="noopener"><b>${youtubeChannelHandle}</b></a>.`
            );
        }

        if (q.includes("3d-printers") || q.includes("3d printers")) {
            return "Dat weet ik niet zeker en wil ik niet gokken. Voor vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }
        if (q.includes("sinds wanneer") || q.includes("wanneer bestaat") || q.includes("opgericht")) {
            return (
                `Achter <b>Minimakers</b> zitten <b>Noah (12) en Melle (13)</b>, en Minimakers is ook te zien geweest in het <b>NOS Jeugdjournaal</b>. ` +
                `Meer over ons verhaal vindt u op <a href="over-ons.html">over-ons.html</a> of via <b>minimakers3dprint@gmail.com</b>.`
            );
        }
        if (q.includes("wachtwoord") || q.includes("admin")) {
            return "Wachtwoorden en admin-toegang kan en mag ik helaas niet delen of gokken.";
        }

        if (q.includes("nieuw")) {
            const ks = products.find(p => p.name === "Kerstschaal");
            if (ks) lastMentionedProduct = ks;
            return (
                "Op de webshop staat de <b>Kerstschaal</b> (€5,00) met het label <b>Nieuw</b>. Via ons WhatsApp-kanaal houden we u op de hoogte van nieuwe producten."
            );
        }

        if (q.includes("naam") && q.includes("print")) {
            return (
                "Voor het printen van een naam of eigen ontwerp kunt u kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>: daarvoor geldt <b>Prijs In Overleg</b>."
            );
        }

        const asksCheapest = q.includes("goedkoopst") || q.includes("laagste prijs");
        const asksMostExpensive = q.includes("duurst") || q.includes("hoogste prijs") || q.includes("meest prijzig");

        if (asksCheapest && asksMostExpensive) {
            const cheapest = products.filter(p => p.price === 1.00);
            const mostExpensive = products.filter(p => p.price === 10.00);
            return (
                `• <b>Goedkoopste producten (€1,00):</b> ${cheapest.map(p => `${p.name} (${p.priceText})`).join(", ")}<br>` +
                `• <b>Duurste producten (€10,00):</b> ${mostExpensive.map(p => `${p.name} (${p.priceText})`).join(", ")}`
            );
        }

        const isComparisonQuery =
            q.includes("vergelijk") || q.includes("verschil") || q.includes("beter") || q.includes("groter") ||
            (directMatches.length >= 2 && (q.includes(" en ") || q.includes(" vs ") || q.includes(" versus ") || q.includes("of")));

        if (isComparisonQuery) {
            if (directMatches.length >= 2) {
                return buildComparisonReply(directMatches[0].prod, directMatches[1].prod);
            }
            if (q.includes("christmas tree") && q.includes("hexagon christmas tree")) {
                const a = products.find(p => p.name === "Christmas Tree");
                const b = products.find(p => p.name === "Hexagon Christmas Tree");
                if (a && b) return buildComparisonReply(a, b);
            }
            if (q.includes("infinity cube") || q.includes("infinity ball") || q.includes("infinty") || q.includes("infiniti")) {
                const a = products.find(p => p.name === "Infinity Cube");
                const b = products.find(p => p.name === "Infinity Ball");
                if (a && b) return buildComparisonReply(a, b);
            }
            if (q.includes("hexagon") || q.includes("christmas hexagon")) {
                const a = products.find(p => p.name === "Hexagon Fidget");
                const b = products.find(p => p.name === "Christmas Hexagon");
                if (a && b) return buildComparisonReply(a, b);
            }
            if (q.includes("joy") && q.includes("gyro")) {
                const a = products.find(p => p.name === "Joy Fidget");
                const b = products.find(p => p.name === "Gyro Ring");
                if (a && b) return buildComparisonReply(a, b);
            }
            if (q.includes("joy") || q.includes("spiraal")) {
                const a = products.find(p => p.name === "Joy Fidget");
                const b = products.find(p => p.name === "Spiraal Fidget");
                if (a && b) return buildComparisonReply(a, b);
            }
            if (q.includes("multiclicker") && q.includes("bobatea")) {
                const a = products.find(p => p.name === "Multiclicker");
                const b = products.find(p => p.name === "Bobatea Switch");
                if (a && b) return buildComparisonReply(a, b);
            }
        }

        const priceCheckMatch = q.match(/(?:kost|is)\s+(?:de|het)?\s*(.+?)\s+(\d+(?:[.,]\d{1,2})?)\s*(?:euro|€)|is\s+(?:de|het)?\s*(.+?)\s+gratis/i);
        if (priceCheckMatch && directMatches.length > 0) {
            const top = directMatches[0].prod;
            lastMentionedProduct = top;
            if (q.includes("gratis")) {
                return `Nee, de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
            const askedVal = parseFloat((priceCheckMatch[2] || "").replace(",", "."));
            if (!isNaN(askedVal) && Math.abs(askedVal - top.price) > 0.001) {
                return `Nee, de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
            if (!isNaN(askedVal) && Math.abs(askedVal - top.price) <= 0.001) {
                return `Ja, dat klopt: de <b>${top.name}</b> kost <b>${top.priceText}</b>.`;
            }
        }

        if (q.includes("annuleren") || q.includes("annuleer")) {
            return "Wilt u een bestelling wijzigen of annuleren? Stuur dan zo snel mogelijk een e-mail naar <b>minimakers3dprint@gmail.com</b>; omdat we pas na uw bestelling gaan printen, kijken we graag wat er nog mogelijk is.";
        }

        const isAskingItemCount = !q.includes("kost") && !q.includes("kosten") && !q.includes("prijs") &&
            (q.includes("hoeveel fidgets") || q.includes("hoeveel gadgets") || q.includes("hoeveel kerst") || q.includes("aantal fidgets") || q.includes("aantal gadgets"));

        if (isAskingItemCount && (wantsFidget || wantsGadget || wantsKerst)) {
            const catName = wantsFidget ? "Fidgets & Toys" : (wantsGadget ? "Gadgets" : "Feestdagen");
            const subset = products.filter(p => p.category === catName);
            return `We hebben <b>${subset.length}</b> producten in de categorie <b>${catName}</b>.`;
        }

        if (q.includes("gemiddeld") && (wantsFidget || wantsGadget || wantsKerst)) {
            const catName = wantsFidget ? "Fidgets & Toys" : (wantsGadget ? "Gadgets" : "Feestdagen");
            const subset = products.filter(p => p.category === catName);
            const avg = subset.reduce((acc, p) => acc + p.price, 0) / subset.length;
            return `De gemiddelde prijs van de <b>${subset.length}</b> producten in <b>${catName}</b> is <b>${formatEuro(avg)}</b>.`;
        }

        if (asksCheapest) {
            if (wantsKerst) {
                const minP = Math.min(...products.filter(p => p.category === "Feestdagen").map(p => p.price));
                const list = products.filter(p => p.category === "Feestdagen" && p.price === minP);
                lastMentionedProduct = list[0];
                return `Het goedkoopste product in <b>Feestdagen</b> is de <b>${list[0].name}</b> (${list[0].priceText}).`;
            }
            if (wantsGadget) {
                const minP = Math.min(...products.filter(p => p.category === "Gadgets").map(p => p.price));
                const list = products.filter(p => p.category === "Gadgets" && p.price === minP);
                lastMentionedProduct = list[0];
                return `De goedkoopste gadgets kosten <b>${formatEuro(minP)}</b>:<br>` + list.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>");
            }
            if (wantsFidget) {
                const minP = Math.min(...products.filter(p => p.category === "Fidgets & Toys").map(p => p.price));
                const list = products.filter(p => p.category === "Fidgets & Toys" && p.price === minP);
                lastMentionedProduct = list[0];
                return `De goedkoopste fidget is de <b>${list[0].name}</b> (${list[0].priceText}).`;
            }

            const cheapest = products.filter(p => p.price === 1.00);
            if (cheapest.length > 0) lastMentionedProduct = cheapest[0];
            return (
                `De goedkoopste producten zijn <b>€1,00</b>:<br>` +
                cheapest.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        if (asksMostExpensive) {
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
                return `Het duurste product in <b>Feestdagen</b> is de <b>${list[0].name}</b> (${list[0].priceText}).`;
            }

            return (
                "De hoogste prijzen op onze webshop zijn <b>€10,00</b>:<br>" +
                "• <b>Pistache Bowl</b> (€10,00)<br>" +
                "• <b>Key Organizer</b> (€10,00)"
            );
        }

        if (q.includes("breekbaar") && q.includes("kerstbal")) {
            const kb = products.find(p => p.name === "Kerstbal");
            if (kb) lastMentionedProduct = kb;
            return "Bij de <b>Kerstbal</b> (<b>3 voor €2,00</b>, alleen per set van 3 stuks) staat vermeld dat het lichtgewicht, onbreekbare 3D-geprinte kerstballen voor in de boom zijn.";
        }

        if (queryHasKerstbal(cleanQ) && (q.includes("los") || q.includes("per stuk") || q.includes("kopen") || q === "kerstbal prijs" || cleanQ === "1 kerstbal")) {
            const kb = products.find(p => p.name === "Kerstbal");
            if (kb) {
                lastMentionedProduct = kb;
                return (
                    `<b>Kerstbal</b> (Feestdagen)<br>` +
                    `Prijs: <b>3 voor €2,00</b> (we verkopen kerstballen alleen per set van 3 stuks)<br>` +
                    `Bij 1 gevraagde kerstbal wordt dat <b>1 set = 3 stuks</b> voor <b>€2,00</b>.<br>` +
                    `${kb.desc}` +
                    `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="Kerstbal" class="mm-ai-action-btn">+ In winkelmand</button></div>`
                );
            }
        }

        if (q.includes("christmas dinner set") && (q.includes("zit er in") || q.includes("wat zit") || q.includes("inhoud"))) {
            const cds = products.find(p => p.name === "Christmas Dinner Set");
            if (cds) {
                lastMentionedProduct = cds;
                return `<b>Christmas Dinner Set</b> (€2,00): ${cds.desc}`;
            }
        }

        if (q.includes("kerstschaal") && (q.includes("wat kan ik") || q.includes("doen") || q.includes("gebruik"))) {
            const ks = products.find(p => p.name === "Kerstschaal");
            if (ks) {
                lastMentionedProduct = ks;
                return `<b>Kerstschaal</b> (€5,00): ${ks.desc}`;
            }
        }

        if ((q.includes("phone holder") || q.includes("telefoonhouder")) && (q.includes("past") || q.includes("iphone"))) {
            const ph = products.find(p => p.name === "Phone Holder");
            if (ph) {
                lastMentionedProduct = ph;
                return (
                    `Over de <b>Phone Holder</b> (€1,50) staat op de webshop: "${ph.desc}" ` +
                    "Exacte afmetingen of geschiktheid voor specifieke iPhone-modellen staan niet als vaste waarde op de site; bij vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>."
                );
            }
        }

        if (q.includes("balloon helper") && !queryHasKerstbal(cleanQ) && (q.includes("waarvoor") || q.includes("gebruik") || q.includes("werkt"))) {
            const bh = products.find(p => p.name === "Balloon Helper");
            if (bh) {
                lastMentionedProduct = bh;
                return `<b>Balloon Helper</b> (€1,00): ${bh.desc}`;
            }
        }

        if (q.includes("hoe werkt de fruit washer") || (q.includes("fruit washer") && q.includes("werkt"))) {
            const fw = products.find(p => p.name === "Fruit Washer");
            if (fw) {
                lastMentionedProduct = fw;
                return `<b>Fruit Washer</b> (€7,50): ${fw.desc}`;
            }
        }

        const asksColor = cleanQ.includes("kleuren") || q.includes("filament") || q.includes("tint") ||
            Boolean(detectedColors.unavailable) || detectedColors.available.length > 0 || detectedColors.asksGeneralBlue;

        if (asksColor) {
            if (q.includes("populairst") || q.includes("meest populair")) {
                return "Welke kleur het populairst is staat niet op de webshop vermeld; de <b>Multiclicker</b> heeft wel het label <b>Populair</b>.";
            }

            if (detectedColors.available.length > 0 && wantsFidget && directMatches.length === 0) {
                const fidgetSubset = products.filter(p => p.category === "Fidgets & Toys");
                return (
                    `<b>${detectedColors.available.join(" & ")}</b> is een van onze 9 kleuren en al onze <b>12 fidgets (Fidgets &amp; Toys)</b> kunnen in <b>${detectedColors.available.join(" & ")}</b> worden geprint:<br>` +
                    fidgetSubset.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>")
                );
            }

            const targetProd = (directMatches.length > 0)
                ? directMatches[0].prod
                : ((q.includes("die") || q.includes("deze") || q.includes("dat") || q.startsWith("en ")) ? lastMentionedProduct : null);

            if (targetProd) lastMentionedProduct = targetProd;

            if (q.includes("twee kleuren") && targetProd) {
                return targetProd.twoColors
                    ? `Ja, bij de <b>${targetProd.name}</b> (${targetProd.priceText}) kunt u een hoofd- en accentkleur kiezen.`
                    : `Bij de <b>${targetProd.name}</b> (${targetProd.priceText}) staat geen keuze in twee kleuren vermeld; u kunt kiezen uit onze 9 standaardkleuren.`;
            }

            if (detectedColors.unavailable) {
                const productPrefix = targetProd ? `Voor de <b>${targetProd.name}</b> (${targetProd.priceText}): nee, ` : "Nee, ";
                return (
                    `${productPrefix}<b>${escapeHtml(detectedColors.unavailable)}</b> zit helaas niet bij onze 9 standaardkleuren.<br><br>` +
                    `Onze <b>9 kleuren</b> zijn:<br>• ${colors.join("<br>• ")}<br><br>` +
                    `Voor speciale kleurwensen kunt u kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>.`
                );
            }

            if (detectedColors.available.length > 0 && (wantsGadget || wantsKerst) && directMatches.length === 0) {
                const catName = wantsGadget ? "Gadgets" : "Feestdagen";
                const subset = products.filter(p => p.category === catName);
                return (
                    `<b>${detectedColors.available.join(" & ")}</b> is een van onze 9 kleuren en onze <b>${catName}</b> kunnen in deze kleuren worden geprint:<br>` +
                    subset.map(p => `• <b>${p.name}</b> (${p.priceText})`).join("<br>")
                );
            }

            if (targetProd) {
                const colorStatus = detectedColors.available.length > 0
                    ? `Ja, <b>${detectedColors.available.join(" & ")}</b> is beschikbaar voor de <b>${targetProd.name}</b>. `
                    : (detectedColors.asksGeneralBlue ? `Ja, voor de <b>${targetProd.name}</b> hebben we zowel <b>Donkerblauw</b> als <b>Lichtblauw</b>. ` : "");
                return (
                    `${colorStatus}<b>${targetProd.name}</b> kost <b>${targetProd.priceText}</b> (${targetProd.category}).<br>` +
                    `${targetProd.desc}`
                );
            }

            if (detectedColors.asksGeneralBlue) {
                const blueExamples = ["Multiclicker", "Infinity Cube", "Phone Holder", "Pringles Tray"]
                    .map(name => products.find(p => p.name === name))
                    .filter(Boolean);
                return (
                    "We hebben twee tinten blauw: <b>Donkerblauw</b> en <b>Lichtblauw</b>. U kunt veel producten in deze kleuren laten printen, bijvoorbeeld:<br>" +
                    blueExamples.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>") +
                    "<br>Zeg gerust welk product u wilt of typ <i>\"laat alleen fidgets zien\"</i> om te filteren."
                );
            }

            const prefix = detectedColors.available.length > 0
                ? `Ja, <b>${detectedColors.available.join(" & ")}</b> hebben we.<br><br>`
                : "";
            return (
                `${prefix}` +
                `We hebben <b>9 kleuren</b>:<br>• ${colors.join("<br>• ")}<br><br>` +
                `Bij de <b>Joy Fidget</b>, <b>Spiraal Fidget</b> en <b>Pistache Bowl</b> kunt u een hoofd- en accentkleur kiezen.`
            );
        }

        if (q.includes("populairst") || q.includes("meest populair") || /\bpopulair\b/.test(cleanQ)) {
            const popProd = products.find(p => p.popular) || products.find(p => p.name === "Multiclicker");
            if (popProd) {
                lastMentionedProduct = popProd;
                return (
                    `Op de webshop heeft de <b>${popProd.name}</b> (${popProd.priceText}) het label <b>Populair</b>.<br>` +
                    `${popProd.desc}` +
                    `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(popProd.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>`
                );
            }
        }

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
                `Hier is het overzicht van <b>${label}</b> van <b>${directionText}</b>:<br>` +
                sorted.map(p => `• <b>${p.name}</b> – ${p.priceText}`).join("<br>")
            );
        }

        if (
            cleanQ.includes("kortingscode") || q.includes("korting") || q.includes("coupon") ||
            q.includes("nieuwtje") || q.includes("combineren") || /\b(FEESTDAGEN|VRIENDENKORTING)\b/i.test(rawQuery)
        ) {
            return (
                `Ik geef en bereken geen kortingscodes of kortingspercentages. ` +
                `Voor nieuwtjes en eventuele kortingscodes kunt u het <a href="${whatsappChannelUrl}" target="_blank" rel="noopener"><b>WhatsApp-kanaal</b></a> volgen. ` +
                `Heeft u al een code? Dan kunt u die bij het afrekenen invullen in <b>checkout stap 1</b> en op <b>Toepassen</b> klikken.`
            );
        }

        const maxBudget = extractMaxBudget(q);
        const isLessThanFilter = q.includes("minder dan") || q.includes("lager dan") || q.includes("onder de") || q.includes("onder ");

        if (maxBudget !== null && !cleanQ.includes("verzending") && !q.includes("bezorg")) {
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
                return `Er zijn helaas geen producten gevonden binnen <b>${appliedFilters.join(" + ")}</b>. Onze laagste productprijs is <b>€1,00</b>.`;
            }

            lastMentionedProduct = filtered[0];
            return (
                `Producten binnen <b>${appliedFilters.join(", ")}</b>:<br>` +
                filtered.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        if ((q.includes("goedkoper") || q.includes("duurder")) && lastComparedPair && lastComparedPair.length === 2) {
            const [pA, pB] = lastComparedPair;
            if (pA.price === pB.price) {
                return `Ze zijn even duur: zowel de <b>${pA.name}</b> als de <b>${pB.name}</b> kost <b>${pA.priceText}</b>.`;
            }
            const cheaper = pA.price < pB.price ? pA : pB;
            const moreExpensive = pA.price < pB.price ? pB : pA;
            if (q.includes("duurder")) {
                return `De <b>${moreExpensive.name}</b> (${moreExpensive.priceText}) is duurder dan de <b>${cheaper.name}</b> (${cheaper.priceText}).`;
            }
            return `De <b>${cheaper.name}</b> (${cheaper.priceText}) is goedkoper dan de <b>${moreExpensive.name}</b> (${moreExpensive.priceText}).`;
        }

        const followUpQtyMatch = cleanQ.match(/^(?:doe er maar|neem er|ik wil er|maak het er)\s+(\d{1,3})$/i);
        if (followUpQtyMatch && followUpQtyMatch[1] && lastMentionedProduct) {
            const qty = parseInt(followUpQtyMatch[1], 10);
            const res = computeLineTotal(lastMentionedProduct, qty);
            return `<b>${qty}× ${lastMentionedProduct.name}</b> = <b>${formatEuro(res.total)}</b>${res.note} (exclusief eventuele verzending vanaf €3,95).`;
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
                `De <b>${lastMentionedProduct.name}</b> kost <b>${lastMentionedProduct.priceText}</b>` +
                `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(lastMentionedProduct.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>`
            );
        }

        const asksWholeShopOrCategoryTotal =
            q.includes("hele shop") ||
            q.includes("alles bij elkaar") ||
            q.includes("alles samen") ||
            q.includes("elk product") ||
            q.includes("alle fidgets samen") ||
            q.includes("alle gadgets samen") ||
            q.includes("alle kerstproducten samen") ||
            (q.includes("alles uit") && q.includes("samen"));

        if (asksWholeShopOrCategoryTotal && (q.includes("kost") || q.includes("kosten") || q.includes("totaal") || q.includes("koop"))) {
            if (wantsFidget) {
                const subset = products.filter(p => p.category === "Fidgets & Toys");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `Alle <b>${subset.length} producten uit Fidgets &amp; Toys</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            if (wantsGadget) {
                const subset = products.filter(p => p.category === "Gadgets");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `Alle <b>${subset.length} producten uit Gadgets</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            if (wantsKerst) {
                const subset = products.filter(p => p.category === "Feestdagen");
                const sum = subset.reduce((acc, p) => acc + p.price, 0);
                return `Alle <b>${subset.length} producten uit Feestdagen</b> samen kosten <b>${formatEuro(sum)}</b> (exclusief eventuele verzending vanaf €3,95).`;
            }
            const allSum = computeEntireShopTotal();
            return (
                `Alle <b>${products.length} producten</b> uit de hele shop bij elkaar (met <b>Kerstbal</b> als 1 set van 3 voor €2,00) kosten <b>${formatEuro(allSum)}</b> (exclusief eventuele verzending vanaf €3,95).`
            );
        }

        const quantities = extractQuantitiesByProduct(cleanQ);
        const hasExplicitMultiQty = quantities.some(item => item.qty > 1);
        const asksPlusShipping = quantities.length >= 1 && (q.includes("plus verzending") || q.includes("met verzending") || q.includes("plus bezorging"));
        const asksCalculation = asksPlusShipping || q.includes("totaal") || q.includes("samen") || (quantities.length >= 2 && (q.includes("kost") || q.includes("kosten") || q.includes("wil") || q.includes("en") || q.includes("plus")));

        if (quantities.length > 0 && (hasExplicitMultiQty || asksCalculation || (quantities.length === 1 && (q.includes("kost") || q.includes("kosten") || q.includes("hoeveel"))))) {
            if (quantities.length === 1 && quantities[0].qty === 1 && !asksPlusShipping && !q.includes("totaal") && !q.includes("samen")) {
                const singleProd = quantities[0].prod;
                lastMentionedProduct = singleProd;
                const kerstbalOneNote = singleProd.name === "Kerstbal"
                    ? `<br>Kerstballen verkopen we alleen per set van 3 stuks; bij 1 kerstbal wordt dat <b>1 set = 3 stuks</b> voor <b>€2,00</b>.`
                    : "";
                return (
                    `<b>${singleProd.name}</b> (${singleProd.category})<br>` +
                    `Prijs: <b>${singleProd.priceText}</b><br>` +
                    `${singleProd.desc}${kerstbalOneNote}` +
                    `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(singleProd.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>`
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
                    ? `<br>Voor grotere aantallen (zoals voor school of een klas) kunt u ook kijken op <a href="eigen-ontwerp.html">eigen-ontwerp.html</a> (<b>Prijs In Overleg</b>).`
                    : "";
                lastMentionedProduct = quantities[0].prod;
                return (
                    `Hier is de prijsberekening:<br>` +
                    lines.join("<br>") +
                    `<br><b>Totaal: ${formatEuro(grandTotal)}</b>${shippingNote}${bulkTip}`
                );
            }
        }

        const roomKeys = ["badkamer", "keuken", "schuur", "bureau", "tafel", "bad"];
        const matchedRoomKey = roomKeys.find(rk => words.includes(rk));
        if (matchedRoomKey && (q.includes("iets voor") || q.includes("voor in") || q.includes("voor op") || q.includes("voor bij") || q.includes("hebben jullie") || q.includes("heb je"))) {
            const roomCfg = roomRecommendations[matchedRoomKey];
            if (!roomCfg.names || roomCfg.names.length === 0) {
                return roomCfg.emptyNote;
            }
            const matchedProds = roomCfg.names
                .map(n => products.find(p => p.name === n))
                .filter(Boolean);
            if (matchedProds.length > 0) {
                lastMentionedProduct = matchedProds[0];
                return (
                    `Producten voor <b>${roomCfg.label}</b>:<br>` +
                    matchedProds.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
                );
            }
        }

        if (q.includes("adhd")) {
            return "Voor iemand met ADHD kijken mensen vaak naar onze <b>Fidgets &amp; Toys</b> (zoals de <b>Multiclicker</b> €2,50, <b>Infinity Cube</b> €2,00 of <b>Gyro Ring</b> €1,50). We geven geen medisch advies; bij vragen kunt u mailen naar <b>minimakers3dprint@gmail.com</b>.";
        }

        const quietFidgetQuery =
            q.includes("stil fidget") || q.includes("stille fidget") || q.includes("stilste fidget") ||
            q.includes("stilste") || q.includes("rustige fidget") || q.includes("rustigste fidget") ||
            q.includes("zonder klik");

        if (quietFidgetQuery) {
            const quietNames = ["Infinity Cube", "Infinity Ball", "Gyro Ring"];
            const quietProds = quietNames.map(n => products.find(p => p.name === n)).filter(Boolean);
            if (quietProds.length > 0) lastMentionedProduct = quietProds[0];
            return (
                "Voor een rustige fidget zonder klikschakelaar kijken mensen vaak naar:<br>" +
                quietProds.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
            );
        }

        if (q.includes("klikt het meest") || q.includes("meest klik")) {
            const mc = products.find(p => p.name === "Multiclicker");
            if (mc) lastMentionedProduct = mc;
            return "De <b>Multiclicker</b> (€2,50) is onze populaire fidget switch met een klik.";
        }
        if (q.includes("klas")) {
            return "Voor in de klas kijken mensen vaak naar fidgets zoals de <b>Infinity Cube</b> (€2,00), <b>Gyro Ring</b> (€1,50) of <b>Multiclicker</b> (€2,50). Voor grotere aantallen voor school kunt u ook kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a>.";
        }
        if (q.includes("cadeau")) {
            if (q.includes("moeder")) {
                return "Voor een cadeau voor een moeder kijken mensen vaak naar praktische <b>Gadgets</b> zoals de <b>Pistache Bowl</b> (€10,00), <b>Fruit Washer</b> (€7,50), <b>Key Organizer</b> (€10,00) of <b>Phone Holder</b> (€1,50), of iets uit <b>Feestdagen</b>.";
            }
            if (q.includes("volwassene") || q.includes("opa")) {
                return "Voor een volwassene of opa passen praktische <b>Gadgets</b> zoals de <b>Key Organizer</b> (€10,00), <b>Pistache Bowl</b> (€10,00), <b>Card Holder</b> (€3,00) of <b>Fruit Washer</b> (€7,50) goed.";
            }
            if (q.includes("broertje") || q.includes("8") || q.includes("kind") || q.includes("jaar")) {
                return (
                    "Voor een kind van 8 jaar zijn onze <b>Fidgets &amp; Toys</b> (zoals de <b>Infinity Cube</b> €2,00, <b>Gyro Ring</b> €1,50, <b>Multiclicker</b> €2,50 of <b>Pop Up Fidget</b> €1,50) erg leuk.<br>" +
                    "<i>Let op: er zijn soms kleine onderdelen (wees extra alert bij jonge kinderen) en onze 3D-prints zijn geen kauwspeelgoed voor huisdieren.</i>"
                );
            }
            return startAdvisorWizard("cadeau");
        }

        if (q.includes("sleutelhanger")) {
            const keyProd = products.find(p => p.name === "Key Organizer");
            if (keyProd) lastMentionedProduct = keyProd;
            return (
                "Een losse sleutelhanger hebben we helaas niet op de webshop. U kunt kijken naar de <b>Key Organizer</b> (€10,00) voor sleutels of naar <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> voor eigen ontwerpen."
            );
        }

        if (q.includes("pokemon") || q.includes("pokémon") || q.includes("vaas") || q.includes("vazen")) {
            return (
                "Dat hebben we niet standaard op de webshop. Voor eigen ontwerpen kunt u gerust kijken op <a href=\"eigen-ontwerp.html\">eigen-ontwerp.html</a> of mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("hoe lang gaat") || q.includes("levensduur") || q.includes("gaat mee")) {
            return (
                "Hoe lang een 3D-print precies meegaat hangt af van het gebruik; onze prints zijn gemaakt van stevig, veilig PLA (niet in de vaatwasser, wel met de hand afwassen). " +
                "Voor specifieke vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("concentratie")) {
            const fidgetList = products
                .filter(p => p.category === "Fidgets & Toys")
                .map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`)
                .join("<br>");
            return (
                "Alle fidgets zijn goed voor concentratie. Vinden wij!<br><br>" +
                "Bekijk onze <b>Fidgets &amp; Toys</b>:<br>" +
                fidgetList
            );
        }

        if (words.length <= 4 && words.some(w => ["hoi", "hallo", "hey", "hi", "jo", "yo", "goedendag"].includes(w))) {
            const who = userMemory.name ? ` <b>${escapeHtml(userMemory.name)}</b>` : "";
            return pickRandom([
                `Hallo${who}! Gezellig dat u er bent. Waarmee kan ik u vandaag helpen?`,
                `Hoi${who}! Welkom bij Minimakers. Zeg het maar, waar bent u naar op zoek?`,
                `Hallo${who}! Leuk dat u even langskomt. Kan ik ergens mee helpen op de webshop?`
            ]);
        }
        if (words.length <= 4 && words.some(w => ["bedankt", "dankjewel", "thanks", "top"].includes(w))) {
            const who = userMemory.name ? `, ${escapeHtml(userMemory.name)}` : "";
            return pickRandom([
                `Graag gedaan${who}! Laat het gerust weten als ik nog ergens mee kan helpen.`,
                `Heel graag gedaan${who}! Altijd gezellig om mee te denken.`,
                `Geen dank hoor${who}! Roep maar als u nog iets wilt weten.`
            ]);
        }

        if (cleanQ.includes("winkelmand") || cleanQ.includes("mandje")) {
            return (
                "Winkelmand:<br>" +
                "In de winkelmand op de pagina kunt u producten toevoegen, aantallen aanpassen, artikelen verwijderen of uw bestelling afronden." +
                `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="open-cart" class="mm-ai-action-btn">Open winkelmand</button></div>`
            );
        }

        if (q.includes("zoeken") || q.includes("filteren") || q.includes("3d-viewer") || q.includes("model-viewer") || (q.includes("3d") && q.includes("viewer"))) {
            return (
                "Op de webshop kunt u zoeken op naam of trefwoord, filteren op categorie (<b>Feestdagen</b>, <b>Fidgets &amp; Toys</b>, <b>Gadgets</b>) en sorteren op prijs. " +
                "Ik kan dat ook voor u doen, bijvoorbeeld met <i>\"zoek op pringles\"</i> of <i>\"laat alleen fidgets zien\"</i>."
            );
        }

        if (q.includes("privacy") || q.includes("opgeslagen") || q.includes("gegevens") || q.includes("sheetmonkey") || q.includes("localstorage") || q.includes("bewaar")) {
            return (
                "Gegevens en opslag:<br>" +
                "• De winkelmand en eventuele opgeslagen naam/berichten blijven lokaal in uw browser staan en u kunt uw naam of geheugen op elk moment wissen met <i>\"vergeet mijn naam\"</i> of <i>\"wis geheugen\"</i>.<br>" +
                "Voor verdere privacyvragen kunt u mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("retour") || q.includes("terugsturen") || q.includes("garantie") || q.includes("kapot")) {
            return (
                "Wij doen helaas niet aan retourneren en garantie, omdat alles speciaal voor u op bestelling wordt 3D-geprint. " +
                "Is er toch iets mis of heeft u een vraag? Mail dan gerust naar <b>minimakers3dprint@gmail.com</b>, dan denken we graag met u mee."
            );
        }

        if (q.includes("groot") || q.includes("zwaar") || q.includes("afmeting") || q.includes("gewicht") || q.includes("maat")) {
            return (
                "Exacte afmetingen en gewichten staan niet als vaste waarde op de webshop. " +
                "Voor specifieke productinformatie kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("waar zitten") || /\bwinkel\b/.test(cleanQ) || q.includes("adres") || q.includes("fysiek")) {
            return (
                `Wij hebben geen fysieke winkel of bezoekadres; u bestelt gewoon via de webshop. We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en daarbuiten in Nederland verzenden we vanaf <b>€3,95</b>.`
            );
        }

        if (q.includes("status") && q.includes("bestelling")) {
            return (
                "Er is geen apart live statusportaal op de webshop. " +
                "Zodra we met uw bestelling aan de slag gaan, sturen we u een bericht met een <b>betaalverzoek</b>; voor een update tussendoor kunt u altijd mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("account")) {
            return (
                "U hoeft bij ons geen account aan te maken om te bestellen; u vult bij het afrekenen gewoon uw naam en WhatsApp of e-mail in."
            );
        }

        if (q.includes("bestel voor mij")) {
            return (
                "U kunt aangeven welk product en welke kleur u graag wilt (bijvoorbeeld <i>\"voeg de Multiclicker in zwart toe\"</i>), dan zet ik het in de winkelmand.<br>" +
                "Zodra we met uw bestelling bezig zijn, sturen we een bericht met een <b>betaalverzoek</b>."
            );
        }

        if (q.includes("contant") || q.includes("tikkie") || q.includes("ideal") || q.includes("paypal") || q.includes("klarna") || q.includes("creditcard") || q.includes("achteraf") || q.includes("vooraf") || q.includes("betal") || q.includes("betaal") || q.includes("afreken")) {
            return (
                "Zo werkt betalen bij Minimakers:<br>" +
                "U plaatst uw bestelling via de webshop met uw naam en WhatsApp of e-mail. " +
                "Zodra we met uw bestelling aan de slag gaan, sturen we u een bericht met een <b>betaalverzoek</b> (daarmee betaalt u eenvoudig online). " +
                "Heeft u een specifieke vraag over betalen? Mail dan gerust naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("hoe werk") || q.includes("hoe bestel") || /\bbestel\b/.test(cleanQ)) {
            return (
                "Zo werkt bestellen:<br>" +
                "1. Kies uw product(en) en kleur(en) en voeg ze toe aan de winkelmand.<br>" +
                "2. Vul bij het afrekenen uw naam en WhatsApp of e-mail in.<br>" +
                "3. Zodra we met uw bestelling aan de slag gaan, sturen we een bericht met een <b>betaalverzoek</b>."
            );
        }

        if (q.includes("kleine onderdelen") || q.includes("veilig") || q.includes("leeftijd") || q.includes("kind") || q.includes("kinderen") || q.includes("hond") || q.includes("kat") || q.includes("dier") || q.includes("kauw")) {
            return (
                "Onze 3D-prints zijn gemaakt van veilig PLA, maar let op: er zijn soms <b>kleine onderdelen</b> (wees extra alert bij jonge kinderen). " +
                "Daarnaast zijn onze 3D-prints <b>geen kauwspeelgoed voor huisdieren</b> zoals honden."
            );
        }

        if (q.includes("minimaal") || q.includes("minimale")) {
            return "Er is geen minimaal bestelbedrag op de webshop (verzending in Nederland gaat vanaf <b>€3,95</b>).";
        }

        if (q.includes("gratis")) {
            if (q.includes("ijmuiden") || q.includes("driehuis") || q.includes("velserbroek") || q.includes("santpoort")) {
                return (
                    "We doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>, en daarbuiten in Nederland verzenden we vanaf <b>€3,95</b>."
                );
            }
            return (
                "Verzending in Nederland gaat vanaf <b>€3,95</b> (eigen bezorging geldt in IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord). Voor vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>."
            );
        }

        if (q.includes("voorraad") || q.includes("uitverkocht")) {
            const prodPrefix = directMatches.length > 0 ? `Over de <b>${directMatches[0].prod.name}</b>: wij ` : "Wij ";
            return (
                `${prodPrefix}printen alles vers op bestelling zodra uw order binnenkomt, dus we werken niet met grote winkelvoorraden. ` +
                "Alleen als een artikel tijdelijk niet bestelbaar is, staat het in de webshop als <b>Momenteel uitverkocht</b>."
            );
        }

        if (
            q.includes("reserver") || q.includes("wijzig") || q.includes("cadeaubon") ||
            q.includes("sale") || q.includes("aanbieding") || q.includes("feestje") || q.includes("winst")
        ) {
            return (
                "Voor wijzigingen of speciale vragen over uw bestelling kunt u het beste direct mailen naar <b>minimakers3dprint@gmail.com</b>, dan helpen we u graag verder."
            );
        }

        if (asksPhoto && directMatches.length > 0 && directMatches[0].prod.image) {
            const p = directMatches[0].prod;
            lastMentionedProduct = p;
            return (
                `<b>${p.name}</b> (${p.priceText})<br>` +
                `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" style="max-width:100%;border-radius:10px;margin-top:6px;" />`
            );
        }

        const places = ["ijmuiden", "driehuis", "velserbroek", "santpoort"];
        const mentionsLocalPlace = places.some(pl => q.includes(pl));
        const dutchOutsideCities = ["amsterdam", "haarlem", "hoofddorp", "utrecht", "rotterdam", "den haag", "alkmaar", "zaandam", "beverwijk", "heemskerk", "velsen", "nederland"];
        const mentionsDutchOutsideCity = dutchOutsideCities.some(c => q.includes(c));
        const asksForeign = q.includes("duitsland") || q.includes("belgi") || q.includes("buitenland") || q.includes("worldwide");
        const asksDeliveryOrPrint =
            q.includes("levertijd") || q.includes("bezorg") || cleanQ.includes("verzending") ||
            q.includes("opsturen") || q.includes("post") || q.includes("snel") ||
            q.includes("duurt") || q.includes("wacht") || q.includes("track") ||
            q.includes("trace") || q.includes("volgen") || q.includes("buiten") ||
            q.includes("ophalen") || q.includes("afhalen") || asksForeign ||
            q.includes("kwijt") || q.includes("pakket") || mentionsLocalPlace || mentionsDutchOutsideCity ||
            (q.includes("print") && (q.includes("wanneer") || q.includes("hoe lang") || q.includes("duurt")));

        if (asksDeliveryOrPrint) {
            let leadText = "";
            if (q.includes("zaterdag")) {
                leadText = "We hebben geen vaste bezorgdagen; we printen zodra uw bestelling binnenkomt. ";
            } else if (mentionsLocalPlace) {
                leadText = "Ja, we doen eigen bezorging in <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>. ";
            } else if (asksForeign) {
                leadText = "Voor verzending naar het buitenland (zoals België of Duitsland) gelden andere tarieven; mail even naar <b>minimakers3dprint@gmail.com</b>, dan kijken we wat mogelijk is. ";
            } else if (mentionsDutchOutsideCity || q.includes("buiten")) {
                leadText = "Ja, we verzenden gewoon door heel Nederland (bijvoorbeeld naar Amsterdam) vanaf <b>€3,95</b> (afhankelijk van de grootte van het pakket). ";
            } else if (q.includes("ophalen") || q.includes("afhalen")) {
                leadText = "Er is geen standaard ophaalpunt op de webshop vermeld; voor overleg kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>. ";
            } else if (q.includes("track") || q.includes("trace") || q.includes("volgen")) {
                leadText = "Zodra we met uw bestelling bezig zijn en deze versturen, houden we u op de hoogte via uw opgegeven contactgegevens (WhatsApp of e-mail). ";
            }

            return (
                `${leadText}` +
                "Printen, verzending en bezorging:<br>" +
                "• <b>Levertijd &amp; printen:</b> Wij printen uw bestelling pas zodra deze binnenkomt (daardoor hebben we geen vaste levertijd in dagen).<br>" +
                "• <b>Verzending Nederland:</b> Vanaf <b>€3,95</b> (afhankelijk van grootte).<br>" +
                "• <b>Eigen bezorging:</b> In <b>IJmuiden, Driehuis, Velserbroek &amp; Santpoort-Noord</b>."
            );
        }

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

        if (contentWords.length > 0) {
            const excludeBalloon = queryHasKerstbal(cleanQ);
            const appMatches = products.filter(p => {
                if (excludeBalloon && p.name === "Balloon Helper") return false;
                if (cleanQ.includes("bureau") && p.name === "2 in 1 Organizer") return false;
                const haystack = (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
                return contentWords.some(w => w.length >= 4 && haystack.includes(w));
            });

            if (appMatches.length > 0 && (q.includes("iets voor") || q.includes("voor in") || q.includes("voor op") || q.includes("hebben jullie") || q.includes("heb je"))) {
                if (cleanQ.includes("bureau")) {
                    const phoneProd = products.find(p => p.name === "Phone Holder");
                    if (phoneProd) {
                        lastMentionedProduct = phoneProd;
                        return `Voor op uw bureau past de <b>Phone Holder</b> (€1,50): ${phoneProd.desc}`;
                    }
                }
                lastMentionedProduct = appMatches[0];
                return (
                    `Passende producten:<br>` +
                    appMatches.map(p => `• <b>${p.name}</b> (${p.priceText}) – ${p.desc}`).join("<br>")
                );
            }
        }

        if (q.includes("alle producten") || q.includes("assortiment") || q.includes("hoeveel producten") || q.includes("wat verkoop") || q.includes("wat hebben jullie")) {
            return (
                `We hebben <b>34 producten</b> in 3 categorieën:<br>` +
                `• <b>Feestdagen</b> (8 producten)<br>` +
                `• <b>Fidgets &amp; Toys</b> (12 producten)<br>` +
                `• <b>Gadgets</b> (14 producten)<br><br>` +
                `We printen pas zodra we een bestelling krijgen.`
            );
        }

        if (directMatches.length === 1 || (directMatches.length > 1 && directMatches[0].score > directMatches[1].score + 3)) {
            const top = directMatches[0].prod;
            lastMentionedProduct = top;
            const kerstbalInfo = top.name === "Kerstbal"
                ? `<br>Kerstballen verkopen we alleen per set van 3 stuks voor <b>€2,00</b>.`
                : "";
            return (
                `<b>${top.name}</b> (${top.category})<br>` +
                `Prijs: <b>${top.priceText}</b><br>` +
                `${top.desc}${kerstbalInfo}<br>` +
                `Keuze uit 9 kleuren.` +
                `<div class="mm-ai-msg-actions"><button type="button" data-mm-action="add-cart" data-prod="${escapeHtml(top.name)}" class="mm-ai-action-btn">+ In winkelmand</button></div>`
            );
        }

        if (directMatches.length > 1) {
            lastMentionedProduct = directMatches[0].prod;
            const topList = directMatches.slice(0, 5).map(m => `• <b>${m.prod.name}</b> (${m.prod.priceText}) – ${m.prod.desc}`).join("<br>");
            return `Passende producten:<br>${topList}`;
        }

        return (
            "Dat weet ik niet zeker en wil ik niet gokken; voor specifieke vragen kunt u gerust mailen naar <b>minimakers3dprint@gmail.com</b>.<br>" +
            "Ik klets graag gezellig met u mee of help u met vragen over onze 34 producten, vergelijkingen, prijzen, 9 kleuren, PLA, bezorging of onze keuzehulp (typ <i>\"help me kiezen\"</i>)!"
        );
    }

    function handleUserQuestion(text) {
        recordQuestionToMemory(text);
        addMessage(text, "user");
        showTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            const reply = generateReply(text);
            addMessage(reply, "bot");
        }, 200);
    }
});
