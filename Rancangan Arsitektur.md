# **Rancangan Sistem & Implementasi: Company Profile Kampung KB Bestari Belimbing**

Dokumen ini berisi spesifikasi teknis, desain UI/UX, dan rancangan arsitektur untuk pengembangan *Company Profile* Kampung KB Bestari Belimbing. Dokumen ini dirancang untuk digunakan oleh AI Agent dalam merumuskan *task* dan *step-by-step implementation*.

## **1\. Tech Stack & Environment**

* **Framework:** React.js (Sangat direkomendasikan menggunakan **Next.js App Router** atau **Vite \+ React Router** untuk mendukung *serverless functions* Vercel).  
* **Styling & UI Components:** Tailwind CSS \+ Shadcn UI (Radix UI). *Tailwind akan dikonfigurasi khusus untuk efek Claymorphism*.  
* **Animation:** GSAP (@gsap/react, ScrollTrigger, Draggable) untuk transisi halaman, *Scrubbed Bento Gallery*, dan interaksi *MacOS Dock*.  
* **Storage Data (JSON):** Vercel KV (Redis) untuk menyimpan teks dan konfigurasi.  
* **Storage Media (Foto):** **Vercel Blob** (Penyimpanan objek cloud untuk menyimpan file gambar karena file system Vercel bersifat immutable).  
* **Deployment:** Vercel.

## **2\. Design System: Claymorphism (Biru & Putih)**

Aplikasi ini menggunakan gaya **Claymorphism** yang memberikan kesan 3D lembut, empuk (*fluffy*), dan modern.

