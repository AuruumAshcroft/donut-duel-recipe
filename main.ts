// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. No input, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Donat Empuk 1 Kg Tepung Protein Tinggi

Bahan: tepung protein tinggi 1000 g, ragi instan 10 g, gula 100 g, garam 15 g, telur 2 butir besar (100 g), susu hangat 420 ml, mentega 80 g.

1. Campur tepung, ragi, gula, garam. Tuang susu dan telur, uleni 10 menit hingga kalis.
2. Masukkan mentega, uleni 10 menit lagi hingga elastis. Istirahatkan 15 menit.
3. Proofing pertama 60-90 menit di tempat hangat hingga 2 kali lipat.
4. Kempiskan, gilas 1 cm, cetak. Proofing kedua 30-45 menit; tes tekan: bekasnya kembali perlahan.
5. Goreng 175-180°C, 60-90 detik per sisi hingga cokelat keemasan. Tiriskan di rak kawat, bukan di atas tisu supaya tidak lembek.

Topping: (1) Glaze gula: gula halus 150 g + susu 3 sdm, celup donat hangat. (2) Cokelat meses: lelehkan cokelat 150 g, oles, taburi meses.

Tips: (1) Minyak di bawah 175°C bikin donat berminyak. (2) Jangan over-proofing, donat bisa kempis. (3) Istirahat 15 menit setelah uleni supaya gluten rileks.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${[...recipe].length} characters)`);
