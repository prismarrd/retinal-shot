/**
 * LÓGICA DE LANDING Y CHECKOUT MODAL — CELIMAX RETINAL SHOT
 * JavaScript Vanilla puro (ventana emergente en la misma página y soporte para checkout.html).
 */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof CONFIG === 'undefined') {
        console.error('No se pudo cargar config.js.');
        return;
    }

    applyThemeFromConfig();
    applySeoFromConfig();
    initTopBarAndFooter();

    const isCheckoutPage = document.body.classList.contains('checkout-page');

    if (isCheckoutPage) {
        initCheckoutPage();
    } else {
        initLandingPage();
    }
});

/* ==========================================================================
   Utilidades Compartidas (Formato, Seguridad XSS, Meta Pixel, Imágenes)
   ========================================================================== */

function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function hasValidPrice(price) {
    return typeof price === 'number' && !Number.isNaN(price) && price > 0;
}

function formatPrice(price) {
    if (!hasValidPrice(price)) return 'Por confirmar';
    const symbol = (CONFIG.moneda && CONFIG.moneda.simbolo) ? CONFIG.moneda.simbolo : 'RD$';
    return `${symbol}${Math.round(price).toLocaleString('en-US')}`;
}

function getOfferList() {
    if (!CONFIG.ofertas) return [];
    return Object.values(CONFIG.ofertas).filter(Boolean);
}

function getDefaultOffer() {
    const list = getOfferList();
    return list.find(o => o.recomendada) || list[0] || null;
}

function computeOfferMetrics(offer) {
    if (!offer) {
        return {
            hasPrice: false,
            price: 0,
            oldPrice: 0,
            savings: 0,
            discountPct: 0
        };
    }

    const validPrice = hasValidPrice(offer.precio);
    const validOld = hasValidPrice(offer.precioAnterior) && validPrice && offer.precioAnterior > offer.precio;

    let savings = 0;
    if (hasValidPrice(offer.ahorro)) {
        savings = offer.ahorro;
    } else if (validOld) {
        savings = offer.precioAnterior - offer.precio;
    }

    let discountPct = 0;
    if (typeof offer.descuentoPorcentaje === 'number' && offer.descuentoPorcentaje > 0) {
        discountPct = Math.round(offer.descuentoPorcentaje);
    } else if (validOld) {
        discountPct = Math.round(((offer.precioAnterior - offer.precio) / offer.precioAnterior) * 100);
    }

    return {
        hasPrice: validPrice,
        price: validPrice ? offer.precio : 0,
        oldPrice: validOld ? offer.precioAnterior : 0,
        savings,
        discountPct
    };
}

function trackMetaPixel(eventName, payload) {
    if (typeof window.fbq !== 'function') return;
    const pixelId = CONFIG.contacto && CONFIG.contacto.pixelId ? String(CONFIG.contacto.pixelId).trim() : '';
    if (!/^\d+$/.test(pixelId)) return;

    window.fbq('track', eventName, payload);
}

function buildProductEventParams(offer) {
    const metrics = computeOfferMetrics(offer);
    return {
        content_name: CONFIG.producto.nombreComercial,
        content_type: 'product',
        value: metrics.hasPrice ? metrics.price : 0,
        currency: (CONFIG.moneda && CONFIG.moneda.codigo) ? CONFIG.moneda.codigo : 'DOP',
        quantity: offer ? offer.cantidad : 1
    };
}

function buildExtensionCandidates(src) {
    const match = String(src || '').match(/^(.*)\.(png|jpg|jpeg|webp|avif)(\?.*)?$/i);
    if (!match) return src ? [src] : [];

    const base = match[1];
    const currentExt = match[2].toLowerCase();
    const query = match[3] || '';
    const exts = [currentExt, 'png', 'jpg', 'jpeg', 'webp', 'avif'].filter((ext, idx, arr) => arr.indexOf(ext) === idx);
    return exts.map(ext => `${base}.${ext}${query}`);
}

function loadWithExtensionFallback(img, initialSrc, onSuccess, onFail) {
    const candidates = buildExtensionCandidates(initialSrc);
    let idx = 0;

    if (candidates.length === 0) {
        onFail();
        return;
    }

    const handleLoad = () => {
        if (img.naturalWidth > 0) {
            img.removeEventListener('error', handleError);
            img.removeEventListener('load', handleLoad);
            onSuccess();
        }
    };

    const handleError = () => {
        idx += 1;
        if (idx < candidates.length) {
            img.src = candidates[idx];
        } else {
            img.removeEventListener('error', handleError);
            img.removeEventListener('load', handleLoad);
            onFail();
        }
    };

    img.addEventListener('error', handleError);
    img.addEventListener('load', handleLoad);
    img.src = candidates[0];

    if (img.complete && img.naturalWidth > 0) {
        handleLoad();
    }
}

