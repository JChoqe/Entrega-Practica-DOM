const products = [
    {
        id: 1,
        name: "Americana Fluida 100% Lana",
        originalPrice: "99,95€",
        discountPercentage: "-50%",
        discountedPrice: "49,95€",
        image: "https://static.massimodutti.net/assets/public/f363/5aa6/c2914f328474/d8ff5be7f8ac/02025271401-o1/02025271401-o1.jpg?ts=1740660886578&w=400",
        link: "https://www.massimodutti.com/es/americana-fluida-100-lana-l02025271?pelement=46274796"
    },
    {
        id: 2,
        name: "Polo manga corta con lino",
        originalPrice: "35,95€",
        discountPercentage: "-25%",
        discountedPrice: "25,95€",
        image: "https://static.massimodutti.net/assets/public/0818/12ad/afb0411c875a/d773cea35dd3/00604157442-o1/00604157442-o1.jpg?ts=1748350339311&w=850",
        link: "https://www.massimodutti.com/es/polo-manga-corta-con-lino-l00604157?pelement=50422324"
    },
    {
        id: 3,
        name: "Camiseta ligera 100% algodon",
        originalPrice: "25,95€",
        discountPercentage: "-20%",
        discountedPrice: "19,95€",
        image: "https://static.massimodutti.net/assets/public/2d2e/d09c/6f034b549fe2/9bed92a8084e/00500156610-o1/00500156610-o1.jpg?ts=1747736973656&w=850",
        link: "https://www.massimodutti.com/es/camiseta-ligera-100-algodon-l00500156?pelement=50422106"
    },
    {
        id: 4,
        name: "Pantalon slim fit mezcla algodon",
        originalPrice: "49,95€",
        discountPercentage: "-20%",
        discountedPrice: "39,95€",
        image: "https://static.massimodutti.net/assets/public/d72b/750a/d0a74007a98b/c034c3867e91/00003006500-o1/00003006500-o1.jpg?ts=1747666926401&w=850",
        link: "https://www.massimodutti.com/es/pantalon-slim-fit-mezcla-algodon-l00003006?pelement=51142550"
    },
    {
        id: 5,
        name: "Camisa cuadros regular fit lino",
        originalPrice: "59,95€",
        discountPercentage: "-30%",
        discountedPrice: "39,95€",
        image: "https://static.massimodutti.net/assets/public/eb4f/d78d/d3ba4a3faacd/8b5c5541116a/01703253724-o1/01703253724-o1.jpg?ts=1747667156055&w=850",
        link: "https://www.massimodutti.com/es/camisa-cuadros-regular-fit-lino-l01703253?pelement=50839415"
    },
    {
        id: 6,
        name: "Jeans tapered fit",
        originalPrice: "59,95€",
        discountPercentage: "-55%",
        discountedPrice: "25,95€",
        image: "https://static.massimodutti.net/assets/public/981d/8452/b49a45e79dad/a79156290127/00069079405-o1/00069079405-o1.jpg?ts=1737370572752&w=850",
        link: "https://www.massimodutti.com/es/jeans-tapered-fit-l00069079?pelement=46079556"
    },
    {
        id: 7,
        name: "Jeans regular fit",
        originalPrice: "59,95€",
        discountPercentage: "-55%",
        discountedPrice: "25,95€",
        image: "https://static.massimodutti.net/assets/public/4981/87c5/8eea465b9e2a/95127d8544d6/00051051405-o1/00051051405-o1.jpg?ts=1744210311271&w=850",
        link: "https://www.massimodutti.com/es/jeans-regular-fit-l00051051?pelement=46739119"
    },
    {
        id: 8,
        name: "Chaqueta bomber mezcla lana doble",
        originalPrice: "120,00€",
        discountPercentage: "-65%",
        discountedPrice: "39,95€",
        image: "https://static.massimodutti.net/assets/public/c97b/0679/b7e740368e63/7ff9bc2a088d/00748209807-o1/00748209807-o1.jpg?ts=1731408250511&w=850",
        link: "https://www.massimodutti.com/es/chaqueta-bomber-mezcla-lana-doble-l00748209?pelement=45003716"
    },
    {
        id: 9,
        name: "Polo punto lino melange",
        originalPrice: "59,95€",
        discountPercentage: "-30%",
        discountedPrice: "39,95€",
        image: "https://static.massimodutti.net/assets/public/2546/534a/61324b44a71e/484743c593d7/00902202710-o1/00902202710-o1.jpg?ts=1747724016934&w=850",
        link: "https://www.massimodutti.com/es/polo-punto-lino-melange-l00902202?pelement=54668296"
    },
    {
        id: 10,
        name: "Jersey punto con algodon",
        originalPrice: "49,95€",
        discountPercentage: "-60%",
        discountedPrice: "19,95€",
        image: "https://static.massimodutti.net/assets/public/8c18/c077/ce684eabae0f/bf79d617626f/00936384505-o1/00936384505-o1.jpg?ts=1738928772953&w=850",
        link: "https://www.massimodutti.com/es/jersey-punto-con-algodon-l00936384?pelement=45844981"
    },
    {
        id: 11,
        name: "Jersey punto mezcla algodon",
        originalPrice: "39,95€",
        discountPercentage: "-50%",
        discountedPrice: "19,95€",
        image: "https://static.massimodutti.net/assets/public/74a3/a7ae/028540d095d3/281b67fb1e11/00912390658-o1/00912390658-o1.jpg?ts=1734424019751&w=850",
        link: "https://www.massimodutti.com/es/jersey-punto-mezcla-algodon-l00912390?pelement=45004262"
    },
    {
        id: 12,
        name: "Jersey cuello botones algodon",
        originalPrice: "49,95€",
        discountPercentage: "-60%",
        discountedPrice: "19,95€",
        image: "https://static.massimodutti.net/assets/public/9842/46ed/a5fa400fad11/17c0a6251e27/00946388710-o1/00946388710-o1.jpg?ts=1744722710192&w=850",
        link: "https://www.massimodutti.com/es/jersey-punto-cuello-botones-algodon-l00946388?pelement=45479555"
    }
];

function generateProductsList(products) {

    const productListContainer = document.querySelector('.product-list-container');
    
    // Verificar si existe el contenedor
    if (!productListContainer) {
        console.error('Product list container not found!');
        return;
    }

    // Crear ul con clase product-list, para los estilos CSS
    const ul = document.createElement('ul');
    ul.className = 'product-list';

    // Limpiar el contenedor
    productListContainer.innerHTML = '';

    // Generar cada producto con forEach
    products.forEach((product, index) => {
        // Crear elemento li
        const li = document.createElement('li');
        
        // Usar el template para generar el contenido
        li.innerHTML = `
            <a href="${product.link}">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="product-info">
                <p class="product-name">${product.name}</p>
                <p class="product-price">
                    <span class="original-price">${product.originalPrice}</span>
                    <span class="discount-badge">${product.discountPercentage}</span>
                    <span class="discounted-price">${product.discountedPrice}</span>
                </p>
            </div>
        `;

        ul.appendChild(li);
    });

    productListContainer.appendChild(ul);
    
    console.log(`Se generaron ${products.length} productos correctamente`);
}

// Se ejecta cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log(' Inicializando productos...');
    generateProductsList(products);
});