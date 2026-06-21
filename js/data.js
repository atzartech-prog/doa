// Data 100 Doa Islami auto-parsed from doa.txt
const DOA_DATA = [
  {
    "id": 1,
    "title": "Doa Sapu Jagat (Memohon Kebaikan Dunia & Akhirat)",
    "category": "KAWANAN UTAMA",
    "lafadz": "رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ",
    "latin": "Rabbana atina fid-dunya hasanataw wa fil-akhirati hasanataw wa qina 'adzaban-nar.",
    "artinya": "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.",
    "sumber": "QS. Al-Baqarah: 201 dan HR. Bukhari & Muslim.",
    "amalan": ""
  },
  {
    "id": 2,
    "title": "Doa Keteguhan Iman",
    "category": "KAWANAN UTAMA",
    "lafadz": "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    "latin": "Ya Muqallibal qulub, tsabbit qalbi 'ala dinik.",
    "artinya": "Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.",
    "sumber": "HR. Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 3,
    "title": "Doa Memohon Ilmu, Rezeki, dan Amal yang Diterima",
    "category": "KAWANAN UTAMA",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    "latin": "Allahumma inni as-aluka 'ilman nafi'an, wa rizqan thayyiban, wa 'amalan mutaqabbalan.",
    "artinya": "Ya Allah, sungguh aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik, dan amal yang diterima.",
    "sumber": "HR. Ibnu Majah dan Ahmad.",
    "amalan": ""
  },
  {
    "id": 4,
    "title": "Doa Taubat Nabi Yunus (Keluar dari Kesulitan)",
    "category": "KAWANAN UTAMA",
    "lafadz": "لَّآ اِلٰهَ اِلَّآ اَنْتَ سُبْحٰنَكَ اِنِّيْ كُنْتُ مِنَ الظّٰلِمِيْنَ",
    "latin": "La ilaha illa anta subhanaka inni kuntu minaz-zhalimin.",
    "artinya": "Tidak ada Tuhan selain Engkau. Maha Suci Engkau, sesungguhnya aku adalah termasuk orang-orang yang zalim.",
    "sumber": "QS. Al-Anbiya: 87 dan HR. Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 5,
    "title": "Doa Kelapangan Hati dan Kemudahan Urusan",
    "category": "KAWANAN UTAMA",
    "lafadz": "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي",
    "latin": "Rabbisy-syrahli sadri, wa yassirli amri, wahlul 'uqdatam mil-lisani, yafqahu qauli.",
    "artinya": "Ya Tuhanku, lapangkanlah dadaku, mudahkanlah urusanku, dan lepaskanlah kekakuan dari lidahku, agar mereka mengerti perkataanku.",
    "sumber": "QS. Thaha: 25-28.",
    "amalan": ""
  },
  {
    "id": 6,
    "title": "Doa untuk Kedua Orang Tua",
    "category": "KAWANAN UTAMA",
    "lafadz": "رَّبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيٰنِيْ صَغِيْرًا",
    "latin": "Rabbighfir li wa liwalidayya warhamhuma kama rabbayani shaghira.",
    "artinya": "Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah keduanya sebagaimana mereka berdua telah mendidik aku di waktu kecil.",
    "sumber": "Sari pati perintah Allah di QS. Al-Isra: 24.",
    "amalan": ""
  },
  {
    "id": 7,
    "title": "Doa Berlindung dari Sifat Malas dan Utang",
    "category": "KAWANAN UTAMA",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    "latin": "Allahumma inni a'udzu bika minal hammi wal hazani, wal 'ajzi wal kasali, wal bukhli wal jubni, wa dhala'id-daini wa ghalabatir-rijal.",
    "artinya": "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari keluh kesah dan rasa sedih, dari kelemahan dan kemalasan, dari sifat bakhil dan penakut, serta dari cengkraman utang dan penindasan orang.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 8,
    "title": "Doa Berlindung dari Penyakit Berbahaya",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الأَسْقَامِ",
    "latin": "Allahumma inni a'udzu bika minal barashi wal jununi wal judzami wa min sayyi-il asqam.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari penyakit sopak (belang), gila, kusta, dan dari segala penyakit yang buruk/mengerikan.",
    "sumber": "HR. Abu Dawud dan Ahmad.",
    "amalan": ""
  },
  {
    "id": 9,
    "title": "Doa Perlindungan Pagi dan Petang (Bismillahilladzi...)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "latin": "Bismillahilladzi la yadhurru ma'asmihi syai-un fil ardhi wa la fis-sama'i wa huwas-sami'ul 'alim.",
    "artinya": "\"Dengan nama Allah yang bila disebut, segala sesuatu di bumi dan langit tidak akan berbahaya. Dan Dia Maha Mendengar lagi Maha Mengetahui.\" (Dibaca 3x).",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 10,
    "title": "Doa Perlindungan dari Kejahatan Makhluk (Doa Khula)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "latin": "A'udzu bikalimatillahit-tammati min syarri ma khalaq.",
    "artinya": "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 11,
    "title": "Doa Berlindung dari Fitnah Dajjal dan Siksa Kubur (Sebelum Salam)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
    "latin": "Allahumma inni a'udzu bika min 'adzabi jahannama wa min 'adzabil qabri wa min fitnatil mahya wal mamati wa min syarri fitnatil masihid-dajjal.",
    "artinya": "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari azab neraka Jahannam, dari azab kubur, dari fitnah kehidupan dan kematian, dan dari kejahatan fitnah Al-Masih Ad-Dajjal.",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 12,
    "title": "Doa Berlindung dari Kejelekan Pendengaran, Penglihatan, dan Lisan",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي، وَمِنْ شَرِّ مَنِيِّي",
    "latin": "Allahumma inni a'udzu bika min syarri sam'i, wa min syarri bashari, wa min syarri lisani, wa min syarri qalbi, wa min syarri maniyyi.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari kejelekan pendengaranku, kejelekan penglihatanku, kejelekan lisanku, kejelekan hatiku, dan kejelekan air maniku.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 13,
    "title": "Doa Perlindungan Total (Ayat Kursi)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ... (hingga akhir ayat)",
    "latin": "Allahu la ilaha illa huwal hayyul qayyum, la ta'khudzuhu sinatuw-wa la nawm...",
    "artinya": "Allah, tidak ada Tuhan melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya)...",
    "sumber": "QS. Al-Baqarah: 255 dan HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 14,
    "title": "Doa Mohon Keselamatan Agama, Dunia, dan Keluarga",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دُنْيَايَ وَدِينِي وَأَهْلِي وَمَالِي",
    "latin": "Allahumma inni as-alukal 'afwa wal 'afiyata fi dunyaya wa dini wa ahli wa mali.",
    "artinya": "Ya Allah, sesungguhnya aku memohon ampunan dan keselamatan dalam urusan duniaku, agamaku, keluargaku, dan hartaku.",
    "sumber": "HR. Abu Dawud dan Ibnu Majah.",
    "amalan": ""
  },
  {
    "id": 15,
    "title": "Doa Berlindung dari Musibah yang Berat",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلاَءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الأَعْدَاءِ",
    "latin": "Allahumma inni a'udzu bika min jahdil bala-i, wa darakis-syaqa-i, wa suu-il qadha-i, wa syamatatil a'da'.",
    "artinya": "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari beban musibah yang berat, kesengsaraan yang menimpa, takdir yang buruk, dan kegembiraan musuh atas kemalangan yang menimpaku.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 16,
    "title": "Doa Saat Takut pada Suatu Kaum/Musuh",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ",
    "latin": "Allahumma inna naj'aluka fi nuhurihim wa na'udzu bika min syururihim.",
    "artinya": "Ya Allah, sesungguhnya kami menjadikan Engkau di leher mereka (untuk menghadapi mereka) dan kami berlindung kepada-Mu dari kejahatan mereka.",
    "sumber": "HR. Abu Dawud dan Ahmad.",
    "amalan": ""
  },
  {
    "id": 17,
    "title": "Doa Berlindung dari Hilangnya Nikmat Allah",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
    "latin": "Allahumma inni a'udzu bika min zawali ni'matik, wa tahawwuli 'afiyatik, wa fuja-ati niqmatik, wa jami'i sakhatik.",
    "artinya": "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari hilangnya kenikmatan yang telah Engkau berikan, dari berubahnya kesehatan yang Engkau anugerahkan, dari siksa-Mu yang datang tiba-tiba, dan dari segala kemurkaan-Mu.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 18,
    "title": "Doa Singgah di Suatu Tempat Baru (Agar Tidak Diganggu)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "latin": "A'udzu bikalimatillahit-tammati min syarri ma khalaq.",
    "artinya": "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 19,
    "title": "Doa Keluar Rumah Agar Dilindungi dan Dipandu",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "latin": "Bismillahi tawakkaltu 'alallah, la hawla wa la quwwata illa billah.",
    "artinya": "Dengan nama Allah, aku bertawakal kepada Allah. Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 20,
    "title": "Doa Masuk Rumah",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    "latin": "Allahumma inni as-aluka khairal maulaji wa khairal makhraji bismillahi walajna wa bismillahi kharajna wa 'alallahi rabbina tawakkalna.",
    "artinya": "Ya Allah, sesungguhnya aku memohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar. Dengan nama Allah kami masuk, dan dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
    "sumber": "HR. Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 21,
    "title": "Doa Berlindung dari Syaitan Sebelum Tidur (Surah Mu'awwidzatain)",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "",
    "latin": "",
    "artinya": "",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": "Membaca Surah Al-Ikhlas, Al-Falaq, dan An-Nas lalu ditiupkan ke kedua telapak tangan dan diusapkan ke seluruh tubuh."
  },
  {
    "id": 22,
    "title": "Doa Berlindung dari Kejahatan Diri Sendiri dan Setan",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ",
    "latin": "Allahumma 'alimal ghaibi was-syahadati fathiras-samawati wal ardhi, rabba kulli syai-in wa malikah, asyhadu alla ilaha illa anta, a'udzu bika min syarri nafsi wa min syarri-syhaithani wa syirkihi.",
    "artinya": "Ya Allah, Yang Mengetahui yang gaib dan yang nyata, Pencipta langit dan bumi, Tuhan segala sesuatu dan Pemiliknya. Aku bersaksi bahwa tidak ada Tuhan selain Engkau. Aku berlindung kepada-Mu dari kejahatan diriku sendiri dan dari kejahatan setan serta sekutunya.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 23,
    "title": "Doa Perlindungan Anak-Anak dari Gangguan Setan/Ain",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    "latin": "U'idzukuma bikalimatillahit-tammati min kulli syaithaniw-wa hammatin wa min kulli 'ainil-lammah.",
    "artinya": "Aku perlindungkan kamu berdua dengan kalimat-kalimat Allah yang sempurna dari segala setan, binatang berbisa, dan dari segala pandangan mata yang jahat ('ain).",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 24,
    "title": "Doa Berlindung dari Ilmu yang Tidak Bermanfaat",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
    "latin": "Allahumma inni a'udzu bika min 'ilmin la yanfa', wa min qalbin la yakhsya', wa min nafsin la tasyba', wa min da'watin la yustajabu laha.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari ilmu yang tidak bermanfaat, hati yang tidak khusyuk, nafsu yang tidak pernah kenyang, dan doa yang tidak dikabulkan.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 25,
    "title": "Doa Berlindung dari Kerusakan Akhlak dan Hawa Nafsu",
    "category": "DOA PERLINDUNGAN & KEAMANAN",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الأَخْلاَقِ وَالأَعْمَالِ وَالأَهْوَاءِ",
    "latin": "Allahumma inni a'udzu bika min munkaratil akhlaqi wal a'mali wal ahwa'.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari akhlak, amal, dan hawa nafsu yang mungkar.",
    "sumber": "HR. Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 26,
    "title": "Sayyidul Istighfar (Pemimpin Istighfar)",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    "latin": "Allahumma anta rabbi la ilaha illa anta khalaqtani wa ana 'abduka wa ana 'ala 'ahdika wa wa'dika mastatha'tu a'udzu bika min syarri ma shana'tu abu-u laka bini'matika 'alayya wa abu-u bidzanbi faghfir li fa-innahu la yaghfirudz-dzunuba illa anta.",
    "artinya": "Ya Allah, Engkau adalah Tuhanku, tidak ada Tuhan selain Engkau. Engkau yang menciptakan aku dan aku adalah hamba-Mu. Aku berada di atas janji-Mu sekuat kemampuanku. Aku berlindung kepada-Mu dari keburukan apa yang kuperbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku, maka ampunilah aku. Karena sesungguhnya tidak ada yang mengampuni dosa-dosa selain Engkau.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 27,
    "title": "Doa Taubat Nabi Adam dan Hawa",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    "latin": "Rabbana zhalamna anfusana wa il-lam taghfir lana wa tarhamna lanakunanna minal khasirin.",
    "artinya": "Ya Tuhan kami, kami telah menganiaya diri kami sendiri, dan jika Engkau tidak mengampuni kami dan memberi rahmat kepada kami, niscaya pastilah kami termasuk orang-orang yang merugi.",
    "sumber": "QS. Al-A'raf: 23.",
    "amalan": ""
  },
  {
    "id": 28,
    "title": "Doa Memohon Ampunan Dosa yang Lalu dan Akan Datang",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ وَمَا أَسْرَفْتُ وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي",
    "latin": "Allahumma-ghfirli ma qaddamtu wa ma akhkhartu wa ma asrartu wa ma a'lantu wa ma asraftu wa ma anta a'lamu bihi minni.",
    "artinya": "Ya Allah, ampunilah dosa-dosaku yang telah lalu dan yang akan datang, yang aku lakukan secara sembunyi-sembunyi dan secara terang-terangan, yang aku lakukan secara berlebihan, dan dosa yang Engkau lebih mengetahuinya daripadaku.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 29,
    "title": "Doa Istighfar Majelis (Penghapus Dosa Perkataan)",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    "latin": "Subhanakallahumma wa bihamdika, asyhadu alla ilaha illa anta, astaghfiruka wa atubu ilaika.",
    "artinya": "Maha Suci Engkau, ya Allah, dan dengan memuji-Mu, aku bersaksi bahwa tidak ada Tuhan selain Engkau, aku memohon ampunan-Mu dan aku bertaubat kepada-Mu.",
    "sumber": "HR. Tirmidzi dan Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 30,
    "title": "Doa Memohon Ampunan untuk Diri Sendiri dan Orang Beriman",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
    "latin": "Rabbana-ghfir lana wa li-ikhwaninalladzina sabaquna bil imani wa la taj'al fi qulubina ghillal-lilladzina amanu rabbana innaka ra'ufur-rahim.",
    "artinya": "Ya Tuhan kami, beri ampunlah kami dan saudara-saudara kami yang telah beriman lebih dahulu dari kami, dan janganlah Engkau membiarkan kedengkian dalam hati kami terhadap orang-orang yang beriman; Ya Tuhan kami, Sesungguhnya Engkau Maha Penyantun lagi Maha Penyayang.",
    "sumber": "QS. Al-Hasyr: 10.",
    "amalan": ""
  },
  {
    "id": 31,
    "title": "Doa Taubat di Malam Lailatul Qadar",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    "latin": "Allahumma innaka 'afuwwun tuhibbul 'afwa fa'fu 'anni.",
    "artinya": "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan Engkau menyukai ampunan, maka maafkanlah aku.",
    "sumber": "HR. Tirmidzi dan Ibnu Majah.",
    "amalan": ""
  },
  {
    "id": 32,
    "title": "Doa Mohon Ampunan dari Sifat Malas & Dosa Berlebihan",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "latin": "Rabbana-ghfir lana dzunubana wa israfana fi amrina wa tsabbit aqdamana wanshurna 'alal qaumil kafirin.",
    "artinya": "Ya Tuhan kami, ampunilah dosa-dosaku dan tindakan-tindaram kami yang berlebih-lebihan dalam urusan kami dan tetapkanlah pendirian kami, dan tolonglah kami terhadap kaum yang kafir.",
    "sumber": "QS. Ali 'Imran: 147.",
    "amalan": ""
  },
  {
    "id": 33,
    "title": "Istighfar Singkat Pembuka Rezeki",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
    "latin": "Astaghfirullahal 'adzim alladzi la ilaha illa huwal hayyul qayyumu wa atubu ilaih.",
    "artinya": "Aku memohon ampun kepada Allah Yang Maha Agung, tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 34,
    "title": "Doa Minta Ampun dari Menuduh atau Menyakiti Orang Lain",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ فَأَيُّمَا مُؤْمِنٍ سَبَبْتُهُ فَاجْعَلْ ذَلِكَ لَهُ قُرْبَةً إِلَيْكَ يَوْمَ الْقِيَامَةِ",
    "latin": "Allahumma fa-ayruma mu'minin sababtuhu faj'al dzalika lahu qurbatan ilaika yaumal qiyamah.",
    "artinya": "Ya Allah, siapa saja orang mukmin yang pernah aku cela/maki, maka jadikanlah celaan itu sebagai sarana yang mendekatkan dirinya kepada-Mu di hari kiamat.",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 35,
    "title": "Doa Penyesalan Mendalam (Nabi Sulaiman)",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِي ۖ إِنَّكَ أَنْتَ الْوَهَّابُ",
    "latin": "Rabbighfir li wa hab li mulkal la yanbaghi li-ahadim mim ba'di, innaka antal wahhab.",
    "artinya": "Ya Tuhanku, ampunilah aku dan anugerahkanlah kepadaku kerajaan yang tidak dimiliki oleh seorang pun sesudahku, sesungguhnya Engkaulah Yang Maha Pemberi.",
    "sumber": "QS. Sad: 35.",
    "amalan": ""
  },
  {
    "id": 36,
    "title": "Doa Mohon Disucikan Jiwa",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلاَهَا",
    "latin": "Allahumma ati nafsi taqwaha, wa zakkiha anta khairu man zakkaha, anta waliyyuha wa maulaha.",
    "artinya": "Ya Allah, berikanlah ketakwaan pada jiwaku, dan bersihkanlah ia, Engkaulah sebaik-baik yang membersihkannya. Engkaulah Pelindung dan Pemiliknya.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 37,
    "title": "Doa Agar Diberi Taubat Nasuha",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    "latin": "Rabbana atmim lana nurana waghfir lana innaka 'ala kulli syai-in qadir.",
    "artinya": "Ya Tuhan kami, sempurnakanlah bagi kami cahaya kami dan ampunilah kami; Sesungguhnya Engkau Maha Kuasa atas segala sesuatu.",
    "sumber": "QS. At-Tahrim: 8.",
    "amalan": ""
  },
  {
    "id": 38,
    "title": "Doa Memohon Ampunan Atas Kezaliman yang Disadari",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي",
    "latin": "Rabbi inni zhalamtu nafsi faghfir li.",
    "artinya": "Ya Tuhanku, sesungguhnya aku telah menganiaya diriku sendiri, maka ampunilah aku.",
    "sumber": "QS. Al-Qashash: 16.",
    "amalan": ""
  },
  {
    "id": 39,
    "title": "Doa Mengatasi Bisikan Syaitan untuk Berbuat Dosa",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الصَّالِحِينِ وَأَعُوذُ بِكَ رَبِّ أَنْ يَحْضُرُونِ",
    "latin": "Rabbi a'idzu bika min hamazatis-syayathini wa a'udzu bika rabbi ay-yahdhurun.",
    "artinya": "Ya Tuhanku, aku berlindung kepada-Mu dari bisikan-bisikan setan, dan aku berlindung pula kepada-Mu ya Tuhanku, agar mereka tidak mendekati aku.",
    "sumber": "QS. Al-Mu'minun: 97-98.",
    "amalan": ""
  },
  {
    "id": 40,
    "title": "Doa Meminta Hati yang Bersih",
    "category": "DOA TAUBAT, AMPUNAN, & ISTIGHFAR",
    "lafadz": "اللَّهُمَّ اغْسِلْ خَطَايَايَ بِمَاءِ الثَّلْجِ وَالْبَرَدِ، وَنَقِّ قَلْبِي مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الأَبْيَضَ مِنَ الدَّنَسِ",
    "latin": "Allahummag-sil khathayaya bi ma-its-tsalji wal baradi, wa naqqi qalbi minal khathaya kama naqqaitats-tsaubal abyadha minad-danas.",
    "artinya": "Ya Allah, cucilah kesalahan-kesalahanku dengan air salju dan air es. Bersihkanlah hatiku dari dosa-dosa sebagaimana Engkau membersihkan baju putih dari kotoran.",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 41,
    "title": "Doa Membuka Pintu Rezeki yang Luas (Bebas Utang)",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    "latin": "Allahummak-fini bihalalika 'an haramika wa aghnini bifadhlika 'amman siwak.",
    "artinya": "Ya Allah, cukupkanlah aku dengan rezeki-Mu yang halal agar terhindar dari yang haram, dan kayakanlah aku dengan karunia-Mu agar tidak bergantung kepada selain-Mu.",
    "sumber": "HR. Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 42,
    "title": "Doa Nabi Isa Memohon Hidangan/Rezeki",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "رَبَّنَا أَنْزِلْ عَلَيْنَا مَائِدَةً مِنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِأَوَّلِنَا وَآخِرِنَا وَآيَةً مِنْكَ ۖ وَارْزُقْنَا وَأَنْتَ خَيْرُ الرَّازِقِينَ",
    "latin": "Rabbana anzil 'alaina ma-idatam minas-sama'i takunu lana 'idal li-awwalina wa akhirina wa ayatan minka warzuqna wa anta khairur-raziqin.",
    "artinya": "Ya Tuhan kami, turunkanlah kepada kami suatu hidangan dari langit (yang hari turunnya) akan menjadi hari raya bagi kami... berilah kami rezeki, dan Engkaulah Pemberi rezeki yang paling utama.",
    "sumber": "QS. Al-Ma'idah: 114.",
    "amalan": ""
  },
  {
    "id": 43,
    "title": "Doa Memohon Kecukupan dan Sifat Qanaah",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    "latin": "Allahumma inni as-alukal huda wat-tuqa wal 'afafa wal ghina.",
    "artinya": "Ya Allah, aku memohon kepada-Mu petunjuk, ketakwaan, sifat iffah (menjaga kehormatan diri), dan kekayaan (hati).",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 44,
    "title": "Doa Kelancaran Usaha / Dagang",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ بَارِكْ لَهُمْ فِي مِكْيَالِهِمْ وَبَارِكْ لَهُمْ فِي صَاعِهِمْ وَمُدِّهِمْ",
    "latin": "Allahumma barik lahum fi mikyalihim wa barik lahum fi sha'ihim wa muddihim.",
    "artinya": "Ya Allah, berkahilah mereka dalam takaran mereka, berkahilah mereka dalam timbangan mereka, dan dalam sha’ serta mud mereka.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 45,
    "title": "Doa Memohon Pekerjaan dan Tempat yang Berkah",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "رَبِّ أَنْزِلْنِي مُنْزَلًا مُبَارَكًا وَأَنْتَ خَيْرُ الْمُنْزِلِينَ",
    "latin": "Rabbi anzilni munzalam-mubarakan wa anta khairul munzilin.",
    "artinya": "Ya Tuhanku, tempatkanlah aku pada tempat yang diberkahi, dan Engkau adalah sebaik-baik pemberi tempat.",
    "sumber": "QS. Al-Mu'minun: 29.",
    "amalan": ""
  },
  {
    "id": 46,
    "title": "Doa Ketika Mengalami Kerugian atau Kehilangan Sesuatu",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "عَسَىٰ رَبُّنَا أَنْ يُبْدِلَنَا خَيْرًا مِنْهَا إِنَّا إِلَىٰ رَبِّنَا رَاغِبُونَ",
    "latin": "'Asa rabbuna ay-yubdilana khairam minha inna ila rabbina raghibun.",
    "artinya": "Mudah-mudahan Tuhan kami memberikan ganti kepada kami dengan yang lebih baik daripada itu; sesungguhnya kami mengharapkan ampunan dari Tuhan kami.",
    "sumber": "QS. Al-Qalam: 32.",
    "amalan": ""
  },
  {
    "id": 47,
    "title": "Doa Berlindung dari Kemiskinan yang Membuat Kufur",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ",
    "latin": "Allahumma inni a'uzzu bika minal kufri wal faqri wa a'idzu bika min 'adzabil qabri.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari kekafiran dan kemiskinan. Aku juga berlindung kepada-Mu dari siksa kubur.",
    "sumber": "HR. Abu Dawud dan Ahmad.",
    "amalan": ""
  },
  {
    "id": 48,
    "title": "Doa Agar Dipermudah Membayar Utang",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ... رَحْمَنَ الدُّنْيَا وَالْآخِرَةِ وَرَحِيمَهُمَا... ارْحَمْنِي رَحْمَةً تُغْنِينِي بِهَا عَنْ رَحْمَةِ مَنْ سِوَاكَ",
    "latin": "Allahumma malikal mulki tu'til mulka man tasya'... Rahmanad-dunya wal akhirati wa rahimahuma... irhamni rahmatan tughnini biha 'an rahmati min siwak.",
    "artinya": "Ya Allah, Pemilik Kerajaan... Yang Maha Pengasih dan Penyayang di dunia dan akhirat... Berilah aku rahmat yang dengannya aku tidak membutuhkan belas kasihan dari selain-Mu.",
    "sumber": "HR. Thabrani.",
    "amalan": ""
  },
  {
    "id": 49,
    "title": "Doa Berangkat Kerja / Mencari Nafkah",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ، تَوَكَّلْتُ عَلَى اللهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ العَلِيِّ العَظِيمِ",
    "latin": "Bismillahir-rahmanir-rahim, tawakkaltu 'alallah, la hawla wa la quwwata illa billahil 'aliyyil 'adzim.",
    "artinya": "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang, aku bertawakal kepada Allah, tidak ada daya dan kekuatan melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.",
    "sumber": "Intisari hadis umum tawakal.",
    "amalan": ""
  },
  {
    "id": 50,
    "title": "Doa Bersyukur Atas Nikmat Harta dan Fasilitas",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
    "latin": "Rabbi awzi'ni an asykura ni'matakallati an'amta 'alayya wa 'ala walidayya wa an a'mala shalihan tardhahu.",
    "artinya": "Ya Tuhanku, berilah aku ilham untuk tetap menyukuri nikmat-Mu yang telah Engkau anugerahkan kepadaku dan kepada kedua orang tuaku dan untuk mengerjakan amal saleh yang Engkau ridhai.",
    "sumber": "QS. An-Naml: 19.",
    "amalan": ""
  },
  {
    "id": 51,
    "title": "Doa Ketika Menghadapi Kesulitan Finansial",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ لاَ سَهْلَ إِلاَّ مَا جَعَلْتَهُ سَهْلاً وَأَنْتَ تَجْعَلُ الحَزْنَ إِذَا شِئْتَ سَهْلاً",
    "latin": "Allahumma la sahla illa ma ja'altahu sahlan, wa anta taj'alul hazna idza syi'ta sahlan.",
    "artinya": "Ya Allah, tidak ada kemudahan kecuali apa yang Engkau jadikan mudah. Dan Engkau dapat menjadikan kesedihan/kesulitan menjadi mudah jika Engkau menghendaki.",
    "sumber": "HR. Ibnu Hibban.",
    "amalan": ""
  },
  {
    "id": 52,
    "title": "Doa Memohon Keberkahan dalam Makanan",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    "latin": "Allahumma barik lana fima razaqtana wa qina 'adzaban-nar.",
    "artinya": "Ya Allah, berkahilah kami atas apa yang Engkau rezekikan kepada kami, dan jagalah kami dari siksa api neraka.",
    "sumber": "HR. Ibnu Sunni.",
    "amalan": ""
  },
  {
    "id": 53,
    "title": "Doa Setelah Makan",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    "latin": "Alhamdulillahilladzi ath'amana wa saqana wa ja'alana muslimin.",
    "artinya": "Segala puji bagi Allah yang telah memberi kami makan dan minum, serta menjadikan kami termasuk golongan orang-orang muslim.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 54,
    "title": "Doa Memakai Pakaian Baru",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ",
    "latin": "Allahumma lakal hamdu anta kasautanihi, as-aluka min khairihi wa khairi ma shuni'a lahu.",
    "artinya": "Ya Allah, segala puji bagi-Mu, Engkau yang telah mengenakan pakaian ini kepadaku. Aku memohon kepada-Mu kebaikannya dan kebaikan dari tujuan pakaian ini dibuat.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 55,
    "title": "Doa Agar Diberikan Kecukupan Rumah Tangga",
    "category": "DOA REZEKI, KECUKUPAN, & URUSAN DUNIA",
    "lafadz": "اللَّهُمَّ اجْعَلْ رِزْقَ آلِ مُحَمَّدٍ قُوتًا",
    "latin": "Allahummaj-'al rizqa ali muhammadin qutan.",
    "artinya": "Ya Allah, jadikanlah rezeki keluarga Muhammad berupa makanan yang secukupnya (tidak berlebih dan tidak kurang).",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 56,
    "title": "Doa Memohon Jodoh dan Keturunan yang Menyejukkan Hati",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    "latin": "Rabbana hab lana min azwajina wa dzurriyyatina qurrata a'yuniw-waj'alna lil muttaqina imama.",
    "artinya": "Ya Tuhan kami, anugerahkanlah kepada kami istri-istri kami dan keturunan kami sebagai penyenang hati (kami), dan jadikanlah kami imam bagi orang-orang yang bertakwa.",
    "sumber": "QS. Al-Furqan: 74.",
    "amalan": ""
  },
  {
    "id": 57,
    "title": "Doa Nabi Zakaria Memohon Anak (Bagi yang Sulit Keturunan)",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوٰرِثِينَ",
    "latin": "Rabbi la tadzarni fardan wa anta khairul waritsin.",
    "artinya": "Ya Tuhanku, janganlah Engkau membiarkan aku hidup seorang diri dan Engkaulah Waris Yang Paling Baik.",
    "sumber": "QS. Al-Anbiya: 89.",
    "amalan": ""
  },
  {
    "id": 58,
    "title": "Doa Nabi Zakaria Memohon Anak yang Saleh",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ",
    "latin": "Rabbi hab li mil-ladunka dzurriyyatan thayyibatan innaka sami'ud-du'a'.",
    "artinya": "Ya Tuhanku, berilah aku dari sisi-Mu seorang anak yang baik. Sesungguhnya Engkau Maha Pendengar doa.",
    "sumber": "QS. Ali 'Imran: 38.",
    "amalan": ""
  },
  {
    "id": 59,
    "title": "Doa Agar Anak Cerdas dan Paham Agama",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "اللَّهُمَّ فَقِّهْهُ فِي الدِّينِ وَعَلِّمْهُ التَّأْوِيلَ",
    "latin": "Allahumma faqqihhu fid-dini wa 'allimhut-ta'wil.",
    "artinya": "Ya Allah, pahamkanlah dia dalam urusan agama, dan ajarkanlah kepadanya takwil (tafsir Al-Qur'an).",
    "sumber": "HR. Bukhari dan Ahmad.",
    "amalan": ""
  },
  {
    "id": 60,
    "title": "Doa Nabi Ibrahim Agar Anak Cucunya Menjaga Salat",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
    "latin": "Rabbij-'alni muqimas-shalati wa min dzurriyyati rabbana wa taqabbal du'a'.",
    "artinya": "Ya Tuhanku, jadikanlah aku dan anak cucuku orang-orang yang tetap mendirikan salat, ya Tuhan kami, perkenankanlah doaku.",
    "sumber": "QS. Ibrahim: 40.",
    "amalan": ""
  },
  {
    "id": 61,
    "title": "Doa Keselamatan Keluarga dari Siksa Api Neraka",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا",
    "latin": "Rabbanas-rif 'anna 'adzaba jahannama inna 'adzabaha kana gharama.",
    "artinya": "Ya Tuhan kami, jauhkan azab Jahanam dari kami, sesungguhnya azabnya itu adalah kebinasaan yang kekal.",
    "sumber": "QS. Al-Furqan: 65.",
    "amalan": ""
  },
  {
    "id": 62,
    "title": "Doa Saat Berhubungan Suami Istri (Anak Dilindungi dari Setan)",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "بِسْمِ اللَّهِ اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا",
    "latin": "Bismillahi Allahumma jannibnas-syaithana wa jannibis-syaithana ma razaqtana.",
    "artinya": "Dengan nama Allah, Ya Allah, jauhkanlah kami dari setan dan jauhkanlah setan dari apa yang Engkau rezekikan kepada kami (anak).",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 63,
    "title": "Doa Agar Diberi Anak yang Berbakti",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ",
    "latin": "Rabbi hab li minas-shalihin.",
    "artinya": "Ya Tuhanku, anugerahkanlah kepadaku (seorang anak) yang termasuk orang-orang yang saleh.",
    "sumber": "QS. As-Saffat: 100.",
    "amalan": ""
  },
  {
    "id": 64,
    "title": "Doa Agar Keluarga Diberi Keharmonisan",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ",
    "latin": "Allahumma allif baina qulubina, wa ashlih dzata bainina, wahdina subulas-salam.",
    "artinya": "Ya Allah, jinakkanlah/satukanlah hati kami, perbaikilah hubungan di antara kami, dan tunjukkanlah kami jalan-jalan keselamatan.",
    "sumber": "HR. Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 65,
    "title": "Doa Syukur Orang Tua Saat Anak Mencapai Usia Dewasa",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نيَعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ... وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي",
    "latin": "Rabbi awzi'ni an asykura ni'matakallati an'amta 'alayya... wa an a'mala shalihan tardhahu wa ashlih li fi dzurriyyati.",
    "artinya": "...dan berilah kebaikan kepadaku dengan (memberi kebaikan) kepada anak cucuku. Sesungguhnya aku bertaubat kepada-Mu.",
    "sumber": "QS. Al-Ahqaf: 15.",
    "amalan": ""
  },
  {
    "id": 66,
    "title": "Doa Untuk Pengantin Baru (Doa Keberkahan Pernikahan)",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    "latin": "Barakallahu laka wa baraka 'alaika wa jama'a bainakuma fi khair.",
    "artinya": "Semoga Allah memberikan berkah kepadamu, semoga Allah mencurahkan keberkahan atasmu, dan semoga Dia menyatukan kalian berdua dalam kebaikan.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 67,
    "title": "Doa Menjenguk Orang Sakit di Keluarga",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا",
    "latin": "Allahumma rabban-nasi adzhibil ba'sa, isyfi antas-syafi la syifa-a illa syifa-uka, syifa-al la yughadiru saqama.",
    "artinya": "Ya Allah, Tuhan manusia, hilangkanlah penyakit ini. Sembuhkanlah, Engkaulah Yang Maha Menyembuhkan, tidak ada kesembuhan kecuali kesembuhan-Mu, kesembuhan yang tidak meninggalkan penyakit sedikit pun.",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 68,
    "title": "Doa Mohon Perlindungan Rumah dari Sihir dan Keburukan",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "",
    "latin": "",
    "artinya": "",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": "Membaca dua ayat terakhir dari Surah Al-Baqarah (285-286) pada malam hari."
  },
  {
    "id": 69,
    "title": "Doa Perlindungan Anak dari Sifat Durhaka",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "اللَّهُمَّ اجْعَلْ أَوْلَادَنَا أَوْلَادًا صَالِحِيْنَ حَافِظِيْنَ لِلْقُرْآنِ وَالسُّنَّةِ",
    "latin": "Allahummaj-'al awladana awladan shalihin hafizina lil qur'ani was-sunnah.",
    "artinya": "Ya Allah, jadikanlah anak-anak kami anak yang saleh, yang menjaga (menghafal) Al-Qur'an dan Sunnah.",
    "sumber": "Modifikasi doa salafus saleh.",
    "amalan": ""
  },
  {
    "id": 70,
    "title": "Doa Memohon Rahmat untuk Orang Tua yang Sudah Wafat",
    "category": "DOA KELUARGA, JODOH, & ANAK KETURUNAN",
    "lafadz": "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
    "latin": "Rabbana-ghfir li wa liwalidayya wa lilmu'minina yauma yaqumul hisab.",
    "artinya": "Ya Tuhan kami, ampunilah aku dan kedua ibu bapakku dan sekalian orang-orang mukmin pada hari terjadinya hisab (hari kiamat).",
    "sumber": "QS. Ibrahim: 41.",
    "amalan": ""
  },
  {
    "id": 71,
    "title": "Doa Memohon Husnul Khatimah (Wafat Sebagai Muslim)",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ",
    "latin": "Tawaffani muslimaw-wa alhiqni bis-shalihin.",
    "artinya": "Wafatkanlah aku dalam keadaan muslim dan gabungkanlah aku dengan orang-orang yang saleh.",
    "sumber": "QS. Yusuf: 101.",
    "amalan": ""
  },
  {
    "id": 72,
    "title": "Doa Agar Tidak Melenceng Setelah Dapat Hidayah",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ",
    "latin": "Rabbana la tuzigh qulubana ba'da idz hadaitana wa hab lana mil-ladunka rahmatan, innaka antal wahhab.",
    "artinya": "Ya Tuhan kami, janganlah Engkau jadikan hati kami condong kepada kesesatan sesudah Engkau beri petunjuk kepada kami, dan karuniakanlah kepada kami rahmat dari sisi-Mu; karena sesungguhnya Engkau-lah Maha Pemberi.",
    "sumber": "QS. Ali 'Imran: 8.",
    "amalan": ""
  },
  {
    "id": 73,
    "title": "Doa Memohon Ditambahkan Ilmu",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبِّ زِدْنِي عِلْمًا",
    "latin": "Rabbi zidni 'ilma.",
    "artinya": "Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan.",
    "sumber": "QS. Thaha: 114.",
    "amalan": ""
  },
  {
    "id": 74,
    "title": "Doa Agar Diberi Kebenaran dalam Memilih Urusan",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
    "latin": "Rabbana atina mil-ladunka rahmataw-wa hayyi' lana min amrina rasyada.",
    "artinya": "Ya Tuhan kami, berikanlah rahmat kepada kami dari sisi-Mu dan sempurnakanlah bagi kami petunjuk yang lurus dalam urusan kami.",
    "sumber": "QS. Al-Kahfi: 10.",
    "amalan": ""
  },
  {
    "id": 75,
    "title": "Doa Agar Dipermudah Mengingat dan Bersyukur (Setelah Salat)",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    "latin": "Allahumma a'inni 'ala dzikrika wa syukrika wa husni 'ibadatik.",
    "artinya": "Ya Allah, bantulah aku untuk berzikir kepada-Mu, bersyukur kepada-Mu, dan beribadah dengan baik kepada-Mu.",
    "sumber": "HR. Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 76,
    "title": "Doa Memohon Kepasrahan Penuh (Tawakal)",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    "latin": "Hasbiyallahu la ilaha illa huwa, 'alaihi tawakkaltu wa huwa rabbul 'arsyil 'adzim.",
    "artinya": "\"Cukuplah Allah bagiku; tidak ada Tuhan selain Dia. Hanya kepada-Nya aku bertawakal dan Dia adalah Tuhan yang memiliki 'Arsy yang agung.\" (Dibaca 7x pagi/sore).",
    "sumber": "QS. At-Taubah: 129 dan HR. Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 77,
    "title": "Doa Nabi Ibrahim Saat Dibakar (Kalimat Penyelamat)",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    "latin": "Hasbunallah wa ni'mal wakil.",
    "artinya": "Cukuplah Allah menjadi Penolong kami dan Allah adalah sebaik-baik Pelindung.",
    "sumber": "QS. Ali 'Imran: 173 dan HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 78,
    "title": "Doa Memohon Hikmah dan Kebijaksanaan",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ",
    "latin": "Rabbi hab li hukmaw-wa alhiqni bis-shalihin.",
    "artinya": "Ya Tuhanku, berikanlah kepadaku hikmah (pengetahuan/hukum) dan masukkanlah aku ke dalam golongan orang-orang yang saleh.",
    "sumber": "QS. Asy-Syu'ara: 83.",
    "amalan": ""
  },
  {
    "id": 79,
    "title": "Doa Menghilangkan Sifat Dengki pada Sesama Muslim",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا لَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا",
    "latin": "Rabbana la taj'al fi qulubina ghillal-lilladzina amanu.",
    "artinya": "Ya Tuhan kami, janganlah Engkau biarkan kedengkian dalam hati kami terhadap orang-orang yang beriman.",
    "sumber": "QS. Al-Hasyr: 10.",
    "amalan": ""
  },
  {
    "id": 80,
    "title": "Doa Memohon Ampunan Atas Kekhilafan yang Tidak Disengaja",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا",
    "latin": "Rabbana la tu'akhidzna in-nasina aw akhta'na.",
    "artinya": "Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau kami tersalah.",
    "sumber": "QS. Al-Baqarah: 286.",
    "amalan": ""
  },
  {
    "id": 81,
    "title": "Doa Kesabaran Menghadapi Ujian Berat",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "latin": "Rabbana afrigh 'alaina sabraw-wa tsabbit aqdamana wanshurna 'alal qaumil kafirin.",
    "artinya": "Ya Tuhan kami, tuangkanlah kesabaran atas diri kami, dan kokohkanlah pendirian kami dan tolonglah kami terhadap kaum yang kafir.",
    "sumber": "QS. Al-Baqarah: 250.",
    "amalan": ""
  },
  {
    "id": 82,
    "title": "Doa Agar Terhindar dari Sifat Munafik",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ النِّفَاقِ وَالسُّؤْءِ الأَخْلاقِ",
    "latin": "Allahumma inni a'udzu bika minan-nifaqi wa suu-il akhlaq.",
    "artinya": "Ya Allah, aku berlindung kepada-Mu dari kemunafikan dan buruknya akhlak.",
    "sumber": "HR. Abu Dawud.",
    "amalan": ""
  },
  {
    "id": 83,
    "title": "Doa Memohon Dimasukkan ke Surga Firdaus",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ",
    "latin": "Allahumma inni as-alukal jannata wa a'udzu bika minan-nar.",
    "artinya": "Ya Allah, aku memohon surga kepada-Mu dan aku berlindung kepada-Mu dari neraka.",
    "sumber": "HR. Tirmidzi dan Ibnu Majah.",
    "amalan": ""
  },
  {
    "id": 84,
    "title": "Doa Agar Selalu Merasa Cukup dengan Ketetapan Allah",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا",
    "latin": "Radhitu billahi rabba, wa bil islami dina, wa bi muhammadin nabiyya.",
    "artinya": "Aku ridha Allah sebagai Tuhanku, Islam sebagai agamaku, dan Muhammad sebagai Nabiku.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 85,
    "title": "Doa Agar Amal Ibadah Diterima",
    "category": "KETEGUHAN JIWA, HIDAYAH, & AKHIR YANG BAIK",
    "lafadz": "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
    "latin": "Rabbana taqabbal minna innaka antas-sami'ul 'alim.",
    "artinya": "Ya Tuhan kami terimalah daripada kami (amalan kami), sesungguhnya Engkaulah Yang Maha Mendengar lagi Maha Mengetahui.",
    "sumber": "QS. Al-Baqarah: 127.",
    "amalan": ""
  },
  {
    "id": 86,
    "title": "Doa Bangun Tidur",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    "latin": "Alhamdulillahilladzi ahyana ba'da ma amatana wa ilaihin-nusyur.",
    "artinya": "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nyalah tempat kembali.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 87,
    "title": "Doa Masuk Kamar Mandi",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    "latin": "Allahumma inni a'udzu bika minal khubutsi wal khaba-its.",
    "artinya": "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan.",
    "sumber": "HR. Bukhari dan Muslim.",
    "amalan": ""
  },
  {
    "id": 88,
    "title": "Doa Keluar Kamar Mandi",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "غُفْرَانَكَ",
    "latin": "Ghufranak.",
    "artinya": "Aku memohon ampunan-Mu.",
    "sumber": "HR. Abu Dawud dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 89,
    "title": "Doa Sebelum Wudhu",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "بِسْمِ اللَّهِ",
    "latin": "Bismillah.",
    "artinya": "Dengan nama Allah.",
    "sumber": "HR. Abu Dawud dan Ibnu Majah.",
    "amalan": ""
  },
  {
    "id": 90,
    "title": "Doa Setelah Wudhu",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    "latin": "Asyhadu alla ilaha illallah wahdahu la syarika lah, wa asyhadu anna muhammadan 'abduhu wa rasuluh. Allahummaj-'alni minat-tawwabina waj-'alni minal mutathahhirin.",
    "artinya": "Aku bersaksi tiada Tuhan selain Allah yang Esa... Ya Allah, jadikanlah aku termasuk orang yang bertaubat dan jadikanlah aku termasuk orang yang menyucikan diri.",
    "sumber": "HR. Muslim dan Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 91,
    "title": "Doa Masuk Masjid",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    "latin": "Allahummaf-tah li abwaba rahmatik.",
    "artinya": "Ya Allah, bukakanlah bagiku pintu-pintu rahmat-Mu.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 92,
    "title": "Doa Keluar Masjid",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    "latin": "Allahumma inni as-aluka min fadhlik.",
    "artinya": "Ya Allah, sesungguhnya aku memohon keutamaan/karunia dari-Mu.",
    "sumber": "HR. Muslim.",
    "amalan": ""
  },
  {
    "id": 93,
    "title": "Doa Setelah Mendengar Adzan",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ Tَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    "latin": "Allahumma rabba hadzihid-da'watit-tammah, was-shalatil qa-imah, ati muhammadanil wasilata wal fadhilah, wab'atshu maqamam-mahmudanil-ladzi wa'adtah.",
    "artinya": "Ya Allah, Tuhan pemilik panggilan yang sempurna ini... berilah Muhammad wasilah (kedudukan tinggi) dan keutamaan, dan bangkitkanlah beliau di tempat yang terpuji yang telah Engkau janjikan.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  },
  {
    "id": 94,
    "title": "Doa Naik Kendaraan",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    "latin": "Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun.",
    "artinya": "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.",
    "sumber": "QS. Az-Zukhruf: 13-14.",
    "amalan": ""
  },
  {
    "id": 95,
    "title": "Doa Ketika Bercermin",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    "latin": "Allahumma kama hassanta khalqi fa hassin khuluqi.",
    "artinya": "Ya Allah, sebagaimana Engkau telah memperbagus penciptaan (fisik)ku, maka perbaguslah pula akhlakku.",
    "sumber": "HR. Ahmad.",
    "amalan": ""
  },
  {
    "id": 96,
    "title": "Doa Sebelum Belajar",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا",
    "latin": "Rabbi zidni 'ilman warzuqni fahma.",
    "artinya": "Ya Tuhanku, tambahkanlah kepadaku ilmu dan berilah aku karunia pemahaman yang baik.",
    "sumber": "Gabungan QS. Thaha: 114 dan kelaziman ulama.",
    "amalan": ""
  },
  {
    "id": 97,
    "title": "Tindakan / Doa Ketika Mengalami Mimpi Buruk",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "",
    "latin": "",
    "artinya": "",
    "sumber": "HR. Muslim.",
    "amalan": "Meludah tipis ke kiri 3x, membaca Ta'awwudz (A'udzu billahi minas-syaithanir-rajim), dan mengubah posisi tidur."
  },
  {
    "id": 98,
    "title": "Doa Ketika Menengok Orang yang Tertimpa Musibah",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي مِمَّا ابْتَلَاكَ بِهِ وَفَضَّلَنِي عَلَى كَثِيرٍ مِمَّنْ خَلَقَ تَفْضِيلًا",
    "latin": "Alhamdulillahilladzi 'afani mimmabtalaaka bihi wa faddhalani 'ala katsirim-mimman khalaqa tafdhila.",
    "artinya": "Segala puji bagi Allah yang telah menyelamatkan aku dari musibah yang menimpamu dan melebihkan aku atas banyak makhluk yang diciptakan-Nya.",
    "sumber": "HR. Tirmidzi.",
    "amalan": ""
  },
  {
    "id": 99,
    "title": "Doa Saat Mendengar Petir/Guntur",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
    "latin": "Subhanalladzi yusabbihur-ra'du bihamdihi wal mala-ikatu min khifatih.",
    "artinya": "Maha Suci Allah yang petir bertasbih dengan memuji-Nya, begitu juga para malaikat karena takut kepada-Nya.",
    "sumber": "Muwatta Malik.",
    "amalan": ""
  },
  {
    "id": 100,
    "title": "Doa Ketika Turun Hujan (Memohon Hujan Berkah)",
    "category": "DOA KESEHARIAN & ETIKA",
    "lafadz": "اللَّهُمَّ صَيِّبًا نَافِعًا",
    "latin": "Allahumma shayyiban nafi'an.",
    "artinya": "Ya Allah, turunkanlah pada kami hujan yang deras lagi bermanfaat.",
    "sumber": "HR. Bukhari.",
    "amalan": ""
  }
];