function bindImageSlot(frameId, imgId, imageConfig) {
    const frame = document.getElementById(frameId);
    const img = document.getElementById(imgId);
    if (!frame || !img || !imageConfig) return;

    const labelEl = frame.querySelector('[data-placeholder-label]');
    const pathEl = frame.querySelector('[data-placeholder-path]');
    if (labelEl && imageConfig.etiquetaSlot) labelEl.textContent = imageConfig.etiquetaSlot;
    if (pathEl && imageConfig.src) pathEl.textContent = imageConfig.src;
    if (imageConfig.proporcion) frame.style.aspectRatio = imageConfig.proporcion;

    const showPlaceholder = () => frame.classList.add('is-placeholder');
    const showImage = () => frame.classList.remove('is-placeholder');

    if (!imageConfig.src) {
        showPlaceholder();
        return;
    }

    img.alt = imageConfig.alt || CONFIG.producto.nombreComercial;
    loadWithExtensionFallback(img, imageConfig.src, showImage, showPlaceholder);
}

function applyThemeFromConfig() {
    const c = CONFIG.identidadVisual && CONFIG.identidadVisual.colores;
    if (!c) return;

    const root = document.documentElement.style;
    if (c.blancoCalido) root.setProperty('--bg-warm', c.blancoCalido);
    if (c.blancoPuro) root.setProperty('--bg-white', c.blancoPuro);
    if (c.plateadoClaro) root.setProperty('--silver-light', c.plateadoClaro);
    if (c.plateadoMetalico) root.setProperty('--silver-metallic', c.plateadoMetalico);
    if (c.plateadoOscuro) root.setProperty('--silver-dark', c.plateadoOscuro);
    if (c.verdeLima) root.setProperty('--lime', c.verdeLima);
    if (c.verdeLimaIntenso) root.setProperty('--lime-hover', c.verdeLimaIntenso);
    if (c.verdeLimaSuave) root.setProperty('--lime-soft', c.verdeLimaSuave);
    if (c.grisSuave) root.setProperty('--bg-soft', c.grisSuave);
    if (c.grisTexto) root.setProperty('--ink-soft', c.grisTexto);
    if (c.negroTexto) root.setProperty('--ink', c.negroTexto);
}

function applySeoFromConfig() {
    if (!CONFIG.seo) return;
    const isCheckout = document.body.classList.contains('checkout-page');
    document.title = isCheckout ? CONFIG.seo.checkoutTitle : CONFIG.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && !isCheckout) metaDesc.setAttribute('content', CONFIG.seo.description);

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords && CONFIG.seo.keywords) metaKeywords.setAttribute('content', CONFIG.seo.keywords);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
        canonical.setAttribute('href', isCheckout ? CONFIG.seo.canonicalCheckout : CONFIG.seo.canonicalLanding);
    }

    const jsonLdEl = document.getElementById('product-jsonld');
    if (jsonLdEl && !isCheckout) {
        const defaultOffer = getDefaultOffer();
        const metrics = computeOfferMetrics(defaultOffer);
        const schema = {
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": CONFIG.producto.nombreComercial,
            "alternateName": CONFIG.producto.nombreCorto,
            "brand": {
                "@type": "Brand",
                "name": CONFIG.producto.marca || CONFIG.producto.nombreComercial
            },
            "category": CONFIG.producto.categoria,
            "description": CONFIG.seo.description,
            "image": [CONFIG.imagenes.hero.src]
        };
        if (metrics.hasPrice) {
            schema.offers = {
                "@type": "Offer",
                "priceCurrency": CONFIG.moneda.codigo,
                "price": metrics.price,
                "availability": "https://schema.org/InStock"
            };
        }
        jsonLdEl.textContent = JSON.stringify(schema);
    }
}

