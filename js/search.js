// Pencarian dan filter kategori
(() => {
    const rapikan = (teks) => teks.toLowerCase().replace(/[^a-z0-9]/g, "");
    let kategori = "semua";

    function saring() {
        const kolom = document.querySelector('#search, input[type="search"]');
        const kosong = document.getElementById("kosong");
        const kata = rapikan(kolom ? kolom.value : "");
        let jumlah = 0;

        document.querySelectorAll("[data-nama]").forEach((item) => {
            const cocok =
                rapikan(item.dataset.nama).includes(kata) &&
                (kategori === "semua" || item.dataset.kategori === kategori);
            item.style.display = cocok ? "" : "none";
            if (cocok) jumlah++;
        });

        if (kosong) {
            kosong.classList.remove("hidden");
            kosong.style.display = jumlah > 0 ? "none" : "block";
        }
    }

    // Setiap kali mengetik di kolom search
    document.addEventListener("input", (e) => {
        if (e.target.matches('#search, input[type="search"]')) saring();
    });

    // Setiap kali tombol kategori diklik
    document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        kategori = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
        saring();
    });
})();