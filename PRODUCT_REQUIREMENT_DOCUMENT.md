# Product Requirement Document (PRD) - BluePOS

**Project Name:** BluePOS - Sistem POS untuk UMKM Kecil  
**Version:** 2.0.0  
**Last Updated:** 19 Januari 2026  
**Document Owner:** Tim Pengembangan BluePOS  
**Status:** Active Development

---

## 📋 Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Vision & Goals](#2-product-vision--goals)
3. [User Personas & Stories](#3-user-personas--stories)
4. [User Journey Visualizations](#4-user-journey-visualizations)
5. [System Architecture](#5-system-architecture)
6. [Database Design](#6-database-design)
7. [Feature Specifications](#7-feature-specifications)
8. [Technical Stack](#8-technical-stack)
9. [Deployment Architecture](#9-deployment-architecture)
10. [Security & Compliance](#10-security--compliance)
11. [Product Roadmap](#11-product-roadmap)
12. [Success Metrics](#12-success-metrics)

---

## 1. Executive Summary

### 1.1 Product Overview

BluePOS adalah sistem Point of Sale (POS) **ringan dan terjangkau** yang dirancang khusus untuk **UMKM kecil** di Indonesia:

- 🏪 **Warung & Toko Kelontong** - Penjualan harian sederhana
- ☕ **Café & Kedai Kopi** - Manajemen pesanan dan dapur
- 🍜 **Warung Makan** - Order management dan kasir
- 👕 **Toko Retail Kecil** - Inventori dan penjualan

### 1.2 Key Differentiators

| Fitur | Deskripsi |
|-------|-----------|
| 💰 **Terjangkau** | Biaya operasional < Rp 100.000/bulan |
| 🤖 **AI Multimodal Gemini Flash** | Scan nota & asisten AI dengan biaya murah |
| 📱 **WhatsApp Terintegrasi** | Notifikasi langsung ke HP owner |
| ☁️ **Cloud-Based** | Akses dari mana saja, backup otomatis |
| 🇮🇩 **100% Bahasa Indonesia** | Interface mudah dipahami |
| 📊 **Laporan Simpel** | Ringkasan bisnis yang mudah dibaca |

### 1.3 Target Market

**Primary Target:**
- Warung makan dengan 1-3 karyawan
- Toko kelontong dengan omzet < Rp 50 juta/bulan
- Café kecil dengan 1-5 meja
- Toko retail dengan < 500 SKU produk

**Pain Points yang Diselesaikan:**
- ❌ Catatan penjualan manual yang rawan hilang → ✅ Digital otomatis
- ❌ Tidak tahu stok yang tersisa → ✅ Tracking real-time
- ❌ Sulit hitung profit harian → ✅ Laporan otomatis
- ❌ Input nota pembelian lama → ✅ Scan dengan AI

---

## 2. Product Vision & Goals

### 2.1 Vision Statement

> "Membantu UMKM kecil Indonesia mengelola bisnis dengan mudah dan terjangkau menggunakan teknologi modern."

### 2.2 Core Goals

#### Business Goals
- ✅ Mudah digunakan tanpa training khusus
- ✅ Biaya operasional sangat rendah
- ✅ Setup cepat dalam 30 menit
- ✅ Support via WhatsApp

#### Technical Goals
- ✅ Response time < 500ms
- ✅ Uptime 99%
- ✅ Works on budget smartphones
- ✅ Low bandwidth usage (< 100MB/bulan)

#### User Goals
- ✅ Proses transaksi < 15 detik
- ✅ Lihat laporan dalam 1 tap
- ✅ Scan nota dalam 5 detik
- ✅ Zero learning curve

---

## 3. User Personas & Stories

### 3.1 Persona 1: Pemilik UMKM (Owner)

**Profile:**
- **Nama:** Pak Budi
- **Usaha:** Warung Makan Sederhana
- **Umur:** 45 tahun
- **Tech Level:** Rendah (hanya WhatsApp & Facebook)
- **Device:** HP Android budget (RAM 3GB)
- **Kebutuhan:** Tahu profit harian, kontrol stok, mudah digunakan

**User Stories:**

```
US-OWN-001: Lihat Ringkasan Harian
Sebagai Pemilik Warung,
Saya ingin lihat berapa omzet dan profit hari ini lewat HP
Agar saya tahu apakah hari ini untung atau rugi

Kriteria:
✓ Buka app langsung lihat angka hari ini
✓ Tampil omzet, profit, jumlah transaksi
✓ Warna hijau kalau untung, merah kalau rugi
✓ Bisa bandingkan dengan kemarin

Priority: CRITICAL | Sprint: 1
```

```
US-OWN-002: Terima Notifikasi Stok Habis
Sebagai Pemilik Warung,
Saya ingin dapat WhatsApp kalau ada bahan yang hampir habis
Agar saya bisa beli sebelum kehabisan

Kriteria:
✓ Notifikasi otomatis via WhatsApp
✓ List barang yang perlu dibeli
✓ Bisa langsung klik untuk buat PO

Priority: HIGH | Sprint: 3
```

---

### 3.2 Persona 2: Kasir/Penjaga Toko

**Profile:**
- **Nama:** Dewi
- **Peran:** Kasir Warung + Anak Pemilik
- **Umur:** 22 tahun
- **Tech Level:** Medium (familiar dengan apps)
- **Device:** HP Android / Tablet murah
- **Kebutuhan:** Input penjualan cepat, tidak ribet

**User Stories:**

```
US-CSH-001: Input Penjualan Cepat
Sebagai Kasir,
Saya ingin input pesanan customer dengan cepat
Agar antrian tidak panjang

Kriteria:
✓ Pilih menu dalam 2 tap
✓ Bisa tambah catatan (pedas/tidak)
✓ Hitung total otomatis
✓ Cetak struk atau kirim WhatsApp

Priority: CRITICAL | Sprint: 1
```

```
US-CSH-002: Tutup Kasir Harian
Sebagai Kasir,
Saya ingin tutup kasir dan laporkan ke owner
Agar owner tahu hasil hari ini

Kriteria:
✓ Hitung uang di kasir
✓ Bandingkan dengan sistem
✓ Kirim laporan ke owner via WhatsApp
✓ Selesai dalam 5 menit

Priority: HIGH | Sprint: 2
```

---

### 3.3 Persona 3: Staff Dapur (Kitchen)

**Profile:**
- **Nama:** Mas Ridwan
- **Peran:** Koki Warung
- **Umur:** 35 tahun
- **Tech Level:** Rendah
- **Device:** Tablet murah di dapur
- **Kebutuhan:** Lihat pesanan dengan jelas

**User Stories:**

```
US-KIT-001: Lihat Pesanan Masuk
Sebagai Koki,
Saya ingin lihat pesanan baru langsung muncul di layar
Agar saya tidak perlu teriak ke kasir

Kriteria:
✓ Pesanan muncul dengan bunyi
✓ Tampil nama menu dan catatan
✓ Bisa tandai "sedang dimasak"
✓ Bisa tandai "sudah selesai"

Priority: HIGH | Sprint: 4
```

---

### 3.4 Persona 4: Customer (Pelanggan)

**Profile:**
- **Nama:** Mbak Sarah
- **Peran:** Pelanggan tetap
- **Umur:** 28 tahun
- **Tech Level:** Tinggi
- **Device:** Smartphone
- **Kebutuhan:** Pesan cepat, bayar mudah

**User Stories:**

```
US-CUS-001: Scan QR untuk Lihat Menu
Sebagai Pelanggan,
Saya ingin scan QR di meja untuk lihat menu
Agar tidak perlu tunggu diantar buku menu

Kriteria:
✓ Scan QR langsung buka menu
✓ Foto makanan yang menarik
✓ Harga jelas
✓ Bisa langsung pesan dari HP

Priority: MEDIUM | Sprint: 6
```

---

## 4. User Journey Visualizations

> 💡 **Visual Journeys** - Berikut adalah alur penggunaan sistem oleh setiap persona dalam bentuk visual yang mudah dipahami.

---

### 4.1 👔 OWNER JOURNEY: Sehari Bersama BluePOS

#### Timeline Harian Owner

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  🌅 PAGI          │  ☀️ SIANG         │  🌆 SORE          │  🌙 MALAM        ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                   │                    │                    │                  ║
║  ┌─────────────┐  │  ┌─────────────┐   │  ┌─────────────┐   │  ┌────────────┐ ║
║  │ 📱 Buka App │  │  │ 📲 Terima   │   │  │ 💰 Cek      │   │  │ 📊 Review  │ ║
║  │   BluePOS   │  │  │  WA Laporan │   │  │  Omzet      │   │  │  Laporan   │ ║
║  └──────┬──────┘  │  └──────┬──────┘   │  └──────┬──────┘   │  └─────┬──────┘ ║
║         ▼         │         ▼          │         ▼          │        ▼        ║
║  ┌─────────────┐  │  ┌─────────────┐   │  ┌─────────────┐   │  ┌────────────┐ ║
║  │ 📈 Lihat    │  │  │ ✅ Konfirm  │   │  │ 📱 Pantau   │   │  │ ✅ Lihat   │ ║
║  │  Dashboard  │  │  │  Transaksi  │   │  │  Real-time  │   │  │  Profit    │ ║
║  └──────┬──────┘  │  └─────────────┘   │  └─────────────┘   │  └────────────┘ ║
║         ▼         │                    │                    │                  ║
║  ┌─────────────┐  │                    │                    │                  ║
║  │ ⚠️ Cek     │  │                    │                    │                  ║
║  │  Stok Low  │  │                    │                    │                  ║
║  └─────────────┘  │                    │                    │                  ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

#### Visual Flow: Owner Daily Activities

```mermaid
flowchart LR
    subgraph PAGI["🌅 PAGI"]
        A1[📱 Buka App]
        A2[📊 Dashboard]
        A3[⚠️ Cek Stok]
    end
    
    subgraph SIANG["☀️ SIANG"]
        B1[📲 WA Notification]
        B2[💰 Monitor Omzet]
    end
    
    subgraph MALAM["🌙 MALAM"]
        C1[📋 Terima Laporan]
        C2[📈 Review Profit]
        C3[✅ Selesai]
    end
    
    A1 --> A2 --> A3
    A3 --> B1 --> B2
    B2 --> C1 --> C2 --> C3
    
    style A1 fill:#e3f2fd
    style C3 fill:#c8e6c9
```

#### Step-by-Step Cards

| Step | Waktu | Aktivitas | Screen |
|:----:|:-----:|-----------|--------|
| 1️⃣ | 07:00 | **Buka Dashboard** | Lihat ringkasan kemarin |
| 2️⃣ | 07:05 | **Cek Alert Stok** | List produk yang perlu dibeli |
| 3️⃣ | 12:00 | **Terima WA Laporan** | "Omzet sementara Rp 500.000" |
| 4️⃣ | 15:00 | **Pantau Real-time** | Dashboard update otomatis |
| 5️⃣ | 21:00 | **Terima Laporan Tutup Kasir** | Summary lengkap hari ini |
| 6️⃣ | 21:05 | **Review & Selesai** | Profit, transaksi, top product |

---

### 4.2 💰 KASIR JOURNEY: Melayani Customer

#### Visual Flow: Transaksi Penjualan

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        🛒 ALUR TRANSAKSI KASIR                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌────────┐    ┌────────┐    ┌────────┐    ┌────────┐    ┌────────┐       │
│   │   👤   │    │   📱   │    │   🍽️   │    │   💵   │    │   🧾   │       │
│   │Customer│───▶│Buka POS│───▶│ Pilih  │───▶│ Bayar  │───▶│ Struk  │       │
│   │ Datang │    │        │    │  Menu  │    │        │    │        │       │
│   └────────┘    └────────┘    └────────┘    └────────┘    └────────┘       │
│                                    │                                        │
│                                    ▼                                        │
│                              ┌──────────┐                                   │
│                              │ 📝 Tambah │                                   │
│                              │  Catatan  │                                   │
│                              │(pedas dll)│                                   │
│                              └──────────┘                                   │
│                                                                             │
│   Total waktu: ⏱️ < 15 detik                                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Detailed Flow Diagram

```mermaid
flowchart TD
    subgraph INPUT["📝 INPUT ORDER"]
        A[👤 Customer Datang] --> B[📱 Buka POS]
        B --> C[🔍 Cari/Pilih Menu]
        C --> D[🛒 Tambah ke Cart]
        D --> E{Lagi?}
        E -->|Ya| C
        E -->|Tidak| F[📝 Catatan]
    end
    
    subgraph BAYAR["💳 PEMBAYARAN"]
        F --> G[💵 Total Otomatis]
        G --> H{Metode?}
        H -->|💵| I[Cash]
        H -->|📱| J[QRIS]
        H -->|🏦| K[Transfer]
    end
    
    subgraph SELESAI["✅ SELESAI"]
        I --> L[🧾 Struk]
        J --> L
        K --> L
        L --> M[📤 Ke Dapur]
        M --> N[✅ Done]
    end
    
    style A fill:#bbdefb
    style N fill:#c8e6c9
    style L fill:#fff9c4
```

#### Step Cards

| # | Step | Waktu | Deskripsi |
|:-:|------|:-----:|-----------|
| 1 | 👤 **Customer Datang** | 0s | Tanya pesanan |
| 2 | 📱 **Buka POS** | 2s | App sudah siap |
| 3 | 🔍 **Pilih Menu** | 5s | Tap atau search |
| 4 | 📝 **Catatan** | 3s | "Tidak pedas" |
| 5 | 💵 **Bayar** | 3s | Cash/QRIS/Transfer |
| 6 | 🧾 **Struk** | 2s | Print atau WA |
| | **TOTAL** | **< 15s** | ✅ |

---

### 4.3 👨‍🍳 KITCHEN JOURNEY: Proses Pesanan

#### Visual Flow: Order di Dapur

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        👨‍🍳 ALUR ORDER DAPUR                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   🔔 ORDER MASUK            👆 TAP STATUS              ✅ SELESAI           │
│                                                                             │
│   ┌──────────────┐         ┌──────────────┐         ┌──────────────┐       │
│   │ 🆕 BARU      │   ───▶  │ 🔧 DIMASAK   │   ───▶  │ ✅ SIAP      │       │
│   │              │         │              │         │              │       │
│   │ Nasi Goreng  │         │ Nasi Goreng  │         │ Nasi Goreng  │       │
│   │ Meja 5       │         │ ⏱️ 5:23      │         │ 🔔 Notif     │       │
│   │ Tidak pedas  │         │              │         │    ke Kasir  │       │
│   └──────────────┘         └──────────────┘         └──────────────┘       │
│                                                                             │
│   [Sound: DING!]           [Timer Running]          [Auto Notify]          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Flow Diagram

```mermaid
flowchart LR
    subgraph NEW["🆕 BARU"]
        A[🔔 Order Masuk]
        B[📋 Lihat Detail]
    end
    
    subgraph COOK["🔧 PROSES"]
        C[👆 Tap: Dimasak]
        D[👨‍🍳 Masak]
        E[⏱️ Timer]
    end
    
    subgraph DONE["✅ SELESAI"]
        F[👆 Tap: Selesai]
        G[🔔 Notif Kasir]
        H[📤 Siap Antar]
    end
    
    A --> B --> C --> D --> E --> F --> G --> H
    
    style A fill:#ffcdd2
    style H fill:#c8e6c9
```

#### Status Cards

| Status | Warna | Action | Deskripsi |
|--------|:-----:|--------|-----------|
| 🆕 **BARU** | 🔴 Merah | Lihat | Order baru masuk dengan bunyi |
| 🔧 **DIMASAK** | 🟡 Kuning | Tap | Timer mulai berjalan |
| ✅ **SIAP** | 🟢 Hijau | Tap | Notifikasi ke kasir otomatis |

---

### 4.4 🙋 CUSTOMER JOURNEY: Self-Order QR

#### Visual Flow: Pesan via QR

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        📱 CUSTOMER SELF-ORDER                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ╔═══════════╗    ╔═══════════╗    ╔═══════════╗    ╔═══════════╗         │
│   ║   📱      ║    ║   🍽️      ║    ║   🛒      ║    ║   ⏳      ║         │
│   ║  SCAN QR  ║───▶║  LIHAT    ║───▶║  PESAN    ║───▶║  TUNGGU   ║         │
│   ║           ║    ║  MENU     ║    ║           ║    ║           ║         │
│   ╚═══════════╝    ╚═══════════╝    ╚═══════════╝    ╚═══════════╝         │
│        │                │                │                │                 │
│        ▼                ▼                ▼                ▼                 │
│   ┌─────────┐      ┌─────────┐      ┌─────────┐      ┌─────────┐           │
│   │ No Login│      │  Foto   │      │ Konfirm │      │ Track   │           │
│   │ Required│      │ Menarik │      │  Order  │      │ Status  │           │
│   └─────────┘      └─────────┘      └─────────┘      └─────────┘           │
│                                                                             │
│   ╔═══════════╗    ╔═══════════╗                                           │
│   ║   🍜      ║    ║   💳      ║                                           │
│   ║  MAKAN!   ║◀───║  BAYAR    ║                                           │
│   ║           ║    ║  QRIS     ║                                           │
│   ╚═══════════╝    ╚═══════════╝                                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Journey Steps

```mermaid
flowchart TD
    subgraph DUDUK["🪑 DI MEJA"]
        A[📱 Scan QR di Meja]
        B[🍽️ Menu Digital]
    end
    
    subgraph ORDER["🛒 PESAN"]
        C[👆 Pilih Makanan]
        D[📝 Catatan Khusus]
        E[✅ Submit Order]
    end
    
    subgraph TUNGGU["⏳ MENUNGGU"]
        F[📋 Track Status]
        G[🔔 Notif: Siap!]
        H[🍜 Makanan Datang]
    end
    
    subgraph BAYAR["💳 SELESAI"]
        I[😋 Makan]
        J[💵 Minta Bill]
        K[📱 Bayar QRIS]
        L[✅ Pulang]
    end
    
    A --> B --> C --> D --> E
    E --> F --> G --> H
    H --> I --> J --> K --> L
    
    style A fill:#e3f2fd
    style L fill:#c8e6c9
    style H fill:#fff9c4
```

---

### 4.5 🤖 AI JOURNEY: Scan Nota Pembelian

#### Visual: Gemini Flash Multimodal Process

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    🤖 AI MULTIMODAL: SCAN NOTA                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   📸 FOTO                  🧠 AI PROSES                📄 HASIL            │
│                                                                             │
│  ┌──────────────┐        ┌──────────────┐        ┌──────────────┐          │
│  │ ╔══════════╗ │        │   ░░░░░░░   │        │ ✅ Toko ABC  │          │
│  │ ║  NOTA    ║ │   ──▶  │ ▓▓▓▓▓▓▓▓▓   │  ──▶   │ ✅ 19/01/26  │          │
│  │ ║ BELANJA  ║ │        │ ████████████ │        │ ✅ 5 Items   │          │
│  │ ║ ........ ║ │        │   GEMINI    │        │ ✅ Rp 250.000│          │
│  │ ╚══════════╝ │        │    FLASH    │        │              │          │
│  └──────────────┘        └──────────────┘        └──────────────┘          │
│                                                                             │
│  [Kamera HP]              [< 3 detik]             [JSON Data]              │
│                                                                             │
│                     ┌─────────────────────────┐                            │
│                     │      ↓ KONFIRMASI ↓     │                            │
│                     └─────────────────────────┘                            │
│                                                                             │
│                      ┌──────────┐  ┌──────────┐                            │
│                      │ ✅ Simpan│  │ ✏️ Edit  │                            │
│                      │          │  │          │                            │
│                      └──────────┘  └──────────┘                            │
│                                                                             │
│   📦 STOK UPDATE              💰 HPP UPDATE                                │
│   (Otomatis)                  (Otomatis)                                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### AI Processing Flow

```mermaid
sequenceDiagram
    participant U as 📱 User
    participant A as 🖥️ App
    participant G as 🤖 Gemini Flash
    participant D as 🗄️ Database

    rect rgb(227, 242, 253)
        Note over U,A: 1. CAPTURE
        U->>A: 📸 Foto Nota
        A->>A: Compress & Upload
    end
    
    rect rgb(255, 243, 224)
        Note over A,G: 2. AI PROCESS (Multimodal)
        A->>G: Kirim Gambar
        Note over G: Gemini langsung<br/>"melihat" gambar
        G-->>A: JSON: toko, items, total
    end
    
    rect rgb(200, 230, 201)
        Note over A,D: 3. SAVE & UPDATE
        A-->>U: Preview Data
        U->>A: ✅ Konfirmasi
        A->>D: Simpan + Update Stok
        D-->>A: Success
        A-->>U: ✅ Selesai!
    end
```

#### Data Extracted

| Field | Contoh | Akurasi |
|-------|--------|:-------:|
| 🏪 **Nama Toko** | "Pasar Minggu" | 95% |
| 📅 **Tanggal** | "19/01/2026" | 98% |
| 📦 **Items** | Beras 5kg, Minyak 2L, dll | 90% |
| 💵 **Total** | Rp 250.000 | 95% |

---

### 4.6 🌙 END OF DAY: Tutup Kasir

#### Visual Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        🌙 ALUR TUTUP KASIR                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌───────────┐     ┌───────────┐     ┌───────────┐     ┌───────────┐      │
│   │     1     │     │     2     │     │     3     │     │     4     │      │
│   │ 💰 Hitung │────▶│ 📝 Input  │────▶│ 📊 Compare│────▶│ 📤 Kirim  │      │
│   │    Uang   │     │  Jumlah   │     │  Sistem   │     │  ke Owner │      │
│   └───────────┘     └───────────┘     └───────────┘     └───────────┘      │
│                                              │                              │
│                                              ▼                              │
│                                     ┌───────────────┐                       │
│                                     │ 🟢 Cocok?     │                       │
│                                     │ ✅ Done       │                       │
│                                     │               │                       │
│                                     │ 🔴 Selisih?   │                       │
│                                     │ ⚠️ Input Alasan│                      │
│                                     └───────────────┘                       │
│                                                                             │
│   📲 OWNER TERIMA WHATSAPP                                                  │
│   ┌─────────────────────────────────────────────────────────────────┐       │
│   │  🧾 Laporan Tutup Kasir - 19 Jan 2026                           │       │
│   │  ────────────────────────────────────────                       │       │
│   │  💰 Omzet: Rp 1.250.000                                         │       │
│   │  📈 Profit: Rp 375.000                                          │       │
│   │  🧮 Transaksi: 47                                               │       │
│   │  🏆 Top: Nasi Goreng (15x)                                      │       │
│   │  ✅ Status: Cocok                                               │       │
│   └─────────────────────────────────────────────────────────────────┘       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Flow Diagram

```mermaid
flowchart TD
    A[🌙 Mau Tutup] --> B[💰 Hitung Uang]
    B --> C[📝 Input ke App]
    C --> D[📊 Sistem Compare]
    D --> E{Cocok?}
    E -->|✅ Ya| F[Tutup Kasir]
    E -->|❌ Selisih| G[⚠️ Input Alasan]
    G --> F
    F --> H[📲 WA ke Owner]
    H --> I[✅ Selesai]
    
    style A fill:#e8eaf6
    style I fill:#c8e6c9
    style H fill:#fff9c4
```

---

### 4.7 📊 COMPLETE FLOW: End-to-End Transaction

#### All Actors Interaction

```mermaid
sequenceDiagram
    participant C as 👤 Customer
    participant K as 💰 Kasir
    participant S as 📱 System
    participant D as 👨‍🍳 Dapur
    participant O as 👔 Owner

    rect rgb(227, 242, 253)
        Note over C,K: 1️⃣ ORDER
        C->>K: Pesan makanan
        K->>S: Input order
        S-->>K: Total: Rp 50.000
    end

    rect rgb(255, 243, 224)
        Note over K,D: 2️⃣ KITCHEN
        K->>S: Submit
        S->>D: 🔔 Order baru!
        D->>S: Sedang masak
        D->>D: 👨‍🍳 Masak
        D->>S: ✅ Selesai
        S->>K: 🔔 Order siap
    end

    rect rgb(200, 230, 201)
        Note over C,K: 3️⃣ SERVE & PAY
        K->>C: Antar makanan
        C->>K: Bayar QRIS
        K->>S: Konfirmasi
        S-->>K: 🧾 Struk
    end

    rect rgb(225, 190, 231)
        Note over S,O: 4️⃣ NOTIFY
        S->>O: 📲 WhatsApp
        Note right of O: +Rp 50.000
    end
```

---

## 5. System Architecture

### 5.1 Simplified Architecture (UMKM Focused)

```mermaid
graph TB
    subgraph "Frontend - Web App"
        UI["React 19 + TypeScript<br/>Progressive Web App"]
    end

    subgraph "Backend - NestJS"
        API["REST API"]
        Auth["Auth Module<br/>(JWT Simple)"]
        POS["POS Module"]
        Inventory["Inventory Module"]
        Reports["Reports Module"]
        AI["AI Module<br/>(Gemini Flash)"]
        WhatsApp["WhatsApp Module<br/>(WAHA)"]
    end

    subgraph "Data Layer"
        PostgreSQL["PostgreSQL 15<br/>(Supabase Free Tier)"]
        Storage["Supabase Storage<br/>(Images)"]
    end

    subgraph "AI Service"
        Gemini["Google Gemini Flash<br/>(Multimodal AI)"]
    end

    subgraph "Notifications"
        WAHA["WAHA<br/>(WhatsApp API)"]
    end

    UI --> API
    API --> Auth
    API --> POS
    API --> Inventory
    API --> Reports
    API --> AI
    API --> WhatsApp

    Auth --> PostgreSQL
    POS --> PostgreSQL
    Inventory --> PostgreSQL
    Reports --> PostgreSQL
    
    AI --> Gemini
    WhatsApp --> WAHA
    POS --> Storage
```

### 5.2 AI Integration: Gemini Flash

BluePOS menggunakan **Google Gemini Flash** sebagai satu-satunya AI engine:

```mermaid
flowchart LR
    subgraph "Input Types"
        A[📸 Gambar Nota]
        B[❓ Pertanyaan User]
        C[📊 Data Analysis Request]
    end

    subgraph "Gemini Flash API"
        D[🤖 Gemini 2.0 Flash]
    end

    subgraph "Output Types"
        E[📄 Extracted Text/Data]
        F[💬 Jawaban Natural Language]
        G[📈 Business Insights]
    end

    A --> D
    B --> D
    C --> D
    D --> E
    D --> F
    D --> G

    style D fill:#4285f4,color:#fff
```

**Capabilities (Multimodal):**

Gemini Flash adalah AI **multimodal native** - langsung memahami gambar tanpa perlu OCR terpisah:

| Fitur | Penggunaan | Cost Estimate |
|-------|-----------|---------------|
| **Vision: Scan Nota** | Foto nota → Langsung extract items + harga | ~$0.001/scan |
| **Vision: Foto Produk** | Upload foto → Auto-detect nama & kategori | ~$0.001/image |
| **Text: Asisten Bisnis** | Tanya jawab tentang laporan & data | ~$0.0005/query |
| **Text: Auto Categorization** | Kategorikan produk otomatis | ~$0.0005/item |
| **Analysis: Smart Suggestions** | Rekomendasi restock berdasarkan tren | ~$0.001/analysis |

**Monthly Cost Estimate:** < $5/bulan untuk UMKM dengan 100 scan + 200 queries

---

### 5.3 AI Multimodal Vision Flow (Gemini Flash)

Gemini Flash langsung "melihat" dan memahami gambar - **tanpa OCR terpisah**:

```mermaid
sequenceDiagram
    participant User as 📱 User
    participant App as 🖥️ BluePOS
    participant API as ⚙️ Backend
    participant Gemini as 🤖 Gemini Flash<br/>(Multimodal)
    participant DB as 🗄️ Database

    User->>App: 📸 Foto nota belanja
    App->>API: POST /ai/vision/scan-receipt
    API->>Gemini: Kirim gambar + prompt
    Note over Gemini: Gemini langsung<br/>"melihat" gambar<br/>dan memahami isinya
    Gemini-->>API: JSON: merchant, items, total
    API->>API: Validate & match products
    API->>DB: Save ReceiptScan
    API-->>App: Preview extracted data
    App-->>User: Tampilkan untuk review
    
    User->>App: ✅ Confirm data
    App->>API: POST /purchases (from scan)
    API->>DB: Create Purchase + Update Stock
    DB-->>API: Success
    API-->>App: ✅ Done
    App-->>User: Stok sudah diupdate!
```

---

## 6. Database Design

### 6.1 Simplified ERD for UMKM

```mermaid
erDiagram
    USER ||--o{ SALE : creates
    USER ||--o{ PURCHASE : creates
    USER ||--o{ EXPENSE : creates
    
    PRODUCT ||--o{ SALE_ITEM : sold_in
    PRODUCT ||--o{ PURCHASE_ITEM : purchased_in
    PRODUCT }o--|| CATEGORY : belongs_to
    
    SALE ||--o{ SALE_ITEM : contains
    SALE }o--o| CUSTOMER : to
    
    PURCHASE ||--o{ PURCHASE_ITEM : contains
    PURCHASE }o--|| SUPPLIER : from
    
    EXPENSE }o--|| EXPENSE_CATEGORY : type
    
    RECEIPT_SCAN }o--o| PURCHASE : creates

    USER {
        string id PK
        string name
        string phone
        string role
        string pin
    }
    
    PRODUCT {
        string id PK
        string name
        string sku
        decimal price
        decimal cost
        int stock
        int minStock
        string categoryId FK
    }
    
    CATEGORY {
        string id PK
        string name
    }
    
    SALE {
        string id PK
        string ref
        datetime date
        decimal total
        string paymentMethod
        string customerId FK
        string userId FK
    }
    
    SALE_ITEM {
        string id PK
        string saleId FK
        string productId FK
        int qty
        decimal price
        decimal subtotal
    }
    
    CUSTOMER {
        string id PK
        string name
        string phone
    }
    
    PURCHASE {
        string id PK
        string ref
        datetime date
        decimal total
        string supplierId FK
        string userId FK
    }
    
    PURCHASE_ITEM {
        string id PK
        string purchaseId FK
        string productId FK
        int qty
        decimal cost
        decimal subtotal
    }
    
    SUPPLIER {
        string id PK
        string name
        string phone
    }
    
    EXPENSE {
        string id PK
        string description
        decimal amount
        datetime date
        string categoryId FK
        string userId FK
    }
    
    EXPENSE_CATEGORY {
        string id PK
        string name
    }
    
    RECEIPT_SCAN {
        string id PK
        string imageUrl
        json extractedData
        string status
        string purchaseId FK
        string userId FK
        datetime createdAt
    }
```

### 6.2 Core Entities (Simplified)

| Entity | Purpose | Key Fields |
|--------|---------|------------|
| `USER` | Pemilik & Staff | name, phone, role, pin |
| `PRODUCT` | Master Produk | name, price, cost, stock |
| `CATEGORY` | Kategori | name |
| `SALE` | Transaksi | date, total, paymentMethod |
| `SALE_ITEM` | Item Jual | qty, price, subtotal |
| `PURCHASE` | Pembelian | date, total, supplier |
| `PURCHASE_ITEM` | Item Beli | qty, cost |
| `EXPENSE` | Pengeluaran | amount, category, date |
| `RECEIPT_SCAN` | AI Scan Nota | image, extractedData |

---

## 7. Feature Specifications

### 7.1 Core Features (MVP)

#### ✅ Point of Sale
- Pilih produk dengan cepat (grid/list)
- Cart dengan quantity adjustment
- Catatan untuk item (pedas, tidak pakai bawang, dll)
- Hitung otomatis + kembalian
- Multiple payment (Cash, QRIS, Transfer)
- Cetak struk thermal / kirim WhatsApp

#### ✅ Product Management
- CRUD produk sederhana
- Kategori produk
- Stok tracking
- Alert stok minimum
- Upload foto produk

#### ✅ Inventory
- Stok otomatis berkurang saat jual
- Stok otomatis bertambah saat beli
- History pergerakan stok
- Stock opname sederhana

#### ✅ Reports (Simpel)
- Ringkasan harian (omzet, profit, transaksi)
- Laporan penjualan per periode
- Laporan produk laris
- Laporan stok
- Export ke WhatsApp/PDF

#### ✅ WhatsApp Notifications
- Notifikasi tutup kasir ke owner
- Alert stok habis
- Laporan harian otomatis
- Struk digital ke customer

### 7.2 AI Features (Gemini Flash Multimodal)

#### 🤖 AI Vision: Scan Nota Pembelian
Gemini Flash langsung memahami gambar nota tanpa perlu OCR terpisah:
- Foto nota dari pasar/supplier
- AI langsung extract: toko, tanggal, items, harga, total
- Matching produk ke database
- Auto-create purchase entry
- Update stok otomatis

#### 🤖 AI Vision: Auto-Detect Produk
- Upload foto produk baru
- AI detect nama produk, kategori, warna
- Suggest harga berdasarkan produk serupa

#### 🤖 AI Text: Business Assistant
- Tanya: "Berapa omzet minggu ini?"
- Tanya: "Produk apa yang paling laris?"
- Tanya: "Kapan terakhir beli tepung?"
- Natural language queries dalam Bahasa Indonesia

### 7.3 Kitchen Display (Opsional)

- Tampilan order untuk dapur
- Status: Baru → Dimasak → Selesai
- Sound notification
- Timer per order

---

## 8. Technical Stack

### 8.1 Technology Choices (Budget-Friendly)

**Frontend:**
| Technology | Reason |
|------------|--------|
| React 19 | Familiar, performant |
| TypeScript | Type safety |
| Vite | Fast build |
| PWA | Works like native app |
| Tailwind CSS | Rapid styling |

**Backend:**
| Technology | Reason |
|------------|--------|
| NestJS | Structured, scalable |
| Prisma | Easy ORM |
| PostgreSQL | Reliable, free tier available |
| Redis | Session & cache (optional) |

**AI Service:**
| Service | Model | Cost |
|---------|-------|------|
| Google AI | Gemini 2.0 Flash | ~$0.10/million tokens |

**Notifications:**
| Service | Purpose | Cost |
|---------|---------|------|
| WAHA | WhatsApp API | Self-hosted (free) |

### 8.2 Gemini Flash Multimodal Integration

Gemini Flash adalah **AI Multimodal Native** - langsung memproses teks DAN gambar dalam satu model tanpa perlu OCR terpisah.

```typescript
// src/ai/gemini.service.ts
import { GoogleGenAI } from "@google/genai";

@Injectable()
export class GeminiService {
  private ai: GoogleGenAI;
  
  constructor() {
    this.ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  /**
   * VISION: Scan nota pembelian
   * Gemini langsung "melihat" dan memahami gambar nota
   * tanpa perlu OCR engine terpisah
   */
  async scanReceipt(imageBase64: string) {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{
        parts: [
          { 
            text: `Lihat gambar nota ini dan extract data sebagai JSON:
            {
              "merchant": "nama toko",
              "date": "YYYY-MM-DD",
              "items": [{"name": "nama item", "qty": 1, "price": 10000}],
              "total": 10000
            }
            Pastikan harga dalam Rupiah tanpa titik/koma.` 
          },
          // Multimodal: kirim gambar langsung ke model
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } }
        ]
      }]
    });
    
    return JSON.parse(response.text());
  }

  /**
   * VISION: Auto-detect produk dari foto
   */
  async detectProduct(imageBase64: string) {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{
        parts: [
          { text: `Lihat foto produk ini. Berikan JSON: {"name": "", "category": "", "suggestedPrice": 0}` },
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } }
        ]
      }]
    });
    
    return JSON.parse(response.text());
  }

  /**
   * TEXT: Asisten bisnis natural language
   */
  async askQuestion(question: string, context: string) {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{
        parts: [{ 
          text: `Kamu adalah asisten bisnis untuk warung/toko kecil.
          
Data bisnis: ${context}

Pertanyaan: ${question}

Jawab singkat dan jelas dalam Bahasa Indonesia.` 
        }]
      }]
    });
    
    return response.text();
  }
}
```

---

## 9. Deployment Architecture

### 9.1 Budget-Friendly Deployment

```mermaid
graph TB
    subgraph "Frontend - Vercel"
        F["React PWA<br/>Free Tier"]
    end

    subgraph "Backend - Railway"
        B["NestJS API<br/>$5/month"]
    end

    subgraph "Database - Supabase"
        DB["PostgreSQL<br/>Free Tier (500MB)"]
        Storage["File Storage<br/>Free Tier (1GB)"]
    end

    subgraph "External Services"
        Gemini["Gemini Flash<br/>Pay per use (~$5/mo)"]
        WAHA["WAHA<br/>Self-hosted (free)"]
    end

    F --> B
    B --> DB
    B --> Storage
    B --> Gemini
    B --> WAHA
```

### 9.2 Monthly Cost Estimation

| Service | Plan | Cost (USD) | Cost (IDR) |
|---------|------|------------|------------|
| Vercel | Free | $0 | Rp 0 |
| Railway | Starter | $5 | Rp 80.000 |
| Supabase | Free | $0 | Rp 0 |
| Gemini Flash | Pay-per-use | ~$5 | Rp 80.000 |
| Domain | Optional | ~$1 | Rp 16.000 |
| **TOTAL** | | **~$11** | **~Rp 176.000** |

> 💡 **Total biaya < Rp 200.000/bulan** - sangat terjangkau untuk UMKM!

---

## 10. Security & Compliance

### 10.1 Simple Security Model

**Authentication:**
- Login dengan Phone + PIN (4-6 digit)
- JWT token dengan 7 hari expiry
- No complex OTP untuk UMKM kecil

**Authorization:**
- 3 roles: Owner, Kasir, Kitchen
- Simple permission matrix:

| Action | Owner | Kasir | Kitchen |
|--------|-------|-------|---------|
| Lihat Dashboard | ✅ | ❌ | ❌ |
| Buat Penjualan | ✅ | ✅ | ❌ |
| Lihat Kitchen | ✅ | ❌ | ✅ |
| Edit Produk | ✅ | ❌ | ❌ |
| Lihat Laporan | ✅ | ❌ | ❌ |
| Tutup Kasir | ✅ | ✅ | ❌ |
| Input Pengeluaran | ✅ | ✅ | ❌ |

**Data Security:**
- HTTPS everywhere
- Data encrypted at rest (Supabase)
- Daily automated backups
- GDPR-ready data handling

---

## 11. Product Roadmap

### 11.1 Release Timeline

```mermaid
gantt
    title BluePOS UMKM Roadmap 2026
    dateFormat  YYYY-MM-DD
    section MVP
    Core POS           :done, 2026-01-01, 2026-02-15
    Product Management :done, 2026-02-01, 2026-02-28
    Basic Reports      :done, 2026-02-15, 2026-03-15
    
    section Phase 2
    AI Receipt Scan    :active, 2026-03-01, 2026-04-15
    WhatsApp Notif     :2026-03-15, 2026-04-30
    Kitchen Display    :2026-04-01, 2026-05-15
    
    section Phase 3
    Self-Order QR      :2026-05-01, 2026-06-30
    AI Assistant       :2026-06-01, 2026-07-31
    Mobile App         :2026-07-01, 2026-09-30
```

### 11.2 Feature Priority

| Phase | Feature | Priority | Timeline |
|-------|---------|----------|----------|
| **MVP** | Core POS | ✅ Done | Jan-Feb |
| **MVP** | Product & Inventory | ✅ Done | Feb |
| **MVP** | Basic Reports | ✅ Done | Feb-Mar |
| **Phase 2** | AI Receipt Scan | 🚧 Active | Mar-Apr |
| **Phase 2** | WhatsApp Notifikasi | 📋 Next | Mar-Apr |
| **Phase 2** | Kitchen Display | 📋 Planned | Apr-May |
| **Phase 3** | Self-Order QR | 📋 Planned | May-Jun |
| **Phase 3** | AI Business Assistant | 📋 Planned | Jun-Jul |

---

## 12. Success Metrics

### 12.1 Business Metrics

| Metric | Target Q2 2026 | Target Q4 2026 |
|--------|----------------|----------------|
| Active Users | 100 UMKM | 500 UMKM |
| Daily Transactions | 5,000 | 25,000 |
| Monthly Retention | 80% | 85% |
| AI Scans/month | 2,000 | 10,000 |
| NPS Score | 50+ | 60+ |

### 12.2 Technical Metrics

| Metric | Target |
|--------|--------|
| Page Load Time | < 2 detik |
| API Response | < 300ms |
| Uptime | 99.5% |
| AI Scan Accuracy | > 90% |
| App Size | < 5MB |

### 12.3 User Satisfaction

- **Ease of Use:** 4.5/5.0
- **Time to First Transaction:** < 5 menit
- **Support Resolution:** < 24 jam
- **Feature Requests Implemented:** 50%/quarter

---

## Appendix

### A. Glossary

| Term | Meaning |
|------|---------|
| **UMKM** | Usaha Mikro, Kecil, dan Menengah |
| **POS** | Point of Sale - sistem kasir |
| **SKU** | Stock Keeping Unit - kode produk |
| **HPP** | Harga Pokok Penjualan - modal |
| **QRIS** | QR Code Indonesian Standard |
| **PWA** | Progressive Web App |
| **Multimodal AI** | AI yang bisa memproses teks + gambar sekaligus |
| **Gemini Flash** | Model AI dari Google yang cepat dan multimodal |

### B. API Endpoints (Core)

```
Authentication:
POST /auth/login          - Login dengan phone + PIN
POST /auth/logout         - Logout

Products:
GET    /products          - List produk
POST   /products          - Tambah produk
PUT    /products/:id      - Update produk
DELETE /products/:id      - Hapus produk

Sales:
GET    /sales             - List penjualan
POST   /sales             - Buat transaksi baru
GET    /sales/:id         - Detail transaksi

Purchases:
GET    /purchases         - List pembelian
POST   /purchases         - Input pembelian baru

AI (Gemini Flash Multimodal):
POST   /ai/vision/scan-receipt   - Scan nota dengan AI Vision
POST   /ai/vision/detect-product - Detect produk dari foto
POST   /ai/text/ask              - Tanya ke AI assistant

Reports:
GET    /reports/daily     - Laporan harian
GET    /reports/sales     - Laporan penjualan
GET    /reports/products  - Laporan produk
```

### C. Environment Variables

```bash
# App
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://...@supabase.co:5432/postgres

# AI
GEMINI_API_KEY=your_gemini_api_key

# WhatsApp
WAHA_API_URL=http://localhost:3001
WAHA_SESSION=bluepos

# Storage
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=your_service_role_key
```

---

**Document Version:** 2.0.0  
**Last Updated:** 19 Januari 2026  
**Next Review:** 19 Februari 2026

---

*© 2026 BluePOS - POS untuk UMKM Indonesia*
