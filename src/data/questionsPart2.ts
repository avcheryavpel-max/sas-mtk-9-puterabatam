import { QuizQuestion } from '../types/quiz';

export const questionsPart2: QuizQuestion[] = [
  {
    number: 17,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Ciri-ciri balok.',
    difficulty: 'Mudah',
    diagram: {
      type: 'balok',
      title: 'Model Bangun Ruang Balok ABCD.EFGH',
      pLabel: 'p',
      lLabel: 'l',
      tLabel: 't',
      vertexLabels: true,
    },
    questionText:
      'Perhatikan gambar balok ABCD.EFGH di atas. Pernyataan mengenai sifat-sifat balok berikut ini yang TIDAK tepat adalah ....',
    options: {
      A: 'Memiliki 6 sisi dengan setiap pasang sisi yang berhadapan sejajar dan kongruen.',
      B: 'Memiliki 12 rusuk yang terbagi ke dalam 3 kelompok rusuk sejajar sama panjang.',
      C: 'Memiliki 8 titik sudut dan 4 diagonal ruang yang sama panjang.',
      D: 'Memiliki 6 bidang diagonal yang seluruhnya berbentuk persegi kongruen.',
    },
    correctOption: 'D',
    explanation: {
      A_konsepDasar:
        'Mengidentifikasi unsur-unsur pembentuk balok (sisi, rusuk, titik sudut, diagonal ruang, dan bidang diagonal) beserta karakteristik geometrisnya.',
      B_teoriSingkat:
        'Balok adalah prisma tegak segi empat yang dibatasi oleh tiga pasang sisi berbentuk persegi panjang yang saling sejajar dan kongruen.',
      C_rumusUtama:
        'Sisi = 6, \\quad Rusuk = 12, \\quad Titik sudut = 8, \\quad Diagonal ruang = 4, \\quad Bidang diagonal = 6',
      D_diketahui: 'Sebuah balok ABCD.EFGH dengan panjang p, lebar l, dan tinggi t.',
      E_ditanya: 'Pernyataan mengenai ciri-ciri balok yang TIDAK tepat.',
      F_penyelesaian: [
        'Cek Opsi A: Balok memiliki 6 sisi (alas-tutup, depan-belakang, kiri-kanan). Setiap pasang sisi berhadapan sejajar dan berukuran sama (kongruen). Pernyataan ini BENAR.',
        'Cek Opsi B: Balok memiliki 12 rusuk yang terdiri dari 4 rusuk panjang (p), 4 rusuk lebar (l), dan 4 rusuk tinggi (t), masing-masing kelompok sejajar dan sama panjang. Pernyataan ini BENAR.',
        'Cek Opsi C: Balok memiliki 8 titik sudut (A sampai H) dan 4 diagonal ruang (AG, BH, CE, DF) yang panjangnya sama, yaitu \\sqrt{p^2 + l^2 + t^2}. Pernyataan ini BENAR.',
        'Cek Opsi D: Balok memang memiliki 6 bidang diagonal (misalnya ABGH, CDEF, BCHE, ADGF, ACGE, BDHF), tetapi bentuknya adalah PERSEGI PANJANG, bukan persegi, dan ukuran antar pasangan bidang diagonal umumnya berbeda karena p, l, t tidak harus sama. Jadi pernyataan ini TIDAK TEPAT.',
      ],
      G_pemeriksaan:
        'Bahkan pada kubus sekalipun, bidang diagonalnya berbentuk persegi panjang dengan perbandingan sisi s : s\\sqrt{2}, bukan persegi. Maka pernyataan pada Opsi D jelas salah.',
      H_kesimpulan: 'Pernyataan yang tidak tepat adalah Opsi D.',
      I_mengapaOpsiLainSalah: {
        A: 'Merupakan sifat benar dari balok (3 pasang sisi kongruen dan sejajar).',
        B: 'Merupakan sifat benar dari balok (4 rusuk panjang, 4 lebar, 4 tinggi).',
        C: 'Merupakan sifat benar dari balok (semua diagonal ruang sama panjang).',
        D: 'Benar merupakan pilihan yang dicari karena bidang diagonal balok berbentuk persegi panjang dan tidak semuanya kongruen.',
      },
      J_highlightRumus:
        'Unsur Balok: 6 sisi, 12 rusuk, 8 titik sudut, 12 diagonal sisi, 4 diagonal ruang, 6 bidang diagonal berbentuk persegi panjang.',
    },
  },
  {
    number: 18,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Jaring-jaring balok.',
    difficulty: 'Sedang',
    diagram: {
      type: 'jaring_balok_options',
      title: 'Empat Rangkaian Sisi Persegi Panjang (I, II, III, dan IV)',
      caption: 'Setiap petak berdimensi proporsional sesuai pasangan sisi balok berukuran 4 × 2 × 1 satuan.',
    },
    questionText:
      'Berdasarkan keempat gambar rangkaian enam persegi panjang di atas, yang merupakan jaring-jaring balok yang benar ditunjukkan oleh nomor ....',
    options: {
      A: '(I) dan (II)',
      B: '(I) dan (III)',
      C: '(II) dan (IV)',
      D: '(III) dan (IV)',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Jaring-jaring balok adalah bentangan seluruh 6 sisi balok pada bidang datar yang jika dilipat menurut rusuk-rusuk penghubungnya akan membentuk balok tertutup tanpa sisi yang tumpang tindih atau celah.',
      B_teoriSingkat:
        'Sebuah balok berukuran p \\times l \\times t harus memiliki tepat 3 pasang persegi panjang berukuran sama (2 berukuran p \\times l, 2 berukuran p \\times t, dan 2 berukuran l \\times t), serta sisi yang sepasang tidak boleh berada pada sisi lipatan yang sama sehingga bertabrakan.',
      C_rumusUtama:
        'Syarat jaring-jaring balok: 3 pasang sisi kongruen + rusuk yang bertemu saat dilipat harus sama panjang + tidak bertumpuk.',
      D_diketahui: 'Empat konfigurasi rangkaian persegi panjang berlabel (I), (II), (III), dan (IV) untuk balok 4 \\times 2 \\times 1.',
      E_ditanya: 'Konfigurasi mana saja yang dapat dilipat menjadi balok utuh.',
      F_penyelesaian: [
        'Analisis Gambar (I): Terbentuk pola 1-4-1 dengan deretan tengah terdiri dari 4 sisi berselang-seling (4\\times 2, 4\\times 1, 4\\times 2, 4\\times 1) serta dua sisi penutup samping (2\\times 1) di kiri dan kanan deretan tengah. Ketika dilipat, keenam sisi menutup sempurna. Jadi (I) BENAR.',
        'Analisis Gambar (II): Deretan tengah melingkupi alas dan dua sisi tegak, sementara tutup atas dan sisi ujung tersusun berselingan secara berjenjang dengan panjang rusuk pertemuan yang pas (panjang 4 bertemu 4, lebar 2 bertemu 2, tinggi 1 bertemu 1). Ketika dilipat, tidak ada sisi yang saling bertumpuk. Jadi (II) BENAR.',
        'Analisis Gambar (III): Kedua sisi tutup berukuran 2 \\times 1 diletakkan pada sisi yang SAMA (keduanya di sebelah kiri deretan utama). Saat dilipat, kedua sisi tersebut akan bertumpuk di sisi kiri sementara sisi kanan terbuka berlubang. Jadi (III) SALAH.',
        'Analisis Gambar (IV): Terdapat ketidaksesuaian ukuran pada sisi penutup dan posisi dua sisi yang sejajar berada bersebelahan langsung lalu menutup posisi yang sama. Akibatnya gagal membentuk balok tertutup. Jadi (IV) SALAH.',
      ],
      G_pemeriksaan:
        'Pada jaring-jaring (I) dan (II), hitung jumlah sisi tiap ukuran: tepat 2 buah (4\\times 2), 2 buah (4\\times 1), dan 2 buah (2\\times 1), dan masing-masing pasangan berseberangan saat dilipat.',
      H_kesimpulan: 'Jaring-jaring balok yang benar ditunjukkan oleh (I) dan (II) (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, baik rangkaian (I) maupun (II) membentuk balok 4 \\times 2 \\times 1 tanpa tumpang tindih.',
        B: 'Rangkaian (III) salah karena kedua penutup 2 \\times 1 berada di sisi yang sama.',
        C: 'Rangkaian (IV) salah karena terjadi ketidakcocokan rusuk lipatan dan penumpukan sisi.',
        D: 'Baik (III) maupun (IV) tidak dapat membentuk balok tertutup.',
      },
      J_highlightRumus:
        'Trik memeriksa jaring-jaring balok: pastikan dua penutup kanan-kiri berada di sisi berlawanan jalur utama dan ukuran rusuk yang menempel sama.',
    },
  },
  {
    number: 19,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Panjang diagonal ruang balok.',
    difficulty: 'Sedang',
    diagram: {
      type: 'balok',
      title: 'Balok dengan Diagonal Ruang AG',
      pLabel: '12 cm',
      lLabel: '9 cm',
      tLabel: '8 cm',
      showDiagonalRuang: true,
      vertexLabels: true,
    },
    questionText:
      'Sebuah balok ABCD.EFGH memiliki panjang 12 cm, lebar 9 cm, dan tinggi 8 cm seperti tampak pada gambar. Panjang diagonal ruang AG adalah ....',
    options: {
      A: '15 cm',
      B: '17 cm',
      C: '20 cm',
      D: '29 cm',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Penerapan Teorema Pythagoras dua kali pada ruang tiga dimensi untuk menentukan panjang diagonal ruang balok.',
      B_teoriSingkat:
        'Diagonal ruang AG merupakan sisi miring dari segitiga siku-siku ACG (siku-siku di C), di mana AC adalah diagonal sisi alas dan CG adalah tinggi balok.',
      C_rumusUtama: 'd_r = \\sqrt{p^2 + l^2 + t^2}',
      D_diketahui: 'Panjang balok p = 12 cm, lebar l = 9 cm, dan tinggi t = 8 cm.',
      E_ditanya: 'Panjang diagonal ruang AG (d_r).',
      F_penyelesaian: [
        'Langkah 1 (mencari diagonal alas AC): pada segitiga siku-siku ABC, AC = \\sqrt{p^2 + l^2} = \\sqrt{12^2 + 9^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15 cm.',
        'Langkah 2 (mencari diagonal ruang AG): pada segitiga siku-siku ACG, AG = \\sqrt{AC^2 + CG^2} = \\sqrt{15^2 + 8^2}.',
        'Hitung kuadratnya: AG = \\sqrt{225 + 64} = \\sqrt{289}.',
        'Tarik akarnya: AG = 17 cm.',
      ],
      G_pemeriksaan:
        'Menggunakan rumus langsung: d_r = \\sqrt{12^2 + 9^2 + 8^2} = \\sqrt{144 + 81 + 64} = \\sqrt{289} = 17 cm. Karena 17^2 = 289, hasilnya pasti benar.',
      H_kesimpulan: 'Panjang diagonal ruang AG adalah 17 cm (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: '15 cm adalah panjang diagonal bidang alas AC, belum melibatkan tinggi 8 cm.',
        B: 'Benar, hasil penerapan Pythagoras 3 dimensi adalah 17 cm.',
        C: 'Kesalahan penjumlahan akar atau salah mengira triple Pythagoras.',
        D: 'Hanya menjumlahkan p + l + t = 12 + 9 + 8 = 29 cm tanpa menguadratkan dan menarik akar.',
      },
      J_highlightRumus:
        'Diagonal ruang balok: d_r = \\sqrt{p^2 + l^2 + t^2}.',
    },
  },
  {
    number: 20,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Jaring-jaring kubus.',
    difficulty: 'Sulit',
    diagram: {
      type: 'jaring_kubus_numbered',
      title: 'Jaring-Jaring Kubus Bernomor 1 sampai 6',
      caption: 'Persegi bernomor 2 diarsir sebagai bidang alas kubus.',
      shadedFace: 2,
    },
    questionText:
      'Perhatikan jaring-jaring kubus pada gambar di atas. Jika persegi bernomor 2 dijadikan alas kubus, maka persegi yang menjadi tutup (sisi atas) dan persegi yang berhadapan dengan sisi bernomor 1 berturut-turut adalah nomor ....',
    options: {
      A: '5 dan 4',
      B: '6 dan 3',
      C: '6 dan 4',
      D: '5 dan 6',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Visualisasi spasial tiga dimensi untuk memetakan pasangan sisi yang saling berhadapan (sejajar) ketika suatu jaring-jaring kubus dilipat.',
      B_teoriSingkat:
        'Dalam jaring-jaring kubus, dua persegi yang terletak pada satu baris lurus dan dipisahkan oleh tepat satu persegi di antaranya akan menjadi pasangan sisi yang saling berhadapan. Sisi yang terhubung lewat lipatan L dapat dilacak dengan melangkah 90 derajat secara bertahap.',
      C_rumusUtama:
        'Jika posisi A = alas, sisi yang berjarak dua lipatan berlawanan arah membentuk tutup (atas), dan 3 pasang sisi kubus tidak pernah bersinggungan langsung.',
      D_diketahui:
        'Susunan jaring-jaring: baris atas berisi [1] di kiri [2]; baris tengah berisi [3] di bawah [2], [4] di kanan [3], [5] di kanan [4]; baris bawah berisi [6] di bawah [5]. Sisi [2] menjadi alas.',
      E_ditanya: 'Nomor sisi tutup (berhadapan dengan 2) dan nomor sisi yang berhadapan dengan 1.',
      F_penyelesaian: [
        'Tetapkan persegi [2] sebagai ALAS (bawah).',
        'Lipat persegi [1] ke atas sepanjang tepi kiri [2] \\Rightarrow [1] menjadi sisi KIRI.',
        'Lipat persegi [3] ke atas sepanjang tepi depan [2] \\Rightarrow [3] menjadi sisi DEPAN.',
        'Karena [4] menempel di sebelah kanan [3], saat [3] sudah berdiri di depan, lipatan [4] ke arah kanan-belakang menempatkan [4] sebagai sisi KANAN. Jadi [4] berhadapan dengan sisi kiri [1]!',
        'Selanjutnya [5] menempel di kanan [4], sehingga saat dilipat kembali ke arah belakang, [5] menjadi sisi BELAKANG (berhadapan dengan [3]).',
        'Terakhir [6] berada di bawah [5]. Saat [5] menjadi sisi belakang dengan tepi bawahnya terhubung ke tutup, lipatan [6] menutup bagian ATAS kubus. Jadi [6] berhadapan dengan alas [2]!',
      ],
      G_pemeriksaan:
        'Verifikasi ketiga pasangan sisi berhadapan: (2, 6), (1, 4), dan (3, 5). Keenam nomor 1 sampai 6 terpakai tepat sekali dan tidak ada sisi yang saling bertabrakan.',
      H_kesimpulan:
        'Sisi tutup (lawan 2) adalah nomor 6 dan sisi yang berhadapan dengan 1 adalah nomor 4 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Mengira pola 3-4-5 menempatkan 5 sebagai tutup atas, padahal 5 berhadapan dengan 3.',
        B: 'Tertukar posisi antara [3] dan [4] saat membayangkan lipatan berbelok.',
        C: 'Benar, pasangan berhadapan adalah (2 \\leftrightarrow 6) dan (1 \\leftrightarrow 4).',
        D: 'Baik 5 maupun 6 salah dipasangkan terhadap 2 dan 1.',
      },
      J_highlightRumus:
        'Pada deretan 3 persegi segaris [3]-[4]-[5], ujung-ujungnya ([3] dan [5]) selalu saling berhadapan.',
    },
  },
  {
    number: 21,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Panjang diagonal ruang kubus.',
    difficulty: 'Sedang',
    diagram: {
      type: 'kubus',
      title: 'Kubus dengan Diagonal Ruang',
      sLabel: 's',
      showDiagonalRuang: true,
    },
    questionText:
      'Sebuah kubus memiliki luas permukaan sebesar 294 cm^2. Panjang diagonal ruang kubus tersebut adalah ....',
    options: {
      A: '7\\sqrt{2} cm',
      B: '7\\sqrt{3} cm',
      C: '14\\sqrt{3} cm',
      D: '49\\sqrt{3} cm',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Menghubungkan rumus luas permukaan kubus untuk menentukan panjang rusuk, lalu menghitung panjang diagonal ruang kubus.',
      B_teoriSingkat:
        'Kubus memiliki 6 sisi persegi kongruen sehingga luas permukaannya 6s^2. Diagonal sisi kubus bernilai s\\sqrt{2}, sedangkan diagonal ruang kubus bernilai s\\sqrt{3}.',
      C_rumusUtama: 'L_{kubus} = 6s^2 \\quad \\text{dan} \\quad d_r = s\\sqrt{3}',
      D_diketahui: 'Luas permukaan kubus L = 294 cm^2.',
      E_ditanya: 'Panjang diagonal ruang kubus (d_r).',
      F_penyelesaian: [
        'Gunakan rumus luas permukaan untuk mencari s: 6s^2 = 294.',
        'Bagi kedua ruas dengan 6: s^2 = \\frac{294}{6} = 49.',
        'Tarik akar kuadrat (ambil nilai positif karena panjang rusuk > 0): s = \\sqrt{49} = 7 cm.',
        'Hitung panjang diagonal ruang: d_r = \\sqrt{s^2 + s^2 + s^2} = \\sqrt{3s^2} = s\\sqrt{3}.',
        'Substitusikan s = 7 cm: d_r = 7\\sqrt{3} cm.',
      ],
      G_pemeriksaan:
        'Jika s = 7 cm, luas tiap sisi = 7 \\times 7 = 49 cm^2. Luas 6 sisi = 6 \\times 49 = 294 cm^2. Diagonal ruang = \\sqrt{49 + 49 + 49} = \\sqrt{147} = \\sqrt{49 \\times 3} = 7\\sqrt{3} cm. Tepat.',
      H_kesimpulan: 'Panjang diagonal ruang kubus adalah 7\\sqrt{3} cm (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: '7\\sqrt{2} cm merupakan panjang diagonal sisi (diagonal bidang), bukan diagonal ruang.',
        B: 'Benar, s = 7 cm sehingga diagonal ruangnya 7\\sqrt{3} cm.',
        C: 'Salah mengira rusuk s = 14 cm.',
        D: 'Lupa menarik akar dari s^2 = 49 sebelum mengalikan dengan \\sqrt{3}.',
      },
      J_highlightRumus:
        'Pada kubus berusuk s: Diagonal sisi = s\\sqrt{2}, sedangkan Diagonal ruang = s\\sqrt{3}.',
    },
  },
  {
    number: 22,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Luas permukaan balok.',
    difficulty: 'Sedang',
    diagram: {
      type: 'balok',
      title: 'Kotak Kado Berbentuk Balok',
      pLabel: '20 cm',
      lLabel: '12 cm',
      tLabel: '8 cm',
    },
    questionText:
      'Sebuah kotak kado berbentuk balok berukuran panjang 20 cm, lebar 12 cm, dan tinggi 8 cm. Jika seluruh permukaan kotak akan dibungkus kertas kado dan tersedia kertas seluas 1.200 cm^2, luas sisa kertas kado yang tidak terpakai adalah ....',
    options: {
      A: '108 cm^2',
      B: '208 cm^2',
      C: '496 cm^2',
      D: '704 cm^2',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Penerapan rumus luas permukaan balok dalam konteks kebutuhan bahan pembungkus permukaan bangun ruang.',
      B_teoriSingkat:
        'Luas permukaan balok merupakan jumlah luas keenam sisi persegi panjangnya, yaitu dua kali jumlah luas sisi alas, sisi depan, dan sisi samping.',
      C_rumusUtama: 'L_{balok} = 2(pl + pt + lt)',
      D_diketahui: 'p = 20 cm, l = 12 cm, t = 8 cm, dan luas kertas tersedia = 1.200 cm^2.',
      E_ditanya: 'Luas sisa kertas kado yang tidak terpakai.',
      F_penyelesaian: [
        'Hitung luas masing-masing pasangan sisi: pl = 20 \\times 12 = 240 cm^2; pt = 20 \\times 8 = 160 cm^2; lt = 12 \\times 8 = 96 cm^2.',
        'Jumlahkan ketiga hasil tersebut: pl + pt + lt = 240 + 160 + 96 = 496 cm^2.',
        'Kalikan dengan 2 untuk memperoleh luas seluruh permukaan balok: L = 2 \\times 496 = 992 cm^2.',
        'Kurangkan luas kertas yang tersedia dengan luas permukaan kotak: Sisa = 1.200 - 992 = 208 cm^2.',
      ],
      G_pemeriksaan:
        'Cek kembali: 240 + 160 = 400; 400 + 96 = 496; 496 \\times 2 = 992; 992 + 208 = 1.200. Tepat.',
      H_kesimpulan: 'Luas sisa kertas kado adalah 208 cm^2 (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Kesalahan hitung pada pengurangan 1.200 - 992 menjadi 108.',
        B: 'Benar, luas permukaan 992 cm^2 disisakan dari 1.200 cm^2 menjadi 208 cm^2.',
        C: '496 cm^2 adalah setengah luas permukaan balok (lupa mengalikan dengan 2).',
        D: 'Menghitung 1.200 - 496 = 704 cm^2 karena lupa faktor 2 pada luas permukaan.',
      },
      J_highlightRumus:
        'Luas permukaan balok: L = 2(p \\cdot l + p \\cdot t + l \\cdot t).',
    },
  },
  {
    number: 23,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume dan luas permukaan kubus.',
    difficulty: 'Sulit',
    questionText:
      'Sebuah kubus A memiliki volume 216 cm^3. Jika panjang rusuk kubus B adalah dua kali panjang rusuk kubus A, selisih luas permukaan kubus B dan kubus A adalah ....',
    options: {
      A: '216 cm^2',
      B: '432 cm^2',
      C: '648 cm^2',
      D: '1.512 cm^2',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Hubungan antara volume kubus, panjang rusuk, dan faktor penskalaan luas permukaan (kuadrat dari faktor penskalaan panjang rusuk).',
      B_teoriSingkat:
        'Jika rusuk suatu kubus diperbesar k kali, maka luas permukaannya menjadi k^2 kali luas semula dan volumenya menjadi k^3 kali volume semula.',
      C_rumusUtama: 'V = s^3 \\quad \\text{dan} \\quad L = 6s^2',
      D_diketahui: 'V_A = 216 cm^3 dan s_B = 2 \\cdot s_A.',
      E_ditanya: 'Selisih luas permukaan kubus B dan kubus A (L_B - L_A).',
      F_penyelesaian: [
        'Tentukan panjang rusuk kubus A dari volumenya: s_A^3 = 216 \\Rightarrow s_A = \\sqrt[3]{216} = 6 cm (karena 6 \\times 6 \\times 6 = 216).',
        'Hitung luas permukaan kubus A: L_A = 6 \\times s_A^2 = 6 \\times 6^2 = 6 \\times 36 = 216 cm^2.',
        'Tentukan panjang rusuk kubus B: s_B = 2 \\times 6 = 12 cm.',
        'Hitung luas permukaan kubus B: L_B = 6 \\times s_B^2 = 6 \\times 12^2 = 6 \\times 144 = 864 cm^2.',
        'Hitung selisih luas permukaan: L_B - L_A = 864 - 216 = 648 cm^2.',
      ],
      G_pemeriksaan:
        'Dengan sifat kesebangunan: karena rusuk membesar 2 kali, maka L_B = 2^2 \\cdot L_A = 4 L_A. Selisihnya = 4 L_A - L_A = 3 L_A = 3 \\times 216 = 648 cm^2. Tepat.',
      H_kesimpulan: 'Selisih luas permukaan kedua kubus adalah 648 cm^2 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Merupakan nilai L_A saja (216 cm^2), bukan selisihnya.',
        B: 'Miskonsepsi bahwa jika rusuk dikali 2 maka luas permukaan juga dikali 2 (mengira L_B = 432 sehingga selisih 216 atau 432).',
        C: 'Benar, L_B = 864 cm^2 dan L_A = 216 cm^2 sehingga selisihnya 648 cm^2.',
        D: 'Menghitung selisih VOLUME kedua kubus (1.728 - 216 = 1.512 cm^3), bukan selisih luas permukaan.',
      },
      J_highlightRumus:
        'Perbesaran rusuk k kali \\Rightarrow Luas permukaan menjadi k^2 kali, Volume menjadi k^3 kali.',
    },
  },
  {
    number: 24,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume kubus.',
    difficulty: 'Mudah',
    diagram: {
      type: 'kubus',
      title: 'Akuarium Berbentuk Kubus',
      sLabel: '50 cm',
    },
    questionText:
      'Sebuah akuarium berbentuk kubus dengan panjang rusuk bagian dalam 50 cm diisi air hingga mencapai \\frac{4}{5} dari tingginya. Volume air di dalam akuarium tersebut adalah ....',
    options: {
      A: '25 liter',
      B: '80 liter',
      C: '100 liter',
      D: '125 liter',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Menghitung sebagian volume kubus dan mengonversi satuan volume sentimeter kubik (cm^3) ke liter (dm^3).',
      B_teoriSingkat:
        'Volume kubus penuh adalah s^3. Ingat hubungan satuan kapasitas: 1 liter = 1 dm^3 = 1.000 cm^3.',
      C_rumusUtama: 'V_{kubus} = s^3 \\quad \\text{dan} \\quad 1\\text{ liter} = 1.000\\text{ cm}^3',
      D_diketahui: 'Panjang rusuk s = 50 cm, terisi air \\frac{4}{5} bagian tinggi.',
      E_ditanya: 'Volume air di dalam akuarium dalam satuan liter.',
      F_penyelesaian: [
        'Hitung volume penuh akuarium: V_{penuh} = 50^3 = 50 \\times 50 \\times 50 = 125.000 cm^3.',
        'Konversi ke satuan liter dengan membagi 1.000: V_{penuh} = \\frac{125.000}{1.000} = 125 liter.',
        'Karena air mengisi \\frac{4}{5} dari tinggi (luas alas tetap), maka volume air = \\frac{4}{5} \\times 125 liter.',
        'Hitung: \\frac{4}{5} \\times 125 = 4 \\times 25 = 100 liter.',
      ],
      G_pemeriksaan:
        'Tinggi air = \\frac{4}{5} \\times 50 = 40 cm. Volume air = 50 \\times 50 \\times 40 = 100.000 cm^3 = 100 liter. Tepat.',
      H_kesimpulan: 'Volume air di dalam akuarium adalah 100 liter (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: '25 liter adalah volume ruang kosong di bagian atas (\\frac{1}{5} bagian), bukan volume air.',
        B: 'Kesalahan hitung \\frac{4}{5} \\times 100 = 80.',
        C: 'Benar, \\frac{4}{5} dari 125 liter adalah 100 liter.',
        D: '125 liter adalah volume penuh akuarium, belum dikalikan \\frac{4}{5}.',
      },
      J_highlightRumus:
        'Konversi cepat: 1\\text{ liter} = 1\\text{ dm}^3 = 1.000\\text{ cm}^3.',
    },
  },
  {
    number: 25,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume limas.',
    difficulty: 'Sulit',
    diagram: {
      type: 'limas',
      title: 'Limas Segi Empat Beraturan T.ABCD',
      baseSideLabel: 'Keliling alas = 48 cm',
      heightLabel: 'Tinggi sisi tegak = 10 cm',
    },
    questionText:
      'Sebuah limas segi empat beraturan T.ABCD memiliki alas berbentuk persegi dengan keliling 48 cm dan tinggi sisi tegaknya 10 cm. Volume limas tersebut adalah ....',
    options: {
      A: '192 cm^3',
      B: '384 cm^3',
      C: '480 cm^3',
      D: '1.152 cm^3',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Membedakan tinggi sisi tegak (apotema bidang sisi) dengan tinggi limas sebenarnya (TO), lalu menerapkannya pada rumus volume limas.',
      B_teoriSingkat:
        'Pada limas persegi beraturan, tinggi limas (t), setengah panjang sisi alas (\\frac{s}{2}), dan tinggi sisi tegak (t_{tegak}) membentuk segitiga siku-siku dengan t_{tegak} sebagai sisi miring.',
      C_rumusUtama: 'V_{limas} = \\frac{1}{3} \\times L_{alas} \\times t \\quad \\text{dengan} \\quad t = \\sqrt{t_{tegak}^2 - (\\frac{s}{2})^2}',
      D_diketahui: 'Keliling alas persegi K = 48 cm dan tinggi sisi tegak t_{tegak} = 10 cm.',
      E_ditanya: 'Volume limas (V).',
      F_penyelesaian: [
        'Tentukan panjang sisi alas persegi: s = \\frac{K}{4} = \\frac{48}{4} = 12 cm.',
        'Hitung luas alas persegi: L_{alas} = s^2 = 12^2 = 144 cm^2.',
        'Hitung jarak dari pusat alas ke tepi sisi alas (setengah sisi): \\frac{s}{2} = \\frac{12}{2} = 6 cm.',
        'Cari tinggi limas t menggunakan Teorema Pythagoras: t = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8 cm.',
        'Hitung volume limas: V = \\frac{1}{3} \\times 144 \\times 8 = 48 \\times 8 = 384 cm^3.',
      ],
      G_pemeriksaan:
        'Triple Pythagoras (6, 8, 10) terpenuhi. Volume = \\frac{1}{3} \\times 144 \\times 8 = 384 cm^3. Benar.',
      H_kesimpulan: 'Volume limas tersebut adalah 384 cm^3 (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Kesalahan memperoleh tinggi limas t = 4 cm atau kesalahan pembagian.',
        B: 'Benar, tinggi limas adalah 8 cm sehingga volumenya 384 cm^3.',
        C: 'Miskonsepsi umum: langsung menggunakan tinggi sisi tegak 10 cm sebagai tinggi limas (\\frac{1}{3} \\times 144 \\times 10 = 480).',
        D: 'Lupa mengalikan faktor \\frac{1}{3} pada rumus volume limas (144 \\times 8 = 1.152).',
      },
      J_highlightRumus:
        'Hati-hati! Tinggi limas \\neq tinggi sisi tegak. Gunakan Pythagoras: t_{limas}^2 + (\\frac{1}{2}s)^2 = t_{sisi\\,tegak}^2.',
    },
  },
  {
    number: 26,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Luas permukaan prisma.',
    difficulty: 'Sedang',
    diagram: {
      type: 'prisma_segitiga',
      title: 'Prisma Tegak Segitiga Siku-Siku',
      aLabel: '6 cm',
      bLabel: '8 cm',
      cLabel: 'c',
      heightLabel: '15 cm',
    },
    questionText:
      'Alas sebuah prisma tegak berbentuk segitiga siku-siku dengan panjang kedua sisi siku-sikunya 6 cm dan 8 cm. Jika tinggi prisma 15 cm, luas permukaan prisma tersebut adalah ....',
    options: {
      A: '360 cm^2',
      B: '384 cm^2',
      C: '408 cm^2',
      D: '456 cm^2',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Menghitung luas permukaan total prisma tegak segitiga yang terdiri dari dua bidang alas-tutup segitiga dan tiga sisi tegak persegi panjang.',
      B_teoriSingkat:
        'Jumlah luas semua sisi tegak prisma tegak sama dengan keliling alas dikalikan tinggi prisma. Terlebih dahulu sisi miring segitiga siku-siku dicari dengan Teorema Pythagoras.',
      C_rumusUtama: 'L_{prisma} = (2 \\times L_{alas}) + (K_{alas} \\times t_{prisma})',
      D_diketahui: 'Sisi siku-siku alas a = 6 cm dan b = 8 cm; tinggi prisma t = 15 cm.',
      E_ditanya: 'Luas permukaan prisma.',
      F_penyelesaian: [
        'Cari panjang sisi miring (hipotenusa) alas segitiga: c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10 cm.',
        'Hitung luas alas segitiga: L_{alas} = \\frac{1}{2} \\times 6 \\times 8 = 24 cm^2.',
        'Hitung keliling alas segitiga: K_{alas} = 6 + 8 + 10 = 24 cm.',
        'Hitung luas selimut (sisi tegak): K_{alas} \\times t = 24 \\times 15 = 360 cm^2.',
        'Hitung luas permukaan total: L = 2(24) + 360 = 48 + 360 = 408 cm^2.',
      ],
      G_pemeriksaan:
        'Jumlahkan satu per satu ketiga sisi tegak: (6\\times 15) + (8\\times 15) + (10\\times 15) = 90 + 120 + 150 = 360 cm^2. Ditambah alas 24 dan tutup 24 menjadi 408 cm^2. Tepat.',
      H_kesimpulan: 'Luas permukaan prisma adalah 408 cm^2 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Hanya menghitung luas sisi tegak (360 cm^2) dan lupa menambahkan alas serta tutup.',
        B: 'Hanya menambahkan satu buah alas (360 + 24 = 384 cm^2), bukan dua.',
        C: 'Benar, luas alas-tutup 48 cm^2 ditambah luas selimut 360 cm^2 = 408 cm^2.',
        D: 'Salah mengalikan luas alas segitiga tanpa \\frac{1}{2} (mengira 2 L_{alas} = 96 cm^2).',
      },
      J_highlightRumus:
        'Luas permukaan prisma = 2 \\times L_{alas} + K_{alas} \\times t.',
    },
  },
  {
    number: 27,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume tabung.',
    difficulty: 'Sedang',
    diagram: {
      type: 'tabung',
      title: 'Drum Air Berbentuk Tabung',
      radiusLabel: 'd = 70 cm',
      heightLabel: '100 cm',
      isDiameter: true,
    },
    questionText:
      'Sebuah drum air berbentuk tabung memiliki diameter alas 70 cm dan tinggi 100 cm. Jika drum tersebut terisi air setengahnya, volume air di dalam drum adalah .... (\\pi = \\frac{22}{7})',
    options: {
      A: '154 liter',
      B: '192,5 liter',
      C: '385 liter',
      D: '770 liter',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Menghitung volume tabung dari diameter yang diketahui, menentukan setengah kapasitasnya, dan mengonversi dari cm^3 ke liter.',
      B_teoriSingkat:
        'Rumus volume tabung menggunakan jari-jari (r), bukan diameter (d). Oleh karena itu diameter harus dibagi 2 terlebih dahulu sebelum dikuadratkan.',
      C_rumusUtama: 'V_{tabung} = \\pi r^2 t \\quad \\text{dengan} \\quad r = \\frac{d}{2}',
      D_diketahui: 'd = 70 cm, t = 100 cm, terisi \\frac{1}{2} bagian, \\pi = \\frac{22}{7}.',
      E_ditanya: 'Volume air di dalam drum (dalam liter).',
      F_penyelesaian: [
        'Tentukan jari-jari alas tabung: r = \\frac{70}{2} = 35 cm.',
        'Hitung volume penuh drum: V_{penuh} = \\frac{22}{7} \\times 35 \\times 35 \\times 100.',
        'Sederhanakan \\frac{35}{7} = 5: V_{penuh} = 22 \\times 5 \\times 35 \\times 100 = 110 \\times 3.500 = 385.000 cm^3.',
        'Konversi ke liter (dibagi 1.000): V_{penuh} = 385 liter.',
        'Karena drum terisi setengahnya: V_{air} = \\frac{1}{2} \\times 385 = 192,5 liter.',
      ],
      G_pemeriksaan:
        'Luas alas = \\frac{22}{7} \\times 35^2 = 3.850 cm^2. Tinggi air = 50 cm. Volume air = 3.850 \\times 50 = 192.500 cm^3 = 192,5 liter. Tepat.',
      H_kesimpulan: 'Volume air di dalam drum adalah 192,5 liter (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Salah menentukan nilai jari-jari atau kesalahan perkalian.',
        B: 'Benar, volume penuh 385 liter sehingga setengahnya 192,5 liter.',
        C: '385 liter adalah volume penuh drum, belum dibagi dua.',
        D: 'Menggunakan d = 70 sebagai jari-jari (menjadi 4 kali lebih besar) sebelum dibagi dua.',
      },
      J_highlightRumus:
        'Selalu ubah diameter ke jari-jari (r = \\frac{d}{2}) sebelum memasukkan ke rumus \\pi r^2 t!',
    },
  },
  {
    number: 28,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume kerucut.',
    difficulty: 'Sulit',
    diagram: {
      type: 'kerucut',
      title: 'Kerucut dengan Garis Pelukis 25 cm',
      radiusLabel: 'r',
      heightLabel: 't',
      slantLabel: 's = 25 cm',
    },
    questionText:
      'Diketahui sebuah kerucut memiliki panjang garis pelukis 25 cm dan keliling alasnya 44 cm. Dengan \\pi = \\frac{22}{7}, volume kerucut tersebut adalah ....',
    options: {
      A: '1.232 cm^3',
      B: '1.848 cm^3',
      C: '2.464 cm^3',
      D: '3.696 cm^3',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Mengaitkan keliling lingkaran alas untuk memperoleh jari-jari, kemudian memakai hubungan Pythagoras antara jari-jari, tinggi, dan garis pelukis guna menghitung volume kerucut.',
      B_teoriSingkat:
        'Jari-jari alas (r), tinggi kerucut (t), dan garis pelukis (s) membentuk segitiga siku-siku dengan s sebagai sisi miring: s^2 = r^2 + t^2.',
      C_rumusUtama:
        'K_{alas} = 2\\pi r, \\quad t = \\sqrt{s^2 - r^2}, \\quad V_{kerucut} = \\frac{1}{3}\\pi r^2 t',
      D_diketahui: 'Garis pelukis s = 25 cm, keliling alas K = 44 cm, \\pi = \\frac{22}{7}.',
      E_ditanya: 'Volume kerucut (V).',
      F_penyelesaian: [
        'Tentukan jari-jari r dari keliling alas: 2 \\times \\frac{22}{7} \\times r = 44 \\Rightarrow \\frac{44}{7} r = 44 \\Rightarrow r = 7 cm.',
        'Hitung tinggi kerucut t dengan Pythagoras: t = \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24 cm.',
        'Hitung volume kerucut: V = \\frac{1}{3} \\times \\frac{22}{7} \\times 7 \\times 7 \\times 24.',
        'Sederhanakan \\frac{7}{7} = 1 dan \\frac{24}{3} = 8: V = 22 \\times 7 \\times 8 = 154 \\times 8 = 1.232 cm^3.',
      ],
      G_pemeriksaan:
        'Triple Pythagoras (7, 24, 25) terpenuhi karena 49 + 576 = 625. Volume = \\frac{1}{3}(154)(24) = 1.232 cm^3. Tepat.',
      H_kesimpulan: 'Volume kerucut tersebut adalah 1.232 cm^3 (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, r = 7 cm dan t = 24 cm menghasilkan volume 1.232 cm^3.',
        B: 'Menggunakan faktor \\frac{1}{2} alih-alih \\frac{1}{3} pada rumus volume kerucut (\\frac{1}{2} \\times 154 \\times 24 = 1.848).',
        C: 'Menggunakan \\frac{2}{3} alih-alih \\frac{1}{3}.',
        D: 'Lupa mengalikan faktor \\frac{1}{3} sehingga hasilnya sama dengan volume tabung (154 \\times 24 = 3.696).',
      },
      J_highlightRumus:
        'Volume kerucut = \\frac{1}{3} \\times \\pi r^2 t, dengan s^2 = r^2 + t^2.',
    },
  },
  {
    number: 29,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Volume bola.',
    difficulty: 'Sedang',
    diagram: {
      type: 'bola',
      title: 'Bola Pejal Berdiameter 42 cm',
      radiusLabel: 'd = 42 cm',
      isDiameter: true,
    },
    questionText:
      'Sebuah bola pejal memiliki panjang diameter 42 cm. Dengan \\pi = \\frac{22}{7}, volume bola tersebut adalah ....',
    options: {
      A: '5.544 cm^3',
      B: '9.702 cm^3',
      C: '19.404 cm^3',
      D: '38.808 cm^3',
    },
    correctOption: 'D',
    explanation: {
      A_konsepDasar:
        'Menghitung volume bangun ruang bola apabila panjang diameternya diketahui.',
      B_teoriSingkat:
        'Volume bola bergantung pada pangkat tiga dari jari-jarinya (r^3). Pastikan mengubah diameter ke jari-jari (r = \\frac{d}{2}) terlebih dahulu.',
      C_rumusUtama: 'V_{bola} = \\frac{4}{3}\\pi r^3',
      D_diketahui: 'Diameter bola d = 42 cm dan \\pi = \\frac{22}{7}.',
      E_ditanya: 'Volume bola (V).',
      F_penyelesaian: [
        'Tentukan jari-jari bola: r = \\frac{42}{2} = 21 cm.',
        'Substitusikan ke rumus volume bola: V = \\frac{4}{3} \\times \\frac{22}{7} \\times 21 \\times 21 \\times 21.',
        'Sederhanakan penyebut 3 \\times 7 = 21 dengan salah satu faktor 21 di pembilang: V = 4 \\times 22 \\times 21 \\times 21.',
        'Hitung: 4 \\times 22 = 88 dan 21 \\times 21 = 441.',
        'Kalikan: 88 \\times 441 = 38.808 cm^3.',
      ],
      G_pemeriksaan:
        'Taksiran cepat: \\frac{4}{3} \\times 3,14 \\times 21^3 \\approx 4,19 \\times 9.261 \\approx 38.803,5 cm^3, sangat dekat dengan 38.808 cm^3. Tepat.',
      H_kesimpulan: 'Volume bola tersebut adalah 38.808 cm^3 (Opsi D).',
      I_mengapaOpsiLainSalah: {
        A: '5.544 cm^2 adalah luas permukaan bola (4\\pi r^2), bukan volumenya.',
        B: 'Menggunakan rumus \\frac{1}{3}\\pi r^3 (keliru koefisien \\frac{4}{3} menjadi \\frac{1}{3}).',
        C: '19.404 cm^3 adalah volume setengah bola (\\frac{2}{3}\\pi r^3), bukan bola penuh.',
        D: 'Benar, \\frac{4}{3} \\times \\frac{22}{7} \\times 21^3 = 38.808 cm^3.',
      },
      J_highlightRumus:
        'Bedakan dua rumus bola: Luas permukaan = 4\\pi r^2, sedangkan Volume = \\frac{4}{3}\\pi r^3.',
    },
  },
  {
    number: 30,
    topicId: 'bangun_ruang',
    topicTitle: 'Bangun Ruang',
    indicator: 'Luas permukaan gabungan bangun ruang sisi lengkung.',
    difficulty: 'Sulit',
    diagram: {
      type: 'gabungan_tabung_kerucut',
      title: 'Bandul Gabungan Tabung dan Kerucut',
      radiusLabel: 'r = 7 cm',
      cylHeightLabel: '10 cm',
      coneHeightLabel: '24 cm',
    },
    questionText:
      'Sebuah bandul logam terbentuk dari gabungan tabung dan kerucut yang berimpit tepat pada alasnya seperti pada gambar. Diketahui jari-jari r = 7 cm, tinggi tabung 10 cm, dan tinggi kerucut 24 cm. Luas seluruh permukaan luar bandul tersebut adalah .... (\\pi = \\frac{22}{7})',
    options: {
      A: '990 cm^2',
      B: '1.122 cm^2',
      C: '1.144 cm^2',
      D: '1.452 cm^2',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Menentukan luas permukaan gabungan bangun ruang sisi lengkung dengan hanya menjumlahkan bagian-bagian permukaan yang tampak di bagian luar.',
      B_teoriSingkat:
        'Saat tabung dan kerucut berimpit pada bidang lingkaran yang sama, bidang tutup tabung dan bidang alas kerucut berada di bagian dalam bandul (tertutup) sehingga TIDAK dihitung dalam luas permukaan luar gabungan.',
      C_rumusUtama:
        'L_{gabungan} = L_{alas\\,tabung} + L_{selimut\\,tabung} + L_{selimut\\,kerucut} = \\pi r^2 + 2\\pi r t_{tabung} + \\pi r s',
      D_diketahui:
        'r = 7 cm, t_{tabung} = 10 cm, t_{kerucut} = 24 cm, \\pi = \\frac{22}{7}.',
      E_ditanya: 'Luas seluruh permukaan luar bandul.',
      F_penyelesaian: [
        'Cari panjang garis pelukis kerucut (s): s = \\sqrt{r^2 + t_{kerucut}^2} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25 cm.',
        'Hitung luas alas tabung (lingkaran bawah): L_1 = \\pi r^2 = \\frac{22}{7} \\times 7 \\times 7 = 154 cm^2.',
        'Hitung luas selimut tabung: L_2 = 2\\pi r t_{tabung} = 2 \\times \\frac{22}{7} \\times 7 \\times 10 = 440 cm^2.',
        'Hitung luas selimut kerucut: L_3 = \\pi r s = \\frac{22}{7} \\times 7 \\times 25 = 550 cm^2.',
        'Jumlahkan ketiga bagian permukaan luar: L_{total} = 154 + 440 + 550 = 1.144 cm^2.',
      ],
      G_pemeriksaan:
        'Faktorkan \\pi r: \\pi r(r + 2t_{tabung} + s) = 22 \\times (7 + 20 + 25) = 22 \\times 52 = 1.144 cm^2. Hasil identik!',
      H_kesimpulan: 'Luas seluruh permukaan luar bandul adalah 1.144 cm^2 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Lupa menghitung luas alas lingkaran bagian bawah tabung (hanya 440 + 550 = 990 cm^2).',
        B: 'Menggunakan tinggi kerucut 24 cm sebagai pengganti garis pelukis s = 25 cm pada selimut kerucut.',
        C: 'Benar, hanya menghitung alas tabung + selimut tabung + selimut kerucut.',
        D: 'Miskonsepsi klasik: langsung menjumlahkan luas permukaan penuh tabung dan luas permukaan penuh kerucut (menghitung bidang impit dua kali: 1.144 + 2 \\times 154 = 1.452).',
      },
      J_highlightRumus:
        'Pada luas permukaan bangun gabungan, bidang yang saling menempel/berimpit di bagian dalam JANGAN ikut dijumlahkan.',
    },
  },
];
