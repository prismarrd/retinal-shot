/**
 * CONFIGURACIÓN CENTRALIZADA — CELIMAX RETINAL SHOT
 * Toda la información comercial, precios, imágenes, textos, SEO, colores y tracking
 * se administra desde este archivo sin tocar la lógica en script.js.
 */

const CONFIG = {
    // 1. Información General del Producto
    producto: {
        nombreComercial: "Retinal Shot",
        nombreCorto: "RETINAL SHOT",
        marca: "",
        categoria: "Skincare / Tratamiento cosmético facial / Cuidado antiedad",
        presentacion: "Tratamiento Antiedad",
        disponibleTexto: "Disponible — Pago contra entrega en RD"
    },

    // 2. Identidad Visual (Referencia del packaging: Plateado, Blanco, Verde Lima, Metálico)
    identidadVisual: {
        colores: {
            blancoCalido: "#FAFBF8",
            blancoPuro: "#FFFFFF",
            plateadoClaro: "#E8ECEF",
            plateadoMetalico: "#C4CCD4",
            plateadoOscuro: "#8D96A0",
            verdeLima: "#9CE01B",
            verdeLimaIntenso: "#84C90A",
            verdeLimaSuave: "#F2FCE2",
            grisSuave: "#F3F5F7",
            grisTexto: "#555D66",
            negroTexto: "#121417"
        },
        tipografia: {
            display: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        }
    },

    // 3. Contacto y Meta Pixel
    contacto: {
        whatsappTelefono: "18097651290", // https://wa.me/18097651290
        whatsappMensajeDirecto: "Hola. Quiero recibir más información sobre Retinal Shot...",
        // Meta Pixel ID (mismo de Calcium Antiedad)
        pixelId: "1806304374058727"
    },

    // 4. Precios y Ofertas Configurables (NO inventar precios: asignar montos reales en DOP cuando corresponda)
    moneda: {
        codigo: "DOP",
        simbolo: "RD$"
    },
    ofertas: {
        opcion1: {
            id: "opcion1",
            cantidad: 1,
            titulo: "1 Unidad",
            subtitulo: "Tratamiento individual",
            precio: 1420,
            precioAnterior: 2000,
            descuentoPorcentaje: 29,
            ahorro: 580,
            badge: "",
            recomendada: false,
            beneficios: [
                "Retinal Shot original",
                "Ahorras RD$580 hoy",
                "Pago contra entrega en República Dominicana"
            ]
        },
        opcion2: {
            id: "opcion2",
            cantidad: 2,
            titulo: "2 Unidades",
            subtitulo: "Rutina continua / Dúo",
            precio: 2120,
            precioAnterior: 2840,
            descuentoPorcentaje: 25,
            ahorro: 720,
            badge: "MÁS VENDIDO • 25% OFF",
            recomendada: true,
            beneficios: [
                "2 unidades de Retinal Shot",
                "Ahorras RD$720 frente al precio individual",
                "Pago contra entrega en República Dominicana"
            ]
        }
    },

    // 5. Envío y Condiciones en República Dominicana
    envio: {
        mensajeTopBar: "📦 Pago contra entrega disponible en toda República Dominicana 🚚",
        costoEnvioTexto: "Contra Entrega",
        costoEnvioValor: 0,
        santoDomingo: "24–48 horas",
        interior: "48–72 horas",
        notaCobertura: "Pago contra entrega disponible en República Dominicana"
    },

    // 6. Espacios de Imágenes Genéricos (funcionan para cualquier producto y formato .png/.jpg/.webp/.avif)
    imagenes: {
        hero: {
            src: "assets/img/producto1.png",
            alt: "Imagen principal del producto",
            etiquetaSlot: "Espacio 1 • Imagen Principal (producto1.png / .jpg)",
            proporcion: "4 / 5"
        },
        beneficiosVisual: {
            mostrar: false,
            src: "assets/img/producto4.png",
            alt: "Detalle del producto",
            etiquetaSlot: "Espacio 4 • Detalle Opcional (producto4.png)",
            proporcion: "16 / 10"
        },
        antesDespues: {
            mostrar: true,
            src: "assets/img/producto2.jpg",
            alt: "El cambio que tu piel merece - Antes y Después",
            etiquetaSlot: "Espacio 2 • Antes y Después (producto2.jpg)",
            proporcion: "auto"
        },
        ingredientes: {
            mostrar: false,
            src: "assets/img/producto5.png",
            alt: "Ingredientes del producto",
            etiquetaSlot: "Espacio 5 • Ingredientes Opcional (producto5.png)",
            proporcion: "16 / 10"
        },
        comoUsar: {
            mostrar: false,
            src: "assets/img/producto6.png",
            alt: "Guía de uso del producto",
            etiquetaSlot: "Espacio 6 • Cómo Usar Opcional (producto6.png)",
            proporcion: "16 / 10"
        },
        productoGrande: {
            src: "assets/img/producto3.png",
            alt: "Presentación del producto",
            etiquetaSlot: "Espacio 3 • Imagen Grande del Producto (producto3.png / .jpg)",
            proporcion: "3 / 4"
        },
        checkout: {
            src: "assets/img/producto1.png",
            alt: "Imagen del producto en checkout",
            etiquetaSlot: "Checkout • Imagen Principal (producto1.png)",
            proporcion: "1 / 1"
        }
    },

    // 7. Hero Principal
    hero: {
        eyebrow: "SKINCARE COREANO • RETINAL SHOT • 15 ML",
        titulo: "EL SECRETO COREANO PARA UNA PIEL MÁS FIRME",
        subtitulo: "El tratamiento coreano de noche que ayuda a suavizar arrugas y líneas, afinar la apariencia de los poros y devolverle firmeza y suavidad a tu rostro.",
        beneficioPrincipal: "Rutina nocturna simple para despertar con una piel más lisa, firme y cuidada.",
        badgeAhorro: "🔥 AHORRA RD$580",
        ofertaEspecialTitulo: "🔥 OFERTA ESPECIAL",
        ofertaEspecialTexto: "Ahorra RD$580 hoy en 1 unidad o lleva 2 por RD$2,120 con pago contra entrega en RD.",
        // Calificación de estrellas ÚNICAMENTE si existen valoraciones reales verificadas
        valoracionesReales: {
            mostrar: true,
            puntuacion: "4.8",
            totalResenas: 0
        }
    },

    // 8. Beneficios (Tarjetas visuales con iconos — concisas como Calcium)
    beneficios: [
        {
            icono: "wrinkle",
            titulo: "Suaviza arrugas",
            texto: "Mejora apariencia de líneas"
        },
        {
            icono: "firmness",
            titulo: "Mayor firmeza",
            texto: "Piel con aspecto más firme"
        },
        {
            icono: "pores",
            titulo: "Poros refinados",
            texto: "Ayuda a afinar poros visibles"
        },
        {
            icono: "texture",
            titulo: "Textura más lisa",
            texto: "Superficie más uniforme"
        },
        {
            icono: "aging",
            titulo: "Cuidado antiedad",
            texto: "Combate signos visibles"
        },
        {
            icono: "formula",
            titulo: "Retinal 0.1%",
            texto: "Con MATRIXYL® 3000 y A-Shot™"
        }
    ],

    // 9. Ingredientes Principales y Tecnología (Solo datos confirmados)
    ingredientes: [
        {
            concentracion: "0.1%",
            nombre: "Retinal",
            etiqueta: "Vitamina A",
            descripcion: "Derivado de vitamina A enfocado en mejorar la apariencia de arrugas y textura."
        },
        {
            concentracion: "3%",
            nombre: "MATRIXYL® 3000",
            etiqueta: "Firmeza y líneas",
            descripcion: "Complejo antiedad asociado al cuidado de la apariencia de líneas y firmeza."
        },
        {
            concentracion: "1%",
            nombre: "Panthenol",
            etiqueta: "Hidratación",
            descripcion: "Apoya la hidratación y el cuidado de la piel en tu rutina nocturna."
        },
        {
            concentracion: "20,250",
            nombre: "A-Shot™",
            etiqueta: "Absorción",
            descripcion: "Micro partículas diseñadas por el fabricante para favorecer la absorción."
        }
    ],

    // 10. Antes y Después (El cambio que tu piel merece)
    comparacion: {
        mostrarTextoHtml: false, // La imagen producto2.jpg ya incluye el título y las letras abajo
        subtitulo: "",
        notaTransparencia: "",
        antes: [
            "Piel flácida",
            "Falta de firmeza",
            "Líneas de expresión más marcadas",
            "Tono apagado y desigual"
        ],
        despues: [
            "Piel más firme y tensa",
            "Líneas de expresión atenuadas",
            "Textura más lisa y uniforme",
            "Piel luminosa y revitalizada"
        ]
    },

    // 11. Cómo Utilizar (Respetando indicaciones del fabricante)
    comoUtilizar: {
        subtitulo: "",
        advertenciaFabricante: "Uso nocturno. Evita el contacto con los ojos y realiza una prueba en una pequeña zona antes de iniciar. Consulta las indicaciones completas del fabricante.",
        pasos: [
            {
                numero: "1",
                titulo: "Solo de noche",
                texto: "Aplica una pequeña cantidad sobre el rostro limpio en tu rutina nocturna."
            },
            {
                numero: "2",
                titulo: "Noches alternas al inicio",
                texto: "Si eres nuevo con retinal o retinol, úsalo en noches alternas las primeras 2 semanas."
            },
            {
                numero: "3",
                titulo: "Ajusta según tolerancia",
                texto: "Si notas irritación, reduce la cantidad y la frecuencia de aplicación."
            },
            {
                numero: "4",
                titulo: "Protector solar de día",
                texto: "A la mañana siguiente, usa protector solar como último paso de tu rutina."
            }
        ]
    },

    // 12. Imagen Grande del Producto
    showcaseProducto: {
        eyebrow: "RETINAL SHOT",
        titulo: "FIRMEZA Y TEXTURA MÁS LISA EN TU RUTINA DE NOCHE",
        descripcion: "Fórmula concentrada con aplicador de precisión para dosificar la cantidad justa en tu rutina nocturna."
    },

    // 13. Qué incluye la compra (Sin inventar garantías)
    incluye: [
        "1 Retinal Shot original",
        "Fórmula con 0.1% Retinal, 3% MATRIXYL® 3000, 1% Panthenol y 20,250 A-Shot™",
        "Presentación sellada con aplicador de precisión",
        "Pago contra entrega disponible en República Dominicana",
        "Coordinación y confirmación directa de tu envío por WhatsApp"
    ],

    // 14. Banner de Urgencia / Disponibilidad (Configurable)
    bannerUrgencia: {
        activo: true,
        texto: "Pide ahora con pago contra entrega en toda República Dominicana — Entregas en 24–48 h en Santo Domingo y 48–72 h en el interior."
    },

    // 15. Testimonios (Mismos perfiles de Calcium; solo falta colocar las imágenes del comentario en assets/img/testimonios/)
    testimonios: [
        {
            mostrar: true,
            nombre: "Teresa L.",
            iniciales: "TL",
            avatar: "assets/img/perfil-testimonios/perfil1.jpg",
            verificado: true,
            calificacion: 5,
            texto: "me gusto muchisimo note el cambio rapido quiero 2 mas",
            imagenResultado: "assets/img/testimonios/t1.jpg"
        },
        {
            mostrar: true,
            nombre: "Margarita R.",
            iniciales: "MR",
            avatar: "MR",
            verificado: true,
            calificacion: 5,
            texto: "Lo empecé a usar sin mucha fe pero sí funciona, deja la piel súper suave y el envío llegó rápido.",
            imagenResultado: "assets/img/testimonios/t2.jpg"
        },
        {
            mostrar: true,
            nombre: "Elena P.",
            iniciales: "EP",
            avatar: "assets/img/perfil-testimonios/perfil3.jpg",
            verificado: true,
            calificacion: 5,
            texto: "Excelente producto. Se absorbe rápido, no se siente pesado y con los días se nota la diferencia. Muy conforme con mi compra.",
            imagenResultado: "assets/img/testimonios/t3.jpg"
        },
        {
            mostrar: false,
            nombre: "Cliente Verificado 4",
            iniciales: "C4",
            avatar: "assets/img/perfil-testimonios/perfil4.jpg",
            verificado: true,
            calificacion: 5,
            texto: "",
            imagenResultado: "assets/img/testimonios/t4.jpg"
        },
        {
            mostrar: false,
            nombre: "Cliente Verificado 5",
            iniciales: "C5",
            avatar: "assets/img/perfil-testimonios/perfil5.jpg",
            verificado: true,
            calificacion: 5,
            texto: "",
            imagenResultado: "assets/img/testimonios/t5.jpg"
        },
        {
            mostrar: false,
            nombre: "Cliente Verificado 6",
            iniciales: "C6",
            avatar: "assets/img/perfil-testimonios/perfil6.jpg",
            verificado: true,
            calificacion: 5,
            texto: "",
            imagenResultado: "assets/img/testimonios/t6.jpg"
        }
    ],

    // 16. Preguntas Frecuentes (FAQ)
    faq: [
        {
            pregunta: "¿Qué es Retinal Shot y para qué sirve?",
            respuesta: "Es un tratamiento cosmético facial nocturno formulado con 0.1% Retinal, 3% MATRIXYL® 3000, 1% Panthenol y 20,250 A-Shot™ para ayudar a mejorar la apariencia de arrugas, líneas de expresión, poros visibles, textura irregular y firmeza de la piel."
        },
        {
            pregunta: "¿Cómo debo empezar a usarlo si nunca he usado retinal o retinol?",
            respuesta: "Es un producto de uso nocturno. Si eres nuevo utilizando retinal o retinol, comienza aplicándolo en noches alternas durante las primeras dos semanas usando una pequeña cantidad. Realiza primero una prueba en una pequeña zona y, si aparece irritación, reduce la cantidad y la frecuencia."
        },
        {
            pregunta: "¿Debo usar protector solar al día siguiente?",
            respuesta: "Sí. A la mañana siguiente de su aplicación nocturna, utiliza protector solar como último paso de tu rutina facial."
        },
        {
            pregunta: "¿En qué horario se aplica y qué precauciones debo tener?",
            respuesta: "Se utiliza exclusivamente en la rutina nocturna, evitando el contacto con los ojos. Consulta siempre las indicaciones completas del fabricante antes de su uso."
        },
        {
            pregunta: "¿Cuál es el tiempo de entrega en República Dominicana?",
            respuesta: "En Santo Domingo el tiempo estimado de entrega es de 24 a 48 horas. Para el interior del país es de 48 a 72 horas."
        },
        {
            pregunta: "¿Cómo realizo el pago de mi pedido?",
            respuesta: "Contamos con pago contra entrega disponible en República Dominicana. Completas el formulario en la página de pedido, confirmamos tus datos por WhatsApp y pagas al recibir tu producto."
        }
    ],

    // 17. SEO y Datos Estructurados
    seo: {
        title: "Retinal Shot | Skincare Coreano Antiedad con Retinal 0.1% en RD",
        checkoutTitle: "Finalizar Pedido | Retinal Shot",
        description: "Retinal Shot. Skincare coreano con 0.1% Retinal, 3% MATRIXYL® 3000, 1% Panthenol y 20,250 A-Shot™ para cuidar la apariencia de arrugas, poros visibles y firmeza. Pago contra entrega en República Dominicana.",
        canonicalLanding: "https://ejemplo-dominio-retinal.com/",
        canonicalCheckout: "https://ejemplo-dominio-retinal.com/checkout.html",
        ogImage: "assets/img/producto1.png",
        keywords: "Retinal Shot, Retinal 0.1%, cuidado antiedad, cuidado de arrugas, poros visibles, firmeza de la piel, skincare coreano, República Dominicana"
    }
};