function initTopBarAndFooter() {
    const topBar = document.getElementById('top-bar');
    if (topBar && CONFIG.envio) {
        topBar.textContent = CONFIG.envio.mensajeTopBar;
    }

    const footerBrand = document.getElementById('footer-brand-text');
    if (footerBrand) {
        footerBrand.textContent = CONFIG.producto.marca
            ? `${CONFIG.producto.marca.toUpperCase()} • ${CONFIG.producto.nombreCorto}`
            : CONFIG.producto.nombreCorto;
    }

    const deliverySd = document.getElementById('delivery-sd');
    const deliveryInt = document.getElementById('delivery-int');
    const deliveryNote = document.getElementById('delivery-note');
    if (deliverySd && CONFIG.envio) deliverySd.textContent = `Santo Domingo: ${CONFIG.envio.santoDomingo}`;
    if (deliveryInt && CONFIG.envio) deliveryInt.textContent = `Interior: ${CONFIG.envio.interior}`;
    if (deliveryNote && CONFIG.envio) deliveryNote.textContent = CONFIG.envio.notaCobertura;
}

/* ==========================================================================
   Iconos SVG para Beneficios (Estética Skincare Coreano)
   ========================================================================== */

function getBenefitSvg(iconKey) {
    const icons = {
        wrinkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8c3 2 6-2 9 0s6-2 9 0"/><path d="M3 16c3 2 6-2 9 0s6-2 9 0"/></svg>',
        firmness: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 11 12 6 7 11"/><polyline points="17 18 12 13 7 18"/></svg>',
        pores: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>',
        texture: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 10.7l-5 3.6 1.9 5.7L12 16.5 7.1 20l1.9-5.7-5-3.6 6.1-1.9z"/></svg>',
        aging: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        formula: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>'
    };
    return icons[iconKey] || icons.formula;
}

/* ==========================================================================
   Lógica de Landing Page (index.html)
   ========================================================================== */

function initLandingPage() {
    populateHero();
    populateImages();
    populateBenefits();
    populateComparison();
    populateIngredients();
    populateHowToUse();
    populateShowcase();
    populateIncludes();
    populateUrgencyBanner();
    populateTestimonials();
    populateFaq();
    initCheckoutWidget();
    setupLandingModalEvents();
    setupFloatingWhatsApp();
    setupViewContentTracking();
}

function populateHero() {
    const hero = CONFIG.hero;
    const eyebrowEl = document.getElementById('hero-eyebrow');
    if (eyebrowEl) eyebrowEl.textContent = hero.eyebrow;
    const packTagEl = document.getElementById('hero-pack-tag');
    if (packTagEl) packTagEl.textContent = CONFIG.producto.presentacion;
    document.getElementById('hero-product-name').textContent = CONFIG.producto.nombreComercial;
    document.getElementById('hero-title').textContent = hero.titulo;
    document.getElementById('hero-subtitle').textContent = hero.subtitulo;
    document.getElementById('hero-key-benefit-text').textContent = hero.beneficioPrincipal;
    document.getElementById('hero-offer-title').textContent = hero.ofertaEspecialTitulo;
    document.getElementById('hero-offer-text').textContent = hero.ofertaEspecialTexto;

    // Calificación de estrellas SOLO si existen valoraciones reales configuradas
    const reviewsBadge = document.getElementById('hero-reviews-badge');
    const starsText = document.getElementById('hero-stars-text');
    if (hero.valoracionesReales && hero.valoracionesReales.mostrar && hero.valoracionesReales.puntuacion) {
        const countPart = hero.valoracionesReales.totalResenas > 0 ? ` (${hero.valoracionesReales.totalResenas})` : '';
        starsText.textContent = `${hero.valoracionesReales.puntuacion} estrellas${countPart}`;
        reviewsBadge.classList.remove('hidden');
    } else if (reviewsBadge) {
        reviewsBadge.classList.add('hidden');
    }

    // Precio del Hero (basado en la oferta de 1 unidad o la configurada)
    const unitOffer = CONFIG.ofertas.opcion1 || getDefaultOffer();
    const metrics = computeOfferMetrics(unitOffer);
    const currentPriceEl = document.getElementById('hero-current-price');
    const oldPriceEl = document.getElementById('hero-old-price');
    const savingsBadgeEl = document.getElementById('hero-savings-badge');

    if (metrics.hasPrice) {
        currentPriceEl.textContent = formatPrice(metrics.price);
        currentPriceEl.classList.remove('current-price--pending');
        if (metrics.oldPrice > metrics.price) {
            oldPriceEl.textContent = formatPrice(metrics.oldPrice);
            oldPriceEl.classList.remove('hidden');
        }
        if (hero.badgeAhorro) {
            savingsBadgeEl.textContent = hero.badgeAhorro;
            savingsBadgeEl.classList.remove('hidden');
        } else if (metrics.savings > 0) {
            const pctText = metrics.discountPct > 0 ? ` (${metrics.discountPct}% OFF)` : '';
            savingsBadgeEl.textContent = `Ahorra ${formatPrice(metrics.savings)}${pctText}`;
            savingsBadgeEl.classList.remove('hidden');
        }
    } else {
        currentPriceEl.textContent = 'Precio configurable en config.js';
        currentPriceEl.classList.add('current-price--pending');
        oldPriceEl.classList.add('hidden');
        savingsBadgeEl.classList.add('hidden');
    }
}

