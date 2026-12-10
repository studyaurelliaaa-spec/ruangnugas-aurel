/* =========================================
   RUANG NUGAS
   DETAIL CAFE JAVASCRIPT
   Modern Editorial Cafe
========================================= */


/* =========================================
   1. MENGAMBIL ELEMEN DAN ID CAFE
========================================= */

const parameterURL = new URLSearchParams(window.location.search);
const cafeId = Number(parameterURL.get("id"));

const cafeTerpilih = daftarCafe.find((cafe) => {
    return cafe.id === cafeId;
});


/* =========================================
   2. MENAMPILKAN DETAIL CAFE
========================================= */

function tampilkanDetailCafe(cafe) {

    // Periksa apakah cafe ditemukan
    if (!cafe) {
        tampilkanCafeTidakDitemukan();
        return;
    }

    // Mengubah judul halaman
    document.title = `${cafe.nama} | Ruang Nugas`;


    /* FOTO CAFE */

    const detailImage = document.getElementById("detailImage");

    detailImage.alt = `Foto ${cafe.nama}`;

    detailImage.onerror = function () {
        this.style.display = "none";
        console.warn(`Foto ${cafe.nama} tidak ditemukan.`);
    };

    detailImage.src = cafe.gambar || "";


    /* IDENTITAS CAFE */

    document.getElementById("detailName").textContent =
        cafe.nama || "Nama cafe belum tersedia";

    document.getElementById("detailCategory").textContent =
        cafe.kategori || "Kategori belum tersedia";

    document.getElementById("detailLocation").textContent =
        cafe.lokasi || "Informasi lokasi belum tersedia";


    /* DESKRIPSI CAFE */

    document.getElementById("detailDescription").textContent =
        cafe.deskripsi || "Informasi cafe belum tersedia.";


    /* INFORMASI UTAMA */

    document.getElementById("detailAddress").textContent =
        cafe.alamat || "Informasi alamat belum tersedia.";

    document.getElementById("detailHours").textContent =
        cafe.jamBuka || "Informasi jam operasional belum tersedia.";

    document.getElementById("detailPrice").textContent =
        cafe.harga || "Informasi harga belum tersedia.";


    /* FASILITAS */

    tampilkanFasilitas(cafe.fasilitas);


    /* GOOGLE MAPS */

    tampilkanMaps(cafe.maps);

}


/* =========================================
   3. MENAMPILKAN DAFTAR FASILITAS
========================================= */

function tampilkanFasilitas(fasilitas) {

    const facilityList = document.getElementById("detailFacilities");

    // Kosongkan daftar sebelumnya
    facilityList.innerHTML = "";

    // Periksa ketersediaan fasilitas
    if (!Array.isArray(fasilitas) || fasilitas.length === 0) {

        const pesan = document.createElement("p");

        pesan.textContent = "Informasi fasilitas belum tersedia.";

        facilityList.appendChild(pesan);

        return;
    }

    // Tampilkan setiap fasilitas
    fasilitas.forEach((namaFasilitas) => {

        const item = document.createElement("span");

        item.className = "facility-item";

        item.textContent = namaFasilitas;

        facilityList.appendChild(item);

    });

}


/* =========================================
   4. MENAMPILKAN GOOGLE MAPS
========================================= */

function tampilkanMaps(linkMaps) {

    const mapsButton = document.getElementById("mapsButton");

    const mapsUnavailable = document.getElementById("mapsUnavailable");

    // Periksa apakah link Maps tersedia
    if (linkMaps) {

        mapsButton.href = linkMaps;

        mapsButton.target = "_blank";

        mapsButton.rel = "noopener noreferrer";

        mapsButton.hidden = false;

        mapsUnavailable.hidden = true;

    } else {

        mapsButton.removeAttribute("href");

        mapsButton.hidden = true;

        mapsUnavailable.hidden = false;

    }

}


/* =========================================
   5. MENAMPILKAN PESAN CAFE TIDAK DITEMUKAN
========================================= */

function tampilkanCafeTidakDitemukan() {

    const detailPage = document.querySelector(".detail-page");

    detailPage.innerHTML = `
        <div class="container not-found">

            <i class="fa-solid fa-mug-hot"></i>

            <h2>Cafe Tidak Ditemukan</h2>

            <p>
                Maaf, informasi cafe yang kamu cari
                belum tersedia di Ruang Nugas.
            </p>

            <a href="index.html#explore" class="hero-button">
                <i class="fa-solid fa-arrow-left"></i>
                Kembali ke Daftar Cafe
            </a>

        </div>
    `;

}


/* =========================================
   6. MENJALANKAN PROGRAM
========================================= */

tampilkanDetailCafe(cafeTerpilih);