const btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu-hp");
const icon = document.getElementById("menu-icon");

function setMenu(buka) {
    menu.classList.toggle("hidden", !buka);
    btn.setAttribute("aria-expanded", buka);
    icon.setAttribute("d", buka ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16");
}

btn.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
});

// bagian untuk memfilter kategori
const search = document.getElementById("search");
const tombol = document.querySelectorAll("#kategori button");
const produk = document.querySelectorAll("[data-nama]");
const kosong = document.getElementById("kosong");
const rapikan = (teks) => teks.toLowerCase().replace(/[^a-z0-9]/g, "");

let kategori = "semua";

function saring() {
    const kata = rapikan(search.value);
    let jumlah = 0;

    produk.forEach((item) => {
        const cocok = rapikan(item.dataset.nama).includes(kata) && (kategori === "semua" || item.dataset.kategori === kategori);
        item.classList.toggle("hidden", !cocok);
        if (cocok) jumlah++;
    });

    kosong?.classList.toggle("hidden", jumlah > 0);
}

search.addEventListener("input", saring);

tombol.forEach((btn) => {
    btn.addEventListener("click", () => {
        kategori = btn.dataset.filter;
        tombol.forEach((b) => b.setAttribute("aria-pressed", b === btn));
        saring();
    });
});