function populateImages() {
    bindImageSlot('slot-hero', 'hero-img', CONFIG.imagenes.hero);
    bindImageSlot('slot-antes-despues', 'comparison-img', CONFIG.imagenes.antesDespues);
    bindImageSlot('slot-showcase', 'showcase-img', CONFIG.imagenes.productoGrande);

    const optionalSlots = [
        { wrapId: 'wrap-beneficios-visual', frameId: 'slot-beneficios', imgId: 'beneficios-img', cfg: CONFIG.imagenes.beneficiosVisual },
        { wrapId: 'wrap-ingredientes-visual', frameId: 'slot-ingredientes', imgId: 'ingredientes-img', cfg: CONFIG.imagenes.ingredientes },
        { wrapId: 'wrap-howto-visual', frameId: 'slot-como-usar', imgId: 'como-usar-img', cfg: CONFIG.imagenes.comoUsar }
    ];

    optionalSlots.forEach(slot => {
        const wrap = document.getElementById(slot.wrapId);
        if (!wrap) return;
        if (slot.cfg && slot.cfg.mostrar) {
            wrap.classList.remove('hidden');
            bindImageSlot(slot.frameId, slot.imgId, slot.cfg);
        } else {
            wrap.classList.add('hidden');
        }
    });
}

function populateBenefits() {
    const grid = document.getElementById('benefits-grid');
    if (!grid) return;
    grid.innerHTML = CONFIG.beneficios.map(b => `
        <article class="benefit-card">
            <div class="benefit-icon-box">${getBenefitSvg(b.icono)}</div>
            <h3 class="benefit-title">${escapeHtml(b.titulo)}</h3>
            <p class="benefit-text">${escapeHtml(b.texto)}</p>
        </article>
    `).join('');
}

function populateComparison() {
    const headerEl = document.getElementById('comparison-header');
    const columnsEl = document.getElementById('comparison-columns');
    const showHtmlText = Boolean(CONFIG.comparacion.mostrarTextoHtml);

    if (headerEl) headerEl.classList.toggle('hidden', !showHtmlText);
    if (columnsEl) columnsEl.classList.toggle('hidden', !showHtmlText);

    const subEl = document.getElementById('comparison-subtitle');
    if (subEl) {
        if (CONFIG.comparacion.subtitulo) {
            subEl.textContent = CONFIG.comparacion.subtitulo;
            subEl.classList.remove('hidden');
        } else {
            subEl.classList.add('hidden');
        }
    }
    const disclaimerEl = document.getElementById('comparison-disclaimer');
    if (disclaimerEl) {
        if (showHtmlText && CONFIG.comparacion.notaTransparencia) {
            disclaimerEl.textContent = CONFIG.comparacion.notaTransparencia;
            disclaimerEl.classList.remove('hidden');
        } else {
            disclaimerEl.textContent = '';
            disclaimerEl.classList.add('hidden');
        }
    }

    const beforeListEl = document.getElementById('comparison-before-list');
    if (beforeListEl) {
        beforeListEl.innerHTML = CONFIG.comparacion.antes
            .map(item => `<li>${escapeHtml(item)}</li>`)
            .join('');
    }

    const afterListEl = document.getElementById('comparison-after-list');
    if (afterListEl) {
        afterListEl.innerHTML = CONFIG.comparacion.despues
            .map(item => `<li>${escapeHtml(item)}</li>`)
            .join('');
    }
}

function populateIngredients() {
    const grid = document.getElementById('ingredients-grid');
    if (!grid) return;
    grid.innerHTML = CONFIG.ingredientes.map(ing => `
        <article class="ingredient-card">
            <div class="ingredient-top">
                <span class="ingredient-concentration">${escapeHtml(ing.concentracion)}</span>
                <span class="ingredient-tag">${escapeHtml(ing.etiqueta)}</span>
            </div>
            <h3 class="ingredient-name">${escapeHtml(ing.nombre)}</h3>
            <p class="ingredient-desc">${escapeHtml(ing.descripcion)}</p>
        </article>
    `).join('');
}

