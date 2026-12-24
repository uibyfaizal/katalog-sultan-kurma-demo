const wadahDetail = document.getElementById("detail-produk");
const idProduk = new URLSearchParams(location.search).get("id");
const produkIni = dataProduk.find((p) => p.id === idProduk);

// Cetakan satu keterangan
const info = (label, isi, svg) => !isi ? "" : `
  <div class="flex items-start gap-2 lg:gap-3">
    <svg class="mt-px h-5 w-5 shrink-0 text-[#f0c445] lg:h-[22px] lg:w-[22px]" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>
    <div>
      <dt class="text-[13px] leading-normal text-[#b9cfcb] lg:text-sm">${label}</dt>
      <dd class="text-sm font-semibold leading-snug lg:text-base lg:leading-snug">${isi.replace(/\(.+\)/, '<span class="inline-block">$&</span>')}</dd>
    </div>
  </div>`;

// Cetakan tombol panah
const panah = (arah, label, sisi, garis) => `
  <button type="button" data-geser="${arah}" aria-label="${label}" style="position: absolute; top: 50%; ${sisi}: 10px; z-index: 10; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; margin-top: -22px; border-radius: 50%; background: #dcab1e; color: #083430; cursor: pointer; box-shadow: 0 2px 8px rgba(8, 52, 48, 0.35);">
    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="${garis}"/></svg>
  </button>`;

// Cetakan carousel foto
const carousel = (p, foto) => `
  <div>
    <div class="relative overflow-hidden rounded-xl bg-white lg:rounded-2xl">
      <div id="slide" class="flex aspect-square" style="touch-action: pan-y; user-select: none; ${foto.length > 1 ? "cursor: grab;" : ""}">
        ${foto.map((f, i) => `<img src="${f}" alt="${p.nama}, foto ${i + 1}" draggable="false" class="h-full w-full shrink-0 object-contain p-3 lg:p-6">`).join("")}
      </div>
      ${foto.length > 1 ? `
        ${panah(-1, "Foto sebelumnya", "left", "M15 5l-7 7 7 7")}
        ${panah(1, "Foto berikutnya", "right", "M9 5l7 7-7 7")}
        <span id="nomor" class="absolute bottom-2.5 right-2.5 rounded-full bg-[#083430] px-3 py-1 text-[13px] font-medium lg:bottom-4 lg:right-4 lg:text-sm"></span>` : ""}
    </div>
    ${foto.length > 1 ? `
      <div class="mt-2.5 grid grid-cols-4 gap-2 lg:mt-3.5 lg:gap-3">
        ${foto.map((f, i) => `
          <button type="button" data-foto="${i}" aria-label="Lihat foto ${i + 1}" class="aspect-square cursor-pointer overflow-hidden rounded-lg bg-white aria-[current=true]:ring-2 aria-[current=true]:ring-[#dcab1e] aria-[current=true]:ring-offset-2 aria-[current=true]:ring-offset-[#083430] lg:rounded-xl">
            <img src="${f}" alt="" class="h-full w-full object-contain p-1">
          </button>`).join("")}
      </div>` : ""}
  </div>`;

