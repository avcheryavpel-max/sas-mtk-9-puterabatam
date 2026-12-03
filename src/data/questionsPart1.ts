import { QuizQuestion } from '../types/quiz';

export const questionsPart1: QuizQuestion[] = [
  {
    number: 1,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Persamaan kuadrat.',
    difficulty: 'Mudah',
    stimulusText:
      'Perhatikan keempat persamaan aljabar berikut:\n(i) (x - 2)(x + 3) = 6\n(ii) (x + 4)^2 = x^2 + 10\n(iii) 2x^2 - 18 = 0\n(iv) x(x^2 - 1) = 4',
    questionText:
      'Dari keempat persamaan di atas, yang merupakan persamaan kuadrat satu variabel ditunjukkan oleh nomor ....',
    options: {
      A: '(i) dan (ii)',
      B: '(i) dan (iii)',
      C: '(ii) dan (iv)',
      D: '(iii) dan (iv)',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Persamaan kuadrat satu variabel adalah persamaan polinomial berderajat tepat dua pada satu jenis variabel.',
      B_teoriSingkat:
        'Suatu persamaan disebut persamaan kuadrat apabila setelah disederhanakan dan semua suku dikumpulkan di satu ruas, pangkat tertinggi variabelnya adalah 2 dan koefisien suku berderajat dua tidak sama dengan nol (a \\neq 0).',
      C_rumusUtama: 'ax^2 + bx + c = 0, dengan a \\neq 0 serta a, b, c bilangan real.',
      D_diketahui:
        'Empat persamaan: (i) (x - 2)(x + 3) = 6; (ii) (x + 4)^2 = x^2 + 10; (iii) 2x^2 - 18 = 0; dan (iv) x(x^2 - 1) = 4.',
      E_ditanya: 'Persamaan mana saja yang termasuk persamaan kuadrat satu variabel.',
      F_penyelesaian: [
        'Uji persamaan (i): (x - 2)(x + 3) = 6 \\Rightarrow x^2 + 3x - 2x - 6 = 6 \\Rightarrow x^2 + x - 12 = 0. Pangkat tertinggi x adalah 2 dengan a = 1 \\neq 0. Jadi (i) adalah persamaan kuadrat.',
        'Uji persamaan (ii): (x + 4)^2 = x^2 + 10 \\Rightarrow x^2 + 8x + 16 = x^2 + 10. Kurangkan x^2 pada kedua ruas sehingga diperoleh 8x + 6 = 0. Suku x^2 saling menghilangkan (a = 0), sehingga ini persamaan linear, bukan kuadrat.',
        'Uji persamaan (iii): 2x^2 - 18 = 0 sudah berbentuk ax^2 + bx + c = 0 dengan a = 2 \\neq 0, b = 0, dan c = -18. Jadi (iii) adalah persamaan kuadrat.',
        'Uji persamaan (iv): x(x^2 - 1) = 4 \\Rightarrow x^3 - x - 4 = 0. Pangkat tertinggi variabelnya adalah 3 (persamaan kubik), bukan 2.',
      ],
      G_pemeriksaan:
        'Hanya persamaan (i) dan (iii) yang setelah disederhanakan memiliki suku x^2 tidak nol dan tidak ada pangkat lebih tinggi dari 2.',
      H_kesimpulan: 'Persamaan kuadrat ditunjukkan oleh nomor (i) dan (iii) (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Persamaan (ii) terlihat memiliki x^2, padahal setelah dijabarkan x^2 di ruas kiri dan kanan saling meniadakan.',
        B: 'Benar, karena (i) menjadi x^2 + x - 12 = 0 dan (iii) memiliki a = 2 \\neq 0.',
        C: 'Persamaan (ii) berderajat 1 dan persamaan (iv) berderajat 3.',
        D: 'Persamaan (iv) memiliki suku x^3 sehingga bukan persamaan kuadrat.',
      },
      J_highlightRumus:
        'Syarat mutlak persamaan kuadrat: setelah disederhanakan menjadi ax^2 + bx + c = 0, pangkat tertinggi harus 2 dan a \\neq 0 (nilai b atau c boleh 0).',
    },
  },
  {
    number: 2,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Bentuk umum persamaan kuadrat.',
    difficulty: 'Mudah',
    questionText:
      'Bentuk umum persamaan kuadrat dari 2x(x - 3) = 5 - x adalah ....',
    options: {
      A: '2x^2 - 7x - 5 = 0',
      B: '2x^2 - 5x + 5 = 0',
      C: '2x^2 - 5x - 5 = 0',
      D: '2x^2 - 7x + 5 = 0',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Mengubah persamaan aljabar menjadi bentuk baku persamaan kuadrat dengan sifat distributif dan penyetaraan ruas kanan menjadi nol.',
      B_teoriSingkat:
        'Bentuk umum persamaan kuadrat menuntut seluruh suku berada di satu ruas, tersusun dari pangkat tertinggi ke terendah (x^2, lalu x, lalu konstanta), dan ruas lainnya bernilai 0.',
      C_rumusUtama: 'ax^2 + bx + c = 0',
      D_diketahui: 'Persamaan awal: 2x(x - 3) = 5 - x.',
      E_ditanya: 'Bentuk umum ax^2 + bx + c = 0 dari persamaan tersebut.',
      F_penyelesaian: [
        'Kalikan suku di ruas kiri menggunakan sifat distributif: 2x(x - 3) = 2x^2 - 6x.',
        'Persamaan menjadi: 2x^2 - 6x = 5 - x.',
        'Pindahkan semua suku dari ruas kanan ke ruas kiri (tanda berubah saat berpindah ruas): 2x^2 - 6x + x - 5 = 0.',
        'Gabungkan suku sejenis (-6x + x = -5x): 2x^2 - 5x - 5 = 0.',
      ],
      G_pemeriksaan:
        'Substitusi x = 1 ke soal: 2(1)(1 - 3) = -4 dan 5 - 1 = 4, selisih ruas kiri dan kanan adalah -8. Substitusi x = 1 ke hasil: 2(1)^2 - 5(1) - 5 = 2 - 5 - 5 = -8. Konsisten.',
      H_kesimpulan: 'Bentuk umum persamaan kuadratnya adalah 2x^2 - 5x - 5 = 0 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Terjadi kesalahan saat memindahkan -x dari ruas kanan: seharusnya menjadi +x sehingga -6x + x = -5x, bukan -6x - x = -7x.',
        B: 'Konstanta +5 di ruas kanan lupa diubah tandanya menjadi -5 saat dipindahkan ke ruas kiri.',
        C: 'Benar, setiap suku dipindahkan dan digabungkan sesuai aturan tanda aljabar.',
        D: 'Tanda -x dan +5 keduanya salah saat dipindahkan ke ruas kiri.',
      },
      J_highlightRumus:
        'Ingat prinsip pemindahan ruas: A = B - C setara dengan A - B + C = 0.',
    },
  },
  {
    number: 3,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Bentuk umum persamaan kuadrat.',
    difficulty: 'Sedang',
    questionText:
      'Diketahui bentuk umum dari persamaan (2x - 1)(x + 4) = x^2 + 3x - 2 adalah ax^2 + bx + c = 0 dengan a > 0. Nilai dari a + b + c adalah ....',
    options: {
      A: '-1',
      B: '3',
      C: '7',
      D: '9',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Perkalian dua suku dua (binomial), penyederhanaan menjadi bentuk baku persamaan kuadrat, dan identifikasi koefisien a, b, serta konstanta c.',
      B_teoriSingkat:
        'Pada bentuk ax^2 + bx + c = 0, a adalah koefisien x^2, b adalah koefisien x, dan c adalah konstanta (beserta tanda negatifnya jika ada).',
      C_rumusUtama: '(px + q)(rx + s) = prx^2 + (ps + qr)x + qs',
      D_diketahui: 'Persamaan (2x - 1)(x + 4) = x^2 + 3x - 2 dan syarat a > 0.',
      E_ditanya: 'Nilai dari a + b + c.',
      F_penyelesaian: [
        'Jabarkan ruas kiri: (2x - 1)(x + 4) = 2x(x) + 2x(4) - 1(x) - 1(4) = 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4.',
        'Tuliskan kembali persamaan lengkap: 2x^2 + 7x - 4 = x^2 + 3x - 2.',
        'Pindahkan seluruh suku di ruas kanan ke ruas kiri: (2x^2 - x^2) + (7x - 3x) + (-4 + 2) = 0.',
        'Sederhanakan menjadi: x^2 + 4x - 2 = 0.',
        'Karena koefisien x^2 adalah 1 > 0, diperoleh a = 1, b = 4, dan c = -2.',
        'Hitung nilai a + b + c = 1 + 4 + (-2) = 3.',
      ],
      G_pemeriksaan:
        'Perhatikan bahwa nilai a + b + c sebenarnya sama dengan nilai ruas kiri saat x = 1. Uji x = 1: (2(1) - 1)(1 + 4) - (1^2 + 3(1) - 2) = (1)(5) - (2) = 3. Tepat.',
      H_kesimpulan: 'Nilai dari a + b + c adalah 3 (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Kesalahan tanda konstanta menjadi c = -4 - 2 = -6 sehingga 1 + 4 - 6 = -1.',
        B: 'Benar, diperoleh a = 1, b = 4, c = -2 sehingga jumlahnya 3.',
        C: 'Menghitung a + b - c = 1 + 4 - (-2) = 7 atau salah tanda pada c = +2.',
        D: 'Menjumlahkan 7x + 3x = 10x tanpa membalik tanda saat pindah ruas sehingga b = 10.',
      },
      J_highlightRumus:
        'Nilai a + b + c pada ax^2 + bx + c = 0 selalu sama dengan hasil substitusi x = 1 ke bentuk baku.',
    },
  },
  {
    number: 4,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Penyelesaian persamaan kuadrat.',
    difficulty: 'Mudah',
    questionText:
      'Himpunan penyelesaian dari persamaan kuadrat 3x^2 - 48 = 0 adalah ....',
    options: {
      A: '{4}',
      B: '{-4, 4}',
      C: '{-8, 8}',
      D: '{-16, 16}',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Menentukan himpunan penyelesaian persamaan kuadrat tak lengkap (b = 0) dengan cara mengisolasi x^2 atau memfaktorkan selisih dua kuadrat.',
      B_teoriSingkat:
        'Jika x^2 = k dengan k > 0, maka terdapat dua bilangan real yang memenuhi, yaitu bilangan positif \\sqrt{k} dan bilangan negatif -\\sqrt{k}.',
      C_rumusUtama: 'ax^2 - c = 0 \\Rightarrow x^2 = \\frac{c}{a} \\Rightarrow x = \\pm\\sqrt{\\frac{c}{a}}',
      D_diketahui: 'Persamaan kuadrat 3x^2 - 48 = 0.',
      E_ditanya: 'Himpunan penyelesaian dari persamaan tersebut.',
      F_penyelesaian: [
        'Tambahkan 48 pada kedua ruas: 3x^2 = 48.',
        'Bagi kedua ruas dengan 3: x^2 = \\frac{48}{3} = 16.',
        'Tarik akar kuadrat pada kedua ruas: x = \\pm\\sqrt{16} = \\pm 4.',
        'Artinya penyelesaiannya adalah x = -4 atau x = 4.',
      ],
      G_pemeriksaan:
        'Substitusi x = 4: 3(4)^2 - 48 = 3(16) - 48 = 0. Substitusi x = -4: 3(-4)^2 - 48 = 3(16) - 48 = 0. Keduanya memenuhi.',
      H_kesimpulan: 'Himpunan penyelesaiannya adalah {-4, 4} (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Hanya menuliskan akar positif saja dan melupakan bahwa (-4)^2 juga bernilai 16.',
        B: 'Benar, kedua akar positif dan negatif dicantumkan.',
        C: 'Salah menarik akar kuadrat dengan membagi 16 oleh 2 menjadi 8.',
        D: 'Lupa menarik akar kuadrat setelah membagi 48 dengan 3.',
      },
      J_highlightRumus:
        'Selalu ingat tanda \\pm saat menarik akar: jika x^2 = k (k > 0), maka x = +\\sqrt{k} atau x = -\\sqrt{k}.',
    },
  },
  {
    number: 5,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Pemfaktoran persamaan kuadrat (a = 1).',
    difficulty: 'Mudah',
    questionText:
      'Dengan metode pemfaktoran, akar-akar persamaan kuadrat x^2 - 3x - 28 = 0 adalah ....',
    options: {
      A: 'x = -7 atau x = 4',
      B: 'x = -7 atau x = -4',
      C: 'x = 7 atau x = -4',
      D: 'x = 7 atau x = 4',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Pemfaktoran persamaan kuadrat berbentuk x^2 + bx + c = 0 (koefisien a = 1) menjadi perkalian dua faktor linear (x + p)(x + q) = 0.',
      B_teoriSingkat:
        'Untuk memfaktorkan x^2 + bx + c = 0, cari dua bilangan bulat p dan q sedemikian sehingga hasil kalinya p \\times q = c dan jumlahnya p + q = b.',
      C_rumusUtama: '(x + p)(x + q) = 0 \\text{ dengan } p + q = b \\text{ dan } p \\cdot q = c',
      D_diketahui: 'Persamaan x^2 - 3x - 28 = 0, sehingga a = 1, b = -3, dan c = -28.',
      E_ditanya: 'Akar-akar persamaan kuadrat tersebut.',
      F_penyelesaian: [
        'Cari dua bilangan p dan q yang hasil kalinya -28 dan jumlahnya -3.',
        'Faktor dari 28 adalah (1, 28), (2, 14), dan (4, 7). Karena hasil kali negatif (-28), salah satu bilangan positif dan lainnya negatif. Karena jumlahnya negatif (-3), bilangan yang nilai mutlaknya lebih besar bertanda negatif.',
        'Pilih p = -7 dan q = 4. Cek: (-7) \\times 4 = -28 dan (-7) + 4 = -3.',
        'Tuliskan bentuk faktornya: (x - 7)(x + 4) = 0.',
        'Berdasarkan sifat perkalian nol: x - 7 = 0 \\Rightarrow x = 7, atau x + 4 = 0 \\Rightarrow x = -4.',
      ],
      G_pemeriksaan:
        'Substitusi x = 7: 7^2 - 3(7) - 28 = 49 - 21 - 28 = 0. Substitusi x = -4: (-4)^2 - 3(-4) - 28 = 16 + 12 - 28 = 0.',
      H_kesimpulan: 'Akar-akarnya adalah x = 7 atau x = -4 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Tertukar tanda saat membaca akar dari (x - 7)(x + 4) = 0; tidak mengubah tanda ketika menyamakan faktor dengan nol.',
        B: 'Salah menentukan pasangan tanda faktor; (-7) \\times (-4) menghasilkan +28, bukan -28.',
        C: 'Benar, pemfaktoran dan pembalikan tanda ke bentuk akar dilakukan dengan tepat.',
        D: 'Hasil kali 7 \\times 4 = +28 dan jumlah 7 + 4 = +11, tidak cocok dengan persamaan.',
      },
      J_highlightRumus:
        'Jika (x + p)(x + q) = 0, maka akar-akarnya adalah x = -p dan x = -q (lawan tanda dari konstanta di dalam kurung).',
    },
  },
  {
    number: 6,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Pemfaktoran persamaan kuadrat (a tidak sama dengan 1).',
    difficulty: 'Sedang',
    questionText:
      'Diketahui x_1 dan x_2 adalah akar-akar persamaan kuadrat 2x^2 + 5x - 12 = 0 dengan x_1 > x_2. Nilai dari 2x_1 - x_2 adalah ....',
    options: {
      A: '-1',
      B: '1',
      C: '7',
      D: '11',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Pemfaktoran persamaan kuadrat dengan koefisien a \\neq 1 menggunakan metode pemecahan suku tengah (ac-method) serta operasi aljabar pada akar-akarnya.',
      B_teoriSingkat:
        'Untuk ax^2 + bx + c = 0, cari dua bilangan m dan n dengan m \\cdot n = a \\cdot c dan m + n = b, lalu pecah suku bx menjadi mx + nx dan faktorkan secara berkelompok.',
      C_rumusUtama: 'ax^2 + mx + nx + c = 0 \\text{ dengan } m \\cdot n = ac \\text{ dan } m + n = b',
      D_diketahui: 'Persamaan 2x^2 + 5x - 12 = 0 (a = 2, b = 5, c = -12) dan syarat x_1 > x_2.',
      E_ditanya: 'Nilai dari 2x_1 - x_2.',
      F_penyelesaian: [
        'Hitung a \\cdot c = 2 \\times (-12) = -24.',
        'Cari dua bilangan yang hasil kalinya -24 dan jumlahnya b = 5, yaitu 8 dan -3 (karena 8 \\times (-3) = -24 dan 8 + (-3) = 5).',
        'Pecah suku tengah 5x menjadi 8x - 3x: 2x^2 + 8x - 3x - 12 = 0.',
        'Faktorkan per dua suku: 2x(x + 4) - 3(x + 4) = 0 \\Rightarrow (2x - 3)(x + 4) = 0.',
        'Tentukan akar-akarnya: 2x - 3 = 0 \\Rightarrow x = \\frac{3}{2} atau x + 4 = 0 \\Rightarrow x = -4.',
        'Karena x_1 > x_2, maka x_1 = \\frac{3}{2} dan x_2 = -4.',
        'Hitung 2x_1 - x_2 = 2(\\frac{3}{2}) - (-4) = 3 + 4 = 7.',
      ],
      G_pemeriksaan:
        'Cek x_1 + x_2 = \\frac{3}{2} + (-4) = -\\frac{5}{2} = -\\frac{b}{a} dan x_1 \\cdot x_2 = \\frac{3}{2}(-4) = -6 = \\frac{c}{a}. Benar.',
      H_kesimpulan: 'Nilai dari 2x_1 - x_2 adalah 7 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Terjadi kesalahan operasi tanda negatif: menghitung 3 - 4 = -1 alih-alih 3 - (-4).',
        B: 'Salah tanda pada pemfaktoran menjadi (2x + 3)(x - 4) = 0 dan salah operasi tanda.',
        C: 'Benar, kedua akar ditemukan tepat dan substitusi menghormati tanda negatif x_2.',
        D: 'Lupa membagi bilangan 8 dan -3 dengan a = 2 sehingga menganggap akarnya 4 dan -3, lalu 2(4) - (-3) = 11.',
      },
      J_highlightRumus:
        'Hati-hati dengan pengurangan bilangan negatif: p - (-q) = p + q.',
    },
  },
  {
    number: 7,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Penyelesaian persamaan kuadrat.',
    difficulty: 'Sedang',
    questionText:
      'Diketahui x = 4 merupakan salah satu penyelesaian dari persamaan kuadrat x^2 + px - 24 = 0. Jika x_2 adalah penyelesaian lainnya, nilai dari p - x_2 adalah ....',
    options: {
      A: '-8',
      B: '-4',
      C: '4',
      D: '8',
    },
    correctOption: 'D',
    explanation: {
      A_konsepDasar:
        'Konsep akar/penyelesaian persamaan kuadrat: setiap akar yang disubstitusikan ke dalam persamaan harus membuat ruas kiri bernilai sama dengan ruas kanan (0).',
      B_teoriSingkat:
        'Jika x = k adalah penyelesaian persamaan kuadrat, substitusi x = k menghasilkan persamaan linear untuk menentukan parameter yang belum diketahui.',
      C_rumusUtama: 'x_1^2 + p x_1 - 24 = 0 \\text{ dan } (x - x_1)(x - x_2) = 0',
      D_diketahui: 'Persamaan x^2 + px - 24 = 0 dengan salah satu akar x_1 = 4.',
      E_ditanya: 'Nilai dari p - x_2.',
      F_penyelesaian: [
        'Substitusikan x = 4 ke dalam persamaan: (4)^2 + p(4) - 24 = 0.',
        'Sederhanakan: 16 + 4p - 24 = 0 \\Rightarrow 4p - 8 = 0 \\Rightarrow 4p = 8 \\Rightarrow p = 2.',
        'Substitusikan p = 2 ke persamaan semula: x^2 + 2x - 24 = 0.',
        'Faktorkan persamaan tersebut: (x + 6)(x - 4) = 0.',
        'Diperoleh akar lainnya adalah x_2 = -6.',
        'Hitung nilai p - x_2 = 2 - (-6) = 2 + 6 = 8.',
      ],
      G_pemeriksaan:
        'Periksa dengan hasil kali akar: x_1 \\cdot x_2 = 4 \\times (-6) = -24, sesuai dengan c = -24. Jumlah akar: 4 + (-6) = -2 = -p, sehingga p = 2. Tepat.',
      H_kesimpulan: 'Nilai dari p - x_2 adalah 8 (Opsi D).',
      I_mengapaOpsiLainSalah: {
        A: 'Salah menentukan nilai p menjadi -2 dan salah arah pengurangan.',
        B: 'Menghitung p + x_2 = 2 + (-6) = -4, bukan p - x_2.',
        C: 'Menganggap x_2 = -2 atau menghitung 2 - (-2).',
        D: 'Benar, p = 2 dan x_2 = -6 sehingga 2 - (-6) = 8.',
      },
      J_highlightRumus:
        'Cara cepat mencari akar kedua jika diketahui x^2 + bx + c = 0: gunakan x_1 \\cdot x_2 = c.',
    },
  },
  {
    number: 8,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Menentukan persamaan kuadrat.',
    difficulty: 'Sedang',
    questionText:
      'Persamaan kuadrat yang memiliki akar-akar -3 dan \\frac{2}{5} adalah ....',
    options: {
      A: '5x^2 - 13x - 6 = 0',
      B: '5x^2 + 13x - 6 = 0',
      C: '5x^2 + 13x + 6 = 0',
      D: '5x^2 - 17x + 6 = 0',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Menyusun kembali persamaan kuadrat baru apabila kedua akar-akarnya (x_1 dan x_2) sudah diketahui.',
      B_teoriSingkat:
        'Persamaan kuadrat dengan akar-akar x_1 dan x_2 dapat dibentuk menggunakan faktorisasi terbalik (x - x_1)(x - x_2) = 0 atau rumus jumlah dan hasil kali akar.',
      C_rumusUtama: '(x - x_1)(x - x_2) = 0 \\quad \\text{atau} \\quad x^2 - (x_1 + x_2)x + (x_1 \\cdot x_2) = 0',
      D_diketahui: 'Akar-akar persamaan kuadrat adalah x_1 = -3 dan x_2 = \\frac{2}{5}.',
      E_ditanya: 'Persamaan kuadrat dengan koefisien bilangan bulat.',
      F_penyelesaian: [
        'Susun faktor: (x - (-3))(x - \\frac{2}{5}) = 0 \\Rightarrow (x + 3)(x - \\frac{2}{5}) = 0.',
        'Agar tidak ada pecahan, kalikan kedua ruas dengan 5 pada faktor kedua: (x + 3)(5x - 2) = 0.',
        'Jabarkan perkalian dua suku tersebut: x(5x) + x(-2) + 3(5x) + 3(-2) = 0.',
        'Diperoleh: 5x^2 - 2x + 15x - 6 = 0.',
        'Sederhanakan suku sejenis: 5x^2 + 13x - 6 = 0.',
      ],
      G_pemeriksaan:
        'Uji x = -3: 5(-3)^2 + 13(-3) - 6 = 45 - 39 - 6 = 0. Uji x = \\frac{2}{5}: 5(\\frac{4}{25}) + 13(\\frac{2}{5}) - 6 = \\frac{4}{5} + \\frac{26}{5} - 6 = \\frac{30}{5} - 6 = 0. Cocok.',
      H_kesimpulan: 'Persamaan kuadratnya adalah 5x^2 + 13x - 6 = 0 (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Salah tanda pada penjumlahan -2x + 15x sehingga tertulis -13x.',
        B: 'Benar, hasil penjabaran (x + 3)(5x - 2) = 0 tepat.',
        C: 'Salah tanda pada perkalian konstanta (+3)(-2) menjadi +6.',
        D: 'Salah mengurangkan 15x - (-2x) atau salah menyusun faktor menjadi (x - 3)(5x - 2) = 0.',
      },
      J_highlightRumus:
        'Jika salah satu akar berbentuk pecahan \\frac{m}{n}, gunakan faktor (nx - m) agar langsung menghasilkan koefisien bulat.',
    },
  },
  {
    number: 9,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Jenis penyelesaian persamaan kuadrat.',
    difficulty: 'Sedang',
    stimulusText:
      'Perhatikan keempat persamaan kuadrat berikut:\n(1) x^2 - 6x + 5 = 0\n(2) 2x^2 + 3x + 5 = 0\n(3) x^2 - 8x + 16 = 0\n(4) 2x^2 - 7x + 3 = 0',
    questionText:
      'Persamaan kuadrat yang memiliki dua akar real yang berbeda ditunjukkan oleh nomor ....',
    options: {
      A: '(1) dan (2)',
      B: '(1) dan (3)',
      C: '(1) dan (4)',
      D: '(2) dan (4)',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Menentukan sifat atau jenis akar persamaan kuadrat tanpa harus mencari akarnya terlebih dahulu menggunakan nilai diskriminan (D).',
      B_teoriSingkat:
        'Jenis akar ditentukan oleh tanda diskriminan D = b^2 - 4ac: jika D > 0 memiliki dua akar real berbeda; jika D = 0 memiliki dua akar real sama (kembar); jika D < 0 tidak memiliki akar real.',
      C_rumusUtama: 'D = b^2 - 4ac',
      D_diketahui:
        'Empat persamaan: (1) x^2 - 6x + 5 = 0; (2) 2x^2 + 3x + 5 = 0; (3) x^2 - 8x + 16 = 0; dan (4) 2x^2 - 7x + 3 = 0.',
      E_ditanya: 'Persamaan yang memiliki dua akar real berbeda (D > 0).',
      F_penyelesaian: [
        'Persamaan (1): a = 1, b = -6, c = 5. Hitung D_1 = (-6)^2 - 4(1)(5) = 36 - 20 = 16. Karena D_1 > 0, (1) memiliki dua akar real berbeda.',
        'Persamaan (2): a = 2, b = 3, c = 5. Hitung D_2 = 3^2 - 4(2)(5) = 9 - 40 = -31. Karena D_2 < 0, (2) tidak memiliki akar real.',
        'Persamaan (3): a = 1, b = -8, c = 16. Hitung D_3 = (-8)^2 - 4(1)(16) = 64 - 64 = 0. Karena D_3 = 0, (3) memiliki dua akar real yang sama (kembar).',
        'Persamaan (4): a = 2, b = -7, c = 3. Hitung D_4 = (-7)^2 - 4(2)(3) = 49 - 24 = 25. Karena D_4 > 0, (4) memiliki dua akar real berbeda.',
      ],
      G_pemeriksaan:
        'Pembuktian dengan pemfaktoran: (1) (x - 5)(x - 1) = 0 akarnya 5 dan 1 (berbeda). (4) (2x - 1)(x - 3) = 0 akarnya \\frac{1}{2} dan 3 (berbeda). (3) (x - 4)^2 = 0 akarnya kembar 4.',
      H_kesimpulan: 'Persamaan yang memiliki dua akar real berbeda adalah (1) dan (4) (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Persamaan (2) bernilai D < 0 sehingga tidak mempunyai akar real.',
        B: 'Persamaan (3) memiliki D = 0 yang berarti kedua akarnya kembar, bukan berbeda.',
        C: 'Benar, baik persamaan (1) maupun (4) memenuhi syarat D > 0.',
        D: 'Persamaan (2) tidak mempunyai akar real.',
      },
      J_highlightRumus:
        'D > 0 \\Rightarrow 2 akar real berbeda;  D = 0 \\Rightarrow 2 akar real kembar;  D < 0 \\Rightarrow tidak ada akar real.',
    },
  },
  {
    number: 10,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Jumlah akar-akar persamaan kuadrat.',
    difficulty: 'Mudah',
    questionText:
      'Jumlah akar-akar dari persamaan kuadrat 2x^2 - 10x + 7 = 0 adalah ....',
    options: {
      A: '-5',
      B: '-\\frac{7}{2}',
      C: '\\frac{7}{2}',
      D: '5',
    },
    correctOption: 'D',
    explanation: {
      A_konsepDasar:
        'Hubungan koefisien persamaan kuadrat dengan jumlah akar-akarnya (Teorema Vieta).',
      B_teoriSingkat:
        'Meskipun persamaan kuadrat memiliki akar irasional (tidak mudah difaktorkan), jumlah kedua akarnya x_1 + x_2 dapat dihitung langsung dari rasio koefisien -b terhadap a.',
      C_rumusUtama: 'x_1 + x_2 = -\\frac{b}{a}',
      D_diketahui: 'Persamaan 2x^2 - 10x + 7 = 0, sehingga a = 2, b = -10, dan c = 7.',
      E_ditanya: 'Nilai x_1 + x_2.',
      F_penyelesaian: [
        'Identifikasi koefisien: a = 2 dan b = -10.',
        'Pastikan persamaan memiliki akar real: D = (-10)^2 - 4(2)(7) = 100 - 56 = 44 > 0 (akar real ada).',
        'Substitusikan ke rumus jumlah akar: x_1 + x_2 = -\\frac{(-10)}{2}.',
        'Sederhanakan tanda negatif ganda: -(-10) = 10, sehingga x_1 + x_2 = \\frac{10}{2} = 5.',
      ],
      G_pemeriksaan:
        'Dengan rumus abc, akar-akarnya adalah \\frac{10 \\pm \\sqrt{44}}{4}. Jika dijumlahkan: \\frac{10 + \\sqrt{44} + 10 - \\sqrt{44}}{4} = \\frac{20}{4} = 5. Tepat.',
      H_kesimpulan: 'Jumlah akar-akar persamaan kuadrat tersebut adalah 5 (Opsi D).',
      I_mengapaOpsiLainSalah: {
        A: 'Lupa tanda negatif pada rumus -\\frac{b}{a}, sehingga langsung menghitung \\frac{-10}{2} = -5.',
        B: 'Menggunakan rumus hasil kali -\\frac{c}{a}.',
        C: 'Menghitung hasil kali akar \\frac{c}{a} = \\frac{7}{2}, bukan jumlah akar.',
        D: 'Benar, -\\frac{-10}{2} = 5.',
      },
      J_highlightRumus:
        'Untuk ax^2 + bx + c = 0:  x_1 + x_2 = -\\frac{b}{a}  dan  x_1 \\cdot x_2 = \\frac{c}{a}.',
    },
  },
  {
    number: 11,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Hasil kali akar-akar persamaan kuadrat.',
    difficulty: 'Sulit',
    questionText:
      'Persamaan kuadrat 2x^2 + (m + 1)x - (m + 5) = 0 memiliki hasil kali akar-akar sama dengan -4. Jika jumlah akar-akarnya adalah p, nilai dari 2m + p adalah ....',
    options: {
      A: '-2',
      B: '2',
      C: '4',
      D: '8',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Penerapan kombinasi rumus hasil kali akar dan jumlah akar untuk menentukan parameter yang belum diketahui pada persamaan kuadrat.',
      B_teoriSingkat:
        'Pada bentuk ax^2 + bx + c = 0, hasil kali akar x_1 \\cdot x_2 = \\frac{c}{a} dan jumlah akar x_1 + x_2 = -\\frac{b}{a}. Perhatikan bahwa tanda minus di depan suku konstanta menjadi bagian dari c.',
      C_rumusUtama: 'x_1 \\cdot x_2 = \\frac{c}{a} \\quad \\text{dan} \\quad x_1 + x_2 = -\\frac{b}{a}',
      D_diketahui:
        'Persamaan 2x^2 + (m + 1)x - (m + 5) = 0 dengan a = 2, b = m + 1, c = -(m + 5), serta x_1 \\cdot x_2 = -4 dan x_1 + x_2 = p.',
      E_ditanya: 'Nilai dari 2m + p.',
      F_penyelesaian: [
        'Gunakan rumus hasil kali akar: x_1 \\cdot x_2 = \\frac{c}{a} = -4.',
        'Substitusikan nilai c dan a: \\frac{-(m + 5)}{2} = -4.',
        'Kalikan kedua ruas dengan 2: -(m + 5) = -8 \\Rightarrow m + 5 = 8 \\Rightarrow m = 3.',
        'Substitusikan m = 3 ke koefisien b: b = 3 + 1 = 4.',
        'Hitung nilai p (jumlah akar-akar): p = -\\frac{b}{a} = -\\frac{4}{2} = -2.',
        'Hitung nilai akhir 2m + p = 2(3) + (-2) = 6 - 2 = 4.',
      ],
      G_pemeriksaan:
        'Dengan m = 3, persamaan menjadi 2x^2 + 4x - 8 = 0. Diskriminan D = 4^2 - 4(2)(-8) = 16 + 64 = 80 > 0 (akar real ada). Hasil kali = \\frac{-8}{2} = -4, jumlah = -\\frac{4}{2} = -2. Benar.',
      H_kesimpulan: 'Nilai dari 2m + p adalah 4 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Terjadi kesalahan dengan menganggap nilai m dan p tertukar atau menghitung 2(3) - 8.',
        B: 'Lupa membagi b = 4 dengan a = 2 saat mencari p, sehingga mengira p = -4 dan 2(3) - 4 = 2.',
        C: 'Benar, m = 3 dan p = -2 menghasilkan 2(3) + (-2) = 4.',
        D: 'Lupa tanda negatif pada rumus jumlah akar sehingga p = +2 dan 2(3) + 2 = 8.',
      },
      J_highlightRumus:
        'Perhatikan tanda kurung pada c: pada ax^2 + bx - (m + 5) = 0, nilai c adalah -(m + 5) = -m - 5.',
    },
  },
  {
    number: 12,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Jumlah akar-akar persamaan kuadrat.',
    difficulty: 'Sulit',
    questionText:
      'Diketahui x_1 dan x_2 adalah akar-akar persamaan kuadrat x^2 - 6x + 3 = 0. Nilai dari (\\frac{1}{x_1} + \\frac{1}{x_2}) + (x_1^2 + x_2^2) adalah ....',
    options: {
      A: '28',
      B: '30',
      C: '32',
      D: '38',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Bentuk simetri akar-akar persamaan kuadrat yang dinyatakan kembali dalam kombinasi x_1 + x_2 dan x_1 \\cdot x_2.',
      B_teoriSingkat:
        'Tanpa mencari masing-masing akar yang berbentuk irasional, ekspresi simetri dapat disederhanakan menggunakan identitas aljabar dan Teorema Vieta.',
      C_rumusUtama:
        '\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} \\quad \\text{dan} \\quad x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2',
      D_diketahui: 'Persamaan x^2 - 6x + 3 = 0 (a = 1, b = -6, c = 3).',
      E_ditanya: 'Nilai dari (\\frac{1}{x_1} + \\frac{1}{x_2}) + (x_1^2 + x_2^2).',
      F_penyelesaian: [
        'Tentukan jumlah dan hasil kali akar terlebih dahulu: x_1 + x_2 = -\\frac{-6}{1} = 6 dan x_1 \\cdot x_2 = \\frac{3}{1} = 3.',
        'Hitung bagian pertama: \\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{6}{3} = 2.',
        'Hitung bagian kedua menggunakan identitas kuadrat jumlah: x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 6^2 - 2(3) = 36 - 6 = 30.',
        'Jumlahkan kedua hasil tersebut: 2 + 30 = 32.',
      ],
      G_pemeriksaan:
        'Akar sebenarnya adalah 3 \\pm \\sqrt{6}. Cek jumlah kuadrat: (3 + \\sqrt{6})^2 + (3 - \\sqrt{6})^2 = (15 + 6\\sqrt{6}) + (15 - 6\\sqrt{6}) = 30. Cek jumlah kebalikan: \\frac{1}{3+\\sqrt{6}} + \\frac{1}{3-\\sqrt{6}} = \\frac{6}{9-6} = 2. Total = 32. Tepat.',
      H_kesimpulan: 'Nilai ekspresi tersebut adalah 32 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Salah tanda pada x_1 + x_2 = -6 sehingga pecahan bernilai -2 dan hasil akhir -2 + 30 = 28.',
        B: 'Hanya menghitung x_1^2 + x_2^2 = 30 dan melupakan suku \\frac{1}{x_1} + \\frac{1}{x_2}.',
        C: 'Benar, kedua bagian dihitung dengan identitas yang tepat dan dijumlahkan menjadi 32.',
        D: 'Miskonsepsi umum: mengira x_1^2 + x_2^2 = (x_1 + x_2)^2 = 36, sehingga 2 + 36 = 38.',
      },
      J_highlightRumus:
        'Jangan pernah menyamakan x_1^2 + x_2^2 dengan (x_1 + x_2)^2! Selalu kurangi dengan 2x_1 x_2.',
    },
  },
  {
    number: 13,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Bentuk kuadrat sempurna persamaan kuadrat.',
    difficulty: 'Sedang',
    questionText:
      'Bentuk kuadrat sempurna dari persamaan kuadrat x^2 - 8x + 7 = 0 adalah ....',
    options: {
      A: '(x - 4)^2 = 9',
      B: '(x - 4)^2 = 23',
      C: '(x + 4)^2 = 9',
      D: '(x - 8)^2 = 57',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Melengkapkan kuadrat sempurna untuk mengubah ax^2 + bx + c = 0 menjadi bentuk (x + p)^2 = q.',
      B_teoriSingkat:
        'Jika koefisien x^2 adalah 1, pindahkan konstanta ke ruas kanan lalu tambahkan kedua ruas dengan kuadrat dari setengah koefisien x, yaitu (\\frac{b}{2})^2.',
      C_rumusUtama: 'x^2 + bx + (\\frac{b}{2})^2 = (x + \\frac{b}{2})^2',
      D_diketahui: 'Persamaan x^2 - 8x + 7 = 0.',
      E_ditanya: 'Bentuk kuadrat sempurna (x + p)^2 = q.',
      F_penyelesaian: [
        'Pindahkan konstanta +7 ke ruas kanan: x^2 - 8x = -7.',
        'Tentukan setengah dari koefisien x: \\frac{-8}{2} = -4, lalu kuadratkan: (-4)^2 = 16.',
        'Tambahkan 16 pada kedua ruas agar kesamaan terjaga: x^2 - 8x + 16 = -7 + 16.',
        'Ubah ruas kiri menjadi bentuk kuadrat sempurna dan hitung ruas kanan: (x - 4)^2 = 9.',
      ],
      G_pemeriksaan:
        'Jabarkan kembali (x - 4)^2 = 9 \\Rightarrow x^2 - 8x + 16 = 9 \\Rightarrow x^2 - 8x + 7 = 0. Akar-akarnya x - 4 = \\pm 3 \\Rightarrow x = 7 atau x = 1, cocok dengan (x - 7)(x - 1) = 0.',
      H_kesimpulan: 'Bentuk kuadrat sempurnanya adalah (x - 4)^2 = 9 (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, pindahkan konstanta lalu tambahkan 16 ke kedua ruas.',
        B: 'Lupa mengubah tanda +7 menjadi -7 saat dipindahkan ke ruas kanan sehingga menghitung 7 + 16 = 23.',
        C: 'Salah menentukan tanda di dalam kurung menjadi +4 alih-alih -4.',
        D: 'Lupa membagi koefisien b = -8 dengan 2 sebelum dikuadratkan.',
      },
      J_highlightRumus:
        'Langkah melengkapkan kuadrat sempurna: (1) Buat a = 1, (2) Pindahkan c ke ruas kanan, (3) Tambahkan (\\frac{b}{2})^2 di kedua ruas.',
    },
  },
  {
    number: 14,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Nilai diskriminan persamaan kuadrat.',
    difficulty: 'Sulit',
    questionText:
      'Diketahui persamaan kuadrat x^2 + (m - 2)x + 9 = 0 memiliki dua akar real yang kembar (sama) dengan nilai m > 0. Nilai diskriminan dari persamaan kuadrat x^2 - mx + 6 = 0 adalah ....',
    options: {
      A: '-8',
      B: '12',
      C: '40',
      D: '88',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Penerapan kondisi diskriminan nol (akar kembar) untuk mencari nilai parameter, lalu menghitung diskriminan persamaan kuadrat kedua.',
      B_teoriSingkat:
        'Syarat suatu persamaan kuadrat memiliki dua akar real yang sama (kembar) adalah nilai diskriminannya tepat sama dengan nol (D = 0).',
      C_rumusUtama: 'D = b^2 - 4ac',
      D_diketahui:
        'Persamaan (1): x^2 + (m - 2)x + 9 = 0 berakar kembar (D_1 = 0) dan m > 0. Persamaan (2): x^2 - mx + 6 = 0.',
      E_ditanya: 'Nilai diskriminan D_2 dari persamaan kuadrat kedua.',
      F_penyelesaian: [
        'Pada persamaan (1): a_1 = 1, b_1 = m - 2, dan c_1 = 9.',
        'Karena memiliki dua akar kembar, maka D_1 = 0: (m - 2)^2 - 4(1)(9) = 0.',
        'Sederhanakan: (m - 2)^2 - 36 = 0 \\Rightarrow (m - 2)^2 = 36.',
        'Tarik akar: m - 2 = \\pm 6, sehingga m = 2 + 6 = 8 atau m = 2 - 6 = -4.',
        'Karena disyaratkan m > 0, maka nilai yang memenuhi adalah m = 8.',
        'Substitusikan m = 8 ke persamaan (2): x^2 - 8x + 6 = 0 (a_2 = 1, b_2 = -8, c_2 = 6).',
        'Hitung D_2 = (-8)^2 - 4(1)(6) = 64 - 24 = 40.',
      ],
      G_pemeriksaan:
        'Uji m = 8 pada persamaan (1): x^2 + 6x + 9 = 0 \\Rightarrow (x + 3)^2 = 0, memang berakar kembar x = -3. Nilai D_2 = 64 - 24 = 40. Tepat.',
      H_kesimpulan: 'Nilai diskriminan persamaan kedua adalah 40 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Menggunakan nilai m = -4 yang melanggar syarat m > 0, sehingga memperoleh (-4)^2 - 24 = -8.',
        B: 'Mengira m - 2 = 4 atau salah mendapat m = 6 sehingga 6^2 - 24 = 12.',
        C: 'Benar, m = 8 memenuhi D_1 = 0 dan m > 0, menghasilkan D_2 = 40.',
        D: 'Salah tanda saat menghitung -4ac menjadi +4ac: 64 + 24 = 88.',
      },
      J_highlightRumus:
        'Akar kembar / menyinggung sumbu X \\Leftrightarrow D = b^2 - 4ac = 0.',
    },
  },
  {
    number: 15,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Penerapan persamaan kuadrat.',
    difficulty: 'Sedang',
    diagram: {
      type: 'garden_rect',
      title: 'Ilustrasi Ukuran Taman Persegi Panjang',
      lengthLabel: '(x + 5) m',
      widthLabel: '(x - 1) m',
      areaLabel: 'Luas = 72 m²',
    },
    questionText:
      'Sebuah taman sekolah berbentuk persegi panjang memiliki panjang (x + 5) meter dan lebar (x - 1) meter seperti pada gambar. Jika luas taman tersebut 72 m^2, keliling taman tersebut adalah ....',
    options: {
      A: '18 meter',
      B: '28 meter',
      C: '36 meter',
      D: '42 meter',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Pemodelan masalah kontekstual luas bangun datar menjadi persamaan kuadrat, penentuan penyelesaian yang memenuhi syarat ukuran geometri (bernilai positif), dan perhitungan keliling.',
      B_teoriSingkat:
        'Luas persegi panjang adalah p \\times l dan kelilingnya adalah 2(p + l). Dalam konteks ukuran panjang, nilai x harus membuat panjang dan lebar bernilai positif.',
      C_rumusUtama: 'L = p \\times l \\quad \\text{dan} \\quad K = 2(p + l)',
      D_diketahui: 'p = (x + 5) m, l = (x - 1) m, dan L = 72 m^2.',
      E_ditanya: 'Keliling taman (K) dalam satuan meter.',
      F_penyelesaian: [
        'Bentuk persamaan dari luas: (x + 5)(x - 1) = 72.',
        'Jabarkan ruas kiri: x^2 + 4x - 5 = 72.',
        'Pindahkan 72 ke ruas kiri: x^2 + 4x - 77 = 0.',
        'Faktorkan persamaan: cari dua bilangan dengan hasil kali -77 dan jumlah +4, yaitu +11 dan -7. Jadi (x + 11)(x - 7) = 0.',
        'Diperoleh x = -11 atau x = 7. Karena lebar (x - 1) harus positif, pilih x = 7.',
        'Hitung ukuran sebenarnya: p = 7 + 5 = 12 m dan l = 7 - 1 = 6 m.',
        'Hitung keliling taman: K = 2(12 + 6) = 2(18) = 36 meter.',
      ],
      G_pemeriksaan:
        'Cek luas: 12 \\times 6 = 72 m^2. Nilai x = -11 menghasilkan panjang -6 m yang tidak mungkin dalam ukuran nyata.',
      H_kesimpulan: 'Keliling taman tersebut adalah 36 meter (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Hanya menjumlahkan p + l = 12 + 6 = 18 tanpa dikali 2.',
        B: 'Kesalahan memperoleh nilai x = 5 sehingga ukuran menjadi 10 m dan 4 m.',
        C: 'Benar, x = 7 memberikan p = 12 m, l = 6 m, dan keliling 36 meter.',
        D: 'Kesalahan penjumlahan atau pemfaktoran x = 8,5.',
      },
      J_highlightRumus:
        'Selalu periksa kelayakan akar pada soal cerita geometri: panjang dan lebar wajib lebih besar dari 0.',
    },
  },
  {
    number: 16,
    topicId: 'persamaan_kuadrat',
    topicTitle: 'Persamaan Kuadrat',
    indicator: 'Penerapan persamaan kuadrat.',
    difficulty: 'Sulit',
    diagram: {
      type: 'parabola',
      title: 'Grafik Lintasan Ketinggian Bola h(t) = 20t - 5t²',
      caption: 'Sumbu mendatar t menyatakan waktu (detik) dan sumbu tegak h menyatakan tinggi (meter).',
      a: -5,
      b: 20,
      c: 0,
      xMin: 0,
      xMax: 4,
      yMin: 0,
      yMax: 24,
      highlightPoints: [
        { x: 0, y: 0, label: 'Awal (0, 0)' },
        { x: 2, y: 20, label: 'Puncak (2, 20)' },
        { x: 4, y: 0, label: 'Jatuh (4, 0)' },
      ],
      xLabel: 't (detik)',
      yLabel: 'h (meter)',
    },
    questionText:
      'Sebuah bola dilemparkan vertikal ke atas dari permukaan tanah. Ketinggian bola h (dalam meter) setelah t detik dirumuskan oleh h(t) = 20t - 5t^2. Bola tersebut berada pada ketinggian minimal 15 meter di atas tanah selama ....',
    options: {
      A: '1 detik',
      B: '2 detik',
      C: '3 detik',
      D: '4 detik',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Interpretasi grafik fungsi/persamaan kuadrat dalam gerak vertikal ke atas untuk menentukan selang waktu ketika tinggi benda mencapai batas tertentu.',
      B_teoriSingkat:
        'Karena koefisien t^2 bernilai negatif (-5), lintasan ketinggian membentuk parabola terbuka ke bawah. Benda mencapai ketinggian 15 meter dua kali: saat bergerak naik (t_1) dan saat bergerak turun (t_2). Lama waktu di atas atau tepat 15 meter adalah selisih t_2 - t_1.',
      C_rumusUtama: 'h(t) = 20t - 5t^2 = 15 \\quad \\text{dan} \\quad \\Delta t = t_2 - t_1',
      D_diketahui: 'Rumus tinggi h(t) = 20t - 5t^2 dan batas ketinggian minimal h = 15 meter.',
      E_ditanya: 'Lama waktu bola berada pada ketinggian minimal 15 meter.',
      F_penyelesaian: [
        'Substitusikan h(t) = 15 ke dalam persamaan: 20t - 5t^2 = 15.',
        'Ubah menjadi bentuk umum persamaan kuadrat dengan memindahkan semua suku: 5t^2 - 20t + 15 = 0.',
        'Sederhanakan dengan membagi kedua ruas oleh 5: t^2 - 4t + 3 = 0.',
        'Faktorkan persamaan: (t - 1)(t - 3) = 0.',
        'Diperoleh t_1 = 1 detik (saat naik melewati 15 m) dan t_2 = 3 detik (saat turun melewati 15 m).',
        'Selama t antara 1 detik hingga 3 detik, ketinggian bola selalu \\ge 15 meter (mencapai puncak 20 m pada t = 2).',
        'Hitung selang waktu: \\Delta t = 3 - 1 = 2 detik.',
      ],
      G_pemeriksaan:
        'Uji t = 1: h(1) = 20(1) - 5(1)^2 = 15 m. Uji t = 2: h(2) = 40 - 20 = 20 m \\ge 15 m. Uji t = 3: h(3) = 60 - 45 = 15 m. Pada t = 0,5 dan t = 3,5 tingginya kurang dari 15 m. Tepat.',
      H_kesimpulan: 'Bola berada pada ketinggian minimal 15 meter selama 2 detik (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Hanya menjawab waktu pertama saat bola mencapai tinggi 15 meter (t_1 = 1 detik), bukan durasinya.',
        B: 'Benar, durasi dari t = 1 detik sampai t = 3 detik adalah 2 detik.',
        C: 'Menjawab waktu ketika bola turun melewati 15 meter (t_2 = 3 detik) tanpa mengurangkan t_1.',
        D: 'Merupakan total waktu bola di udara sejak dilempar hingga menyentuh tanah kembali.',
      },
      J_highlightRumus:
        'Selang waktu suatu benda berada di atas ketinggian tertentu adalah t_{turun} - t_{naik} = t_2 - t_1.',
    },
  },
];
