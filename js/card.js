// Ikon keterangan, dipakai di halaman detail
const ikon = {
  jenis: '<g transform="rotate(40 12 12)"><ellipse cx="12" cy="12" rx="6" ry="9.5"/><path d="M10 7q-1.5 5 0 10M14 7q1.5 5 0 10"/></g>',
  asal: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  simpan: '<path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  berat: '<circle cx="12" cy="5" r="3"/><path d="M6.5 8a2 2 0 0 0-1.9 1.5l-2.5 9A2 2 0 0 0 4 21h16a2 2 0 0 0 1.9-2.5l-2.5-9A2 2 0 0 0 17.5 8Z"/>',
};

// Nomor WhatsApp admin: awali 62, tanpa 0, spasi, atau tanda +
const nomorAdmin = "6285601960560";

// Membuat link WhatsApp yang pesannya sudah terisi nama produk
const linkChat = (p) => {
  const berat = p.berat ? ` (${p.berat})` : "";
  const pesan = `Halo Admin Sultan Kurma, saya mau tanya produk ${p.nama}${berat}.`;
  return `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;
};

// Cetakan satu card. Seluruh card bisa diklik, kecuali tombol Chat Admin
const card = (p) => `
  <article data-nama="${p.nama}" data-kategori="${p.kategori}">
    <div class="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#dcab1e] bg-[#083430] text-left text-white">
      <div class="relative flex aspect-[3/2] items-center justify-center overflow-hidden bg-white lg:aspect-[4/3]">
        ${p.gambar
    ? `<img src="${p.gambar}" alt="${p.nama}" loading="lazy" class="absolute inset-0 h-full w-full object-contain p-2 lg:p-4">`
    : `<span class="text-xs text-[#0d4d47] lg:text-sm">Foto produk</span>`}
      </div>
      <div class="flex flex-1 flex-col p-2.5 lg:p-5">
        <p class="capitalize text-[#b9cfcb]" style="font-size: clamp(9px, 2.3vw, 14px); line-height: 1.4;">${p.kategori.replaceAll("-", " ")}</p>
        <h3 class="mt-0.5 min-h-8 text-[13px] font-bold leading-4 text-[#f0c445] sm:min-h-0 sm:text-[15px] sm:leading-snug lg:text-xl lg:leading-snug">
          <a href="detail.html?id=${p.id}" class="after:absolute after:inset-0 after:content-['']">${p.nama}</a>
        </h3>

        <div class="mt-2 border-t border-[#2d5a55] pt-2 lg:mt-3 lg:pt-3">
          <p class="text-[15px] font-bold leading-5 sm:text-lg sm:leading-snug lg:text-2xl lg:leading-snug">${p.hargaPromo || p.harga}</p>
          ${p.hargaGrosir ? `
            <p class="text-[#b9cfcb]" style="margin: 6px 0 4px; font-size: clamp(9px, 2.3vw, 14px); line-height: 1.4;">
              ${p.minGrosir ? `Grosir (min. ${p.minGrosir})` : "Grosir (10 dus)"}
              <span class="block text-white" style="margin-top: 2px; font-size: clamp(10px, 2.5vw, 16px); font-weight: 500;">${p.hargaGrosir}</span>
            </p>` : ""}
        </div>

        <div class="mt-auto pt-2 lg:pt-4">
          <a href="${linkChat(p)}" target="_blank" rel="noopener" class="relative z-10 flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#dcab1e] bg-[#dcab1e] text-xs font-semibold text-[#083430] transition-colors hover:bg-transparent hover:text-[#f0c445] sm:text-sm lg:h-11 lg:gap-2 lg:text-base">
            <svg class="h-4 w-4 lg:h-5 lg:w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            Chat Admin
          </a>
        </div>
      </div>
    </div>
  </article>`;

// Mengulang cetakan card, hanya di halaman yang punya wadah katalog
const wadahKatalog = document.getElementById("daftar-produk");
if (wadahKatalog) wadahKatalog.innerHTML = dataProduk.map(card).join("");