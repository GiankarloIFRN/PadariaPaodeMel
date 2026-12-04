// 1. BANCO DE DADOS DE PRODUTOS DO CARDÁPIO E KITS
        const products = [
            {
                id: 1,
                name: "Pão de Mel Clássico Doce de Leite",
                category: "paes-de-mel",
                categoryLabel: "Pães de Mel",
                price: 12.90,
                badge: "Mais Vendido",
                description: "Massa fofinha de mel silvestre e especiarias, recheio generoso de doce de leite cozido e cobertura de chocolate belga 54%.",
                image: "https://tse1.mm.bing.net/th/id/OIP.cAYKGWjzCxEFR62P4gv5XAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            },
            {
                id: 2,
                name: "Brigadeiro Belga & Flor de Sal",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 14.50,
                badge: "Chef Recomenda",
                description: "Recheado com brigadeiro cremoso de cacau 70% e finalizado com um toque sutil de flor de sal sobre casquinha crocante.",
                image: "https://images.unsplash.com/photo-1765946024017-3995b2aa99eb?mark=https:%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-w=64&mark-align=top%2Cleft&mark-pad=50&h=630&w=1200&crop=faces%2Cedges&blend-w=1&blend=000000&blend-mode=normal&blend-alpha=10&auto=format&fit=crop&q=60&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzY2MTk4MTA3fA&ixlib=rb-4.1.0"
            },
            {
                id: 3,
                name: "Trufado de Nozes & Mel",
                category: "paes-de-mel",
                categoryLabel: "Pães de Mel",
                price: 15.00,
                badge: null,
                description: "Ganache suave de chocolate branco caramelizado com nozes chilenas tostadas e fio de mel puro.",
                image: "https://s2-casavogue.glbimg.com/IaFN9OIrGJVCQ1pHfp8q_AOYvXY=/0x0:620x414/1000x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_d72fd4bf0af74c0c89d27a5a226dbbf8/internal_photos/bs/2022/p/w/h2K4CcQNKiPHbF5gVoWQ/receita-trufa-diet-nozes.jpg"
            },
            {
                id: 4,
                name: "Pão Rústico Levain & Mel Silvestre",
                category: "paes-artesanais",
                categoryLabel: "Pães Artesanais",
                price: 26.00,
                badge: "Fermentação 36h",
                description: "Casca dourada e crocante, miolo úmido com leve doçura do mel silvestre e farinha orgânica moída na pedra.",
                image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1920"
            },
            {
                id: 5,
                name: "Brioche Trançado de Canela & Cardamomo",
                category: "paes-artesanais",
                categoryLabel: "Pães Artesanais",
                price: 22.00,
                badge: null,
                description: "Massa amanteigada extremamente macia, trançada à mão com açúcar mascavo, canela do Ceilão e glacê de baunilha.",
                image: "https://images.unsplash.com/photo-1668887463130-82db7a86d72c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJyaW9jaGV8ZW58MHx8MHx8fDA%3D"
            },
            {
                id: 6,
                name: "Focaccia Alecrim, Flor de Sal & Azeite",
                category: "paes-artesanais",
                categoryLabel: "Pães Artesanais",
                price: 24.00,
                badge: null,
                description: "Alta hidratação, azeite extra virgem, ramos frescos de alecrim da horta e cristais de sal marinho.",
                image: "https://images.unsplash.com/photo-1767065887161-36982570167d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            },
            {
                id: 7,
                name: "Bolo Caseiro de Mel, Especiarias & Nozes",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 38.00,
                badge: "Para Compartilhar",
                description: "Receita tradicional da família servida inteira, com calda quente de mel dourado e castanhas caramelizadas.",
                image: "https://tse4.mm.bing.net/th/id/OIP.OohSIZKfZ7sE7o4xP9rjUAHaEd?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            },
            {
                id: 8,
                name: "Torta Basca de Cream Cheese & Calda de Mel",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 18.50,
                badge: null,
                description: "Fatia cremosa com topo caramelizado intenso acompanhada de favo de mel fresco.",
                image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80"
            },
            {
                id: 9,
                name: "Latte Cremoso com Mel & Canela",
                category: "cafes-bebidas",
                categoryLabel: "Cafés & Bebidas",
                price: 13.50,
                badge: "Harmoniza Perfeito",
                description: "Espresso duplo de grãos especiais da Serra da Mantiqueira, leite vaporizado sedoso, mel silvestre e canela.",
                image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=700&q=80"
            },

            {
                id: 10,
                name: "Capuccino",
                category: "cafes-bebidas",
                categoryLabel: "Cafés & Bebidas",
                price: 12.50,
                badge: null,
                description: "Uma deliciosa combinação de café espresso, leite vaporizado e espuma cremosa, com sabor equilibrado e aroma irresistível.",
                image: "https://media.istockphoto.com/id/505168330/pt/foto/copo-de-caf%C3%A9-latte-cafecom-gr%C3%A3os-de-caf%C3%A9-e-paus-de-canela.jpg?s=612x612&w=0&k=20&c=SO8LoLtoftBKPG9ruXpmtJAw0ZCINWvaLIn83TRmy88="

            },

            {
                id: 11,
                name: "Mocaccino",
                category: "cafes-bebidas",
                categoryLabel: "Cafés & Bebidas",
                price: 15.50,
                badge: null,
                description: "Uma irresistível combinação de café espresso, chocolate e leite vaporizado, com uma espuma cremosa que proporciona um sabor suave, doce e envolvente",
                image: "https://coffeelounge.com.br/wp-content/uploads/2020/06/mocaccino-2-square.jpg"

            },

            {
                id: 12,
                name: "Mocaccino Dois Frades",
                category: "cafes-bebidas",
                categoryLabel: "Cafés & Bebidas",
                price: 19.50,
                badge: null,
                description: "Uma deliciosa combinação de café espresso, chocolate Dois Frades e leite vaporizado, com uma espuma cremosa e um sabor intenso de chocolate, perfeitamente equilibrado com o aroma do café.",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtMd8cYruGL7JW9dSjDmjj1yU8XDRs66Lr68eDtslTsA&s=10"

            },

            {
                id: 13,
                name: "Brigadeiro de Coco tradicional",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 2.50,
                badge: null,
                description: "Feito com ingredientes selecionados e coco de qualidade, tem textura macia e sabor delicado e irresistível a cada mordida.",
                image: "./imagens/brigadeiro-coco-tradicional.jpeg"
            },

            {
                id: 14,
                name: "Brigadeiro de Coco queimado",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 2.50,
                badge: null,
                description: "Preparado artesanalmente com ingredientes de qualidade e coco dourado no ponto certo, combina textura macia e sabor tostado irresistível.",
                image: "./imagens/brigadeiro-coco-queimado.jpeg"
            },

            {
                id: 15,
                name: "Ferrero Rocher",
                category: "bolos-doces",
                categoryLabel: "Bolos & Doces",
                price: 3.00,
                badge: null,
                description: "Brigadeiro artesanal com chocolate de qualidade, creme de avelã e cobertura crocante de amendoim, em uma combinação cremosa e irresistível.",
                image: "./imagens/brigadeiro-ferrero-rocher.jpeg"
            }



        ];

        // Kits especiais (para integração direta na sacola)
        const specialKits = [
            {
                id: 101,
                name: "Caixa Degustação Colmeia (6 un.)",
                price: 68.00,
                image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80"
            },
            {
                id: 102,
                name: "Cesta Café da Manhã Afetivo",
                price: 135.00,
                image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80"
            }
        ];

        // 2. ESTADO DA APLICAÇÃO
        let cart = [];
        let deliveryMethod = 'retirada'; // 'retirada' ou 'entrega'
        const DELIVERY_FEE = 8.00;
        const STORE_WHATSAPP = "000000000"; // Número fictício para testes

        // Formatação de moeda BRL
        function formatCurrency(value) {
            return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        }

        // 3. RENDERIZAÇÃO DO CARDÁPIO E FILTROS
        function renderMenu(category = 'todos') {
            const grid = document.getElementById('menu-grid');
            const filtered = category === 'todos' 
                ? products 
                : products.filter(item => item.category === category);

            grid.innerHTML = filtered.map(product => `
                <article class="bg-white rounded-3xl overflow-hidden shadow-warm border border-honey-100 hover:border-honey-300 transition-all duration-300 flex flex-col justify-between group">
                    <div>
                        <!-- Imagem do Produto -->
                        <div class="relative h-56 overflow-hidden bg-honey-100">
                            <img 
                                src="${product.image}" 
                                alt="${product.name}" 
                                onerror="this.src='https://placehold.co/600x400/D98A2B/FDF8F2?text=${encodeURIComponent(product.name)}'"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            >
                            ${product.badge ? `
                                <span class="absolute top-3.5 left-3.5 bg-cocoa-900/90 backdrop-blur-xs text-honey-300 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                                    ${product.badge}
                                </span>
                            ` : ''}
                        </div>

                        <!-- Conteúdo do Card -->
                        <div class="p-6 pb-4">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-honey-600">${product.categoryLabel}</span>
                            <h3 class="font-serif-title text-xl font-bold text-cocoa-900 mt-1 mb-2 leading-snug">${product.name}</h3>
                            <p class="text-sm text-cocoa-700 leading-relaxed">${product.description}</p>
                        </div>
                    </div>

                    <!-- Preço e Botão Adicionar -->
                    <div class="px-6 pb-6 pt-3 flex items-center justify-between border-t border-honey-100/80 mt-2">
                        <div>
                            <span class="text-[11px] text-cocoa-700 block">Valor unitário</span>
                            <span class="font-serif-title text-xl font-bold text-cocoa-900">${formatCurrency(product.price)}</span>
                        </div>
                        <button onclick="addToCartById(${product.id})" class="px-5 py-2.5 rounded-full bg-honey-500 hover:bg-honey-600 active:scale-95 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm">
                            <i class="fa-solid fa-plus"></i>
                            <span>Adicionar à Sacola</span>
                        </button>
                    </div>
                </article>
            `).join('');
        }

        function filterMenu(category) {
            // Atualiza estilo ativo nos botões
            document.querySelectorAll('.filter-btn').forEach(btn => {
                if (btn.dataset.category === category) {
                    btn.classList.remove('bg-white', 'text-cocoa-800', 'border', 'border-honey-200');
                    btn.classList.add('bg-cocoa-900', 'text-white', 'shadow-sm');
                } else {
                    btn.classList.add('bg-white', 'text-cocoa-800', 'border', 'border-honey-200');
                    btn.classList.remove('bg-cocoa-900', 'text-white', 'shadow-sm');
                }
            });

            renderMenu(category);
        }

        // 4. LÓGICA DO CARRINHO DE COMPRAS (SACOLA)
        function addToCartById(id) {
            const allItems = [...products, ...specialKits];
            const product = allItems.find(p => p.id === id);
            if (!product) return;

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }

            updateCartUI();
            showToast(`"${product.name}" adicionado à sacola!`);
        }

        function changeQty(id, delta) {
            const itemIndex = cart.findIndex(item => item.id === id);
            if (itemIndex === -1) return;

            cart[itemIndex].qty += delta;
            if (cart[itemIndex].qty <= 0) {
                cart.splice(itemIndex, 1);
            }
            updateCartUI();
        }

        function setCartQty(id, value) {
            const item = cart.find(item => item.id === id);
            if (!item) return;

            const quantity = Number(value);
            if (!Number.isInteger(quantity) || quantity < 1) {
                updateCartUI();
                return;
            }

            item.qty = quantity;
            updateCartUI();
        }

        function removeItem(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }

        function setDeliveryMethod(method) {
            deliveryMethod = method;
            const btnPickup = document.getElementById('btn-pickup');
            const btnDelivery = document.getElementById('btn-delivery');

            if (method === 'retirada') {
                btnPickup.className = "py-2 rounded-lg text-xs font-bold bg-cocoa-900 text-white transition-all";
                btnDelivery.className = "py-2 rounded-lg text-xs font-bold text-cocoa-800 hover:bg-honey-100 transition-all";
            } else {
                btnDelivery.className = "py-2 rounded-lg text-xs font-bold bg-cocoa-900 text-white transition-all";
                btnPickup.className = "py-2 rounded-lg text-xs font-bold text-cocoa-800 hover:bg-honey-100 transition-all";
            }
            updateCartUI();
        }

        function updateCartUI() {
            const container = document.getElementById('cart-items-container');
            const badge = document.getElementById('cart-badge');
            const subtotalEl = document.getElementById('cart-subtotal');
            const deliveryFeeEl = document.getElementById('cart-delivery-fee');
            const totalEl = document.getElementById('cart-total');
            const checkoutBtn = document.getElementById('checkout-btn');

            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            badge.textContent = totalItems;

            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                        <div class="w-16 h-16 rounded-full bg-honey-100 text-honey-500 flex items-center justify-center text-2xl mb-4">
                            <i class="fa-solid fa-basket-shopping"></i>
                        </div>
                        <h4 class="font-serif-title text-lg font-bold text-cocoa-900">Sua sacola está vazia</h4>
                        <p class="text-sm text-cocoa-700 mt-1 max-w-xs">Explore nossos pães de mel, pães de fermentação natural e bolos artesanais.</p>
                        <button onclick="toggleCart(false)" class="mt-5 px-6 py-2.5 rounded-full bg-honey-500 text-white text-xs font-bold">
                            Ver Cardápio
                        </button>
                    </div>
                `;
                subtotalEl.textContent = formatCurrency(0);
                deliveryFeeEl.textContent = deliveryMethod === 'entrega' ? formatCurrency(DELIVERY_FEE) : 'Grátis';
                totalEl.textContent = formatCurrency(0);
                checkoutBtn.disabled = true;
                return;
            }

            checkoutBtn.disabled = false;

            container.innerHTML = cart.map(item => `
                <div class="bg-white p-3.5 rounded-2xl border border-honey-200/70 flex items-center gap-3.5 shadow-xs">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/100x100/D98A2B/FDF8F2?text=Item'" class="w-16 h-16 rounded-xl object-cover shrink-0">
                    <div class="flex-1 min-w-0">
                        <h4 class="font-bold text-sm text-cocoa-900 truncate">${item.name}</h4>
                        <p class="text-xs font-semibold text-honey-600 mt-0.5">${formatCurrency(item.price)}</p>
                        
                        <div class="flex items-center gap-3 mt-2">
                            <div class="inline-flex items-center bg-cream border border-honey-200 rounded-lg">
                                <button onclick="changeQty(${item.id}, -1)" aria-label="Diminuir quantidade" class="w-7 h-7 flex items-center justify-center text-cocoa-900 hover:bg-honey-100 rounded-l-lg text-xs font-bold">-</button>
                                <input type="number" min="1" step="1" inputmode="numeric" value="${item.qty}" onchange="setCartQty(${item.id}, this.value)" aria-label="Quantidade de ${item.name}" class="w-10 h-7 bg-transparent text-center text-xs font-bold text-cocoa-900 focus:outline-none focus:ring-1 focus:ring-honey-500">
                                <button onclick="changeQty(${item.id}, 1)" aria-label="Aumentar quantidade" class="w-7 h-7 flex items-center justify-center text-cocoa-900 hover:bg-honey-100 rounded-r-lg text-xs font-bold">+</button>
                            </div>
                            <button onclick="removeItem(${item.id})" class="text-xs text-terracotta-500 hover:underline font-medium">Remover</button>
                        </div>
                    </div>
                </div>
            `).join('');

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            const fee = deliveryMethod === 'entrega' ? DELIVERY_FEE : 0;
            const total = subtotal + fee;

            subtotalEl.textContent = formatCurrency(subtotal);
            deliveryFeeEl.textContent = fee > 0 ? formatCurrency(fee) : 'Grátis';
            totalEl.textContent = formatCurrency(total);
        }

        // Abrir / Fechar Drawer
        function toggleCart(open) {
            const drawer = document.getElementById('cart-drawer');
            const backdrop = document.getElementById('cart-backdrop');

            if (open) {
                backdrop.classList.remove('hidden');
                setTimeout(() => backdrop.classList.remove('opacity-0'), 10);
                drawer.classList.remove('translate-x-full');
                document.body.style.overflow = 'hidden';
            } else {
                backdrop.classList.add('opacity-0');
                drawer.classList.add('translate-x-full');
                setTimeout(() => backdrop.classList.add('hidden'), 300);
                document.body.style.overflow = '';
            }
        }

        // Finalizar Pedido gerando mensagem formatada para WhatsApp
        function checkoutWhatsApp() {
            if (cart.length === 0) return;

            const customerName = document.getElementById('customer-name-cart').value.trim() || "Cliente";
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            const fee = deliveryMethod === 'entrega' ? DELIVERY_FEE : 0;
            const total = subtotal + fee;

            let message = `*NOVO PEDIDO — PADARIA PÃO DE MEL* \n\n`;
            message += `*Cliente:* ${customerName}\n`;
            message += `*Modalidade:* ${deliveryMethod === 'entrega' ? 'Entrega Delivery' : 'Retirada na Loja'}\n\n`;
            message += `*Itens do Pedido:*\n`;

            cart.forEach(item => {
                message += `• ${item.qty}x ${item.name} — ${formatCurrency(item.price * item.qty)}\n`;
            });

            message += `\n *Subtotal:* ${formatCurrency(subtotal)}\n`;
            if (fee > 0) {
                message += ` *Taxa de Entrega:* ${formatCurrency(fee)}\n`;
            }
            message += ` *Total a Pagar:* ${formatCurrency(total)}\n\n`;
            message += `_Aguardo confirmação do horário da fornada!_`;

            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodedMessage}`, '_blank');
        }

        // 5. SIMULADOR DE ENCOMENDAS PERSONALIZADAS
        function calculateOrderEstimate() {
            const unitPrice = parseFloat(document.getElementById('order-type').value) || 0;
            const qty = Math.max(1, parseInt(document.getElementById('order-qty').value) || 1);
            const packagingPrice = parseFloat(document.getElementById('order-packaging').value) || 0;

            let total = (unitPrice + packagingPrice) * qty;
            const discountBadge = document.getElementById('order-discount-badge');

            // Desconto automático de 10% acima de 50 unidades
            if (qty >= 50) {
                total = total * 0.90;
                discountBadge.classList.remove('hidden');
            } else {
                discountBadge.classList.add('hidden');
            }

            document.getElementById('order-estimate-total').textContent = formatCurrency(total);
        }

        function submitCustomOrder(event) {
            event.preventDefault();
            const name = document.getElementById('order-name').value.trim();
            const date = document.getElementById('order-date').value;
            const typeSelect = document.getElementById('order-type');
            const typeText = typeSelect.options[typeSelect.selectedIndex].text;
            const qty = document.getElementById('order-qty').value;
            const packSelect = document.getElementById('order-packaging');
            const packText = packSelect.options[packSelect.selectedIndex].text;
            const notes = document.getElementById('order-notes').value.trim() || "Sem observações adicionais";
            const estimate = document.getElementById('order-estimate-total').textContent;

            let msg = ` *SOLICITAÇÃO DE ENCOMENDA PERSONALIZADA*\n\n`;
            msg += ` *Nome:* ${name}\n`;
            msg += ` *Data do Evento:* ${date}\n`;
            msg += ` *Item:* ${typeText}\n`;
            msg += ` *Quantidade:* ${qty} unidades\n`;
            msg += ` *Embalagem:* ${packText}\n`;
            msg += ` *Observações:* ${notes}\n`;
            msg += ` *Estimativa Calculada:* ${estimate}`;

            window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
        }

        // 6. MENU MOBILE & NOTIFICAÇÃO TOAST
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            const icon = document.getElementById('mobile-menu-icon');
            const isHidden = menu.classList.contains('hidden');

            if (isHidden) {
                menu.classList.remove('hidden');
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                menu.classList.add('hidden');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        }

        let toastTimeout;
        function showToast(text) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toast-message');
            toastMsg.textContent = text;

            toast.classList.remove('opacity-0', 'translate-y-4');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-4');
            }, 2600);
        }

        // Inicialização ao carregar a página
        document.addEventListener('DOMContentLoaded', () => {
            renderMenu('todos');
            updateCartUI();
            calculateOrderEstimate();

            // Define data mínima como hoje no formulário de encomenda
            const today = new Date().toISOString().split('T')[0];
            const dateInput = document.getElementById('order-date');
            if (dateInput) dateInput.min = today;
        });


        // LOGIN E CADASTRO (demonstração)