function populateHowToUse() {
    const subEl = document.getElementById('howto-subtitle');
    if (subEl) {
        if (CONFIG.comoUtilizar.subtitulo) {
            subEl.textContent = CONFIG.comoUtilizar.subtitulo;
            subEl.classList.remove('hidden');
        } else {
            subEl.classList.add('hidden');
        }
    }
    document.getElementById('manufacturer-warning-text').textContent = CONFIG.comoUtilizar.advertenciaFabricante;

    document.getElementById('steps-list').innerHTML = CONFIG.comoUtilizar.pasos.map(step => `
        <div class="step-card">
            <div class="step-number">${escapeHtml(step.numero)}</div>
            <div>
                <h3 class="step-title">${escapeHtml(step.titulo)}</h3>
                <p class="step-text">${escapeHtml(step.texto)}</p>
            </div>
        </div>
    `).join('');
}

function populateShowcase() {
    document.getElementById('showcase-eyebrow').textContent = CONFIG.showcaseProducto.eyebrow;
    document.getElementById('showcase-title').textContent = CONFIG.showcaseProducto.titulo;
    document.getElementById('showcase-desc').textContent = CONFIG.showcaseProducto.descripcion;
}

function populateIncludes() {
    const list = document.getElementById('includes-list');
    if (!list) return;
    list.innerHTML = CONFIG.incluye.map(item => `
        <div class="includes-item">
            <span class="includes-check" aria-hidden="true">✓</span>
            <span>${escapeHtml(item)}</span>
        </div>
    `).join('');
}

function populateUrgencyBanner() {
    const wrap = document.getElementById('urgency-wrap');
    const banner = document.getElementById('urgency-banner');
    if (!wrap || !banner) return;

    if (CONFIG.bannerUrgencia && CONFIG.bannerUrgencia.activo && CONFIG.bannerUrgencia.texto) {
        banner.textContent = CONFIG.bannerUrgencia.texto;
        wrap.classList.remove('hidden');
    } else {
        wrap.classList.add('hidden');
    }
}

function populateTestimonials() {
    const grid = document.getElementById('testimonials-grid');
    if (!grid) return;

    grid.innerHTML = CONFIG.testimonios
        .filter(t => t && t.mostrar !== false)
        .map((t, idx) => {
            const hasImageAvatar = t.avatar && (t.avatar.includes('/') || t.avatar.includes('.'));
            const avatarHtml = hasImageAvatar
                ? `<img src="${escapeHtml(t.avatar)}" alt="${escapeHtml(t.nombre)}" onerror="this.remove();">`
                : `<span>${escapeHtml(t.avatar || t.iniciales || ('T' + (idx + 1)))}</span>`;

            const statusHtml = t.verificado
                ? '<div class="verified-buyer">✔ Comprador verificado</div>'
                : '';

            const starsCount = Math.max(1, Math.min(5, Number(t.calificacion) || 5));
            const starsHtml = `<div class="testimonial-stars" aria-label="${starsCount} de 5 estrellas">${'★'.repeat(starsCount)}</div>`;

            const textHtml = t.texto
                ? `<p class="testimonial-text">${escapeHtml(t.texto)}</p>`
                : '';

            const resultImgHtml = t.imagenResultado
                ? `
                    <div class="testimonial-result-img">
                        <img data-comment-img="${escapeHtml(t.imagenResultado)}" alt="Comentario de ${escapeHtml(t.nombre)}">
                        <div class="testimonial-result-placeholder" style="display:none;">
                            <span>Imagen del comentario</span>
                            <code>${escapeHtml(t.imagenResultado)}</code>
                        </div>
                    </div>
                `
                : '';

            return `
                <article class="testimonial-card">
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">${avatarHtml}</div>
                        <div>
                            <div class="testimonial-name">${escapeHtml(t.nombre)}</div>
                            ${statusHtml}
                        </div>
                    </div>
                    ${starsHtml}
                    ${textHtml}
                    ${resultImgHtml}
                </article>
            `;
        }).join('');

    grid.querySelectorAll('img[data-comment-img]').forEach(imgEl => {
        const placeholder = imgEl.nextElementSibling;
        loadWithExtensionFallback(
            imgEl,
            imgEl.dataset.commentImg,
            () => {
                imgEl.style.display = 'block';
                if (placeholder) placeholder.style.display = 'none';
            },
            () => {
                imgEl.style.display = 'none';
                if (placeholder) placeholder.style.display = 'flex';
            }
        );
    });
}

