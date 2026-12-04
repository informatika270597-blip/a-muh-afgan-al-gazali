/* ===== Helper ===== */
const $ = (s, el = document) => el.querySelector(s);
const rp = n => "Rp " + n.toLocaleString("id-ID");
const cariProduk = id => PRODUK.find(p => p.id === Number(id));

function getCart() {
    try { return JSON.parse(localStorage.getItem("cartMA")) || []; } catch { return []; }
}
function saveCart(c) { localStorage.setItem("cartMA", JSON.stringify(c)); updateBadge(); }
function cartCount() { return getCart().reduce((a, i) => a + i.qty, 0); }
function cartTotal() { return getCart().reduce((a, i) => a + cariProduk(i.id).harga * i.qty, 0); }
function updateBadge() { const b = $("#badge"); if (b) { b.textContent = cartCount(); b.hidden = cartCount() === 0; } }

function addToCart(id, qty = 1) {
    const c = getCart(), item = c.find(i => i.id === id);
    item ? item.qty += qty : c.push({ id, qty });
    saveCart(c);
    toast(cariProduk(id).nama + " masuk keranjang");
}
function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ===== Navbar & footer (sama di semua halaman) ===== */
function renderChrome() {
    const file = location.pathname.split("/").pop() || "index.html";
    const links = [["index.html", "Beranda"], ["produk.html", "Produk"], ["cart.html", "Keranjang"]];
    const aktif = h => (h === file || (file === "detail.html" && h === "produk.html") || (file === "checkout.html" && h === "cart.html")) ? ' class="active"' : "";
    $("#navbar").innerHTML = `
    <nav>
        <a class="brand" href="index.html"><span class="logo">MA</span><span>Mutiara Aluminium</span></a>
        <button class="menu-btn" aria-label="Buka menu" aria-expanded="false">☰</button>
        <div class="links" id="links">
            ${links.map(([h, t]) => `<a href="${h}"${aktif(h)}>${t}${h === "cart.html" ? ' <span class="badge-n" id="badge" hidden>0</span>' : ""}</a>`).join("")}
        </div>
    </nav>`;
    $("#footer").innerHTML = `
    <footer>
        <div class="container foot">
            <div><b>Mutiara Aluminium</b><p>Jalan Poros Bantimurung (Marampesu)</p><p>WhatsApp 0895803408610</p></div>
            <p>© 2026 Mutiara Aluminium. All Rights Reserved.</p>
        </div>
    </footer>`;
    $(".menu-btn").onclick = e => {
        const open = $("#links").classList.toggle("open");
        e.currentTarget.setAttribute("aria-expanded", open);
    };
    updateBadge();
}

/* ===== Komponen kartu produk ===== */
function kartu(p) {
    return `
    <article class="card">
        <a class="thumb" href="detail.html?id=${p.id}" aria-label="${p.nama}"><span>${p.ikon}</span></a>
        <div class="card-body">
            <small>${p.kategori}</small>
            <h3><a href="detail.html?id=${p.id}">${p.nama}</a></h3>
            <p class="price">${rp(p.harga)} <em>/ ${p.satuan}</em></p>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Tambah ke keranjang</button>
        </div>
    </article>`;
}