let loggedUser = null;

function openModal(id) {
    // Se houver alguém logado, abre o pop-up de sair
    const target = loggedUser ? 'logout-modal' : id;
    document.getElementById(target).showModal();
}

function logout() {
    setUser(null);
    closeModal('logout-modal');
    showToast('Você saiu da conta.');
}
function openLogin() {
    openModal('login-modal');
}

function closeModal(id) {
    document.getElementById(id).close();
}

function setUser(name) {
    loggedUser = name;
    document.getElementById('login-label').textContent = name ? `Olá, ${name}` : 'Entrar';
    document.getElementById('customer-name-cart').value = name || '';
    // Esconde o Cadastrar enquanto houver usuário logado
    document.getElementById('register-btn').classList.toggle('sm:flex', !name);
}

function submitLogin(event) {
    event.preventDefault();
    setUser(document.getElementById('login-email').value.split('@')[0]);
    event.target.reset();
    closeModal('login-modal');
    showToast('Login realizado!');
}

function submitRegister(event) {
    event.preventDefault();
    const password = document.getElementById('register-password').value;
    const confirmation = document.getElementById('register-confirm').value;
    const error = document.getElementById('register-error');

    error.classList.toggle('hidden', password === confirmation);
    if (password !== confirmation) return;

    setUser(document.getElementById('register-name').value.trim());
    event.target.reset();
    closeModal('register-modal');
    showToast('Cadastro realizado!');
}