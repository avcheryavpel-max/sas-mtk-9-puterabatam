import { QuizQuestion } from '../types/quiz';

export const questionsPart3: QuizQuestion[] = [
  {
    number: 31,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Translasi pada gambar.',
    difficulty: 'Sedang',
    diagram: {
      type: 'kartesius_translasi',
      title: 'Translasi Segitiga ABC menjadi Segitiga A\'B\'C\'',
      caption: 'Segitiga berwarna tosca (ABC) bergeser menjadi segitiga berwarna amber (A\'B\'C\').',
      xMin: -3,
      xMax: 7,
      yMin: -2,
      yMax: 4,
      polygon: [
        { x: -2, y: 1 },
        { x: 1, y: 1 },
        { x: -1, y: 3 },
      ],
      polygonImage: [
        { x: 3, y: -1 },
        { x: 6, y: -1 },
        { x: 4, y: 1 },
      ],
      points: [
        { x: -2, y: 1, label: 'A(-2,1)' },
        { x: 1, y: 1, label: 'B(1,1)' },
        { x: -1, y: 3, label: 'C(-1,3)' },
        { x: 3, y: -1, label: "A'(3,-1)", color: '#d97706' },
        { x: 6, y: -1, label: "B'(6,-1)", color: '#d97706' },
        { x: 4, y: 1, label: "C'(4,1)", color: '#d97706' },
      ],
      arrows: [
        { from: { x: -2, y: 1 }, to: { x: 3, y: -1 } },
      ],
    },
    questionText:
      'Berdasarkan gambar pada bidang koordinat Kartesius di atas, pasangan komponen translasi T yang menggeser segitiga ABC menjadi bayangannya segitiga A\'B\'C\' adalah ....',
    options: {
      A: '\\vec{-5}{2}',
      B: '\\vec{5}{-2}',
      C: '\\vec{5}{2}',
      D: '\\vec{-2}{5}',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Membaca pergeseran (translasi) bangun datar pada bidang Kartesius melalui selisih koordinat titik bayangan terhadap titik asal yang bersesuaian.',
      B_teoriSingkat:
        'Komponen translasi T = \\vec{a}{b} menyatakan pergeseran mendatar sebesar a satuan (kanan positif, kiri negatif) dan pergeseran tegak sebesar b satuan (atas positif, bawah negatif).',
      C_rumusUtama: 'a = x\' - x \\quad \\text{dan} \\quad b = y\' - y',
      D_diketahui: 'Dari gambar terbaca A(-2, 1) bergeser menjadi A\'(3, -1).',
      E_ditanya: 'Pasangan komponen translasi T = \\vec{a}{b}.',
      F_penyelesaian: [
        'Pilih satu pasangan titik bersesuaian, misalnya titik A(-2, 1) dan bayangannya A\'(3, -1).',
        'Hitung pergeseran mendatar (arah sumbu X): a = x\' - x = 3 - (-2) = 3 + 2 = 5 (berarti bergeser 5 satuan ke kanan).',
        'Hitung pergeseran tegak (arah sumbu Y): b = y\' - y = -1 - 1 = -2 (berarti bergeser 2 satuan ke bawah).',
        'Periksa konsistensi pada titik lain, misalnya C(-1, 3) \\to C\'(-1 + 5, 3 - 2) = C\'(4, 1), tepat sesuai gambar.',
        'Tuliskan dalam bentuk vektor translasi: T = \\vec{5}{-2}.',
      ],
      G_pemeriksaan:
        'Titik B(1, 1) ditambah \\vec{5}{-2} menghasilkan (1 + 5, 1 - 2) = (6, -1), sama persis dengan titik B\' pada gambar.',
      H_kesimpulan: 'Translasi yang memindahkan segitiga ABC adalah T = \\vec{5}{-2} (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Terbalik arah pengurangan (menghitung asal dikurangi bayangan: A - A\').',
        B: 'Benar, bergeser 5 satuan ke kanan (+5) dan 2 satuan ke bawah (-2).',
        C: 'Salah tanda pada komponen vertikal; bergeser ke bawah bernilai negatif (-2), bukan +2.',
        D: 'Tertukar antara komponen mendatar (x) dan komponen tegak (y).',
      },
      J_highlightRumus:
        'Translasi = Bayangan - Asal:  T = (x\' - x, \\, y\' - y).',
    },
  },
  {
    number: 32,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Translasi.',
    difficulty: 'Sedang',
    questionText:
      'Titik P(-4, 7) ditranslasikan oleh T = \\vec{6}{-9} menghasilkan bayangan P\'(x\', y\'). Nilai dari 2x\' - y\' adalah ....',
    options: {
      A: '-6',
      B: '2',
      C: '6',
      D: '10',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Menentukan koordinat bayangan hasil translasi titik lalu mengevaluasi ekspresi aljabar dari koordinat bayangan tersebut.',
      B_teoriSingkat:
        'Translasi menggeser setiap titik dengan menambahkan komponen translasi a pada absis x dan komponen b pada ordinat y.',
      C_rumusUtama: 'P(x, y) \\xrightarrow{T = \\vec{a}{b}} P\'(x + a, \\, y + b)',
      D_diketahui: 'Titik asal P(-4, 7) dan vektor translasi T = \\vec{6}{-9}.',
      E_ditanya: 'Nilai dari 2x\' - y\'.',
      F_penyelesaian: [
        'Hitung absis bayangan x\': x\' = -4 + 6 = 2.',
        'Hitung ordinat bayangan y\': y\' = 7 + (-9) = -2.',
        'Jadi koordinat bayangan titik P adalah P\'(2, -2).',
        'Substitusikan x\' = 2 dan y\' = -2 ke ekspresi 2x\' - y\': 2(2) - (-2) = 4 + 2 = 6.',
      ],
      G_pemeriksaan:
        'Periksa operasi bilangan bulat: -4 + 6 = 2 dan 7 - 9 = -2. Pengurangan 4 - (-2) = 4 + 2 = 6. Tepat.',
      H_kesimpulan: 'Nilai dari 2x\' - y\' adalah 6 (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Kesalahan tanda pada x\' atau menghitung -4 - 2.',
        B: 'Terjadi miskonsepsi tanda negatif: menghitung 4 - 2 = 2 alih-alih 4 - (-2) = 6.',
        C: 'Benar, P\'(2, -2) menghasilkan 2(2) - (-2) = 6.',
        D: 'Salah menghitung x\' = 4 atau y\' = -2 sehingga 2(4) - (-2) = 10.',
      },
      J_highlightRumus:
        'Bayangan translasi: x\' = x + a dan y\' = y + b.',
    },
  },
  {
    number: 33,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Translasi.',
    difficulty: 'Sedang',
    questionText:
      'Suatu titik K(x, y) ditranslasikan oleh T = \\vec{-5}{8} menghasilkan bayangan K\'(3, -2). Koordinat titik asal K adalah ....',
    options: {
      A: '(-2, -10)',
      B: '(-2, 6)',
      C: '(8, -10)',
      D: '(8, 6)',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Masalah invers translasi: menentukan koordinat titik asal (pra-bayangan) ketika koordinat bayangan dan vektor translasi diketahui.',
      B_teoriSingkat:
        'Karena x\' = x + a dan y\' = y + b, maka untuk kembali ke titik asal kita mengurangkan komponen translasi dari bayangan: x = x\' - a dan y = y\' - b.',
      C_rumusUtama: 'x = x\' - a \\quad \\text{dan} \\quad y = y\' - b',
      D_diketahui: 'Bayangan K\'(3, -2) dan translasi T = \\vec{-5}{8}.',
      E_ditanya: 'Koordinat titik asal K(x, y).',
      F_penyelesaian: [
        'Tulis persamaan untuk absis: x + (-5) = 3 \\Rightarrow x = 3 - (-5) = 3 + 5 = 8.',
        'Tulis persamaan untuk ordinat: y + 8 = -2 \\Rightarrow y = -2 - 8 = -10.',
        'Jadi koordinat titik asal adalah K(8, -10).',
      ],
      G_pemeriksaan:
        'Uji maju dari K(8, -10) dengan translasi T = \\vec{-5}{8}: K\' = (8 + (-5), \\, -10 + 8) = (3, -2). Sama persis dengan soal!',
      H_kesimpulan: 'Koordinat titik asal K adalah (8, -10) (Opsi C).',
      I_mengapaOpsiLainSalah: {
        A: 'Salah arah pada absis (menjumlahkan 3 + (-5) = -2 alih-alih mengurangkan).',
        B: 'Langsung menjumlahkan titik bayangan dengan translasi: (3 + (-5), \\, -2 + 8) = (-2, 6).',
        C: 'Benar, operasi kebalikan menghasilkan (8, -10).',
        D: 'Salah menghitung ordinat -2 + 8 = 6.',
      },
      J_highlightRumus:
        'Mencari titik asal dari bayangan: Asal = Bayangan - Translasi.',
    },
  },
  {
    number: 34,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Translasi.',
    difficulty: 'Sulit',
    questionText:
      'Garis g memiliki persamaan 2x - y + 3 = 0. Jika garis g ditranslasikan oleh T = \\vec{4}{-1}, persamaan bayangan garis g adalah ....',
    options: {
      A: '2x - y - 6 = 0',
      B: '2x - y - 4 = 0',
      C: '2x - y - 2 = 0',
      D: '2x - y + 12 = 0',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Translasi kurva/persamaan garis lurus pada bidang koordinat dengan teknik substitusi variabel asal yang dinyatakan dalam variabel bayangan.',
      B_teoriSingkat:
        'Jika setiap titik (x, y) pada garis bergeser oleh T = \\vec{a}{b} menjadi (x\', y\'), maka hubungan x = x\' - a dan y = y\' - b disubstitusikan ke persamaan garis asal.',
      C_rumusUtama:
        'x\' = x + a \\Rightarrow x = x\' - a \\quad \\text{dan} \\quad y\' = y + b \\Rightarrow y = y\' - b',
      D_diketahui: 'Persamaan garis g: 2x - y + 3 = 0 dan translasi T = \\vec{4}{-1}.',
      E_ditanya: 'Persamaan bayangan garis g.',
      F_penyelesaian: [
        'Nyatakan x\' dan y\': x\' = x + 4 dan y\' = y - 1.',
        'Ubah menjadi bentuk x dan y: x = x\' - 4 dan y = y\' + 1.',
        'Substitusikan x dan y ke persamaan garis 2x - y + 3 = 0: 2(x\' - 4) - (y\' + 1) + 3 = 0.',
        'Jabarkan dengan teliti (perhatikan tanda minus di depan kurung kedua): 2x\' - 8 - y\' - 1 + 3 = 0.',
        'Gabungkan suku konstanta (-8 - 1 + 3 = -6): 2x\' - y\' - 6 = 0.',
        'Tuliskan kembali tanpa tanda aksen sebagai persamaan bayangan: 2x - y - 6 = 0.',
      ],
      G_pemeriksaan:
        'Ambil satu titik sembarang pada garis asal 2x - y + 3 = 0, misalnya (0, 3) karena 2(0) - 3 + 3 = 0. Translasikan (0, 3) dengan \\vec{4}{-1} menjadi (4, 2). Uji (4, 2) ke hasil: 2(4) - 2 - 6 = 8 - 8 = 0. Benar!',
      H_kesimpulan: 'Persamaan bayangan garis g adalah 2x - y - 6 = 0 (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, substitusi invers x = x\' - 4 dan y = y\' + 1 dilakukan secara tepat.',
        B: 'Kesalahan tanda saat membuka -(y\' + 1) menjadi -y\' + 1 sehingga -8 + 1 + 3 = -4.',
        C: 'Lupa mengalikan angka -4 dengan koefisien 2 (menulis 2x\' - 4 - y\' - 1 + 3 = 2x\' - y\' - 2).',
        D: 'Salah mensubstitusi x = x\' + 4 dan y = y\' - 1 (tidak membalik tanda saat pindah ruas).',
      },
      J_highlightRumus:
        'Pada translasi persamaan garis oleh T = \\vec{a}{b}, ganti x dengan (x - a) dan ganti y dengan (y - b).',
    },
  },
  {
    number: 35,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Translasi berurutan.',
    difficulty: 'Sedang',
    diagram: {
      type: 'kartesius_translasi',
      title: 'Ilustrasi Komposisi Translasi Dua Tahap pada Titik M',
      caption: 'Titik asal M(-2, 5) digeser berturut-turut oleh T₁ dan T₂.',
      xMin: -4,
      xMax: 7,
      yMin: -1,
      yMax: 9,
      points: [
        { x: -2, y: 5, label: 'M(-2,5)' },
      ],
    },
    questionText:
      'Titik M(-2, 5) ditranslasikan berturut-turut oleh T_1 = \\vec{7}{-3} dan dilanjutkan dengan T_2 = \\vec{-4}{6}. Koordinat bayangan akhir titik M adalah ....',
    options: {
      A: '(-5, 2)',
      B: '(1, 8)',
      C: '(5, 2)',
      D: '(9, 8)',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Komposisi (penggabungan) dua buah translasi yang dilakukan secara berurutan pada satu titik.',
      B_teoriSingkat:
        'Translasi berurutan oleh T_1 lalu T_2 ekuivalen dengan satu translasi tunggal T_{total} = T_1 + T_2, yaitu menjumlahkan komponen-komponen seletak kedua vektor translasi.',
      C_rumusUtama:
        'T_{total} = T_1 + T_2 = \\vec{a_1 + a_2}{b_1 + b_2} \\quad \\text{dan} \\quad M\'\' = (x + a_1 + a_2, \\, y + b_1 + b_2)',
      D_diketahui: 'Titik awal M(-2, 5), T_1 = \\vec{7}{-3}, dan T_2 = \\vec{-4}{6}.',
      E_ditanya: 'Koordinat bayangan akhir M\'\'.',
      F_penyelesaian: [
        'Tahap 1: Translasikan M(-2, 5) oleh T_1 = \\vec{7}{-3} sehingga M\' = (-2 + 7, \\, 5 + (-3)) = (5, 2).',
        'Tahap 2: Translasikan M\'(5, 2) oleh T_2 = \\vec{-4}{6} sehingga M\'\' = (5 + (-4), \\, 2 + 6) = (1, 8).',
      ],
      G_pemeriksaan:
        'Menggunakan translasi gabungan: T_{total} = \\vec{7 + (-4)}{-3 + 6} = \\vec{3}{3}. Maka M\'\' = (-2 + 3, \\, 5 + 3) = (1, 8). Hasilnya sama persis!',
      H_kesimpulan: 'Koordinat bayangan akhir titik M adalah (1, 8) (Opsi B).',
      I_mengapaOpsiLainSalah: {
        A: 'Kesalahan operasi pengurangan atau urutan tanda pada translasi.',
        B: 'Benar, pergeseran total (3, 3) dari (-2, 5) menghasilkan (1, 8).',
        C: '(5, 2) baru merupakan bayangan tahap pertama (M\'), belum dilanjutkan dengan T_2.',
        D: 'Menjumlahkan |-4| = +4 pada absis (5 + 4 = 9) sehingga melupakan tanda negatif.',
      },
      J_highlightRumus:
        'Komposisi dua translasi T_1 dilanjutkan T_2 cukup dijumlahkan vektornya: T = T_1 + T_2.',
    },
  },
  {
    number: 36,
    topicId: 'translasi',
    topicTitle: 'Translasi',
    indicator: 'Menentukan nilai a dan b pada translasi.',
    difficulty: 'Sulit',
    questionText:
      'Diketahui titik A(2a - 1, \\, b + 3) ditranslasikan oleh T = \\vec{4}{-5} sehingga menghasilkan bayangan A\'(9, -4). Nilai dari a + 2b adalah ....',
    options: {
      A: '-1',
      B: '1',
      C: '3',
      D: '7',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Menyelesaikan persamaan linear satu variabel dari hubungan kesamaan koordinat pada transformasi translasi untuk menentukan nilai parameter a dan b.',
      B_teoriSingkat:
        'Dua pasangan koordinat (x_1, y_1) dan (x_2, y_2) bernilai sama jika dan hanya jika absisnya sama (x_1 = x_2) dan ordinatnya sama (y_1 = y_2).',
      C_rumusUtama: '(x + p, \\, y + q) = (x\', y\') \\Rightarrow x + p = x\' \\text{ dan } y + q = y\'',
      D_diketahui: 'Titik A(2a - 1, \\, b + 3), translasi T = \\vec{4}{-5}, dan bayangan A\'(9, -4).',
      E_ditanya: 'Nilai dari a + 2b.',
      F_penyelesaian: [
        'Bentuk persamaan untuk komponen absis (sumbu X): (2a - 1) + 4 = 9.',
        'Selesaikan untuk a: 2a + 3 = 9 \\Rightarrow 2a = 9 - 3 \\Rightarrow 2a = 6 \\Rightarrow a = 3.',
        'Bentuk persamaan untuk komponen ordinat (sumbu Y): (b + 3) + (-5) = -4.',
        'Selesaikan untuk b: b - 2 = -4 \\Rightarrow b = -4 + 2 \\Rightarrow b = -2.',
        'Hitung nilai a + 2b = 3 + 2(-2) = 3 - 4 = -1.',
      ],
      G_pemeriksaan:
        'Substitusi a = 3 dan b = -2 ke titik asal: A = (2(3) - 1, \\, -2 + 3) = (5, 1). Geser (5, 1) dengan \\vec{4}{-5} menghasilkan (5 + 4, \\, 1 - 5) = (9, -4). Cocok dengan A\'(9, -4)!',
      H_kesimpulan: 'Nilai dari a + 2b adalah -1 (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, a = 3 dan b = -2 memberikan a + 2b = -1.',
        B: 'Menghitung a + b = 3 + (-2) = 1 (lupa mengalikan b dengan 2).',
        C: 'Salah menyelesaikan 2a - 1 - 4 = 9 menjadi a = 7 sehingga 7 + 2(-2) = 3.',
        D: 'Salah tanda saat mencari b (mengira b = +2) sehingga 3 + 2(2) = 7.',
      },
      J_highlightRumus:
        'Samakan koordinat masing-masing sumbu secara terpisah: Absis = Absis, Ordinat = Ordinat.',
    },
  },
  {
    number: 37,
    topicId: 'pencerminan',
    topicTitle: 'Pencerminan',
    indicator: 'Sifat-sifat pencerminan.',
    difficulty: 'Sedang',
    diagram: {
      type: 'kartesius_refleksi',
      title: 'Ilustrasi Pencerminan Bangun Datar terhadap Garis Cermin (Sumbu Y)',
      caption: 'Bangun di kanan dicerminkan terhadap garis tegak sumbu Y menghasilkan bayangan di kiri.',
      axis: 'y',
      xMin: -5,
      xMax: 5,
      yMin: -1,
      yMax: 5,
      polygon: [
        { x: 1, y: 1 },
        { x: 4, y: 1 },
        { x: 4, y: 3 },
      ],
      polygonImage: [
        { x: -1, y: 1 },
        { x: -4, y: 1 },
        { x: -4, y: 3 },
      ],
      points: [
        { x: 1, y: 1, label: 'P' },
        { x: 4, y: 1, label: 'Q' },
        { x: 4, y: 3, label: 'R' },
        { x: -1, y: 1, label: "P'", color: '#d97706' },
        { x: -4, y: 1, label: "Q'", color: '#d97706' },
        { x: -4, y: 3, label: "R'", color: '#d97706' },
      ],
    },
    questionText:
      'Perhatikan gambar pencerminan bangun datar di atas. Berdasarkan sifat-sifat pencerminan (refleksi) dalam geometri transformasi, pernyataan yang BENAR adalah ....',
    options: {
      A: 'Ukuran bayangan berubah menjadi lebih kecil atau lebih besar tergantung jaraknya ke cermin.',
      B: 'Garis yang menghubungkan setiap titik asal dengan bayangannya selalu tegak lurus terhadap garis cermin.',
      C: 'Jarak suatu titik asal ke garis cermin selalu dua kali lipat jarak bayangannya ke garis cermin.',
      D: 'Orientasi (arah urutan titik) bangun bayangan selalu searah dan sama persis tanpa terbalik dengan bangun asalnya.',
    },
    correctOption: 'B',
    explanation: {
      A_konsepDasar:
        'Memahami sifat invarian (kekekalan bentuk dan ukuran) serta hubungan jarak dan ketegaklurusan pada transformasi refleksi (pencerminan).',
      B_teoriSingkat:
        'Pencerminan merupakan transformasi isometri, artinya bangun hasil pencerminan selalu kongruen (bentuk dan ukuran sama persis) dengan bangun asal, berjarak sama terhadap cermin, dan arah orientasinya berkebalikan.',
      C_rumusUtama:
        '1)\\; \\text{Bangun asal} \\cong \\text{Bayangan} \\quad 2)\\; d(\\text{asal, cermin}) = d(\\text{bayangan, cermin}) \\quad 3)\\; PP\' \\perp \\text{cermin}',
      D_diketahui: 'Diagram pencerminan segitiga PQR menjadi segitiga P\'Q\'R\' terhadap sumbu cermin vertikal.',
      E_ditanya: 'Pernyataan mengenai sifat pencerminan yang benar.',
      F_penyelesaian: [
        'Evaluasi Opsi A: Salah, refleksi mempertahankan panjang sisi dan besar sudut sehingga ukuran bayangan selalu sama persis (kongruen) dengan bangun asal.',
        'Evaluasi Opsi B: Benar, ruas garis penghubung titik P dan bayangannya P\' memotong garis cermin tepat membentuk sudut 90 derajat (tegak lurus) dan terbagi dua sama panjang oleh cermin.',
        'Evaluasi Opsi C: Salah, jarak benda ke cermin sama dengan (1 kali) jarak bayangan ke cermin.',
        'Evaluasi Opsi D: Salah, pencerminan membalik orientasi bangun (seperti huruf di depan cermin atau tangan kiri menjadi bayangan tangan kanan).',
      ],
      G_pemeriksaan:
        'Lihat pada gambar: jarak Q(4, 1) ke sumbu Y adalah 4 satuan, sama dengan jarak Q\'(-4, 1) ke sumbu Y, dan ruas QQ\' mendatar sejajar sumbu X sehingga tegak lurus terhadap cermin sumbu Y.',
      H_kesimpulan: 'Pernyataan yang benar adalah Opsi B.',
      I_mengapaOpsiLainSalah: {
        A: 'Perubahan ukuran adalah sifat dilatasi, bukan pencerminan.',
        B: 'Benar, ruas garis titik asal ke bayangan selalu tegak lurus dengan garis cermin.',
        C: 'Jarak asal ke cermin dan jarak bayangan ke cermin selalu sama panjang.',
        D: 'Orientasi bangun bayangan berlawanan/terbalik (misalnya urutan P-Q-R berlawanan arah jarum jam menjadi P\'-Q\'-R\' searah jarum jam).',
      },
      J_highlightRumus:
        '3 Sifat Utama Pencerminan: (1) Bentuk & ukuran sama; (2) Jarak ke cermin sama; (3) Ruas penghubung titik-bayangan tegak lurus cermin.',
    },
  },
  {
    number: 38,
    topicId: 'pencerminan',
    topicTitle: 'Pencerminan',
    indicator: 'Contoh pencerminan.',
    difficulty: 'Mudah',
    questionText:
      'Peristiwa atau aktivitas berikut yang merupakan contoh paling tepat dari penerapan konsep pencerminan (refleksi) dalam kehidupan sehari-hari adalah ....',
    options: {
      A: 'Laci meja belajar yang ditarik lurus keluar sejauh 30 cm.',
      B: 'Jarum panjang jam dinding yang bergerak dari angka 12 menuju angka 3.',
      C: 'Bayangan pemandangan gunung yang tampak simetris pada permukaan air danau yang tenang.',
      D: 'Memperbesar tampilan foto pada layar ponsel pintar menggunakan gerakan dua jari.',
    },
    correctOption: 'C',
    explanation: {
      A_konsepDasar:
        'Membedakan empat jenis transformasi geometri (translasi, rotasi, refleksi, dan dilatasi) melalui fenomena nyata sehari-hari.',
      B_teoriSingkat:
        'Pencerminan (refleksi) memantulkan suatu objek terhadap suatu garis atau bidang simetri (cermin) sehingga posisi terbalik secara simetris dengan jarak dan ukuran tetap.',
      C_rumusUtama:
        'Pergeseran = \\text{Translasi};\\; Perputaran = \\text{Rotasi};\\; Pemantulan = \\text{Refleksi};\\; Perbesaran = \\text{Dilatasi}',
      D_diketahui: 'Empat peristiwa sehari-hari pada opsi A, B, C, dan D.',
      E_ditanya: 'Peristiwa yang merupakan contoh pencerminan (refleksi).',
      F_penyelesaian: [
        'Analisis Opsi A: Laci meja ditarik lurus mengalami pergeseran posisi tanpa mengubah arah ataupun ukuran. Ini merupakan contoh TRANSLASI.',
        'Analisis Opsi B: Jarum jam bergerak memutar berpusat pada poros tengah jam. Ini merupakan contoh ROTASI.',
        'Analisis Opsi C: Permukaan air danau yang tenang bertindak sebagai cermin datar horizontal yang memantulkan gunung secara simetris dan terbalik vertikal. Ini merupakan contoh REFLEKSI (pencerminan).',
        'Analisis Opsi D: Memperbesar ukuran foto mengubah ukuran benda dengan faktor skala tertentu. Ini merupakan contoh DILATASI.',
      ],
      G_pemeriksaan:
        'Keempat opsi masing-masing mewakili satu jenis transformasi geometri di kelas IX, dan hanya Opsi C yang menunjukkan pemantulan simetris terhadap bidang batas.',
      H_kesimpulan: 'Contoh pencerminan yang tepat adalah Opsi C.',
      I_mengapaOpsiLainSalah: {
        A: 'Gerakan menarik laci lurus merupakan translasi (pergeseran).',
        B: 'Gerakan jarum jam merupakan rotasi (perputaran).',
        C: 'Benar, permukaan air tenang memantulkan objek layaknya cermin datar.',
        D: 'Memperbesar foto pada layar merupakan dilatasi (perubahan ukuran).',
      },
      J_highlightRumus:
        'Kata kunci Pencerminan: cermin, pantulan simetris, sumbu simetri lipat.',
    },
  },
  {
    number: 39,
    topicId: 'pencerminan',
    topicTitle: 'Pencerminan',
    indicator: 'Refleksi terhadap sumbu Y.',
    difficulty: 'Sedang',
    diagram: {
      type: 'kartesius_refleksi',
      title: 'Segitiga PQR pada Bidang Koordinat Kartesius',
      caption: 'Segitiga PQR memiliki titik sudut P(2, 1), Q(5, 1), dan R(5, 5).',
      axis: 'y',
      xMin: -6,
      xMax: 6,
      yMin: -1,
      yMax: 6,
      polygon: [
        { x: 2, y: 1 },
        { x: 5, y: 1 },
        { x: 5, y: 5 },
      ],
      points: [
        { x: 2, y: 1, label: 'P(2,1)' },
        { x: 5, y: 1, label: 'Q(5,1)' },
        { x: 5, y: 5, label: 'R(5,5)' },
      ],
    },
    questionText:
      'Segitiga PQR pada bidang koordinat Kartesius di atas dicerminkan terhadap sumbu Y sehingga menghasilkan bayangan segitiga P\'Q\'R\'. Jumlah seluruh absis (koordinat x\') dari titik P\', Q\', dan R\' adalah ....',
    options: {
      A: '-12',
      B: '-7',
      C: '7',
      D: '12',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Menentukan bayangan beberapa titik sudut bangun datar akibat pencerminan terhadap sumbu Y, lalu menjumlahkan komponen absisnya.',
      B_teoriSingkat:
        'Jika suatu titik A(x, y) dicerminkan terhadap sumbu Y (garis x = 0), letaknya berpindah ke sisi seberang sumbu Y dengan jarak vertikal yang tetap. Akibatnya nilai x berubah tanda menjadi -x, sedangkan nilai y tetap.',
      C_rumusUtama: 'A(x, y) \\xrightarrow{\\text{Refleksi Sumbu } Y} A\'(-x, y)',
      D_diketahui: 'Titik sudut segitiga P(2, 1), Q(5, 1), dan R(5, 5).',
      E_ditanya: 'Jumlah seluruh absis bayangan: x_{P\'} + x_{Q\'} + x_{R\'}.',
      F_penyelesaian: [
        'Cerminkan P(2, 1) terhadap sumbu Y: P\' = (-2, 1), sehingga absisnya -2.',
        'Cerminkan Q(5, 1) terhadap sumbu Y: Q\' = (-5, 1), sehingga absisnya -5.',
        'Cerminkan R(5, 5) terhadap sumbu Y: R\' = (-5, 5), sehingga absisnya -5.',
        'Jumlahkan ketiga nilai absis bayangan: (-2) + (-5) + (-5) = -12.',
      ],
      G_pemeriksaan:
        'Jumlah absis titik asal adalah 2 + 5 + 5 = 12. Karena pencerminan terhadap sumbu Y membalik tanda semua absis, jumlah absis bayangannya pasti -12. Tepat.',
      H_kesimpulan: 'Jumlah seluruh absis titik bayangan adalah -12 (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, (-2) + (-5) + (-5) = -12.',
        B: 'Kesalahan hanya menjumlahkan dua titik atau menjumlahkan -(2 + 5) = -7.',
        C: 'Menjumlahkan ordinat y\' (1 + 1 + 5 = 7) akibat tertukar antara absis dan ordinat, atau kesalahan lain.',
        D: 'Tidak membalik tanda absis saat refleksi terhadap sumbu Y (tertukar dengan aturan refleksi sumbu X).',
      },
      J_highlightRumus:
        'Refleksi terhadap Sumbu Y: x berubah tanda (-x), y tetap \\Rightarrow (x, y) \\to (-x, y).',
    },
  },
  {
    number: 40,
    topicId: 'pencerminan',
    topicTitle: 'Pencerminan',
    indicator: 'Refleksi terhadap sumbu X.',
    difficulty: 'Sulit',
    questionText:
      'Titik A(2k - 5, \\, 3k + 1) dicerminkan terhadap sumbu X sehingga menghasilkan bayangan A\'(3, -13). Nilai k dan koordinat titik asal A berturut-turut adalah ....',
    options: {
      A: 'k = 4 dan A(3, 13)',
      B: 'k = 4 dan A(-3, -13)',
      C: 'k = -4 dan A(3, 13)',
      D: 'k = 1 dan A(-3, 4)',
    },
    correctOption: 'A',
    explanation: {
      A_konsepDasar:
        'Menggabungkan aturan refleksi terhadap sumbu X dengan penyelesaian persamaan aljabar untuk menentukan nilai parameter k dan koordinat titik asal.',
      B_teoriSingkat:
        'Pada pencerminan terhadap sumbu X (garis y = 0), jarak titik terhadap sumbu X tetap tetapi berpindah sisi antara atas dan bawah. Oleh karena itu nilai x tetap, sedangkan nilai y berubah tanda menjadi -y.',
      C_rumusUtama: 'A(x, y) \\xrightarrow{\\text{Refleksi Sumbu } X} A\'(x, -y)',
      D_diketahui: 'Titik asal A(2k - 5, \\, 3k + 1) dan hasil refleksi terhadap sumbu X adalah A\'(3, -13).',
      E_ditanya: 'Nilai k dan koordinat titik asal A.',
      F_penyelesaian: [
        'Tuliskan bayangan titik A menurut aturan refleksi terhadap sumbu X: A\' = (2k - 5, \\, -(3k + 1)).',
        'Samakan absisnya dengan A\'(3, -13): 2k - 5 = 3 \\Rightarrow 2k = 8 \\Rightarrow k = 4.',
        'Verifikasi konsistensi nilai k melalui persamaan ordinat: -(3k + 1) = -13 \\Rightarrow 3k + 1 = 13 \\Rightarrow 3k = 12 \\Rightarrow k = 4 (konsisten!).',
        'Substitusikan k = 4 ke koordinat titik A: x = 2(4) - 5 = 8 - 5 = 3, dan y = 3(4) + 1 = 12 + 1 = 13.',
        'Jadi titik asal adalah A(3, 13).',
      ],
      G_pemeriksaan:
        'Cerminkan A(3, 13) terhadap sumbu X: absis tetap 3, ordinat menjadi -13, diperoleh A\'(3, -13). Sama persis dengan yang diketahui di soal!',
      H_kesimpulan: 'Nilai k = 4 dan koordinat titik A(3, 13) (Opsi A).',
      I_mengapaOpsiLainSalah: {
        A: 'Benar, kedua persamaan menghasilkan k = 4 dan A(3, 13).',
        B: 'Mengira refleksi sumbu X membalik absis sekaligus mempertahankan ordinat negatif.',
        C: 'Salah tanda saat menyelesaikan 2k = 8 atau 3k = 12 menjadi k = -4.',
        D: 'Salah memindahkan -5 pada 2k - 5 = 3 menjadi 2k = 3 - 5 atau salah hitung.',
      },
      J_highlightRumus:
        'Refleksi terhadap Sumbu X: x tetap, y berubah tanda (-y) \\Rightarrow (x, y) \\to (x, -y).',
    },
  },
];