/* ===== Halaman ===== */
const pages = {
    home() {
        $("#kategori").innerHTML = KATEGORI.map(k => `
            <a class="cat" href="produk.html?kategori=${encodeURIComponent(k.nama)}">
                <span>${k.ikon}</span><b>${k.nama}</b><small>${k.info}</small>
            </a>`).join("");
        $("#unggulan").innerHTML = PRODUK.filter(p => p.unggulan).map(kartu).join("");
    },

    produk() {
        const params = new URLSearchParams(location.search);
        let kat = params.get("kategori") || "Semua";
        const cats = ["Semua", ...KATEGORI.map(k => k.nama)];
        const render = () => {
            $("#filter").innerHTML = cats.map(c => `<button class="chip${c === kat ? " on" : ""}" data-c="${c}">${c}</button>`).join("");
            const q = $("#cari").value.trim().toLowerCase(), u = $("#urut").value;
            let list = PRODUK.filter(p => (kat === "Semua" || p.kategori === kat) && p.nama.toLowerCase().includes(q));
            if (u === "murah") list.sort((a, b) => a.harga - b.harga);
            if (u === "mahal") list.sort((a, b) => b.harga - a.harga);
            if (u === "nama") list.sort((a, b) => a.nama.localeCompare(b.nama));
            $("#jumlah").textContent = list.length + " produk ditemukan";
            $("#daftar").innerHTML = list.length ? list.map(kartu).join("") : '<p class="empty">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</p>';
        };
        $("#filter").onclick = e => { if (e.target.dataset.c) { kat = e.target.dataset.c; render(); } };
        $("#cari").oninput = render; $("#urut").onchange = render;
        render();
    },

    detail() {
        const p = cariProduk(new URLSearchParams(location.search).get("id"));
        if (!p) { $("#detail").innerHTML = '<p class="empty">Produk tidak ditemukan. <a href="produk.html">Kembali ke daftar produk</a></p>'; return; }
        document.title = p.nama + " | Mutiara Aluminium";
        $("#crumb").textContent = p.nama;
        $("#detail").innerHTML = `
        <div class="detail">
            <div class="thumb big"><span>${p.ikon}</span></div>
            <div>
                <small>${p.kategori}</small>
                <h1>${p.nama}</h1>
                <p class="price big-price">${rp(p.harga)} <em>/ ${p.satuan}</em></p>
                <p>${p.desc}</p>
                <ul class="spek">${p.spek.map(s => `<li>${s}</li>`).join("")}</ul>
                <div class="qty">
                    <button aria-label="Kurangi" id="min">−</button><input id="jml" value="1" readonly><button aria-label="Tambah" id="plus">+</button>
                </div>
                <div class="btn-row">
                    <button class="btn btn-primary" id="beli">Tambah ke keranjang</button>
                    <a class="btn btn-ghost" href="cart.html">Lihat keranjang</a>
                </div>
            </div>
        </div>`;
        const jml = $("#jml");
        $("#min").onclick = () => jml.value = Math.max(1, +jml.value - 1);
        $("#plus").onclick = () => jml.value = Math.min(99, +jml.value + 1);
        $("#beli").onclick = () => addToCart(p.id, +jml.value);
        $("#terkait").innerHTML = PRODUK.filter(x => x.kategori === p.kategori && x.id !== p.id).map(kartu).join("") || '<p class="muted">Belum ada produk terkait.</p>';
    },

    cart() {
        const render = () => {
            const c = getCart();
            if (!c.length) {
                $("#isiCart").innerHTML = '<p class="empty">Keranjang masih kosong. <a href="produk.html">Pilih produk dulu</a></p>';
                $("#ringkasan").hidden = true; return;
            }
            $("#ringkasan").hidden = false;
            $("#isiCart").innerHTML = c.map(i => {
                const p = cariProduk(i.id);
                return `<div class="row">
                    <div class="thumb sm"><span>${p.ikon}</span></div>
                    <div class="grow"><b>${p.nama}</b><p class="muted">${rp(p.harga)} / ${p.satuan}</p>
                        <div class="qty"><button data-a="min" data-id="${p.id}" aria-label="Kurangi">−</button><input value="${i.qty}" readonly><button data-a="plus" data-id="${p.id}" aria-label="Tambah">+</button></div>
                    </div>
                    <div class="right"><b>${rp(p.harga * i.qty)}</b><button class="link" data-a="del" data-id="${p.id}">Hapus</button></div>
                </div>`;
            }).join("");
            $("#ringkasan").innerHTML = `<h2>Ringkasan</h2>
                <p class="line"><span>Jumlah barang</span><b>${cartCount()}</b></p>
                <p class="line total"><span>Total</span><b>${rp(cartTotal())}</b></p>
                <a class="btn btn-primary" href="checkout.html">Lanjut ke checkout</a>`;
        };
        $("#isiCart").onclick = e => {
            const { a, id } = e.target.dataset; if (!a) return;
            let c = getCart(); const it = c.find(i => i.id === +id);
            if (a === "plus") it.qty = Math.min(99, it.qty + 1);
            if (a === "min") it.qty = Math.max(1, it.qty - 1);
            if (a === "del") c = c.filter(i => i.id !== +id);
            saveCart(c); render();
        };
        render();
    },

    checkout() {
        const c = getCart();
        if (!c.length) { $("#formArea").innerHTML = '<p class="empty">Keranjang kosong. <a href="produk.html">Pilih produk dulu</a></p>'; return; }
        $("#ringkasan").innerHTML = `<h2>Pesanan Anda</h2>` + c.map(i => {
            const p = cariProduk(i.id);
            return `<p class="line"><span>${p.nama} × ${i.qty}</span><b>${rp(p.harga * i.qty)}</b></p>`;
        }).join("") + `<p class="line total"><span>Total</span><b>${rp(cartTotal())}</b></p>`;

        const form = $("#formCheckout");
        const aturan = {
            nama: v => v.trim().length >= 3 || "Nama minimal 3 huruf.",
            hp: v => /^(08|62)\d{8,12}$/.test(v.replace(/[\s-]/g, "")) || "Nomor WhatsApp tidak valid, contoh 081234567890.",
            alamat: v => v.trim().length >= 10 || "Alamat minimal 10 karakter."
        };
        form.onsubmit = e => {
            e.preventDefault();
            let ok = true;
            for (const k in aturan) {
                const el = form.elements[k], r = aturan[k](el.value);
                el.parentElement.querySelector("small").textContent = r === true ? "" : r;
                el.classList.toggle("bad", r !== true);
                if (r !== true) ok = false;
            }
            if (!ok) return;
            const d = Object.fromEntries(new FormData(form));
            const kode = "MA-" + Date.now().toString().slice(-6);
            const baris = c.map(i => `- ${cariProduk(i.id).nama} x${i.qty} = ${rp(cariProduk(i.id).harga * i.qty)}`).join("\n");
            const pesan = `Halo Mutiara Aluminium, saya ingin memesan.\nKode: ${kode}\nNama: ${d.nama}\nAlamat: ${d.alamat}\n\n${baris}\n\nTotal: ${rp(cartTotal())}${d.catatan ? "\nCatatan: " + d.catatan : ""}`;
            const total = cartTotal();
            localStorage.removeItem("cartMA"); updateBadge();
            $("#formArea").hidden = true;
            const k = $("#konfirmasi"); k.hidden = false;
            k.innerHTML = `<div class="done">
                <h2>Pesanan diterima</h2>
                <p>Terima kasih, ${d.nama}. Kode pesanan Anda <b>${kode}</b> dengan total <b>${rp(total)}</b>.</p>
                <p>Kirim detail pesanan ke WhatsApp kami agar segera diproses.</p>
                <div class="btn-row">
                    <a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}">Kirim lewat WhatsApp</a>
                    <a class="btn btn-ghost" href="produk.html">Belanja lagi</a>
                </div></div>`;
            scrollTo({ top: 0, behavior: "smooth" });
        };
    }
};

document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    pages[document.body.dataset.page]?.();
});
