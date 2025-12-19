    // Data UMKM Mockup. Setiap produk sekarang memiliki 3 gambar (imageUrls).
    const umkmData = [
        { 
            id: 1, name: 'Digital Painting', umkmName: 'Rumah Kanvas', category: 'Kriya & Kerajinan Tangan', 
            description: 'Digital painting adalah karya lukis modern yang memanfaatkan perangkat digital untuk menghasilkan visual yang presisi, detail, dan artistik. Setiap karya akan dicetak pada kanvas premium dengan tinta berstandar profesional yang tahan lama, menghasilkan tampilan elegan dan tidak mudah pudar. Setiap cetakan disertai garansi cat seumur hidup, sehingga karya anda tetap memukau dan terus menghadirkan keindahan dari waktu ke waktu.', 
            location: 'Kediri, Jawatimur', contact: '0857-9136-1683', 
            imageUrl: 'assets/images/digital_painting.png', // Ini untuk List View
            imageUrls: [
                'assets/images/digital_painting.png',
                'assets/images/digital_painting2.png',
                'assets/images/digital_painting3.png'
            ]
        },
        { 
            id: 2, name: 'Tas', umkmName: 'Mecca Gallery', category: 'Fesyen & Aksesori', 
            description: 'Menghadirkan berbagai pilihan tas umkm dengan kualitas terbaik, dirancang rapi dan kuat, dilapisi furing tebak sehingga lebih kokoh, awet dan nyaman.', 
            location: 'Kwadungan, Ngasem', contact: '0857-9136-1683', 
            imageUrl: 'assets/images/mecca_gallery.png',
            imageUrls: [
                'assets/images/mecca_gallery.png',
                'assets/images/mecca_gallery2.png',
                'assets/images/mecca_gallery3.png'
            ]
        },
        { 
            id: 3, name: 'Tas Rajut', umkmName: 'Nurula craft', category: 'Fesyen & Aksesori', 
            description: 'Spesialis tas dan dompet rajut aneka ukuran dan warna. Yang bikin OOTD mu makin trendy.', 
            location: 'Tambakrejo, Gurah', contact: '0857-9136-1683', 
            imageUrl: 'assets/images/nurula_craft.png',
            imageUrls: [
                'assets/images/nurula_craft.png',
                'assets/images/nurula_craft2.png',
                'assets/images/nurula_craft3.png'
            ]
        },

    ];

    // Elemen DOM
    const umkmListContainer = document.getElementById('umkm-list');
    const searchInput = document.getElementById('search-input');
    const categoryCards = document.querySelectorAll('.category-card'); 
    const listViewContainer = document.getElementById('list-view-container');
    const detailViewContainer = document.getElementById('detail-view');
    const detailContent = document.getElementById('product-detail-content');
    const noResultsMessage = document.getElementById('no-results');

    // State untuk View (list atau detail)
    let currentView = 'list'; 

    // --- VIEW MANAGEMENT FUNCTIONS ---

    /**
     * Mengubah tampilan ke Daftar Produk (List View).
     */
    function showListView(e) {
        if (e) e.preventDefault();
        currentView = 'list';
        listViewContainer.classList.remove('hidden');
        detailViewContainer.classList.add('hidden');
        // Gulir ke bagian produk unggulan
        document.getElementById('unggulan').scrollIntoView({ behavior: 'smooth' });
    }

    /**
     * Mengganti gambar produk utama saat thumbnail diklik di Detail View.
     * @param {string} newSrc - URL gambar baru.
     * @param {HTMLElement} thumbnailElement - Elemen gambar thumbnail yang diklik.
     */
    function changeMainImage(newSrc, thumbnailElement) {
        const mainImage = document.getElementById('mainProductImage');
        if (mainImage) {
            mainImage.src = newSrc;
        }

        // Hapus kelas aktif dari semua thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('thumbnail-active');
        });

        // Tambahkan kelas aktif ke thumbnail yang baru diklik
        if (thumbnailElement) {
            thumbnailElement.classList.add('thumbnail-active');
        }
    }

    /**
     * Mengubah tampilan ke Detail Produk.
     * @param {number} productId - ID produk yang akan ditampilkan.
     */
    function showProductDetail(productId) {
        const product = umkmData.find(item => item.id === productId);

        if (!product) {
            console.error('Produk tidak ditemukan dengan ID:', productId);
            return;
        }

        // Pastikan produk memiliki setidaknya satu gambar. Default ke elemen pertama jika ada.
        const defaultImage = product.imageUrls[0] || product.imageUrl;

        const detailHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <!-- Kolom Kiri: Galeri Gambar (3 Gambar) -->
                <div class="lg:col-span-1 flex flex-col md:flex-row gap-4">
                    
                    <!-- Thumbnail List (Order 2 untuk mobile, Order 1 untuk desktop) -->
                    <div class="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 order-2 md:order-1 overflow-x-auto md:overflow-visible p-1">
                        ${product.imageUrls.map((url, index) => `
                            <img src="${url}" 
                                alt="Thumbnail ${index + 1} ${product.name}" 
                                class="thumbnail w-20 h-20 object-cover rounded-lg cursor-pointer transition duration-200 hover:opacity-80 border-2 border-transparent ${index === 0 ? 'thumbnail-active' : ''}" 
                                data-full-image="${url}"
                                onclick="changeMainImage('${url}', this)">
                        `).join('')}
                    </div>

                    <!-- Gambar Produk Utama (Order 1 untuk mobile, Order 2 untuk desktop) -->
                    <div class="flex-1 order-1 md:order-2 detail-image-container relative rounded-xl overflow-hidden shadow-lg">
                        <img id="mainProductImage" src="${defaultImage}" alt="Gambar ${product.name}" 
                            onerror="this.onerror=null;this.src='https://placehold.co/800x600/cccccc/333333?text=Gambar+Produk';" 
                            class="w-full h-full object-cover">
                        <span class="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full text-white bg-primary">
                            ${product.category.split(' ')[0]}
                        </span>
                    </div>
                </div>

                <!-- Kolom Kanan: Deskripsi dan Detail -->
                <div class="lg:col-span-2">
                    <h1 class="text-4xl font-extrabold text-gray-900 mb-3">${product.name}</h1>
                    <p class="text-xl font-semibold text-primary mb-6">${product.umkmName}</p>

                    <!-- Harga dan Stok Dihapus Sesuai Permintaan -->
                    
                    <h3 class="text-lg font-bold mb-3 border-b pb-2">Deskripsi Produk</h3>
                    <p class="text-gray-700 leading-relaxed mb-8">${product.description}</p>

                    <div class="grid grid-cols-1 gap-4 text-sm mb-8">
                        <div>
                            <p class="font-semibold text-gray-500">Lokasi UMKM:</p>
                            <p class="text-gray-800 flex items-center"><i class="fa-solid fa-location-dot mr-2 text-primary"></i> ${product.location}</p>
                        </div>
                        <!-- Stok Dihapus Sesuai Permintaan -->
                    </div>

                    <a href="https://wa.me/${product.contact.replace(/[^0-9]/g, '')}" target="_blank"
                        class="inline-flex items-center justify-center bg-[#25D366] text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-[#25D366]/50 hover:bg-[#1DA851] transition duration-300 transform hover:scale-105">
                        <i class="fab fa-whatsapp text-xl mr-3"></i> Hubungi Penjual (WhatsApp)
                    </a>
                </div>
            </div>
        `;

        detailContent.innerHTML = detailHTML;
        currentView = 'detail';
        listViewContainer.classList.add('hidden');
        detailViewContainer.classList.remove('hidden');
        // Gulir ke atas untuk melihat detail produk
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // --- LIST MANAGEMENT FUNCTIONS ---

    /**
     * Fungsi untuk menghasilkan HTML kartu UMKM.
     */
    function createUmkmCard(umkm) {
        return `
            <div class="umkm-card bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-xl transform hover:-translate-y-0.5" 
                data-name="${umkm.name.toLowerCase()}" 
                data-category="${umkm.category.toLowerCase()}" 
                data-location="${umkm.location.toLowerCase()}">
                
                <img src="${umkm.imageUrl}" alt="Gambar ${umkm.name}" 
                    onerror="this.onerror=null;this.src='https://placehold.co/400x300/cccccc/333333?text=UMKM+Placeholder';" 
                    class="w-full h-48 object-cover">
                
                <div class="p-6">
                    <span class="inline-block text-xs font-semibold px-3 py-1 rounded-full text-primary bg-primary-light/30 mb-3">
                        ${umkm.category.split(' ')[0]}
                    </span>

                    <h3 class="text-xl font-bold mb-2 truncate">${umkm.name}</h3>

                    <p class="text-sm text-gray-500 mb-4 h-10 overflow-hidden">${umkm.description}</p>
                    
                    <div class="flex flex-col mb-4 gap-1">
                        <!-- Lokasi -->
                        <div class="text-sm font-medium text-gray-600 flex items-center">
                            <svg class="w-4 h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
                            </svg>
                            ${umkm.location}
                        </div>

                        <!-- Nama UMKM -->
                        <span class="text-sm font-semibold text-primary">
                            ${umkm.umkmName}
                        </span>
                    </div>

                    <!-- PENTING: Mengganti link eksternal dengan pemanggilan fungsi JavaScript -->
                    <button onclick="showProductDetail(${umkm.id})"
                        class="block w-full text-center bg-primary text-white py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition duration-300">
                        Lihat Detail
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Fungsi untuk merender daftar UMKM ke DOM.
     */
    function renderUmkmList(data) {
        if (data.length === 0) {
            umkmListContainer.innerHTML = '';
            noResultsMessage.classList.remove('hidden');
        } else {
            umkmListContainer.innerHTML = data.map(createUmkmCard).join('');
            noResultsMessage.classList.add('hidden');
        }
    }

    /**
     * Fungsi untuk memfilter daftar UMKM berdasarkan input pencarian.
     */
    function filterUmkm() {
        const query = searchInput.value.toLowerCase().trim();
        const filteredData = umkmData.filter(umkm => 
            umkm.name.toLowerCase().includes(query) || 
            umkm.description.toLowerCase().includes(query) ||
            umkm.umkmName.toLowerCase().includes(query) || // Tambahkan pencarian berdasarkan nama UMKM
            umkm.category.toLowerCase().includes(query) ||
            umkm.location.toLowerCase().includes(query)
        );
        renderUmkmList(filteredData);
        categoryCards.forEach(card => card.classList.remove('active')); // Hilangkan aktif kategori saat search
    }

    /**
     * Fungsi untuk memfilter daftar UMKM berdasarkan kategori yang dipilih.
     */
    function filterByCategory(selectedCategory) {
        let filteredData;
        if (selectedCategory === 'all') {
            filteredData = umkmData;
        } else {
            filteredData = umkmData.filter(umkm => 
                umkm.category === selectedCategory
            );
        }
        renderUmkmList(filteredData);
        searchInput.value = '';

        categoryCards.forEach(card => {
            if (card.dataset.category === selectedCategory) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
        document.querySelector('#unggulan').scrollIntoView({ behavior: 'smooth' });
    }

    // Fungsi untuk hitung UMKM per kategori dan update count di UI
    function updateCategoryCounts() {
        const count = (cat) => umkmData.filter(item => item.category === cat).length;

        document.querySelector('.kuliner-count').textContent = `${count("Kuliner & Minuman")}+ UMKM`;
        document.querySelector('.kriya-count').textContent = `${count("Kriya & Kerajinan Tangan")}+ UMKM`;
        document.querySelector('.fesyen-count').textContent = `${count("Fesyen & Aksesori")}+ UMKM`;
    }

    // --- INITIALIZATION & EVENT LISTENERS ---

    document.addEventListener('DOMContentLoaded', () => {
        updateCategoryCounts();
        renderUmkmList(umkmData);
        
        // Atur kategori 'all' sebagai aktif secara default
        const allCategoryCard = document.querySelector('[data-category="all"]');
        if (allCategoryCard) {
            allCategoryCard.classList.add('active');
        }

        // Event listener untuk tombol dan kartu kategori
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.dataset.category;
                filterByCategory(category);
            });
        });

        // Logic untuk tombol menu mobile
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Tutup menu saat link diklik
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });

        // Tambahkan smooth scrolling untuk semua link anchor
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Tampilkan List View saat pertama kali dimuat
        showListView();
    });