function populateFaq() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    container.innerHTML = CONFIG.faq.map(item => `
        <details>
            <summary>${escapeHtml(item.pregunta)}</summary>
            <p>${escapeHtml(item.respuesta)}</p>
        </details>
    `).join('');
}

function setupLandingModalEvents() {
    const ctaButtons = document.querySelectorAll('.cta-checkout-btn');
    const modal = document.getElementById('checkout-modal');
    const closeBtn = document.getElementById('modal-close');

    if (!modal) {
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const defaultOffer = getDefaultOffer();
                trackMetaPixel('InitiateCheckout', buildProductEventParams(defaultOffer));
                const targetUrl = btn.getAttribute('href') || 'checkout.html';
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 120);
            });
        });
        return;
    }

    const openModal = () => {
        const defaultOffer = getDefaultOffer();
        trackMetaPixel('InitiateCheckout', buildProductEventParams(defaultOffer));
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) modalContent.scrollTop = 0;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function setupFloatingWhatsApp() {
    const waBtn = document.getElementById('wa-float-btn');
    if (!waBtn) return;

    const msg = CONFIG.contacto.whatsappMensajeDirecto || `Hola. Quiero información sobre ${CONFIG.producto.nombreComercial}.`;
    const waUrl = `https://wa.me/${CONFIG.contacto.whatsappTelefono}?text=${encodeURIComponent(msg)}`;
    waBtn.setAttribute('href', waUrl);

    waBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const defaultOffer = getDefaultOffer();
        trackMetaPixel('Lead', buildProductEventParams(defaultOffer));
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
}

function setupViewContentTracking() {
    const heroSection = document.getElementById('hero-section');
    const defaultOffer = getDefaultOffer();
    let tracked = false;

    const fireViewContent = () => {
        if (tracked) return;
        tracked = true;
        trackMetaPixel('ViewContent', buildProductEventParams(defaultOffer));
    };

    if ('IntersectionObserver' in window && heroSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some(entry => entry.isIntersecting)) {
                fireViewContent();
                observer.disconnect();
            }
        }, { threshold: 0.25 });
        observer.observe(heroSection);
    } else {
        fireViewContent();
    }
}

/* ==========================================================================
   Lógica de Checkout (Modal en Landing y Página checkout.html)
   ========================================================================== */

function initCheckoutPage() {
    initCheckoutWidget();
}

function initCheckoutWidget() {
    if (!document.getElementById('offers-container') || !document.getElementById('order-form')) {
        return;
    }

    bindImageSlot('slot-checkout', 'checkout-img', CONFIG.imagenes.checkout);

    const checkoutNameEl = document.getElementById('checkout-product-name');
    if (checkoutNameEl) checkoutNameEl.textContent = CONFIG.producto.nombreComercial;
    const checkoutPresEl = document.getElementById('checkout-presentation');
    if (checkoutPresEl) checkoutPresEl.textContent = CONFIG.producto.presentacion;
    document.getElementById('summary-product-name').textContent = CONFIG.producto.nombreComercial;

    const reviewsBadge = document.getElementById('checkout-reviews-badge');
    const starsText = document.getElementById('checkout-stars-text');
    if (reviewsBadge && starsText && CONFIG.hero.valoracionesReales && CONFIG.hero.valoracionesReales.mostrar && CONFIG.hero.valoracionesReales.puntuacion) {
        starsText.textContent = `(${CONFIG.hero.valoracionesReales.puntuacion})`;
        reviewsBadge.classList.remove('hidden');
    }

    const offers = getOfferList();
    renderOffersAndQuantities(offers);

    const initialOffer = getDefaultOffer();
    if (initialOffer) {
        selectOfferById(initialOffer.id);
    }

    setupCheckoutEvents(offers);
}