* **Palet Warna Utama:**  
  * **Background Utama:** Putih kebiruan pucat (\#F0F4F8 atau slate-50) agar komponen putih/biru bisa menonjol.  
  * **Warna Aksen (Biru):** Biru langit/laut yang cerah dan lembut (misal: \#3B82F6 / blue-500 atau \#60A5FA / blue-400).  
  * **Warna Permukaan (Surface):** Putih murni (\#FFFFFF) dan Biru Muda.  
* **Karakteristik Claymorphism (Tailwind Configuration):**  
  * **Border Radius:** Sangat membulat (gunakan rounded-2xl hingga rounded-\[2rem\]).  
  * **Bayangan (Shadows):** Membutuhkan *custom shadow* di tailwind.config.js. Kombinasi dari *drop shadow* luar yang lembut dan *double inner shadow* (inset shadow putih di kiri-atas, inset shadow biru gelap/abu-abu di kanan-bawah).  
  * *Contoh class kustom yang harus dibuat AI:* .clay-card-white, .clay-btn-blue.

## **3\. Struktur Halaman & Interaksi Khusus**

1. **/ (Beranda)**  
   * Pengenalan singkat Kampung KB dalam *card* Claymorphism.  
   * *Photo Carousel*: Menggunakan **GSAP** untuk animasi *sliding* yang mulus (*inertia/draggable* atau *auto-play* halus).  
2. **/agenda (Agenda Harian)**  
   * Komponen Kalender Utama bergaya *Claymorphism*.  
   * Fitur: *Day Grid* dan *Month Filter*.  
3. **Interaksi Program (MacOS Dock Effect)**  
   * Alih-alih menggunakan *sidebar* atau *navbar* konvensional, menu navigasi antar program (BKB, BKR, BKL, dll) diletakkan di bagian **bawah layar** membentuk *MacOS Dock*.  
   * **Efek GSAP:** Saat kursor *hover* ke ikon program di *Dock*, ikon tersebut akan membesar (*scale up*) beserta ikon di sisi kiri/kanannya secara proporsional.  
   * Saat ikon diklik, konten halaman program di atasnya akan berganti (transisi *fade/slide*).  
4. **Halaman Program Dinamis (Hero: Scrubbed Bento Gallery)**  
   * **Scrubbed Bento Gallery:** Bagian *Hero Banner* tidak berupa teks statis, melainkan sebuah *grid bento box* (kotak-kotak *claymorphism* berbagai ukuran).  
   * **Efek GSAP ScrollTrigger:** Saat *user* men-*scroll* ke bawah (*scrubbing*), elemen-elemen bento (yang berisi pengenalan program, statistik, dan foto) akan bergeser, membesar, atau masuk ke layar menyesuaikan posisi *scroll*.  
   * **Kalender & Carousel:** Di bawah *Bento Hero*, terdapat *mini calendar* dan GSAP Carousel untuk foto kegiatan program tersebut.  
   * **Khusus BKB:** Menggunakan komponen *Tabs* gaya *claymorphism* untuk memunculkan 5 jenis BKB.  
5. **/rumah-dataku (Rumah Dataku Bestari)**  
   * Halaman disiapkan untuk integrasi API (menampilkan *loading skeleton* bergaya *clay*).

## **4\. Sistem Admin Panel & Manajemen File**

### **A. Antarmuka Konfigurasi JSON (GUI Form)**

Admin tidak akan melihat kode JSON mentah. JSON akan di-*parsing* dan ditampilkan sebagai **Formulir Interaktif** menggunakan Shadcn UI \+ react-hook-form.

* **Teks & Deskripsi:** Menggunakan komponen Textarea dan Input.  
* **Array (seperti Carousel & Agenda):** Menggunakan fitur *dynamic fields* (tambah/hapus baris data).  
* **Struktur Form:** Dibuat ber-tab (*Tabs* Shadcn). Tab 1: Beranda, Tab 2: Agenda Global, Tab 3: Program BKB, dst.

### **B. Mekanisme Penyimpanan Foto (Vercel Blob)**

Karena *deploy* di Vercel tidak bisa menyimpan file lokal (immutable system), alur unggah fotonya adalah sebagai berikut:

1. Di halaman Admin, komponen *Carousel* atau *Bento Image* menggunakan \<input type="file" /\>.  
2. Saat file dipilih, fungsi React akan memanggil API Route Vercel (misal: /api/upload).  
3. API akan mengunggah file tersebut ke **Vercel Blob**.  
4. Vercel Blob akan mengembalikan *URL Cloud Publik* dari gambar tersebut.  
5. URL tersebutlah yang secara otomatis dimasukkan ke dalam *input form* (konfigurasi JSON).  
6. Admin menekan "Simpan Semua", lalu JSON yang berisi teks dan URL gambar disimpan ke **Vercel KV**.

## **5\. Skema Data (JSON Configuration)**

*Data ini yang akan dibentuk dari Form Admin dan disimpan di Vercel KV.*

{  
  "beranda": {  
    "title": "Selamat Datang di Kampung KB",  
    "description": "Deskripsi pengenalan...",  
    "carousel\_images": \[  
      "https://\[PROJECT-ID\]\[.public.blob.vercel-storage.com/hero1-xyz.jpg\](https://.public.blob.vercel-storage.com/hero1-xyz.jpg)",  
      "https://\[PROJECT-ID\]\[.public.blob.vercel-storage.com/hero2-abc.jpg\](https://.public.blob.vercel-storage.com/hero2-abc.jpg)"  
    \]  
  },  
  "agenda\_global": \[ ... \],  
  "programs": {  
    "bkb": {  
      "title": "Bina Keluarga Balita (BKB)",  
      "bento\_intro": \[  
        {"type": "text", "content": "Membangun generasi cerdas..."},  
        {"type": "image", "url": "https://\[PROJECT-ID\]\[.public.blob.vercel-storage.com/bkb-1-qwe.jpg\](https://.public.blob.vercel-storage.com/bkb-1-qwe.jpg)"},  
        {"type": "stats", "label": "Peserta Aktif", "value": "120"}  
      \],  
      "sub\_programs": \[ ... \]  
    }  
  }  
}

## **6\. Pembagian Tugas untuk AI Agent (Task Breakdown)**

### **Phase 1: Setup & CSS Architecture (Claymorphism)**

* \[ \] Inisialisasi proyek Next.js (App Router sangat disarankan untuk API Blob/KV).  
* \[ \] Install Tailwind CSS, Shadcn UI, dan gsap.  
* \[ \] **Tugas Kritis:** Konfigurasi tailwind.config.js untuk menambahkan utilitas *Claymorphism*. Buat *custom box-shadow* untuk clay-white dan clay-blue.  
* \[ \] Setup *routing* dasar dan *dummy JSON*.

### **Phase 2: Core Interactivity (Dock & GSAP)**

* \[ \] Buat komponen **MacOS Dock Navigation** di posisi fixed bottom. Gunakan referensi matematika/GSAP untuk efek *magnify* (membesar) pada ikon yang di-*hover*.  
* \[ \] Buat komponen **GSAP Carousel** bergaya *claymorphism*.  
* \[ \] Buat komponen **Agenda Calendar** dengan kustomisasi UI membulat (*clay*).

### **Phase 3: Scrubbed Bento Gallery & Pages**

* \[ \] **Dynamic Program Page:** Buat komponen BentoGallery.jsx dengan **GSAP ScrollTrigger** (scrub: true).  
* \[ \] Susun halaman BKB dengan logika *Tabs* (untuk 5 sub-program).  
* \[ \] Selesaikan halaman Beranda dan Rumah Dataku.

### **Phase 4: Data Management & Media Upload (Vercel Blob \+ KV)**

* \[ \] Install SDK Vercel Blob (@vercel/blob) dan Vercel KV (@vercel/kv).  
* \[ \] Buat **API Route untuk Upload (/api/upload)**: Menerima file FormData dan menyimpannya ke Vercel Blob, lalu me-*return* URL publik.  
* \[ \] Buat **API Route untuk Config (/api/config)**: Menangani GET dan PUT konfigurasi JSON ke Vercel KV.

### **Phase 5: Admin Form UI**

* \[ \] Buat halaman /admin terproteksi password sederhana.  
* \[ \] Install react-hook-form untuk manajemen form.  
* \[ \] Buat antarmuka form dinamis menggunakan Shadcn Input, Textarea, dan Tabs.  
* \[ \] Integrasikan komponen *File Uploader* di dalam form. Saat gambar diunggah, proses API Blob, dan isi field URL secara otomatis.  
* \[ \] Tombol "Simpan Konfigurasi" untuk mem-*post* keseluruhan objek JSON ke Vercel KV.

### **Phase 6: Polishing & Responsiveness**

* \[ \] Pastikan transisi pergantian program dari *MacOS Dock* berjalan mulus (GSAP *fade/slide in*).  
* \[ \] Sempurnakan performa GSAP di perangkat *mobile* (Sederhanakan efek dock jika layar sempit).