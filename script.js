document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // TOGGLE NAVBAR (MOBILE)
    // ==========================
    // Bootstrap JS/jQuery tidak di-load di halaman ini, jadi
    // tombol hamburger (data-toggle="collapse") tidak berfungsi
    // secara otomatis. Toggle class "show" secara manual di sini.
    const navToggler = document.querySelector(".navbar-toggler");
    const navMenu = document.getElementById("menu");

    if (navToggler && navMenu) {
        navToggler.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });
    }

    // ==========================
    // PINDAH HALAMAN
    // ==========================
    const menu = document.querySelectorAll("[data-page]");
    const halaman = document.querySelectorAll(".page");

    function tampilHalaman(id) {

        halaman.forEach(function(page){
            page.classList.remove("active");
        });

        document.getElementById(id).classList.add("active");

        menu.forEach(function(link){
            link.classList.remove("active");
        });

        document.querySelector('[data-page="'+id+'"]').classList.add("active");

        window.scrollTo(0,0);
    }

    menu.forEach(function(link){
        link.addEventListener("click", function(e){
            e.preventDefault();
            tampilHalaman(this.dataset.page);

            // Tutup menu mobile setelah link diklik
            if (navMenu && navMenu.classList.contains("show")) {
                navMenu.classList.remove("show");
            }
        });
    });

    tampilHalaman("home");


    // ==========================
    // FAQ
    // ==========================
    document.querySelectorAll(".faq-title").forEach(function(item){

        item.addEventListener("click", function(){

            let isi = this.nextElementSibling;

            document.querySelectorAll(".faq-content").forEach(function(x){
                if(x !== isi){
                    x.style.display = "none";
                }
            });

            if(isi.style.display=="block"){
                isi.style.display="none";
            }else{
                isi.style.display="block";
            }

        });

    });


    // ==========================
    // CAROUSEL TANPA JQUERY
    // ==========================
    const slides = document.querySelectorAll("#carouselTentang .carousel-item");
    const next = document.querySelector("#carouselTentang .carousel-control-next");
    const prev = document.querySelector("#carouselTentang .carousel-control-prev");

    let index = 0;

    function tampilSlide(i){

        slides.forEach(function(slide){
            slide.classList.remove("active");
        });

        slides[i].classList.add("active");

    }

    if(slides.length>0){

        setInterval(function(){

            index++;

            if(index>=slides.length){
                index=0;
            }

            tampilSlide(index);

        },3000);

    }

    if(next){

        next.addEventListener("click",function(e){

            e.preventDefault();

            index++;

            if(index>=slides.length){
                index=0;
            }

            tampilSlide(index);

        });

    }

    if(prev){

        prev.addEventListener("click",function(e){

            e.preventDefault();

            index--;

            if(index<0){
                index=slides.length-1;
            }

            tampilSlide(index);

        });

    }

});
let keranjang = [];

function tambahKeranjang(nama, harga, jumlah) {

    jumlah = parseInt(jumlah);

    let index = keranjang.findIndex(item => item.nama === nama);

    if(index != -1){
        keranjang[index].jumlah += jumlah;
    }else{
        keranjang.push({
            nama: nama,
            harga: harga,
            jumlah: jumlah
        });
    }

    tampilKeranjang();
}

function tampilKeranjang() {

    let isi = document.getElementById("isiKeranjang");
    let total = 0;

    isi.innerHTML = "";

    if(keranjang.length == 0){

        isi.innerHTML = `
        <tr>
            <td colspan="5" class="text-center">
                Belum ada pesanan
            </td>
        </tr>`;

        document.getElementById("totalHarga").innerHTML = "Rp 0";
        return;
    }

    keranjang.forEach(function(item,index){

        let subtotal = item.harga * item.jumlah;
        total += subtotal;

        isi.innerHTML += `
        <tr>
            <td>${item.nama}</td>
            <td>Rp ${item.harga.toLocaleString()}</td>

            <td>
                <button class="btn btn-sm btn-danger"
                onclick="updateJumlah(${index},-1)">-</button>

                <span class="mx-2">${item.jumlah}</span>

                <button class="btn btn-sm btn-success"
                onclick="updateJumlah(${index},1)">+</button>
            </td>

            <td>Rp ${subtotal.toLocaleString()}</td>

            <td>
                <button class="btn btn-danger btn-sm"
                onclick="hapusItem(${index})">
                Hapus
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("totalHarga").innerHTML =
    "Rp " + total.toLocaleString();
}

function hapusItem(index){

    keranjang.splice(index,1);

    tampilKeranjang();
}

function updateJumlah(index,nilai){

    keranjang[index].jumlah += nilai;

    if(keranjang[index].jumlah <= 0){
        keranjang.splice(index,1);
    }

    tampilKeranjang();
}

function checkoutWA(){

    let pesan="Halo, saya ingin memesan:%0A";
    let total=0;

    keranjang.forEach(function(item){
        pesan += "- "+item.nama+" (Rp "+item.harga+")%0A";
        total += item.harga;
    });

    pesan += "%0ATotal : Rp "+total;

    window.open("https://wa.me/6282388151211?text="+pesan);
}
function tambahJumlah(id) {
    let input = document.getElementById(id);
    let jumlah = parseInt(input.value);

    if (jumlah < 10) {
        input.value = jumlah + 1;
    }
}

function kurangJumlah(id) {
    let input = document.getElementById(id);
    let jumlah = parseInt(input.value);

    if (jumlah > 1) {
        input.value = jumlah - 1;
    }
}