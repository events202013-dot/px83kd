/* =====================================================================
   EDIT THE WORDS HERE.
   Every booth has four versions: English (en), Chinese (zh), Malay (ms) and Tamil (ta).
   name  = big title on the card      label = short name on the map ("\n" starts a new line)
   about = what visitors can do       fact  = "Did you know?" (leave out if none)
   src   = where the fact comes from
   Keep the quotation marks and commas. Save the file, then refresh the TV and upload the folder again for phones.
   ===================================================================== */
const SCREEN = {
  en: { ai:'Translations are done by AI and may contain inaccuracies.', title:'Event\nMap', hint:'Tap any booth to find out more', here:'You are here!', back:'Close',
        know:'Did you know?', 
        scan:'Scan for the map on your phone', scanCard:'Scan for your digital stamp card', cardReward:'Get a FREE Yeo\'s drink + Lucky Spin', stock:'While stocks last', yuu:'Scan for\n10 {yuu}\npoints', scanTo:'Scan for your digital stamp card', noqr:'Staff: add the phone website address in settings.js', source:'Source: ',
        stage:'Stage', fire:'Fire escape', ssg:'ServiceSG Centre', arena:['This way','to Arena','@ OTH'], hawker:['This way','to Hawker','Centre'], exit:['ServiceSG exit','NOT for','ESCAPE'], corridor:'Corridor',
        zones:{ heritage:'Heritage Discovery Village', roots:'Roots & Crafts Pavilion', wishes:'Our Wishes, Our Future', bloom:'Tomorrow in Bloom' }, by:'by ' },
  zh: { ai:'内容由人工智能（AI）翻译，部分翻译可能不够准确。', title:'活动\n地图', hint:'点一点摊位，了解更多', here:'您在这里！', back:'关闭',
        know:'您知道吗？', 
        scan:'扫一扫，把地图带着走', scanCard:'扫一扫，领取电子集章卡', cardReward:'领取杨协成（Yeo\'s）免费饮料及一次幸运转盘机会', stock:'送完即止', yuu:'扫码领\n10 {yuu}\n积分', scanTo:'扫一扫，领取电子集章卡', noqr:'工作人员：请在 settings.js 填入手机网站地址', source:'资料来源：',
        stage:'舞台', fire:'紧急出口', ssg:'ServiceSG Centre', arena:['此路通往','Arena','@ OTH'], hawker:['此路通往','小贩中心'], exit:['ServiceSG 出口','非紧急','逃生出口'], corridor:'走廊',
        zones:{ heritage:'文化遗产探索村', roots:'传统手艺体验馆', wishes:'共同心愿，共创未来', bloom:'明日绽放' }, by:'合作伙伴：' },
  ms: { ai:'Terjemahan dijana oleh AI dan mungkin kurang tepat.',
        title:'Peta\nAcara', hint:'Tekan mana-mana reruai untuk ketahui lebih lanjut', here:'Anda di sini!', back:'Tutup',
        know:'Tahukah anda?', scan:'Imbas untuk peta di telefon anda', scanCard:'Imbas untuk kad setem digital anda', cardReward:'Dapatkan minuman Yeo\'s PERCUMA + putaran bertuah', stock:'Selagi stok masih ada', yuu:'Imbas untuk\n10 mata {yuu}', scanTo:'Imbas untuk kad setem digital anda', noqr:'Petugas: masukkan alamat laman web telefon dalam settings.js', source:'Sumber: ',
        stage:'Pentas', fire:'Pintu kecemasan', ssg:'ServiceSG Centre', arena:['Arah ke','Arena','@ OTH'], hawker:['Arah ke','Pusat','Penjaja'], exit:['Pintu ServiceSG','BUKAN pintu','KECEMASAN'], corridor:'Koridor',
        zones:{ heritage:'Kampung Penemuan Warisan', roots:'Anjung Warisan & Kraftangan', wishes:'Aspirasi Kita, Masa Depan Kita', bloom:'Masa hadapan yang Mekar' }, by:'oleh ' },
  ta: { ai:'மொழிபெயர்ப்புகள் AI மூலம் செய்யப்பட்டவை; தவறுகள் இருக்கலாம்.',
        title:'நிகழ்வு\nவரைபடம்', hint:'மேலும் அறிய ஒரு கூடத்தைத் தொடுங்கள்', here:'நீங்கள் இங்கே!', back:'மூடு',
        know:'உங்களுக்குத் தெரியுமா?', scan:'வரைபடத்தைக் கைப்பேசியில் பெற வருடுங்கள்', scanCard:'உங்கள் மின்னிலக்க முத்திரை அட்டையைப் பெற வருடுங்கள்', cardReward:'இலவச Yeo\'s பானம் + அதிர்ஷ்டச் சுழற்சி பெறுங்கள்', stock:'இருப்பு உள்ளவரை மட்டுமே', yuu:'10 {yuu}\nபுள்ளிகளைப் பெற\nவருடுங்கள்', scanTo:'மின்னிலக்க முத்திரை அட்டைக்கு வருடுங்கள்', noqr:'பணியாளர்: settings.js கோப்பில் இணைய முகவரியைச் சேர்க்கவும்', source:'ஆதாரம்: ',
        stage:'மேடை', fire:'அவசர வழி', ssg:'ServiceSG Centre', arena:['Arena','@ OTH','செல்லும்','வழி'], hawker:['உணவு','அங்காடி','நிலையம்','வழி'], exit:['ServiceSG வழி','அவசர வழி','அல்ல'], corridor:'நடைபாதை',
        zones:{ heritage:'மரபுடைமைக் கிராமம்', roots:'வேர்கள் & கைவினைக் கூடம்', wishes:'நம் விருப்பங்கள், நம் எதிர்காலம்', bloom:'மலரும் நாளை' }, by:'வழங்குவோர்: ' }
};
/* words used only on the phone page and the printed booth signs */
const PHONE = {
  en: { you:'You are at', go:'Going to', big:'The big map screen', spot:'My spot on the map', tapMap:'Tap the map', tapYou:'Tap the map where you are now', tapGo:'Now tap the booth you want to go to', ready:'Follow the pink dots',
        take:'Take me there', imHere:'I am here', showWay:'Show the route', change:'Tap to change', choose:'Tap to choose', nowMap:'Now tap the map', none:'Not chosen yet', hello:'Welcome', instr:'Instructions', g0:'Explore our zones', g0s:'Each zone has its own colour on the map.', zoneText:{ heritage:'Tampines in pictures, and childhood games', roots:'Badge, rangoli and ketupat crafts', wishes:'Share your wish for the future', bloom:'Robots, games and an AI photobooth' }, help:'How to use', next:'Next', skip:'Skip', prev:'Back', begin:'Open the map',
        g1:'Find your way', g1s:['Tap “You are at”, then tap your spot on the map.','Tap a booth to read about it, then tap “Take me there”.','Follow the pink dots to get there.'],
        g2:'Find the nearest booths', g2s:['Tap “I have arrived” when you reach a booth.','The nearest booths you have not visited show up under the map.'],
        same:'You are already here. Tap a different booth.', outside:'Please tap inside the event area.', swipe:'Swipe the map sideways to see more', whole:'Whole map', zoom:'Zoom in', services:'Event services', more:'More to play', list:'All booths', arrived:'I have arrived', near:'Nearest to you', done:'Visited',
        gps:'Find me with GPS', gpsWait:'Finding you…', gpsBad:'GPS is not precise enough here. Tap the map where you are now.', gpsNo:'We could not get your location. Tap the map where you are now.', gpsOk:'GPS position, accurate to about', me:'GPS position',
        getting:'Not at Our Tampines Hub yet?', maps:'Open directions in Google Maps', sign:'Scan here to find your way to the next booth' },
  zh: { you:'您在', go:'您要去', big:'地图大屏幕', spot:'地图上的位置', tapMap:'点一点地图', tapYou:'请在地图上点您现在的位置', tapGo:'再点您想去的摊位', ready:'跟着粉红点走',
        take:'带我去', imHere:'我在这里', showWay:'看路线', change:'点这里更改', choose:'点这里选择', nowMap:'现在点地图', none:'还没选择', hello:'欢迎参与', instr:'使用说明', g0:'探索各大主题区', g0s:'每个主题区在地图上都有自己的颜色。', zoneText:{ heritage:'回顾淡滨尼昔日风貌，重温童年游戏', roots:'体验微章制作、印度彩绘(Rangoli) 及制作马来粽', wishes:'写下您对未来的美好期望。', bloom:'体验机器人、有趣的游戏和AI拍照亭。' }, help:'使用指南', next:'下一步', skip:'跳过', prev:'返回', begin:'打开地图',
        g1:'轻松找路', g1s:['点“您在”，再点地图上您现在的位置。','点一个摊位看介绍，再点“带我去”。','跟着粉红点走，就能到达。'],
        g2:'找离您最近的摊位', g2s:['到了摊位，就点“我到了”。','地图下方会显示离您最近、还没去过的摊位。'],
        same:'您已经在这里。请点另一个摊位。', outside:'请点活动范围内的位置。', swipe:'左右滑动地图，查看更多', whole:'看全图', zoom:'放大', services:'活动服务', more:'更多游戏', list:'所有摊位', arrived:'我到了', near:'离您最近', done:'去过了',
        gps:'用 GPS 定位', gpsWait:'正在定位…', gpsBad:'这里的 GPS 不够准确。请在地图上点您现在的位置。', gpsNo:'无法取得您的位置。请在地图上点您现在的位置。', gpsOk:'GPS 位置，误差约', me:'GPS 位置',
        getting:'还没到 Our Tampines Hub？', maps:'用 Google 地图导航', sign:'扫一扫，找路去下一个摊位' },
  ms: { you:'Anda kini di', go:'Pergi ke', big:'Paparan Peta Utama', spot:'Lokasi saya di peta', tapMap:'Sentuh peta', tapYou:'Sentuh peta di tempat anda berada', tapGo:'Sekarang, tekan reruai yang ingin anda kunjungi', ready:'Ikut titik-titik merah jambu',
        take:'Bawa saya ke sana', imHere:'Saya di sini', showWay:'Lihat laluan', change:'Tekan untuk Tukar', choose:'Sentuh untuk pilih', nowMap:'Sentuh peta sekarang', none:'Belum dipilih', hello:'Selamat datang', instr:'Jom Mulakan Misi!', g0:'Ayuh terokai Zon Pameran!', g0s:'Setiap zon mempunyai warna sendiri di peta.', zoneText:{ heritage:'Tampines dalam Lensa & Permainan Zaman Kanak-kanak', roots:'Kraf Kreatif: Lencana, Rangoli & Ketupat', wishes:'Kongsi hajat anda untuk masa depan', bloom:'Dunia Robot, Aneka Permainan & Reruai Foto AI' }, help:'Cara guna', next:'Seterusnya', skip:'Langkau', prev:'Kembali', begin:'Buka peta',
        g1:'Cari arah anda', g1s:['Sentuh “Anda di”, kemudian sentuh tempat anda di peta.','Sentuh gerai untuk membaca tentangnya, kemudian sentuh “Bawa saya ke sana”.','Ikut titik-titik merah jambu untuk ke sana.'],
        g2:'Cari gerai berdekatan', g2s:['Sentuh “Saya sudah sampai” apabila tiba di gerai.','Gerai berdekatan yang belum dilawati akan muncul di bawah peta.'],
        same:'Anda sudah di sini. Sentuh gerai lain.', outside:'Sila sentuh di dalam kawasan acara.', swipe:'Leret peta ke kiri atau kanan untuk melihat lebih banyak lokasi', whole:'Peta Penuh', zoom:'Zum masuk', services:'Khidmat acara', more:'Lagi Permainan Menanti!', list:'Semua gerai', arrived:'Saya sudah sampai', near:'Paling Dekat dengan Anda', done:'Sudah dilawati',
        gps:'Cari saya dengan GPS', gpsWait:'Mencari lokasi anda…', gpsBad:'GPS tidak cukup tepat di sini. Sentuh peta di tempat anda berada.', gpsNo:'Lokasi anda tidak dapat dikesan. Sentuh peta di tempat anda berada.', gpsOk:'Kedudukan GPS, tepat kira-kira', me:'Kedudukan GPS',
        getting:'Belum sampai di Our Tampines Hub?', maps:'Lihat Panduan Arah di Google Maps', sign:'Imbas di sini untuk ke gerai seterusnya' },
  ta: { you:'உங்கள் இடம்', go:'செல்லுமிடம்', big:'பெரிய வரைபடத் திரை', spot:'வரைபடத்தில் என் இடம்', tapMap:'வரைபடத்தைத் தொடுங்கள்', tapYou:'நீங்கள் இருக்கும் இடத்தை வரைபடத்தில் தொடுங்கள்', tapGo:'இப்போது செல்ல விரும்பும் கூடத்தைத் தொடுங்கள்', ready:'இளஞ்சிவப்புப் புள்ளிகளைப் பின்தொடருங்கள்',
        take:'வழி காட்டு', imHere:'நான் இங்கே', showWay:'வழியைக் காண்க', change:'மாற்றத் தொடுங்கள்', choose:'தொட்டுத் தேர்வு செய்க', nowMap:'வரைபடத்தைத் தொடுங்கள்', none:'இன்னும் இல்லை', hello:'அன்புடன் வரவேற்கிறோம்', instr:'வழிமுறைகள்', g0:'எங்கள் பகுதிகள்', g0s:'வரைபடத்தில் ஒவ்வொரு பகுதிக்கும் தனி நிறம் உண்டு.', zoneText:{ heritage:'தெம்பனிஸ் படங்கள், சிறுவயது விளையாட்டுகள்', roots:'சின்னம், ரங்கோலி, கெத்துப்பாட் கைவினை', wishes:'எதிர்காலத்திற்கான உங்கள் விருப்பம்', bloom:'ரோபோக்கள், விளையாட்டுகள், AI புகைப்படம்' }, help:'பயன்படுத்தும் முறை', next:'அடுத்து', skip:'தவிர்', prev:'பின்செல்', begin:'வரைபடத்தைத் திற',
        g1:'வழியைக் கண்டறியுங்கள்', g1s:['“உங்கள் இடம்” தொட்டு, வரைபடத்தில் நீங்கள் இருக்கும் இடத்தைத் தொடுங்கள்.','ஒரு கூடத்தைத் தொட்டு விவரம் படியுங்கள், பிறகு “வழி காட்டு” தொடுங்கள்.','இளஞ்சிவப்புப் புள்ளிகளைப் பின்தொடருங்கள்.'],
        g2:'அருகிலுள்ள கூடங்கள்', g2s:['கூடத்தை அடைந்ததும் “வந்துவிட்டேன்” தொடுங்கள்.','நீங்கள் இன்னும் பார்க்காத அருகிலுள்ள கூடங்கள் வரைபடத்திற்குக் கீழே தோன்றும்.'],
        same:'நீங்கள் ஏற்கெனவே இங்கே இருக்கிறீர்கள். வேறு கூடத்தைத் தொடுங்கள்.', outside:'நிகழ்வுப் பகுதிக்குள் தொடுங்கள்.', swipe:'வரைபடத்தைப் பக்கவாட்டில் நகர்த்துங்கள்', whole:'முழு வரைபடம்', zoom:'பெரிதாக்கு', services:'நிகழ்வுச் சேவைகள்', more:'மேலும் விளையாட்டுகள்', list:'அனைத்துக் கூடங்கள்', arrived:'வந்துவிட்டேன்', near:'உங்களுக்கு அருகில்', done:'பார்த்தாயிற்று',
        gps:'GPS மூலம் என் இடத்தைக் காண்க', gpsWait:'இடத்தைக் கண்டறிகிறது…', gpsBad:'இங்கே GPS துல்லியமாக இல்லை. நீங்கள் இருக்கும் இடத்தை வரைபடத்தில் தொடுங்கள்.', gpsNo:'உங்கள் இடத்தைக் கண்டறிய முடியவில்லை. நீங்கள் இருக்கும் இடத்தை வரைபடத்தில் தொடுங்கள்.', gpsOk:'GPS இடம், ஏறக்குறைய துல்லியம்', me:'GPS இடம்',
        getting:'இன்னும் Our Tampines Hub வரவில்லையா?', maps:'Google Maps-இல் வழியைக் காண்க', sign:'அடுத்த கூடத்திற்கு வழி காண இங்கே வருடுங்கள்' }
};
/* Partners. To show a logo, put the picture in the folder and write its file name in logo, for example 'logo-sensetime.png'. */
const PARTNERS = {
  sensetime: { name:'SenseTime', logo:'' },
  eltov:     { name:'Eltov Singapore Pte Ltd', logo:'' }
};
/* sub = small line under the title      by = partner from the list above */
const BOOTHS = {
  courses: {
    en:{ name:'Courses / Interest Groups / Community Volunteer', label:'Courses /\nInterest\nGroups /\nCommunity\nVolunteer', about:'Find out about courses and interest groups, and how you can volunteer in the community.' },
    zh:{ name:'课程 / 兴趣小组 / 社区义工', label:'课程 /\n兴趣小组 /\n社区义工', about:'了解各种课程和兴趣小组，以及如何参与社区义工服务。' },
    ms:{ name:'Kursus / Kumpulan Minat / Sukarelawan Komuniti', label:'Kursus /\nKumpulan\nMinat /\nSukarelawan\nKomuniti', about:'Ketahui tentang kursus dan kumpulan minat, serta cara menjadi sukarelawan dalam komuniti.' },
    ta:{ name:'பாடநெறிகள் / ஆர்வக் குழுக்கள் / சமூகத் தொண்டூழியர்', label:'பாடநெறிகள் /\nஆர்வக்\nகுழுக்கள் /\nசமூகத்\nதொண்டூழியர்', about:'பாடநெறிகள், ஆர்வக் குழுக்கள் பற்றியும், சமூகத்தில் தொண்டூழியம் செய்வது பற்றியும் அறிந்துகொள்ளுங்கள்.' } },
  register: {
    en:{ name:'Information & Registration', label:'Information\n& Registration', about:'Start here! Register for the event before you explore the booths. Have a question? Our crew is here to help.' },
    zh:{ name:'咨询与登记处', label:'咨询与\n登记处', about:'从这里开始！请先登记，再去逛各个摊位。有问题吗？工作人员很乐意为您解答。' },
    ms:{ name:'Maklumat & Pendaftaran', label:'Maklumat &\nPendaftaran', about:'Mula di sini! Daftar dahulu sebelum meneroka gerai-gerai. Ada soalan? Petugas kami sedia membantu.' },
    ta:{ name:'தகவல் & பதிவு', label:'தகவல் &\nபதிவு', about:'இங்கிருந்து தொடங்குங்கள்! கூடங்களைச் சுற்றிப் பார்ப்பதற்கு முன் பதிவு செய்யுங்கள். கேள்வி உள்ளதா? எங்கள் பணியாளர்கள் உதவுவார்கள்.' } },
  info: {
    en:{ name:'Information Booth', label:'Information', about:'Have a question? Our crew is here to help you find your way.' },
    zh:{ name:'咨询处', label:'咨询处', about:'有问题吗？工作人员很乐意为您带路和解答。' },
    ms:{ name:'Kaunter Maklumat', label:'Maklumat', about:'Ada soalan? Petugas kami sedia membantu anda mencari arah.' },
    ta:{ name:'தகவல் முகப்பு', label:'தகவல்', about:'கேள்வி உள்ளதா? வழி கண்டறிய எங்கள் பணியாளர்கள் உதவுவார்கள்.' } },
  redeem: {
    en:{ name:'Redemption Booth', label:'Redemption', about:'Finished exploring? Make your redemption here. Our crew can tell you what you need.' },
    zh:{ name:'兑换处', label:'兑换处', about:'逛完摊位了吗？请到这里兑换。工作人员会告诉您需要准备什么。' },
    ms:{ name:'Kaunter Penebusan', label:'Penebusan', about:'Selesai meneroka? Buat penebusan di sini. Petugas kami akan memberitahu apa yang anda perlukan.' },
    ta:{ name:'பரிசு பெறுமிடம்', label:'பரிசு பெறுமிடம்', about:'சுற்றிப் பார்த்து முடித்துவிட்டீர்களா? இங்கே பெற்றுக்கொள்ளுங்கள். தேவையானவை பற்றி எங்கள் பணியாளர்கள் கூறுவார்கள்.' } },
  toilet: {
    en:{ name:'Toilets', label:'Toilets', about:'Enter from the corridor beside the Bouncy Castle.' },
    zh:{ name:'洗手间', label:'洗手间', about:'请从充气城堡旁的走廊进入。' },
    ms:{ name:'Tandas', label:'Tandas', about:'Masuk melalui koridor di sebelah istana lambung.' },
    ta:{ name:'கழிவறை', label:'கழிவறை', about:'காற்றடைத்த கோட்டைக்கு அருகிலுள்ள நடைபாதை வழியாகச் செல்லவும்.' } },

  /* ----- Heritage Discovery Village ----- */
  panels: {
    en:{ name:'Tampines Through the Lens', label:'Tampines Through the Lens', sub:'Photography Exhibition', about:'Walk through our photo gallery and see Tampines in pictures.',
         fact:'Tampines was named after the tempinis tree.', src:'National Parks Board (NParks)' },
    zh:{ name:'镜头下的淡滨尼', label:'镜头下的淡滨尼', sub:'摄影展', about:'走进摄影展，从一张张照片认识淡滨尼。',
         fact:'淡滨尼（Tampines）的名字来自 tempinis 树。', src:'国家公园局 (NParks)' },
    ms:{ name:'Tampines dalam Lensa', label:'Tampines\ndalam Lensa', about:'Lihat galeri foto kami dan kenali Tampines melalui gambar.', sub:'Pameran Fotografi', fact:'Tampines dinamakan sempena pokok tempinis.', src:'Lembaga Taman Negara (NParks)' },
    ta:{ name:'புகைப்படங்களில் தெம்பனிஸ்', label:'புகைப்படங்களில் தெம்பனிஸ்', about:'எங்கள் புகைப்படக் கூடத்தைச் சுற்றி வந்து, படங்களில் தெம்பனிஸைக் காணுங்கள்.', sub:'புகைப்படக் கண்காட்சி', fact:'தெம்பனிஸ் என்ற பெயர் tempinis மரத்திலிருந்து வந்தது.', src:'தேசியப் பூங்காக் கழகம் (NParks)' } },
  castle: {
    en:{ name:'Back to the 80s Bouncy Castle', label:'Back to the 80s\nBouncy Castle', about:'Jump back to the 80s! Join the queue and wait for your turn to bounce.' },
    zh:{ name:'重返80年代充气城堡', label:'重返80年代\n充气城堡', about:'一起跳回80年代！请排队等候，轮流玩乐。' },
    ms:{ name:'Istana Lompat Nostalgia 80-an', label:'Istana Lompat\nNostalgia 80-an', about:'Melompat kembali ke era 80-an! Sila beratur dan tunggu giliran anda.' },
    ta:{ name:'80களின் காற்றடைத்த கோட்டை', label:'80களின்\nகாற்றடைத்த கோட்டை', about:'80களுக்குத் துள்ளிக் குதியுங்கள்! வரிசையில் நின்று உங்கள் முறைக்காகக் காத்திருங்கள்.' } },
  jenga: {
    en:{ name:'Giant Jenga', label:'Giant\nJenga', about:'Slide out a block and place it on top. How long can you keep the tower standing?' },
    zh:{ name:'巨型叠叠乐', label:'巨型\n叠叠乐', about:'抽出一块积木，再放到最上面。您能让高塔屹立多久？' },
    ms:{ name:'Jenga Gergasi', label:'Jenga\nGergasi', about:'Tarik keluar satu blok dan letakkannya di atas. Berapa lama menara anda boleh bertahan?' },
    ta:{ name:'மாபெரும் ஜெங்கா', label:'மாபெரும்\nஜெங்கா', about:'ஒரு கட்டையை உருவி மேலே வையுங்கள். கோபுரம் எவ்வளவு நேரம் விழாமல் நிற்கும்?' } },
  five: {
    en:{ name:'Giant Five Stones', label:'Giant Five\nStones', about:'A childhood favourite, now in giant size. Toss one stone, pick up another, then catch the first before it lands.',
         fact:'Five stones was popular with kampong girls, who played with real stones.', src:'National Library Board (NLB), Singapore Infopedia' },
    zh:{ name:'巨型五石子', label:'巨型\n五石子', about:'童年游戏变大了！抛起一颗，捡起另一颗，再接住落下的那颗。',
         fact:'五石子曾深受甘榜女孩喜爱，当时她们用的是真的石子。', src:'国家图书馆管理局 (NLB) Singapore Infopedia' },
    ms:{ name:'Batu Seremban Gergasi', label:'Batu Seremban\nGergasi', about:'Permainan zaman kanak-kanak, kini bersaiz gergasi. Lambung satu batu, kutip satu lagi, kemudian tangkap batu pertama sebelum ia jatuh.', fact:'Batu seremban popular dalam kalangan gadis kampung, yang bermain dengan batu sebenar.', src:'Lembaga Perpustakaan Negara (NLB), Singapore Infopedia' },
    ta:{ name:'மாபெரும் ஐந்து கற்கள்', label:'மாபெரும்\nஐந்து\nகற்கள்', about:'சிறுவயது விளையாட்டு, இப்போது மாபெரும் அளவில். ஒரு கல்லை எறிந்து, இன்னொன்றை எடுத்து, முதல் கல்லைப் பிடியுங்கள்.', fact:'கம்பத்துப் பெண்களிடையே பிரபலமான இதை, அவர்கள் உண்மையான கற்களால் விளையாடினர்.', src:'தேசிய நூலக வாரியம் (NLB), Singapore Infopedia' } },

  /* ----- Roots & Crafts Pavilion ----- */
  badge: {
    en:{ name:'Colour Your Own Badge', label:'Colour Your\nOwn Badge', about:'Choose a Chinese or Eurasian flower design, colour it in and make it into your own badge.' },
    zh:{ name:'彩绘我的徽章', label:'彩绘\n我的徽章', about:'选一款华族或欧亚裔的花卉图案，涂上颜色，做成属于自己的徽章。' },
    ms:{ name:'Jom Warnakan Lencana Sendiri', label:'Jom Warnakan\nLencana Sendiri', about:'Pilih reka bentuk bunga Cina atau Serani, warnakannya dan jadikan lencana anda sendiri.' },
    ta:{ name:'உங்கள் சின்னத்திற்கு வண்ணமிடுங்கள்', label:'வண்ணச்\nசின்னம்', about:'சீன அல்லது யுரேசிய மலர் வடிவத்தைத் தேர்ந்தெடுத்து, வண்ணமிட்டு, உங்கள் சொந்தச் சின்னத்தை உருவாக்குங்கள்.' } },
  glitter: {
    en:{ name:'Rangoli Glitter Art', label:'Rangoli\nGlitter Art', about:'Wear a sparkling glitter tattoo inspired by Indian rangoli patterns.',
         fact:'The word rangoli means an array of colours in Sanskrit.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'Rangoli 闪粉彩绘', label:'Rangoli\n闪粉彩绘', about:'画上以印度 rangoli 图案为灵感的闪粉纹身。',
         fact:'“Rangoli”在梵文里的意思是“一系列色彩”。', src:'国家文物局 (NHB) Roots.gov.sg' },
    ms:{ name:'Seni Rangoli Berkilau', label:'Seni Rangoli\nBerkilau', about:'Hiasi diri dengan tatu gliter berkilauan yang diilhamkan oleh corak rangoli India.', fact:'Perkataan rangoli bermaksud susunan warna dalam bahasa Sanskrit.', src:'Lembaga Warisan Negara (NHB), Roots.gov.sg' },
    ta:{ name:'மின்னும் ரங்கோலிக் கலை', label:'மின்னும்\nரங்கோலிக்\nகலை', about:'இந்திய ரங்கோலிக் கோலங்களால் ஈர்க்கப்பட்ட மினுமினுப்பான டாட்டூவை அணியுங்கள்.', fact:'ரங்கோலி என்ற சொல் சமஸ்கிருதத்தில் வண்ணங்களின் வரிசை என்று பொருள்படும்.', src:'தேசிய மரபுடைமைக் கழகம் (NHB), Roots.gov.sg' } },
  ketupat: {
    en:{ name:'Ketupat Weaving', label:'Ketupat\nWeaving', about:'Try your hand at weaving a ketupat out of ribbon.',
         fact:'Ketupat is a rice cake cooked in a small pouch woven from young coconut leaves.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'编织马来粽（Ketupat）', label:'编织\n马来粽', about:'动手试试，用缎带编出马来粽。',
         fact:'马来粽（ketupat）是把米装进嫩椰叶编成的小袋里煮成的米糕。', src:'国家文物局 (NHB) Roots.gov.sg' },
    ms:{ name:'Jom Anyam Ketupat', label:'Jom Anyam\nKetupat', about:'Cuba menganyam ketupat menggunakan reben.', fact:'Ketupat ialah nasi yang dimasak di dalam sarung kecil yang dianyam daripada daun kelapa muda.', src:'Lembaga Warisan Negara (NHB), Roots.gov.sg' },
    ta:{ name:'கெத்துப்பாட் பின்னல்', label:'கெத்துப்பாட்\nபின்னல்', about:'ரிப்பனைக் கொண்டு கெத்துப்பாட் பின்னிப் பாருங்கள்.', fact:'கெத்துப்பாட் என்பது இளம் தென்னை ஓலையால் பின்னப்பட்ட சிறு உறையில் வேகவைக்கப்படும் அரிசி உணவு.', src:'தேசிய மரபுடைமைக் கழகம் (NHB), Roots.gov.sg' } },

  /* ----- Our Wishes, Our Future ----- */
  wishing: {
    en:{ name:'Digital Wishing Wall', label:'Digital Wishing Wall', about:'Plant a wish, nurture our dreams and grow a brighter future for Singapore. Together, Our Wishes Take Root and Our Future Blossoms!' },
    zh:{ name:'数码许愿墙', label:'数码许愿墙', about:'种下一个心愿，滋养我们的梦想，为新加坡培育更美好的未来。让我们的心愿一起扎根，让我们的未来一同绽放！' },
    ms:{ name:'Dinding Impian Digital', label:'Dinding Impian Digital', about:'Semai hajat, pupuk impian kita dan bina masa depan yang lebih cerah untuk Singapura. Bersama-sama, hajat kita berakar dan masa depan kita berkembang mekar!' },
    ta:{ name:'மின்னிலக்க விருப்பச் சுவர்', label:'மின்னிலக்க\nவிருப்பச் சுவர்', about:'ஒரு விருப்பத்தை விதையுங்கள், நம் கனவுகளை வளருங்கள், சிங்கப்பூருக்கு ஒளிமயமான எதிர்காலத்தை உருவாக்குங்கள். ஒன்றிணைந்து, நம் விருப்பங்கள் வேரூன்றி, நம் எதிர்காலம் மலரட்டும்!' } },

  /* ----- Tomorrow in Bloom ----- */
  obstacle: {
    en:{ name:'Robo Obstacle Challenge', label:'Robo\nObstacle\nChallenge', about:'Guide a robot through the obstacle course. Can you make it to the end?' },
    zh:{ name:'机器人障碍挑战赛', label:'机器人\n障碍\n挑战赛', about:'带领机器人闯过重重障碍。您能顺利到达终点吗？' },
    ms:{ name:'Cabaran Robot Lintas Halangan', label:'Cabaran Robot\nLintas\nHalangan', about:'Pandu robot melalui laluan berhalangan. Bolehkah anda sampai ke penghujung?' },
    ta:{ name:'ரோபோ தடை சவால்', label:'ரோபோ\nதடை சவால்', about:'தடைப் பாதையில் ரோபோவை வழிநடத்துங்கள். இறுதிவரை செல்ல முடியுமா?' } },
  soccer: {
    en:{ name:'Robo Soccer Showdown', label:'Robo Soccer Showdown', about:'Take control of a robot, chase the ball and score a goal!' },
    zh:{ name:'机器人足球对决', label:'机器人足球对决', about:'操控机器人，追球、射门、进球！' },
    ms:{ name:'Aksi Bola Sepak Robot', label:'Aksi Bola\nSepak Robot', about:'Kawal robot, kejar bola dan jaringkan gol!' },
    ta:{ name:'ரோபோ காற்பந்து மோதல்', label:'ரோபோ காற்பந்து மோதல்', about:'ரோபோவை இயக்கி, பந்தைத் துரத்தி, கோல் போடுங்கள்!' } },
  xiangqi: {
    en:{ name:'AI Chinese Chess', label:'AI\nChinese\nChess', by:'sensetime', about:'Sit down for a game of Chinese chess (xiangqi) with a robot.',
         fact:'The cannon can only capture a piece when there is another piece in between.', src:'National Heritage Board (NHB), Roots.gov.sg' },
    zh:{ name:'AI 中国象棋', label:'AI\n中国象棋', by:'sensetime', about:'坐下来，和机器人下一盘中国象棋。',
         fact:'“炮”吃子时，中间必须隔着另一枚棋子。', src:'国家文物局 (NHB) Roots.gov.sg' },
    ms:{ name:'Cabaran Catur Cina AI (Xiangqi)', label:'Cabaran\nCatur Cina AI\n(Xiangqi)', about:'Duduk dan bermain catur Cina (xiangqi) dengan robot.', by:'sensetime', fact:'Meriam hanya boleh menangkap buah lain jika ada satu buah di antaranya.', src:'Lembaga Warisan Negara (NHB), Roots.gov.sg' },
    ta:{ name:'AI சீனச் சதுரங்கம்', label:'AI\nசீனச்\nசதுரங்கம்', about:'ரோபோவுடன் சீனச் சதுரங்கம் (xiangqi) விளையாடுங்கள்.', by:'sensetime', fact:'இடையில் இன்னொரு காய் இருந்தால் மட்டுமே பீரங்கிக் காய் எதிர்க் காயை வெட்ட முடியும்.', src:'தேசிய மரபுடைமைக் கழகம் (NHB), Roots.gov.sg' } },
  tree: {
    en:{ name:'Tampines AI Tree Quest', label:'Tampines\nAI Tree Quest', about:'Play our game! Collect all 3 tree parts and grow our Tampines Tree.' },
    zh:{ name:'淡滨尼 AI 大树寻宝', label:'淡滨尼\nAI 大树寻宝', about:'一起来玩游戏！集齐树的3个部分，让我们的淡滨尼大树茁壮成长。' },
    ms:{ name:'Misi Jejak Pokok Tampines dengan AI', label:'Misi Jejak\nPokok Tampines\ndengan AI', about:'Main permainan kami! Kumpulkan ketiga-tiga bahagian pokok dan tumbuhkan Pokok Tampines kita.' },
    ta:{ name:'Tampines AI Tree Quest', label:'Tampines\nAI Tree Quest', about:'எங்கள் விளையாட்டை விளையாடுங்கள்! மரத்தின் 3 பாகங்களையும் சேகரித்து, நமது தெம்பனிஸ் மரத்தை வளருங்கள்.' } },
  chess: {
    en:{ name:'AI English Chess', label:'AI\nEnglish\nChess', by:'sensetime', about:'Plan your moves and challenge a robot to a game of English chess.' },
    zh:{ name:'AI 国际象棋', label:'AI\n国际象棋', by:'sensetime', about:'想好每一步，和机器人下一盘国际象棋。' },
    ms:{ name:'Cabaran Catur AI', label:'Cabaran\nCatur AI', about:'Rancang langkah anda dan cabar robot bermain catur Inggeris.', by:'sensetime' },
    ta:{ name:'AI ஆங்கிலச் சதுரங்கம்', label:'AI\nஆங்கிலச்\nசதுரங்கம்', about:'உங்கள் நகர்வுகளைத் திட்டமிட்டு, ஆங்கிலச் சதுரங்கத்தில் ரோபோவுக்குச் சவால் விடுங்கள்.', by:'sensetime' } },
  photo: {
    en:{ name:'AI Photobooth', label:'AI\nPhotobooth', sub:'Dress Up Through Time', by:'eltov', about:'Dress up through time at our interactive photo booth, and see how AI transforms your photo.' },
    zh:{ name:'AI 照相亭', label:'AI\n照相亭', sub:'穿越时空变装', by:'eltov', about:'在互动照相亭里穿越时空变装，看看人工智能如何为您的照片变身。' },
    ms:{ name:'Studio Foto AI', label:'Studio\nFoto AI', about:'Bergaya merentas zaman di gerai foto interaktif kami dan lihat bagaimana AI mengubah foto anda.', sub:'Bergaya Merentas Zaman', by:'eltov' },
    ta:{ name:'AI புகைப்படக் கூடம்', label:'AI\nபுகைப்படக்\nகூடம்', about:'எங்கள் ஊடாடும் புகைப்படக் கூடத்தில் பல காலத்து உடைகளில் தோன்றி, AI உங்கள் புகைப்படத்தை எப்படி மாற்றுகிறது என்று பாருங்கள்.', sub:'காலங்களைக் கடந்த உடையலங்காரம்', by:'eltov' } },

  foosball: {
    en:{ name:'Foosball', label:'Foosball', about:'Grab a friend, spin the rods and score. There are 3 tables to play on.' },
    zh:{ name:'桌上足球', label:'桌上足球', about:'约上朋友，转动球杆，比一比谁进球多。现场有3张球桌。' },
    ms:{ name:'Bola Sepak Meja', label:'Bola Sepak\nMeja', about:'Ajak rakan, pusingkan rod dan jaringkan gol. Terdapat 3 meja untuk dimainkan.' },
    ta:{ name:'மேசைக் காற்பந்து', label:'மேசைக் காற்பந்து', about:'நண்பருடன் சேர்ந்து, கம்பிகளைச் சுழற்றி கோல் போடுங்கள். விளையாட 3 மேசைகள் உள்ளன.' } }
};
const WORDS_V=18;