function renderOffersAndQuantities(offers) {
    const offersContainer = document.getElementById('offers-container');
    const qtySelect = document.getElementById('client-quantity');

    offersContainer.innerHTML = offers.map(offer => {
        const metrics = computeOfferMetrics(offer);
        const badgeHtml = (offer.recomendada && offer.badge)
            ? `<span class="offer-badge">${escapeHtml(offer.badge)}</span>`
            : '';

        const priceHtml = metrics.hasPrice
            ? `<div class="offer-current-price">${formatPrice(metrics.price)}</div>`
            : `<div class="offer-current-price" style="font-size:14px;color:var(--ink-soft);">Precio por confirmar</div>`;

        const oldPriceHtml = metrics.oldPrice > metrics.price
            ? `<div class="offer-old-price">${formatPrice(metrics.oldPrice)}</div>`
            : '';

        const benefitsHtml = (offer.beneficios && offer.beneficios.length > 0)
            ? `<ul class="offer-benefits">${offer.beneficios.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : '';

        return `
            <div class="offer-card" data-offer-id="${escapeHtml(offer.id)}" role="radio" aria-checked="false" tabindex="0">
                ${badgeHtml}
                <input type="radio" name="offer_select" class="offer-radio" value="${escapeHtml(offer.id)}" id="radio-${escapeHtml(offer.id)}">
                <div class="offer-header">
                    <div class="offer-title-wrap">
                        <span class="radio-custom" aria-hidden="true"></span>
                        <div>
                            <div class="offer-title">${escapeHtml(offer.titulo)}</div>
                            <div class="offer-sub">${escapeHtml(offer.subtitulo || '')}</div>
                        </div>
                    </div>
                    <div class="offer-price-block">
                        ${priceHtml}
                        ${oldPriceHtml}
                    </div>
                </div>
                ${benefitsHtml}
            </div>
        `;
    }).join('');

    qtySelect.innerHTML = offers.map(offer => {
        const metrics = computeOfferMetrics(offer);
        const priceLabel = metrics.hasPrice ? ` — ${formatPrice(metrics.price)}` : '';
        return `<option value="${offer.cantidad}" data-offer-id="${escapeHtml(offer.id)}">${escapeHtml(offer.titulo)}${priceLabel}</option>`;
    }).join('');
}

function selectOfferById(offerId) {
    const offers = getOfferList();
    const offer = offers.find(o => o.id === offerId) || offers[0];
    if (!offer) return;

    const metrics = computeOfferMetrics(offer);

    // Sincronizar tarjetas de oferta
    document.querySelectorAll('.offer-card').forEach(card => {
        const isMatch = card.dataset.offerId === offer.id;
        card.classList.toggle('active', isMatch);
        card.setAttribute('aria-checked', isMatch ? 'true' : 'false');
        const radio = card.querySelector('.offer-radio');
        if (radio) radio.checked = isMatch;
    });

    // Sincronizar selector de cantidad e inputs ocultos
    const qtySelect = document.getElementById('client-quantity');
    if (qtySelect) qtySelect.value = String(offer.cantidad);

    document.getElementById('input-offer-id').value = offer.id;
    document.getElementById('input-qty').value = String(offer.cantidad);
    document.getElementById('input-total').value = metrics.hasPrice ? String(metrics.price) : '0';

    // Sincronizar resumen del pedido
    const offerTitleEl = document.getElementById('summary-offer-title');
    if (offerTitleEl) offerTitleEl.textContent = offer.titulo;

    const qtyEl = document.getElementById('summary-qty');
    if (qtyEl) qtyEl.textContent = `(x${offer.cantidad})`;

    const priceEl = document.getElementById('summary-price');
    if (priceEl) priceEl.textContent = metrics.hasPrice ? formatPrice(metrics.price) : 'Por confirmar';

    const shippingEl = document.getElementById('summary-shipping');
    if (shippingEl) shippingEl.textContent = CONFIG.envio.costoEnvioTexto || 'Contra Entrega';

    const discountRow = document.getElementById('summary-discount-row');
    const pctEl = document.getElementById('summary-savings-percentage');
    if (pctEl && discountRow) {
        if (metrics.discountPct > 0) {
            pctEl.textContent = `${metrics.discountPct}%`;
            discountRow.style.display = 'flex';
        } else if (metrics.savings > 0) {
            pctEl.textContent = formatPrice(metrics.savings);
            discountRow.style.display = 'flex';
        } else {
            discountRow.style.display = 'none';
        }
    }

    const totalValue = metrics.hasPrice ? metrics.price + (CONFIG.envio.costoEnvioValor || 0) : 0;
    document.getElementById('summary-total').textContent = metrics.hasPrice ? formatPrice(totalValue) : 'Por confirmar';
}

function setupCheckoutEvents(offers) {
    document.querySelectorAll('.offer-card').forEach(card => {
        card.addEventListener('click', () => selectOfferById(card.dataset.offerId));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectOfferById(card.dataset.offerId);
            }
        });
    });

    const qtySelect = document.getElementById('client-quantity');
    qtySelect.addEventListener('change', (e) => {
        const qty = Number(e.target.value);
        const match = offers.find(o => o.cantidad === qty);
        if (match) selectOfferById(match.id);
    });

    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const addressInput = document.getElementById('client-address');
    const formAlert = document.getElementById('form-alert');

    const clearFieldError = (input, errorId) => {
        input.classList.remove('is-invalid');
        const err = document.getElementById(errorId);
        if (err) err.classList.remove('visible');
        formAlert.classList.remove('visible');
    };

    nameInput.addEventListener('input', () => clearFieldError(nameInput, 'error-name'));
    phoneInput.addEventListener('input', () => clearFieldError(phoneInput, 'error-phone'));
    addressInput.addEventListener('input', () => clearFieldError(addressInput, 'error-address'));

    const form = document.getElementById('order-form');
    const submitBtn = document.getElementById('submit-order-btn');
    let isSubmitting = false;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const address = addressInput.value.trim();

        let hasError = false;
        const phoneDigits = phone.replace(/\D/g, '');

        if (name.length < 2) {
            nameInput.classList.add('is-invalid');
            document.getElementById('error-name').classList.add('visible');
            hasError = true;
        }
        if (phoneDigits.length < 7) {
            phoneInput.classList.add('is-invalid');
            document.getElementById('error-phone').classList.add('visible');
            hasError = true;
        }
        if (address.length < 5) {
            addressInput.classList.add('is-invalid');
            document.getElementById('error-address').classList.add('visible');
            hasError = true;
        }

        if (hasError) {
            formAlert.textContent = 'Por favor completa correctamente todos los campos obligatorios para enviar tu pedido.';
            formAlert.classList.add('visible');
            return;
        }

        isSubmitting = true;
        submitBtn.disabled = true;

        const offerId = document.getElementById('input-offer-id').value;
        const selectedOffer = offers.find(o => o.id === offerId) || getDefaultOffer();
        const metrics = computeOfferMetrics(selectedOffer);
        const qty = selectedOffer ? selectedOffer.cantidad : Number(document.getElementById('input-qty').value) || 1;
        const totalDisplay = metrics.hasPrice ? formatPrice(metrics.price) : 'Por confirmar';

        const pixelParams = buildProductEventParams(selectedOffer);
        trackMetaPixel('Lead', pixelParams);
        trackMetaPixel('Purchase', pixelParams);

        const message = [
            '¡𝗛𝗼𝗹𝗮! 𝗤𝘂𝗶𝗲𝗿𝗼 𝗵𝗮𝗰𝗲𝗿 𝘂𝗻 𝗽𝗲𝗱𝗶𝗱𝗼 𝗰𝗼𝗻𝘁𝗿𝗮 𝗲𝗻𝘁𝗿𝗲𝗴𝗮 🛍️',
            '',
            `𝗣𝗿𝗼𝗱𝘂𝗰𝘁𝗼: ${CONFIG.producto.nombreComercial}`,
            `𝗖𝗮𝗻𝘁𝗶𝗱𝗮𝗱: ${qty} Unidad(es)`,
            `𝗧𝗼𝘁𝗮𝗹 𝗮 𝗣𝗮𝗴𝗮𝗿: ${totalDisplay}`,
            '',
            '𝗠𝗶𝘀 𝗗𝗮𝘁𝗼𝘀 𝗽𝗮𝗿𝗮 𝗹𝗮 𝗘𝗻𝘁𝗿𝗲𝗴𝗮:',
            `👤 𝗡𝗼𝗺𝗯𝗿𝗲: ${name}`,
            `📞 𝗧𝗲𝗹𝗲́𝗳𝗼𝗻𝗼: ${phone}`,
            `📍 𝗗𝗶𝗿𝗲𝗰𝗰𝗶𝗼́𝗻: ${address}`,
            '',
            'Quedo atento(a) para confirmar mi envío. ¡Gracias!'
        ].join('\n');

        const whatsappUrl = `https://wa.me/${CONFIG.contacto.whatsappTelefono}?text=${encodeURIComponent(message)}`;

        setTimeout(() => {
            window.location.href = whatsappUrl;
            setTimeout(() => {
                isSubmitting = false;
                submitBtn.disabled = false;
            }, 3000);
        }, 120);
    });
}
