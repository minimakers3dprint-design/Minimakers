document.addEventListener('DOMContentLoaded', () => {
    // === PERSISTENTE WINKELMAND, KORTING & BESTELSTATUS ===
    const ENGRAVE_SURCHARGE = 1.00;
    const PENDING_ORDER_KEY = 'minimakers_pending_order_v1';
    const CART_STORAGE_KEY = 'minimakers_cart';

    const COLOR_SWATCHES = {
        'Zwart': '#111827',
        'Wit': '#f8fafc',
        'Rood': '#dc2626',
        'Lichtgroen': '#4ade80',
        'Oranje': '#f97316',
        'Donkerblauw': '#1d4ed8',
        'Lichtblauw': '#38bdf8',
        'Grijs': '#9ca3af',
        'Bruin': '#78350f',
    };

    const VALID_COUPONS = {
        'VRIENDENKORTING': { percentage: 5, fixedAmount: 0, label: '5% korting' },
        'FEESTDAGEN': { percentage: 10, fixedAmount: 0, label: '10% korting' },
    };

    let cart = [];
    let appliedDiscount = { code: '', percentage: 0, fixedAmount: 0 };
    let pendingOrder = null;

    try {
        pendingOrder = JSON.parse(localStorage.getItem(PENDING_ORDER_KEY) || 'null');
    } catch (_) {
        pendingOrder = null;
    }

    try {
        const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        cart = Array.isArray(savedCart) ? savedCart : [];
    } catch (_) {
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch (_) {
            // Negeer als storage geblokkeerd is
        }
    }

    function savePendingOrder() {
        try {
            if (pendingOrder) {
                localStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(pendingOrder));
            } else {
                localStorage.removeItem(PENDING_ORDER_KEY);
            }
        } catch (_) {
            // Negeer als storage geblokkeerd is
        }
    }

    function createOrderId() {
        return window.crypto && typeof window.crypto.randomUUID === 'function'
            ? window.crypto.randomUUID()
            : `mm-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    }

    // === DOM ELEMENTEN ===
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-select');
    const sortSelect = document.getElementById('sort-select');
    const categoryChipsContainer = document.getElementById('category-chips');
    const productGrid = document.querySelector('.products-grid');
    const productsMainSection = document.getElementById('producten') || document.querySelector('main.main-content');

    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartBadge = document.getElementById('cart-badge');
    const cartFeedbackMsg = document.getElementById('cart-feedback-msg');
    const checkoutBtn = document.getElementById('checkout-btn');

    const choiceModal = document.getElementById('choice-modal');
    const closeChoiceBtn = document.getElementById('close-choice-btn');
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    const goToCheckoutBtn = document.getElementById('go-to-checkout-btn');

    const checkoutModal = document.getElementById('checkout-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const checkoutStep1 = document.getElementById('checkout-step-1');
    const checkoutStep2 = document.getElementById('checkout-step-2');
    const checkoutReviewItems = document.getElementById('checkout-review-items');
    const reviewTotalPrice = document.getElementById('review-total-price');
    const checkoutFeedbackMsg = document.getElementById('checkout-feedback-msg');
    const backToShopBtn = document.getElementById('back-to-shop-btn');
    const proceedToStep2Btn = document.getElementById('proceed-to-step-2-btn');
    const backToStep1Btn = document.getElementById('back-to-step-1-btn');
    const cartDetailsInput = document.getElementById('cart-details-input');
    const orderForm = document.getElementById('order-form');

    const couponInput = document.getElementById('coupon-input');
    const applyCouponBtn = document.getElementById('apply-coupon-btn');
    const couponMessage = document.getElementById('coupon-message');

    const successModal = document.getElementById('success-modal');
    const finishOrderBtn = document.getElementById('finish-order-btn');
    const successMessageText = document.getElementById('success-message-text');

    const optionWhatsapp = document.getElementById('option-whatsapp');
    const optionEmail = document.getElementById('option-email');
    const contactInputLabel = document.getElementById('contact-input-label');
    const customerContactInput = document.getElementById('customer-contact');
    const submitBtn = document.getElementById('submit-order-btn');

    const detailOverlay = document.getElementById('product-detail-overlay');
    const detailOpenCartBtn = document.getElementById('detail-open-cart-btn');
    const detailCartCount = document.getElementById('detail-cart-count');
    const detailShareBtn = document.getElementById('detail-share-btn');
    const detailImg = document.getElementById('detail-product-image');
    const detailCat = document.getElementById('detail-product-category');
    const detailTitle = document.getElementById('detail-product-title');
    const detailPrice = document.getElementById('detail-product-price');
    const detailDesc = document.getElementById('detail-product-description');
    const detailControls = document.getElementById('detail-controls');
    const detailFeedbackMsg = document.getElementById('detail-feedback-msg');

    let activeDetailCard = null;
    let activeSelectPairs = [];
    let activeQtyInput = null;
    let activeEngraveCheckbox = null;
    let activeEngraveInput = null;

    // === HULPFUNCTIES ===
    const formatPrice = amount =>
        '€' + Number(amount || 0).toFixed(2).replace('.', ',');

    const isCustomCartItem = item =>
        Boolean(item.isCustom || item.price === 'Prijs In Overleg');

    const getEffectiveUnitPrice = item => {
        const base = Number(item.price) || 0;
        const fee = item.engravingName ? (Number(item.engraveFee) || ENGRAVE_SURCHARGE) : 0;
        return Math.round((base + fee) * 100) / 100;
    };

    const getItemMetaText = item => {
        const parts = [];
        if (item.color) parts.push(item.color);
        if (item.engravingName) parts.push(`Gravering: "${item.engravingName}" (+€1,00)`);
        return parts.join(' | ');
    };

    const formatCartItemPrice = (item, quantity = 1) => {
        if (isCustomCartItem(item)) return 'Prijs In Overleg';
        return formatPrice(getEffectiveUnitPrice(item) * quantity);
    };

    function slugify(name) {
        return (name || '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    function setFeedbackMessage(el, message, isError = true) {
        if (!el) return;
        el.textContent = message || '';
        el.classList.toggle('error', Boolean(message && isError));
        el.classList.toggle('success', Boolean(message && !isError));
    }

    function calculateTotals() {
        const subtotal = cart.reduce(
            (sum, item) => sum + getEffectiveUnitPrice(item) * (Math.max(1, Number(item.quantity) || 1)),
            0
        );
        let discountAmount = 0;
        if (appliedDiscount.percentage > 0) {
            discountAmount = subtotal * (appliedDiscount.percentage / 100);
        } else if (appliedDiscount.fixedAmount > 0) {
            discountAmount = appliedDiscount.fixedAmount;
        }
        const finalTotal = Math.max(0, subtotal - discountAmount);
        return {
            subtotal: Math.round(subtotal * 100) / 100,
            discountAmount: Math.round(discountAmount * 100) / 100,
            finalTotal: Math.round(finalTotal * 100) / 100,
            customOnly: cart.length > 0 && cart.every(isCustomCartItem)
        };
    }

    // === ZOEKEN, FILTEREN, CHIPS & SORTEREN ===
    const initialGridNodes = productGrid ? Array.from(productGrid.children) : [];
    initialGridNodes.forEach((node, idx) => {
        node.dataset.initialIndex = String(idx);
    });

    function getCardNumericPrice(card) {
        const btn = card.querySelector('.add-to-cart-btn');
        const raw = btn ? btn.getAttribute('data-price') : '';
        if (!raw || raw === 'Prijs In Overleg') return Number.POSITIVE_INFINITY;
        const parsed = Number.parseFloat(String(raw).replace(',', '.'));
        return Number.isFinite(parsed) ? parsed : Number.POSITIVE_INFINITY;
    }

    function syncCategoryChips(selectedCategory) {
        if (!categoryChipsContainer) return;
        categoryChipsContainer.querySelectorAll('.category-chip').forEach(chip => {
            const isMatch = chip.getAttribute('data-category') === selectedCategory;
            chip.classList.toggle('active', isMatch);
            chip.setAttribute('aria-pressed', String(isMatch));
        });
    }

    function applyFilterAndSort() {
        if (!productGrid) return;

        const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const selectedCategory = categorySelect ? categorySelect.value : 'alle';
        const sortMode = sortSelect ? sortSelect.value : 'default';

        syncCategoryChips(selectedCategory);

        const cards = Array.from(productGrid.querySelectorAll('.product-card'));
        const categoryHeaders = Array.from(productGrid.querySelectorAll('.category-header'));

        cards.forEach(card => {
            const titleEl = card.querySelector('.product-title');
            const title = titleEl ? titleEl.textContent.toLowerCase() : '';
            const category = card.getAttribute('data-category');

            const matches =
                title.includes(searchTerm) &&
                (selectedCategory === 'alle' || category === selectedCategory);

            card.style.display = matches ? '' : 'none';
        });

        if (sortMode === 'default') {
            categoryHeaders.forEach(header => {
                header.style.display = '';
            });
            initialGridNodes.forEach(node => {
                productGrid.appendChild(node);
            });
        } else {
            categoryHeaders.forEach(header => {
                header.style.display = 'none';
            });

            const sortedCards = [...cards].sort((a, b) => {
                const priceA = getCardNumericPrice(a);
                const priceB = getCardNumericPrice(b);

                if (priceA === priceB) {
                    return Number(a.dataset.initialIndex || 0) - Number(b.dataset.initialIndex || 0);
                }
                return sortMode === 'price-asc' ? priceA - priceB : priceB - priceA;
            });

            sortedCards.forEach(card => {
                productGrid.appendChild(card);
            });
        }
    }

    if (searchInput) searchInput.addEventListener('input', applyFilterAndSort);
    if (categorySelect) categorySelect.addEventListener('change', applyFilterAndSort);
    if (sortSelect) sortSelect.addEventListener('change', applyFilterAndSort);

    if (categoryChipsContainer) {
        categoryChipsContainer.addEventListener('click', event => {
            const chip = event.target.closest('.category-chip');
            if (!chip) return;
            const cat = chip.getAttribute('data-category') || 'alle';
            if (categorySelect) {
                categorySelect.value = cat;
            }
            applyFilterAndSort();
        });
    }

    // === WINKELMAND OPENEN / SLUITEN / BIJWERKEN ===
    function openCart() {
        setFeedbackMessage(cartFeedbackMsg, '');
        cartOverlay?.classList.add('open');
        cartSidebar?.classList.add('open');
        document.body.classList.add('cart-open');
    }

    function closeCart() {
        cartOverlay?.classList.remove('open');
        cartSidebar?.classList.remove('open');
        document.body.classList.remove('cart-open');
    }

    function removeCartItem(index) {
        if (!Number.isInteger(index) || index < 0 || index >= cart.length) return;
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
        renderReviewItems();
    }

    function updateCartUI() {
        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = '';

        const totalQty = cart.reduce((sum, item) => sum + (Math.max(1, Number(item.quantity) || 1)), 0);
        if (detailCartCount) detailCartCount.textContent = String(totalQty);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Je winkelmand is nog leeg.</p>';
            if (cartBadge) cartBadge.textContent = '0';
            if (cartTotalPrice) cartTotalPrice.textContent = formatPrice(0);
            saveCart();
            return;
        }

        setFeedbackMessage(cartFeedbackMsg, '');
        let total = 0;

        cart.forEach((item, index) => {
            const unitPrice = getEffectiveUnitPrice(item);
            const quantity = Math.max(1, Number(item.quantity) || 1);
            total += unitPrice * quantity;

            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';

            const image = document.createElement('img');
            image.src = item.image || '';
            image.alt = item.name || 'Product';
            image.className = 'cart-item-img';

            const info = document.createElement('div');
            info.className = 'cart-item-info';

            const title = document.createElement('div');
            title.className = 'cart-item-title';
            title.textContent = (item.name || 'Product') + ' ';

            const quantityText = document.createElement('span');
            quantityText.style.color = '#64748b';
            quantityText.style.fontSize = '0.85rem';
            quantityText.textContent = 'x' + quantity;
            title.appendChild(quantityText);

            const color = document.createElement('div');
            color.className = 'cart-item-color';
            color.textContent = getItemMetaText(item);

            const price = document.createElement('div');
            price.className = 'cart-item-price';
            price.textContent = formatCartItemPrice(item, quantity);

            info.append(title, color, price);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'remove-item-btn';
            removeBtn.dataset.index = String(index);
            removeBtn.textContent = 'Verwijder';

            itemDiv.append(image, info, removeBtn);
            cartItemsContainer.appendChild(itemDiv);
        });

        if (cartTotalPrice) {
            cartTotalPrice.textContent = cart.every(isCustomCartItem)
                ? 'Prijs In Overleg'
                : formatPrice(total);
        }

        if (cartBadge) {
            cartBadge.textContent = String(totalQty);
        }

        saveCart();
    }

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', event => {
            const button = event.target.closest('.remove-item-btn');
            if (!button || !cartItemsContainer.contains(button)) return;
            removeCartItem(Number(button.dataset.index));
        });
    }

    function addProductToCart(productPayload) {
        const qty = Math.max(1, Number(productPayload.quantity) || 1);
        const engravingName = String(productPayload.engravingName || '').trim();
        const engraveFee = engravingName ? (Number(productPayload.engraveFee) || ENGRAVE_SURCHARGE) : 0;

        const product = {
            id: String(productPayload.id ?? ''),
            name: String(productPayload.name || 'Product'),
            price: Number(productPayload.price) || 0,
            engraveFee,
            engravingName,
            image: String(productPayload.image || ''),
            color: String(productPayload.color || ''),
            quantity: qty
        };

        const existingItem = cart.find(
            item =>
                String(item.id ?? '') === product.id &&
                item.name === product.name &&
                item.color === product.color &&
                String(item.engravingName || '') === product.engravingName
        );

        if (existingItem) {
            existingItem.quantity = (Math.max(1, Number(existingItem.quantity) || 1)) + qty;
        } else {
            cart.push(product);
        }

        updateCartUI();

        if (choiceModal) {
            choiceModal.classList.add('open');
        } else {
            openCart();
        }
    }

    // === VERGROOT PRODUCTSCHERM ===
    function updateSwatchDot(dotEl, colorName) {
        if (!dotEl) return;
        const hex = COLOR_SWATCHES[colorName] || '#cbd5e1';
        dotEl.style.backgroundColor = hex;
        dotEl.classList.toggle('is-light', colorName === 'Wit');
    }

    function openProductDetail(card) {
        if (!card || !detailOverlay) return;
        activeDetailCard = card;
        activeSelectPairs = [];
        setFeedbackMessage(detailFeedbackMsg, '');

        const titleEl = card.querySelector('.product-title');
        const priceEl = card.querySelector('.price-tag');
        const descEl = card.querySelector('.product-description');
        const imgEl = card.querySelector('.product-image');
        const addBtn = card.querySelector('.add-to-cart-btn');
        const categoryAttr = card.getAttribute('data-category') || 'Collectie';

        const name = titleEl ? titleEl.textContent.trim() : (addBtn ? addBtn.getAttribute('data-name') : 'Product');
        const priceText = priceEl ? priceEl.textContent.trim() : '';
        const basePrice = Number.parseFloat((addBtn ? addBtn.getAttribute('data-price') : '0').replace(',', '.')) || 0;
        const descHtml = descEl ? descEl.innerHTML : '';
        const imgSrc = imgEl ? imgEl.getAttribute('src') : '';

        if (detailImg) {
            detailImg.src = imgSrc;
            detailImg.alt = name;
        }
        if (detailCat) detailCat.textContent = categoryAttr;
        if (detailTitle) detailTitle.textContent = name;
        if (detailPrice) detailPrice.textContent = priceText;
        if (detailDesc) detailDesc.innerHTML = descHtml;

        if (detailControls) {
            detailControls.innerHTML = '';

            const cardSelects = Array.from(card.querySelectorAll('select.select-box'));
            cardSelects.forEach((cardSel, idx) => {
                const labelEl = cardSel.parentElement ? cardSel.parentElement.querySelector('label') : null;
                const labelText = labelEl ? labelEl.textContent.trim() : (cardSel.getAttribute('data-color-label') || `Kleur ${idx + 1}`);

                const row = document.createElement('div');
                row.className = 'detail-field-row';

                const lbl = document.createElement('label');
                lbl.textContent = labelText;

                const pickerWrap = document.createElement('div');
                pickerWrap.className = 'detail-color-picker';

                const swatchDot = document.createElement('span');
                swatchDot.className = 'color-swatch-dot';
                swatchDot.setAttribute('aria-hidden', 'true');

                const sel = document.createElement('select');
                sel.className = 'detail-select';
                Array.from(cardSel.options).forEach(opt => {
                    const newOpt = document.createElement('option');
                    newOpt.value = opt.value;
                    newOpt.textContent = opt.textContent;
                    newOpt.selected = opt.selected || cardSel.value === opt.value;
                    sel.appendChild(newOpt);
                });

                updateSwatchDot(swatchDot, sel.value);

                sel.addEventListener('change', () => {
                    cardSel.value = sel.value;
                    updateSwatchDot(swatchDot, sel.value);
                    cardSel.dispatchEvent(new Event('change', { bubbles: true }));
                });

                pickerWrap.append(swatchDot, sel);
                row.append(lbl, pickerWrap);
                detailControls.appendChild(row);
                activeSelectPairs.push({ cardSel, detailSel: sel });
            });

            // Graveeroptie (+ €1,00) met duidelijke prijsopbouw
            const engraveBox = document.createElement('div');
            engraveBox.className = 'detail-field-row detail-engrave-box';

            const checkWrap = document.createElement('label');
            checkWrap.className = 'detail-engrave-check';

            const engraveCheckbox = document.createElement('input');
            engraveCheckbox.type = 'checkbox';

            const checkText = document.createElement('span');
            checkText.textContent = `Naam laten graveren (+ ${formatPrice(ENGRAVE_SURCHARGE)})`;

            checkWrap.append(engraveCheckbox, checkText);

            const engraveInputWrap = document.createElement('div');
            engraveInputWrap.className = 'detail-engrave-input-wrap';
            engraveInputWrap.style.display = 'none';

            const engraveInput = document.createElement('input');
            engraveInput.type = 'text';
            engraveInput.maxLength = 30;
            engraveInput.placeholder = 'Vul de naam in om te graveren...';
            engraveInput.className = 'detail-qty-input';

            const engravePricingNote = document.createElement('p');
            engravePricingNote.className = 'detail-pricing-breakdown';
            engravePricingNote.textContent = `Prijsopbouw: ${priceText} + ${formatPrice(ENGRAVE_SURCHARGE)} gravering per stuk`;

            engraveInput.addEventListener('input', () => {
                setFeedbackMessage(detailFeedbackMsg, '');
            });

            engraveInputWrap.append(engraveInput, engravePricingNote);
            engraveBox.append(checkWrap, engraveInputWrap);
            detailControls.appendChild(engraveBox);

            activeEngraveCheckbox = engraveCheckbox;
            activeEngraveInput = engraveInput;

            function syncDetailPriceDisplay() {
                if (!detailPrice) return;
                if (!engraveCheckbox.checked) {
                    detailPrice.textContent = priceText;
                    return;
                }
                if (basePrice > 0) {
                    detailPrice.textContent = `${formatPrice(basePrice + ENGRAVE_SURCHARGE)} (incl. ${formatPrice(ENGRAVE_SURCHARGE)} gravering)`;
                } else {
                    detailPrice.textContent = `${priceText} + ${formatPrice(ENGRAVE_SURCHARGE)} gravering`;
                }
            }

            engraveCheckbox.addEventListener('change', () => {
                setFeedbackMessage(detailFeedbackMsg, '');
                engraveInputWrap.style.display = engraveCheckbox.checked ? 'block' : 'none';
                if (engraveCheckbox.checked) {
                    engraveInput.focus();
                } else {
                    engraveInput.value = '';
                }
                syncDetailPriceDisplay();
            });

            // Aantal
            const qtyRow = document.createElement('div');
            qtyRow.className = 'detail-field-row';
            const qtyLabel = document.createElement('label');
            qtyLabel.textContent = name === 'Kerstbal' ? 'Aantal sets (1 set = 3 kerstballen):' : 'Aantal:';
            const qtyInput = document.createElement('input');
            qtyInput.type = 'number';
            qtyInput.min = '1';
            qtyInput.max = '99';
            qtyInput.value = '1';
            qtyInput.className = 'detail-qty-input';
            qtyRow.append(qtyLabel, qtyInput);
            detailControls.appendChild(qtyRow);
            activeQtyInput = qtyInput;
        }

        detailOverlay.scrollTop = 0;
        detailOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';

        const slug = slugify(name);
        if (slug) {
            const url = new URL(window.location.href);
            url.searchParams.set('product', slug);
            window.history.replaceState({}, '', url.toString());
        }
    }

    function closeProductDetail(shouldScrollToProducts = false) {
        const wasOpen = Boolean(detailOverlay?.classList.contains('open'));
        setFeedbackMessage(detailFeedbackMsg, '');
        detailOverlay?.classList.remove('open');
        document.body.style.overflow = '';
        activeDetailCard = null;
        activeSelectPairs = [];
        activeQtyInput = null;
        activeEngraveCheckbox = null;
        activeEngraveInput = null;

        const url = new URL(window.location.href);
        if (url.searchParams.has('product')) {
            url.searchParams.delete('product');
            window.history.replaceState({}, '', url.toString());
        }

        if (wasOpen && shouldScrollToProducts && productsMainSection) {
            productsMainSection.style.display = '';
            productsMainSection.classList.remove('hidden', 'd-none');
            requestAnimationFrame(() => {
                productsMainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }
    }

    detailOpenCartBtn?.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        closeProductDetail(false);
        openCart();
    });

    document.addEventListener('click', event => {
        const detailBackTrigger = event.target.closest('[data-detail-back]');
        if (detailBackTrigger && detailOverlay?.contains(detailBackTrigger)) {
            event.preventDefault();
            event.stopPropagation();
            closeProductDetail(true);
            return;
        }

        const detailAddButton = event.target.closest('#detail-add-to-cart-btn');
        if (detailAddButton) {
            event.preventDefault();
            event.stopPropagation();

            if (!activeDetailCard) return;
            const cardAddBtn = activeDetailCard.querySelector('.add-to-cart-btn');
            if (!cardAddBtn) return;

            activeSelectPairs.forEach(({ cardSel, detailSel }) => {
                cardSel.value = detailSel.value;
                cardSel.dispatchEvent(new Event('change', { bubbles: true }));
            });

            const qty = activeQtyInput ? Math.max(1, parseInt(activeQtyInput.value, 10) || 1) : 1;
            const wantsEngrave = Boolean(activeEngraveCheckbox && activeEngraveCheckbox.checked);
            const engravedName = activeEngraveInput ? activeEngraveInput.value.trim() : '';

            if (wantsEngrave && !engravedName) {
                setFeedbackMessage(
                    detailFeedbackMsg,
                    'Vul eerst in welke naam we moeten graveren (of vink graveren weer uit).',
                    true
                );
                activeEngraveInput?.focus();
                return;
            }

            const colorString = Array.from(activeDetailCard.querySelectorAll('.select-box'))
                .map(select => `${select.getAttribute('data-color-label') || 'Kleur'}: ${select.value}`)
                .join(', ');

            const payload = {
                id: cardAddBtn.getAttribute('data-id'),
                name: cardAddBtn.getAttribute('data-name') || 'Product',
                price: Number.parseFloat((cardAddBtn.getAttribute('data-price') || '').replace(',', '.')) || 0,
                image: cardAddBtn.getAttribute('data-image') || '',
                color: colorString,
                engravingName: wantsEngrave ? engravedName : '',
                engraveFee: wantsEngrave ? ENGRAVE_SURCHARGE : 0,
                quantity: qty
            };

            closeProductDetail(false);
            addProductToCart(payload);
            return;
        }

        const card = event.target.closest('article.product-card');
        if (!card || (productGrid && !productGrid.contains(card) && !card.closest('main'))) return;
        if (event.target.closest('select, option')) return;

        event.preventDefault();
        openProductDetail(card);
    });

    detailOverlay?.addEventListener('click', event => {
        if (event.target === detailOverlay) closeProductDetail(false);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && detailOverlay?.classList.contains('open')) {
            closeProductDetail(false);
        }
    });

    detailShareBtn?.addEventListener('click', async () => {
        if (!activeDetailCard) return;
        const titleEl = activeDetailCard.querySelector('.product-title');
        const slug = slugify(titleEl ? titleEl.textContent : '');
        const url = new URL(window.location.href);
        if (slug) url.searchParams.set('product', slug);
        const shareUrl = url.toString();

        try {
            await navigator.clipboard.writeText(shareUrl);
            const prev = detailShareBtn.textContent;
            detailShareBtn.textContent = '✓ Link gekopieerd!';
            setTimeout(() => { detailShareBtn.textContent = prev; }, 1800);
        } catch (_) {
            setFeedbackMessage(detailFeedbackMsg, `Deelbare link: ${shareUrl}`, false);
        }
    });

    // === KEUZEPOPUP, KORTING & AFREKENEN ===
    openCartBtn?.addEventListener('click', openCart);
    closeCartBtn?.addEventListener('click', closeCart);
    cartOverlay?.addEventListener('click', closeCart);

    continueShoppingBtn?.addEventListener('click', () => choiceModal?.classList.remove('open'));
    closeChoiceBtn?.addEventListener('click', () => choiceModal?.classList.remove('open'));

    goToCheckoutBtn?.addEventListener('click', () => {
        choiceModal?.classList.remove('open');
        openCheckoutModal();
    });

    if (applyCouponBtn && couponInput) {
        applyCouponBtn.addEventListener('click', () => {
            const code = couponInput.value.trim().toUpperCase();

            if (!code) {
                couponMessage.textContent = 'Vul een kortingscode in.';
                couponMessage.className = 'coupon-message error';
                return;
            }

            if (VALID_COUPONS[code]) {
                appliedDiscount = { code, ...VALID_COUPONS[code] };
                couponMessage.textContent = `Kortingscode '${code}' toegepast (${appliedDiscount.label})!`;
                couponMessage.className = 'coupon-message success';
            } else {
                appliedDiscount = { code: '', percentage: 0, fixedAmount: 0 };
                couponMessage.textContent = 'Ongeldige kortingscode.';
                couponMessage.className = 'coupon-message error';
            }
            renderReviewItems();
        });
    }

    function renderReviewItems() {
        if (!checkoutReviewItems) return;

        checkoutReviewItems.innerHTML = '';

        if (cart.length === 0) {
            checkoutReviewItems.innerHTML = '<p class="empty-cart-msg">Je winkelmand is leeg.</p>';
            if (reviewTotalPrice) reviewTotalPrice.textContent = formatPrice(0);
            if (proceedToStep2Btn) proceedToStep2Btn.disabled = true;
            setFeedbackMessage(checkoutFeedbackMsg, 'Je winkelmand is leeg. Voeg eerst een product toe.', true);
            return;
        }

        setFeedbackMessage(checkoutFeedbackMsg, '');
        if (proceedToStep2Btn) proceedToStep2Btn.disabled = false;

        cart.forEach((item, index) => {
            const unitPrice = getEffectiveUnitPrice(item);
            const quantity = Math.max(1, Number(item.quantity) || 1);

            const div = document.createElement('div');
            div.className = 'review-item';

            const info = document.createElement('div');
            info.className = 'review-item-info';

            const title = document.createElement('div');
            title.className = 'review-item-title';
            title.textContent = item.name || 'Product';

            const sub = document.createElement('div');
            sub.className = 'review-item-sub';
            const metaText = getItemMetaText(item);
            sub.textContent = `${metaText ? metaText + ' | ' : ''}${isCustomCartItem(item) ? 'Prijs In Overleg' : formatPrice(unitPrice) + ' p.st.'}`;

            info.append(title, sub);

            const controls = document.createElement('div');
            controls.className = 'qty-controls';

            const minusBtn = document.createElement('button');
            minusBtn.type = 'button';
            minusBtn.className = 'qty-btn minus-btn';
            minusBtn.dataset.index = String(index);
            minusBtn.textContent = '-';
            minusBtn.setAttribute('aria-label', 'Aantal verminderen');

            const quantityText = document.createElement('span');
            quantityText.textContent = String(quantity);

            const plusBtn = document.createElement('button');
            plusBtn.type = 'button';
            plusBtn.className = 'qty-btn plus-btn';
            plusBtn.dataset.index = String(index);
            plusBtn.textContent = '+';
            plusBtn.setAttribute('aria-label', 'Aantal verhogen');

            controls.append(minusBtn, quantityText, plusBtn);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'remove-item-btn';
            removeBtn.dataset.index = String(index);
            removeBtn.textContent = 'Verwijder';

            div.append(info, controls, removeBtn);
            checkoutReviewItems.appendChild(div);
        });

        const { subtotal, discountAmount, finalTotal, customOnly } = calculateTotals();

        if (reviewTotalPrice) {
            if (customOnly) {
                reviewTotalPrice.textContent = 'Prijs In Overleg';
            } else if (discountAmount > 0) {
                reviewTotalPrice.innerHTML = `<span style="text-decoration: line-through; font-size: 0.9rem; color: #94a3b8; margin-right: 6px;">${formatPrice(subtotal)}</span> ${formatPrice(finalTotal)}`;
            } else {
                reviewTotalPrice.textContent = formatPrice(finalTotal);
            }
        }
    }

    if (checkoutReviewItems) {
        checkoutReviewItems.addEventListener('click', event => {
            const button = event.target.closest('button');
            if (!button || !checkoutReviewItems.contains(button)) return;

            const index = Number(button.dataset.index);
            if (!Number.isInteger(index) || index < 0 || index >= cart.length) return;

            if (button.classList.contains('remove-item-btn')) {
                removeCartItem(index);
                return;
            }

            if (button.classList.contains('minus-btn')) {
                if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                } else {
                    cart.splice(index, 1);
                }
            } else if (button.classList.contains('plus-btn')) {
                cart[index].quantity++;
            } else {
                return;
            }

            saveCart();
            updateCartUI();
            renderReviewItems();
        });
    }

    function openCheckoutModal() {
        if (cart.length === 0) {
            openCart();
            setFeedbackMessage(cartFeedbackMsg, 'Je winkelmand is nog leeg.', true);
            return;
        }
        closeCart();
        renderReviewItems();
        checkoutStep1?.classList.add('active');
        checkoutStep2?.classList.remove('active');
        checkoutModal?.classList.add('open');
    }

    checkoutBtn?.addEventListener('click', openCheckoutModal);
    closeModalBtn?.addEventListener('click', () => checkoutModal?.classList.remove('open'));
    backToShopBtn?.addEventListener('click', () => checkoutModal?.classList.remove('open'));

    if (optionWhatsapp && optionEmail && contactInputLabel && customerContactInput) {
        optionWhatsapp.addEventListener('click', () => {
            optionWhatsapp.classList.add('active');
            optionEmail.classList.remove('active');
            const input = optionWhatsapp.querySelector('input');
            if (input) input.checked = true;
            contactInputLabel.textContent = 'Telefoonnummer (WhatsApp) *';
            customerContactInput.type = 'tel';
            customerContactInput.placeholder = '06 12345678';
        });

        optionEmail.addEventListener('click', () => {
            optionEmail.classList.add('active');
            optionWhatsapp.classList.remove('active');
            const input = optionEmail.querySelector('input');
            if (input) input.checked = true;
            contactInputLabel.textContent = 'E-mailadres *';
            customerContactInput.type = 'email';
            customerContactInput.placeholder = 'jouwnaam@gmail.com';
        });
    }

    function buildOrderSummaryLines() {
        const lines = cart.map(item => {
            const quantity = Math.max(1, Number(item.quantity) || 1);
            const metaText = getItemMetaText(item);
            return `${quantity}x ${item.name}${metaText ? ` (${metaText})` : ''} - ${formatCartItemPrice(item, quantity)}`;
        });
        const { subtotal, discountAmount, finalTotal, customOnly } = calculateTotals();
        lines.push('');
        lines.push(`Subtotaal: ${customOnly ? 'Prijs In Overleg' : formatPrice(subtotal)}`);
        if (appliedDiscount.code) {
            lines.push(`Kortingscode (${appliedDiscount.code}): -${formatPrice(discountAmount)}`);
        }
        lines.push(`Totaalbedrag: ${customOnly ? 'Prijs In Overleg' : formatPrice(finalTotal)}`);
        return lines.join('\n');
    }

    proceedToStep2Btn?.addEventListener('click', () => {
        if (cart.length === 0) {
            setFeedbackMessage(checkoutFeedbackMsg, 'Voeg eerst producten toe aan je winkelmand.', true);
            return;
        }
        setFeedbackMessage(checkoutFeedbackMsg, '');
        if (cartDetailsInput) cartDetailsInput.value = buildOrderSummaryLines();
        checkoutStep1?.classList.remove('active');
        checkoutStep2?.classList.add('active');
    });

    backToStep1Btn?.addEventListener('click', () => {
        checkoutStep2?.classList.remove('active');
        checkoutStep1?.classList.add('active');
    });

    if (orderForm) {
        orderForm.addEventListener('submit', async event => {
            event.preventDefault();

            if (cart.length === 0) {
                checkoutStep2?.classList.remove('active');
                checkoutStep1?.classList.add('active');
                setFeedbackMessage(checkoutFeedbackMsg, 'Je winkelmand is leeg.', true);
                return;
            }

            if (submitBtn) {
                submitBtn.textContent = 'Bestelling plaatsen...';
                submitBtn.disabled = true;
            }

            const formData = new FormData(orderForm);
            const contactMethod = formData.get('Contactmethode');
            const customerName = formData.get('Naam');
            const customerContact = formData.get('Contactgegevens');

            const items = cart.map(item => {
                const quantity = Math.max(1, Number(item.quantity) || 1);
                const unitPrice = getEffectiveUnitPrice(item);
                const metaText = getItemMetaText(item);
                return {
                    productId: String(item.id ?? ''),
                    name: String(item.name ?? ''),
                    color: String(item.color ?? ''),
                    engravingName: String(item.engravingName || ''),
                    meta: metaText,
                    quantity,
                    isCustom: isCustomCartItem(item),
                    unitPrice,
                    lineTotal: Math.round(unitPrice * quantity * 100) / 100
                };
            });

            const { subtotal, discountAmount, finalTotal } = calculateTotals();
            const detailsTekst = buildOrderSummaryLines();

            const cartSnapshot = JSON.stringify({
                items,
                total: finalTotal,
                discountCode: appliedDiscount.code || '',
                contactMethod: contactMethod || '',
                customerName: customerName || '',
                customerContact: customerContact || ''
            });

            if (cartDetailsInput) cartDetailsInput.value = detailsTekst;

            if (!pendingOrder || pendingOrder.cartSnapshot !== cartSnapshot) {
                pendingOrder = {
                    id: createOrderId(),
                    cartSnapshot,
                    sheetSubmitted: false,
                    emailSubmitted: false
                };
                savePendingOrder();
            }

            const orderId = pendingOrder.id;
            const orderItemsJson = JSON.stringify({
                orderId,
                items,
                subtotal,
                discountCode: appliedDiscount.code || '',
                discountAmount,
                total: finalTotal,
                currency: 'EUR'
            });

            formData.set('Bestelling', detailsTekst);
            formData.set('OrderID', orderId);
            formData.set('OrderItemsJSON', orderItemsJson);
            formData.set('Totaalbedrag', finalTotal.toFixed(2));

            const emailData = new FormData();
            emailData.append('access_key', 'e1c6c373-1e32-4e71-bb0c-0f94cbcdd270');
            emailData.append('subject', `Nieuwe bestelling van ${customerName}!`);
            emailData.append('Naam', customerName || '');
            emailData.append('Voorkeur contact', contactMethod || '');
            emailData.append('Contactgegevens', customerContact || '');
            emailData.append('Bestelling', detailsTekst);
            emailData.append('OrderID', orderId);
            emailData.append('Totaalbedrag', finalTotal.toFixed(2));

            const sendToSheet = pendingOrder.sheetSubmitted
                ? Promise.resolve(true)
                : fetch(orderForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { Accept: 'application/json' }
                }).then(response => {
                    if (!response.ok) throw new Error('SheetMonkey');
                    pendingOrder.sheetSubmitted = true;
                    savePendingOrder();
                    return true;
                });

            const sendEmail = pendingOrder.emailSubmitted
                ? Promise.resolve(true)
                : fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: emailData
                }).then(async response => {
                    const result = await response.json();
                    if (!response.ok || result.success === false) throw new Error('Web3Forms');
                    pendingOrder.emailSubmitted = true;
                    savePendingOrder();
                    return true;
                });

            try {
                await Promise.allSettled([sendToSheet, sendEmail]);
                if (!pendingOrder.sheetSubmitted || !pendingOrder.emailSubmitted) {
                    throw new Error('Niet beide services voltooid.');
                }
                showSuccessScreen(contactMethod);
            } catch (error) {
                console.error('Bestelling versturen mislukt:', error);
                setFeedbackMessage(
                    checkoutFeedbackMsg,
                    'Er ging iets mis bij het versturen. Probeer het nogmaals.',
                    true
                );
                if (submitBtn) {
                    submitBtn.textContent = 'Verstuur Bestelling';
                    submitBtn.disabled = false;
                }
            }
        });
    }

    function showSuccessScreen(method) {
        checkoutModal?.classList.remove('open');

        if (successMessageText) {
            successMessageText.textContent =
                method === 'WhatsApp'
                    ? 'We hebben je bestelling in goede orde ontvangen! Zodra we bezig zijn met je bestelling, sturen we je een berichtje met een betaalverzoek via WhatsApp.'
                    : 'We hebben je bestelling in goede orde ontvangen! Zodra we bezig zijn met je bestelling, sturen we je een berichtje met een betaalverzoek via e-mail.';
        }

        successModal?.classList.add('open');

        cart = [];
        pendingOrder = null;
        savePendingOrder();
        appliedDiscount = { code: '', percentage: 0, fixedAmount: 0 };
        if (couponInput) couponInput.value = '';
        if (couponMessage) couponMessage.textContent = '';

        saveCart();
        updateCartUI();
        renderReviewItems();

        if (submitBtn) {
            submitBtn.textContent = 'Verstuur Bestelling';
            submitBtn.disabled = false;
        }
    }

    finishOrderBtn?.addEventListener('click', () => {
        successModal?.classList.remove('open');
    });

    // === DEELBARE LINK (?product=...) BIJ LADEN ===
    const initialParam = new URLSearchParams(window.location.search).get('product');
    if (initialParam) {
        const targetSlug = slugify(initialParam);
        const matchingCard = Array.from(document.querySelectorAll('article.product-card')).find(card => {
            const t = card.querySelector('.product-title');
            return t && slugify(t.textContent) === targetSlug;
        });
        if (matchingCard) {
            setTimeout(() => openProductDetail(matchingCard), 80);
        }
    }

    // === INITIALISEREN ===
    updateCartUI();
});
