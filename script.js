/* =========================================
   RUANG NUGAS
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. ELEMENT WEBSITE
========================================= */

const cafeList = document.getElementById("cafeList");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

let kategoriAktif = "semua";
let hanyaFavorit = false;


/* =========================================
   2. DATA FAVORIT
========================================= */

let daftarFavorit = JSON.parse(
    localStorage.getItem("ruangNugasFavorit")
) || [];


function simpanFavorit() {

    localStorage.setItem(
        "ruangNugasFavorit",
        JSON.stringify(daftarFavorit)
    );

}


/* =========================================
   3. NOTIFIKASI
========================================= */

function tampilkanNotifikasi(pesan) {

    let toast = document.getElementById("ruangToast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "ruangToast";

        toast.className = "ruang-toast";

        document.body.appendChild(toast);

    }

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${pesan}</span>
    `;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================================
   4. MENAMPILKAN DAFTAR CAFE
========================================= */

function tampilkanCafe(dataCafe) {

    cafeList.innerHTML = "";

    if (dataCafe.length === 0) {

        emptyMessage.style.display = "block";

        emptyMessage.innerHTML = `
            <i class="fa-solid fa-mug-hot"></i>
            <p>Yah, cafe yang kamu cari belum ditemukan.</p>
            <span>Coba kata kunci atau kategori lainnya, ya!</span>
        `;

        return;

    }

    emptyMessage.style.display = "none";


    dataCafe.forEach((cafe) => {

        const card = document.createElement("article");

        card.className = "cafe-card";

        const sudahFavorit = daftarFavorit.includes(cafe.id);

        card.innerHTML = `

            <div class="cafe-image">

                <img
                    src="${cafe.gambar}"
                    alt="${cafe.nama}"
                    loading="lazy"
                >

                <span class="cafe-tag">
                    ${cafe.kategori}
                </span>

                <button
                    class="favorite-btn ${sudahFavorit ? "active" : ""}"
                    onclick="toggleFavorit(${cafe.id})"
                    aria-label="Tambahkan ${cafe.nama} ke favorit"
                    title="Simpan ke favorit"
                >

                    <i class="${sudahFavorit
                        ? "fa-solid"
                        : "fa-regular"} fa-heart"></i>

                </button>

            </div>


            <div class="cafe-content">

                <h3>${cafe.nama}</h3>

                <p class="cafe-location">

                    <i class="fa-solid fa-location-dot"></i>

                    ${cafe.lokasi}

                </p>


                <div class="cafe-footer">

                    <span class="cafe-type">
                        ${cafe.kategori}
                    </span>

                    <a
                        href="detail-cafe.html?id=${cafe.id}"
                        class="detail-btn"
                    >

                        Lihat Detail

                        <i class="fa-solid fa-arrow-right"></i>

                    </a>

                </div>

            </div>

        `;

        cafeList.appendChild(card);

    });

}


/* =========================================
   5. FILTER DAN PENCARIAN
========================================= */

function filterCafe() {

    const kataKunci = searchInput.value
        .toLowerCase()
        .trim();

    let hasil = daftarCafe.filter((cafe) => {

        const cocokPencarian =

            cafe.nama.toLowerCase().includes(kataKunci) ||

            cafe.lokasi.toLowerCase().includes(kataKunci) ||

            cafe.kategori.toLowerCase().includes(kataKunci);


        const cocokKategori =

            kategoriAktif === "semua" ||

            (cafe.suasana || []).includes(kategoriAktif);


        const cocokFavorit =

            !hanyaFavorit ||

            daftarFavorit.includes(cafe.id);


        return (
            cocokPencarian &&
            cocokKategori &&
            cocokFavorit
        );

    });

    tampilkanCafe(hasil);

}


/* =========================================
   6. FITUR PENCARIAN
========================================= */

function searchCafe() {

    kategoriAktif = "semua";

    document.querySelectorAll(".category-card").forEach((card) => {

        card.classList.remove("selected");

    });

    filterCafe();

}


if (searchInput) {

    searchInput.addEventListener("input", searchCafe);

}


/* =========================================
   7. FILTER KATEGORI SUASANA
========================================= */

document.querySelectorAll(".category-card").forEach((card) => {

    card.addEventListener("click", function () {

        const kategori = this.dataset.kategori;

        if (!kategori) return;

        kategoriAktif = kategori;

        hanyaFavorit = false;

        document.querySelectorAll(".category-card").forEach((item) => {

            item.classList.remove("selected");

        });

        this.classList.add("selected");

        filterCafe();

        document.getElementById("explore").scrollIntoView({

            behavior: "smooth"

        });

    });

});


/* =========================================
   8. FITUR FAVORIT
========================================= */

function toggleFavorit(id) {

    if (daftarFavorit.includes(id)) {

        daftarFavorit = daftarFavorit.filter(
            (item) => item !== id
        );

        tampilkanNotifikasi("Cafe dihapus dari favorit.");

    } else {

        daftarFavorit.push(id);

        tampilkanNotifikasi("Cafe berhasil ditambahkan ke favorit!");

    }

    simpanFavorit();

    filterCafe();

}


/* =========================================
   9. MENAMPILKAN FAVORIT
========================================= */

function tampilkanFavorit() {

    hanyaFavorit = !hanyaFavorit;

    kategoriAktif = "semua";

    if (searchInput) {

        searchInput.value = "";

    }

    document.querySelectorAll(".category-card").forEach((card) => {

        card.classList.remove("selected");

    });

    filterCafe();

    if (hanyaFavorit) {

        tampilkanNotifikasi("Menampilkan cafe favoritmu.");

    } else {

        tampilkanNotifikasi("Menampilkan semua cafe.");

    }

}


/* =========================================
   10. MENJALANKAN WEBSITE
========================================= */

tampilkanCafe(daftarCafe);