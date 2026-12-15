/* ==========================================================================
   INAA SKINCARE - CHECKOUT & WHATSAPP ORDER GENERATOR
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const checkoutForm = document.getElementById("checkoutForm");
  if (!checkoutForm) return;

  renderCheckoutSummary();

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const { items, subtotal, totalQty } = getCartDetails();
    if (items.length === 0) {
      showToast("Keranjang belanja masih kosong. Silakan pilih produk terlebih dahulu.");
      return;
    }

    const customerName = document.getElementById("custName").value.trim();
    const customerWa = document.getElementById("custWa").value.trim();
    const customerAddress = document.getElementById("custAddress").value.trim();
    const customerNote = document.getElementById("custNote").value.trim();

    if (!customerName || !customerWa || !customerAddress) {
      showToast("Mohon lengkapi nama, nomor WhatsApp, dan alamat lengkap.");
      return;
    }

    const lines = [
      "Halo *Inaa Skincare*, saya ingin melakukan pemesanan produk berikut:",
      "",
      "*DATA PEMESAN*",
      `• Nama: ${customerName}`,
      `• No. WhatsApp: ${customerWa}`,
      `• Alamat Lengkap: ${customerAddress}`,
      customerNote ? `• Catatan: ${customerNote}` : null,
      "",
      "*DAFTAR PESANAN*"
    ].filter(Boolean);

    items.forEach((entry, index) => {
      lines.push(
        `${index + 1}. ${entry.product.brand} - ${entry.product.name} (${entry.product.variant}) x${entry.qty} = ${formatRupiah(entry.lineTotal)}`
      );
    });

    lines.push(
      "",
      `• Total Jumlah Produk: ${totalQty} item`,
      `• *Total Estimasi Pembayaran: ${formatRupiah(subtotal)}*`,
      "",
      "_Catatan: Pesanan ini dikirim dari website Inaa Skincare (belum termasuk ongkos kirim & konfirmasi ketersediaan stok oleh admin)._"
    );

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const waUrl = `https://wa.me/${INAA_STORE_INFO.whatsappInternational}?text=${encodedMessage}`;

    const statusBox = document.getElementById("checkoutStatusBox");
    if (statusBox) {
      statusBox.style.display = "block";
      statusBox.innerHTML = `
        <strong>Ringkasan pesanan siap dikirim ke WhatsApp admin Inaa Skincare!</strong><br>
        Pesanan belum dibayar secara otomatis (toko tidak menggunakan payment gateway). Jika tab WhatsApp tidak terbuka otomatis,
        <a href="${waUrl}" target="_blank" rel="noopener" style="color: var(--pink-dark); text-decoration: underline; font-weight: 700;">klik di sini untuk membuka WhatsApp</a>.
      `;
    }

    window.open(waUrl, "_blank", "noopener");
  });
});

function renderCheckoutSummary() {
  const listContainer = document.getElementById("checkoutItemsList");
  const totalQtyEl = document.getElementById("checkoutTotalQty");
  const subtotalEl = document.getElementById("checkoutSubtotal");
  const totalEl = document.getElementById("checkoutGrandTotal");
  const emptyAlert = document.getElementById("checkoutEmptyAlert");
  const submitBtn = document.getElementById("btnSubmitOrder");

  if (!listContainer) return;

  const { items, subtotal, totalQty } = getCartDetails();

  if (items.length === 0) {
    if (emptyAlert) emptyAlert.style.display = "block";
    if (submitBtn) submitBtn.disabled = true;
    listContainer.innerHTML = `<p style="color: var(--text-muted); font-size: 0.92rem;">Belum ada produk di keranjang.</p>`;
    if (totalQtyEl) totalQtyEl.textContent = "0 item";
    if (subtotalEl) subtotalEl.textContent = formatRupiah(0);
    if (totalEl) totalEl.textContent = formatRupiah(0);
    return;
  }

  if (emptyAlert) emptyAlert.style.display = "none";
  if (submitBtn) submitBtn.disabled = false;

  listContainer.innerHTML = items
    .map(
      (entry) => `
      <div style="display:flex; justify-content:space-between; gap:12px; padding:10px 0; border-bottom:1px solid var(--border-soft); font-size:0.9rem;">
        <div>
          <strong>${entry.product.name}</strong>
          <div style="color:var(--text-muted); font-size:0.8rem;">${entry.product.brand} • ${entry.product.variant} × ${entry.qty}</div>
        </div>
        <div style="font-weight:700; white-space:nowrap;">${formatRupiah(entry.lineTotal)}</div>
      </div>
    `
    )
    .join("");

  if (totalQtyEl) totalQtyEl.textContent = `${totalQty} item`;
  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
  if (totalEl) totalEl.textContent = formatRupiah(subtotal);
}