// Cetakan halaman detail
const halamanDetail = (p, foto) => `
  <div class="grid rounded-[18px] border border-[#dcab1e] bg-[#083430] p-2.5 lg:grid-cols-2 lg:gap-11 lg:rounded-3xl lg:p-6">
    ${carousel(p, foto)}
    <div class="flex min-w-0 flex-col px-2 pb-2 pt-5 lg:pb-2 lg:pl-0 lg:pr-4 lg:pt-3">
      <p class="text-sm capitalize text-[#b9cfcb] lg:text-base">${p.kategori.replaceAll("-", " ")}</p>
      <h1 class="mt-1 text-balance text-[26px] font-bold leading-tight text-[#f0c445] lg:text-[38px]">${p.nama}</h1>

      <div class="mt-4 border-t border-[#2d5a55] pt-4 lg:mt-5 lg:pt-5">
        ${p.hargaPromo ? `<p class="text-sm text-[#b9cfcb] lg:text-base">Harga Promo <del class="ml-1 whitespace-nowrap">${p.harga}</del></p>` : ""}
        <p class="text-[28px] font-bold leading-tight lg:text-4xl lg:leading-tight">${p.hargaPromo || p.harga}</p>
        ${p.hargaGrosir ? `
          <div class="mt-3 flex items-baseline justify-between gap-3 rounded-xl border border-[#2d5a55] px-4 py-2.5 lg:mt-4 lg:px-5 lg:py-3">
            <p class="text-sm text-[#b9cfcb] lg:text-base">Grosir (${p.minGrosir ? `min. ${p.minGrosir}` : "10 dus"})</p>
            <p class="whitespace-nowrap text-[15px] font-semibold lg:text-xl">${p.hargaGrosir}</p>
          </div>` : ""}
      </div>

      <dl class="my-5 grid grid-cols-2 gap-x-2.5 gap-y-4 lg:my-6 lg:gap-x-4 lg:gap-y-5">
        ${info("Jenis", p.jenis, ikon.jenis)}
        ${info("Asal", p.asal, ikon.asal)}
        ${info("Penyimpanan", p.penyimpanan, ikon.simpan)}
        ${info("Berat", p.berat, ikon.berat)}
      </dl>

      ${p.deskripsi ? `
        <div class="border-t border-[#2d5a55] pt-4 lg:pt-5">
          <h2 class="font-semibold lg:text-lg">Keterangan Produk</h2>
          <p class="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[#dbe7e4] lg:text-base lg:leading-relaxed">${p.deskripsi.trim().replace(/^[ \t]*(.+):[ \t]*$/gm, '<strong class="font-semibold text-white">$1</strong>')}</p>
        </div>` : ""}

      <div class="mt-auto pt-6">
        <a href="${linkChat(p)}" target="_blank" rel="noopener" class="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#dcab1e] bg-[#dcab1e] font-semibold text-[#083430] transition-colors hover:bg-transparent hover:text-[#f0c445] lg:h-14 lg:text-lg">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          Chat Admin
        </a>
      </div>
    </div>
  </div>`;

// Menjalankan carousel: tarik dengan jari atau mouse, tombol panah, dan foto kecil
function jalankanCarousel(jumlah) {
  const slide = document.getElementById("slide");
  const nomor = document.getElementById("nomor");
  const kecil = document.querySelectorAll("[data-foto]");
  const tombolGeser = document.querySelectorAll("[data-geser]");
  let aktif = 0;
  let mulai = null; // posisi jari atau mouse saat mulai menarik
  let tarik = 0; // jarak tarikan

  const posisikan = (halus) => {
    slide.style.transition = halus ? "transform 0.35s ease" : "none";
    slide.style.transform = `translateX(calc(${aktif * -100}% + ${tarik}px))`;
  };

  const keFoto = (i) => {
    aktif = Math.max(0, Math.min(i, jumlah - 1));
    tarik = 0;
    posisikan(true);
    nomor.textContent = `${aktif + 1} / ${jumlah}`;
    kecil.forEach((k, n) => k.setAttribute("aria-current", n === aktif));
    // Panah disembunyikan kalau tidak ada foto lagi di arah itu
    tombolGeser.forEach((btn) => {
      const tujuan = aktif + Number(btn.dataset.geser);
      btn.style.visibility = tujuan < 0 || tujuan >= jumlah ? "hidden" : "visible";
    });
  };

  slide.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    mulai = e.clientX;
    slide.setPointerCapture(e.pointerId);
    slide.style.cursor = "grabbing";
  });

  slide.addEventListener("pointermove", (e) => {
    if (mulai === null) return;
    tarik = e.clientX - mulai;
    const diUjung = (aktif === 0 && tarik > 0) || (aktif === jumlah - 1 && tarik < 0);
    if (diUjung) tarik = tarik / 3;
    posisikan(false);
  });

  const lepas = () => {
    if (mulai === null) return;
    mulai = null;
    slide.style.cursor = "grab";
    const batas = Math.min(60, slide.clientWidth * 0.15);
    keFoto(tarik < -batas ? aktif + 1 : tarik > batas ? aktif - 1 : aktif);
  };
  slide.addEventListener("pointerup", lepas);
  slide.addEventListener("pointercancel", lepas);

  tombolGeser.forEach((btn) => btn.addEventListener("click", () => keFoto(aktif + Number(btn.dataset.geser))));
  kecil.forEach((k, i) => k.addEventListener("click", () => keFoto(i)));

  keFoto(0);
}

if (produkIni) {
  const foto = produkIni.galeri?.length ? produkIni.galeri : [produkIni.gambar].filter(Boolean);
  document.title = `${produkIni.nama} | Sultan Kurma`;
  wadahDetail.innerHTML = halamanDetail(produkIni, foto);
  if (foto.length > 1) jalankanCarousel(foto.length);
} else {
  wadahDetail.innerHTML = `<p class="py-16 text-center">Produk tidak ditemukan.</p>`;
}