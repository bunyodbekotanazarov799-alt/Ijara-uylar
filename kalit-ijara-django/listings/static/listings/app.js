(function(){
  'use strict';
  var DISTRICTS=['Yunusobod','Chilonzor','Mirzo Ulugʻbek','Shayxontohur','Mirobod','Yakkasaroy','Olmazor','Sergeli','Yashnobod','Uchtepa','Bektemir','Yangihayot'];
  /* schematic, roughly north-up tile layout; not a real map */
  var TILES=['Olmazor','Shayxontohur','Yunusobod','Mirzo Ulugʻbek','Uchtepa','Yakkasaroy','Mirobod','Yashnobod','Yangihayot','Chilonzor','Sergeli','Bektemir'];
  var AMEN=['furn','ac','wash','net','park','pets','lift'];
  var D_RU={'Yunusobod':'Юнусабад','Chilonzor':'Чиланзар','Mirzo Ulugʻbek':'Мирзо-Улугбек','Shayxontohur':'Шайхантахур','Mirobod':'Мирабад','Yakkasaroy':'Яккасарай','Olmazor':'Алмазар','Sergeli':'Сергели','Yashnobod':'Яшнабад','Uchtepa':'Учтепа','Bektemir':'Бектемир','Yangihayot':'Янгихаёт'};
  var ST_RU={'Minor':'Минор','Chilonzor':'Чиланзар','Mirzo Ulugʻbek':'Мирзо-Улугбек','Chorsu':'Чорсу','Oybek':'Ойбек','Yunusobod':'Юнусабад','Novza':'Новза'};

  var T={
    uz:{
      nav_listings:'Eʼlonlar',nav_how:'Qanday ishlaydi',nav_faq:'Savollar',nav_add:'Eʼlon qoʻshish',
      pill:'Namunaviy birinchi versiya: shartnoma va depozit hali ulanmagan',
      hero_h1:'Toshkentda ijara: soxta eʼlonsiz, brokersiz.',
      hero_lead:'Kalit faqat tekshirilgan uy egalari va uylarni koʻrsatadi. Shartnoma elektron, depozit alohida hisobda saqlanadi.',
      fact_pre:'Toshkentda oʻrtacha ijara taxminan $550, brokerlar odatda bir oylik ijaraning yarmigacha soʻraydi (',fact_link:'Kursiv, 2026-yil avgust',fact_post:').',
      f_aria:'Qidiruv filtrlari',f_district:'Tuman',f_all_districts:'Barcha tumanlar',f_rooms:'Xonalar soni',f_all:'Hammasi',
      f_maxprice:'Eng yuqori narx',f_anyprice:'istalgan narx',f_upto:'${n} gacha',f_verified:'Faqat tekshirilganlar',f_metro:'Metro yaqinida',f_saved:'Saqlanganlar',f_amen:'Qulayliklar',
      am_furn:'Jihozlangan',am_ac:'Konditsioner',am_wash:'Kir yuvish mashinasi',am_net:'Internet',am_park:'Parkovka',am_pets:'Hayvon mumkin',am_lift:'Lift',
      b_title:'Byudjet yordamchisi',b_income:'Oylik daromad, $',b_apply:'Qoʻllash',b_hint:'Ijaraga daromadning taxminan 30% qismini sarflash tavsiya etiladi.',b_done:'Byudjet {n} gacha qoʻyildi.',b_err:'Oylik daromadni kiriting.',
      res_title:'Eʼlonlar',count:'{n} ta eʼlon topildi',sort_label:'Saralash',sort_new:'Yangilari oldin',sort_asc:'Arzonlari oldin',sort_desc:'Qimmatlari oldin',sort_area:'Katta maydon oldin',sort_ppm:'m² narxi arzon oldin',
      v_label:'Koʻrinish',v_grid:'Katak',v_list:'Roʻyxat',
      ch_clear:'Hammasini tozalash',ch_remove:'Olib tashlash: {x}',ch_rooms3:'3+ xona',
      map_title:'Tumanlar sxemasi',map_sub:'Sxematik joylashuv, haqiqiy xarita emas. Filtrlash uchun tuman ustiga bosing.',tile_n:'{n} ta',tile_from:'{p} dan',tile_aria:'{d}: {n} ta eʼlon',
      badge_ok:'Tekshirilgan',badge_wait:'Tekshiruvda',tag_sample:'Namuna',tag_local:'Faqat shu qurilmada',
      rooms_n:'{n} xonali',rooms_opt:'{n} xona',floor_of:'{f}/{t} qavat',metro_l:'Metro:',walk:'{m} daqiqa piyoda',per_month:' /oy',district_t:'{d} tumani',
      details:'Batafsil',cmp_add:'Solishtirish',cmp_on:'Tanlandi',fav_add:'Saqlanganlarga qoʻshish',fav_remove:'Saqlanganlardan olib tashlash',close:'Yopish',theme:'Mavzuni almashtirish',
      cmp_bar:'Solishtirish: {n}/3',cmp_open:'Koʻrish',cmp_clear:'Tozalash',cmp_max:'Eng koʻpi bilan 3 ta eʼlonni solishtirish mumkin.',cmp_title:'Eʼlonlarni solishtirish',cmp_need:'Kamida 2 ta eʼlon tanlang.',
      c_price:'Narx',c_ppm:'1 m² narxi',c_area:'Maydon',c_rooms:'Xonalar',c_floor:'Qavat',c_metro:'Metro',c_status:'Holati',c_amen:'Qulayliklar',c_none:'yoʻq',
      empty_t:'Mos eʼlon topilmadi',empty_p:'Narx yoki tuman filtrini kengaytirib koʻring.',empty_b:'Filtrni tozalash',
      empty_saved_t:'Hali saqlangan eʼlon yoʻq',empty_saved_p:'Eʼlon kartasidagi yurakcha belgisini bosing.',
      how_title:'Qanday ishlaydi',how_sub:'Har bir ijara bir xil tartibda oʻtadi, shuning uchun ikkala tomon ham nima kutishini biladi.',
      s1_t:'Egasi tekshiriladi',s1_p:'Uy egasi va uy hujjatlari tekshirilgach, eʼlonga “Tekshirilgan” belgisi qoʻyiladi.',
      s2_t:'Shartnoma tuziladi',s2_p:'Narx, muddat va qoidalar elektron shartnomada yoziladi, ikkala tomon imzolaydi.',
      s3_t:'Depozit saqlanadi',s3_p:'Garov puli alohida hisobda turadi va shartnoma shartlariga koʻra qaytariladi.',
      s4_t:'Baho qoldiriladi',s4_p:'Koʻchib kirgandan soʻng egasi va ijarachi bir-birini baholaydi.',
      faq_title:'Koʻp soʻraladigan savollar',faq_sub:'Birinchi versiya haqida aniq javoblar.',
      q1_q:'Nega eʼlon “Tekshiruvda” deb turibdi?',q1_a:'Yangi eʼlon egasi va hujjatlari tekshirilmaguncha shu holatda turadi. Tekshiruvdan oʻtgach belgi “Tekshirilgan”ga oʻzgaradi.',
      q2_q:'Kalit brokerdan nimasi bilan farq qiladi?',q2_a:'Broker odatda bir oylik ijaraning yarmigacha oladi. Kalit foiz emas, belgilangan toʻlov rejalashtirgan, lekin tarif hali eʼlon qilinmagan.',
      q3_q:'Pulni qachon va qanday toʻlayman?',q3_a:'Hozir sayt orqali toʻlov yoʻq. Elektron shartnoma va depozit hisobi ulangach, bu yerda tartibi yoziladi.',
      q4_q:'Telefon raqamim kimga koʻrinadi?',q4_a:'Eʼlonni ochgan hamma koʻradi. Xohlamasangiz, eʼlon qoʻshmang. Sayt egasi eʼlonni oʻchira oladi.',
      add_title:'Uyingizni ijaraga qoʻying',add_sub:'Eʼlon avval “Tekshiruvda” holatida chiqadi. Telefon raqamingiz eʼlonda hammaga koʻrinadi.',pv_title:'Eʼlon shunday koʻrinadi',
      a_area:'Maydon, m²',a_floor:'Qavat',a_floors:'Uy necha qavatli',a_price:'Oylik narx, $',a_phone:'Telefon',a_metro:'Metro (ixtiyoriy)',a_metro_ph:'Masalan, Minor',a_amen:'Qulayliklar (ixtiyoriy)',
      a_note:'Izoh (ixtiyoriy)',a_note_ph:'Jihozlar, hovli, ijara muddati…',a_consent:'Hujjatlarimni tekshirish uchun taqdim etaman',a_submit:'Eʼlonni yuborish',
      err_area:'Maydonni 10 dan 500 m² gacha kiriting.',err_floor:'Qavatni kiriting.',err_floors:'Uy qavatlari soni uy qavatidan kam boʻlmasligi kerak.',
      err_price:'Narxni $50 dan $5000 gacha kiriting.',err_phone:'Telefon raqamini toʻgʻri kiriting, masalan +998 90 123 45 67.',err_consent:'Hujjatlarni tekshirishga rozilik belgisini qoʻying.',
      ok_db:'Eʼlon qabul qilindi va “Tekshiruvda” holatida chiqdi.',ok_local:'Eʼlon faqat shu brauzerda saqlandi. “Tekshiruvda” holatida koʻrinadi.',ok_fallback:'Umumiy bazaga yozib boʻlmadi, eʼlon faqat shu brauzerda saqlandi.',
      m_area:'Maydon',m_floor:'Qavat',m_metro:'Metro',m_status:'Holati',m_none:'yaqin emas',m_rating:'Egasi reytingi {r} · {n} ta sharh',m_amen:'Qulayliklar',
      m_sample:'Namuna eʼlon. ',m_sample_p:'Bu uy haqiqiy emas, shuning uchun bogʻlanish mavjud emas.',
      m_warn:'Eʼtibor bering. ',m_warn_p:'Bu eʼlon hali tekshiruvdan oʻtmagan: pul oʻtkazishdan oldin uyni koʻring va hujjatlarni soʻrang.',
      m_proto:'Depozit va shartnoma. ',m_proto_p:'Elektron shartnoma va alohida depozit hisobi hali ulanmagan: bu birinchi versiya.',
      g_title:'Narx baholash',g_ppm:'{v} /m²',g_vs:'{scope} oʻrtachasidan {p}% {dir}',g_less:'arzon',g_more:'qimmat',g_near:'Oʻrtacha narxga yaqin',g_sc_d:'Shu tumandagi eʼlonlar',g_sc_all:'Saytdagi barcha eʼlonlar',
      g_note:'Faqat shu saytdagi eʼlonlar bilan solishtirildi, bu bozor narxi emas.',
      copy:'Nusxalash',copied:'Raqam nusxalandi.',selected:'Raqam belgilandi, nusxalang.',
      calc_t:'Koʻchib kirish xarajati',calc_dep:'Depozit (oy)',calc_broker:'Broker haqi, %',calc_with:'Brokerli',calc_without:'Brokersiz',calc_save:'Tejaysiz',
      calc_note:'Birinchi oy ijarasi, depozit va broker haqi hisoblangan. Kalit toʻlovi kirmagan: tarif hali belgilanmagan.',
      adm_t:'Sayt egasi uchun',adm_verify:'Tekshirilgan deb belgilash',adm_unverify:'Tekshiruvni bekor qilish',adm_delete:'Eʼlonni oʻchirish',adm_sure:'Aniq oʻchiraymi?',adm_fail:'Amal bajarilmadi. Ruxsatingizni tekshiring.',
      foot_note:'Kalit birinchi, namunaviy versiya: “Namuna” belgili eʼlonlar misol uchun yozilgan va haqiqiy uylar emas.',
      sync_none:'Umumiy eʼlonlar bazasi ulanmagan: yangi eʼlonlar faqat shu brauzerda saqlanadi.',sync_conn:'Umumiy eʼlonlar bazasiga ulanilmoqda…',
      sync_slow:'Umumiy bazaga ulanish kechikmoqda, koʻrsatilgan eʼlonlar eskirgan boʻlishi mumkin.',sync_ok:'Umumiy eʼlonlar bazasi ulangan.',sync_fail:'Umumiy bazaga ulanib boʻlmadi: yangi eʼlonlar faqat shu brauzerda saqlanadi.'
    },
    ru:{
      nav_listings:'Объявления',nav_how:'Как это работает',nav_faq:'Вопросы',nav_add:'Разместить',
      pill:'Пробная первая версия: договор и депозит пока не подключены',
      hero_h1:'Аренда в Ташкенте: без фейковых объявлений и брокеров.',
      hero_lead:'Kalit показывает только проверенных владельцев и квартиры. Договор электронный, депозит хранится на отдельном счёте.',
      fact_pre:'Средняя аренда в Ташкенте около $550, брокеры обычно просят до половины месячной аренды (',fact_link:'Kursiv, август 2026',fact_post:').',
      f_aria:'Фильтры поиска',f_district:'Район',f_all_districts:'Все районы',f_rooms:'Комнат',f_all:'Все',
      f_maxprice:'Максимальная цена',f_anyprice:'любая цена',f_upto:'до ${n}',f_verified:'Только проверенные',f_metro:'Рядом с метро',f_saved:'Избранное',f_amen:'Удобства',
      am_furn:'С мебелью',am_ac:'Кондиционер',am_wash:'Стиральная машина',am_net:'Интернет',am_park:'Парковка',am_pets:'Можно с животными',am_lift:'Лифт',
      b_title:'Помощник по бюджету',b_income:'Ежемесячный доход, $',b_apply:'Применить',b_hint:'Обычно на аренду советуют тратить около 30% дохода.',b_done:'Бюджет установлен: до {n}.',b_err:'Укажите ежемесячный доход.',
      res_title:'Объявления',count:'Найдено: {n}',sort_label:'Сортировка',sort_new:'Сначала новые',sort_asc:'Сначала дешёвые',sort_desc:'Сначала дорогие',sort_area:'Сначала большие',sort_ppm:'Сначала дешёвый м²',
      v_label:'Вид',v_grid:'Плитка',v_list:'Список',
      ch_clear:'Сбросить всё',ch_remove:'Убрать: {x}',ch_rooms3:'3+ комн.',
      map_title:'Схема районов',map_sub:'Схематичное расположение, не настоящая карта. Нажмите на район, чтобы отфильтровать.',tile_n:'{n} шт.',tile_from:'от {p}',tile_aria:'{d}: объявлений {n}',
      badge_ok:'Проверено',badge_wait:'На проверке',tag_sample:'Пример',tag_local:'Только на этом устройстве',
      rooms_n:'{n}-комн.',rooms_opt:'{n} комн.',floor_of:'{f}/{t} этаж',metro_l:'Метро:',walk:'{m} мин пешком',per_month:' /мес',district_t:'Район {d}',
      details:'Подробнее',cmp_add:'Сравнить',cmp_on:'Выбрано',fav_add:'Добавить в избранное',fav_remove:'Убрать из избранного',close:'Закрыть',theme:'Сменить тему',
      cmp_bar:'Сравнение: {n}/3',cmp_open:'Открыть',cmp_clear:'Очистить',cmp_max:'Можно сравнить не больше 3 объявлений.',cmp_title:'Сравнение объявлений',cmp_need:'Выберите не меньше 2 объявлений.',
      c_price:'Цена',c_ppm:'Цена за м²',c_area:'Площадь',c_rooms:'Комнат',c_floor:'Этаж',c_metro:'Метро',c_status:'Статус',c_amen:'Удобства',c_none:'нет',
      empty_t:'Ничего не найдено',empty_p:'Расширьте фильтры по цене или району.',empty_b:'Сбросить фильтры',
      empty_saved_t:'В избранном пока пусто',empty_saved_p:'Нажмите на сердечко на карточке объявления.',
      how_title:'Как это работает',how_sub:'Каждая аренда проходит в одном порядке, поэтому обе стороны знают, чего ожидать.',
      s1_t:'Проверка владельца',s1_p:'После проверки владельца и документов на квартиру объявление получает отметку «Проверено».',
      s2_t:'Договор',s2_p:'Цена, срок и правила записываются в электронный договор, его подписывают обе стороны.',
      s3_t:'Депозит',s3_p:'Залог хранится на отдельном счёте и возвращается по условиям договора.',
      s4_t:'Отзывы',s4_p:'После заселения владелец и арендатор оценивают друг друга.',
      faq_title:'Частые вопросы',faq_sub:'Прямые ответы о первой версии.',
      q1_q:'Почему объявление «На проверке»?',q1_a:'Новое объявление остаётся в этом статусе, пока не проверены владелец и документы. После проверки отметка меняется на «Проверено».',
      q2_q:'Чем Kalit отличается от брокера?',q2_a:'Брокер обычно берёт до половины месячной аренды. Kalit планирует фиксированную плату вместо процента, но тариф пока не объявлен.',
      q3_q:'Когда и как я плачу?',q3_a:'Сейчас оплаты через сайт нет. Порядок появится здесь, когда подключат электронный договор и депозитный счёт.',
      q4_q:'Кто увидит мой номер телефона?',q4_a:'Любой, кто откроет объявление. Если не хотите, не размещайте объявление. Владелец сайта может удалить объявление.',
      add_title:'Сдайте свою квартиру',add_sub:'Сначала объявление появится со статусом «На проверке». Ваш номер телефона виден всем в объявлении.',pv_title:'Так будет выглядеть объявление',
      a_area:'Площадь, м²',a_floor:'Этаж',a_floors:'Этажей в доме',a_price:'Цена в месяц, $',a_phone:'Телефон',a_metro:'Метро (по желанию)',a_metro_ph:'Например, Минор',a_amen:'Удобства (по желанию)',
      a_note:'Комментарий (по желанию)',a_note_ph:'Мебель, двор, срок аренды…',a_consent:'Согласен предоставить документы для проверки',a_submit:'Отправить объявление',
      err_area:'Укажите площадь от 10 до 500 м².',err_floor:'Укажите этаж.',err_floors:'Этажей в доме не может быть меньше, чем этаж квартиры.',
      err_price:'Укажите цену от $50 до $5000.',err_phone:'Введите телефон правильно, например +998 90 123 45 67.',err_consent:'Поставьте отметку о согласии на проверку документов.',
      ok_db:'Объявление принято и появилось со статусом «На проверке».',ok_local:'Объявление сохранено только в этом браузере. Оно видно со статусом «На проверке».',ok_fallback:'В общую базу записать не удалось, объявление сохранено только в этом браузере.',
      m_area:'Площадь',m_floor:'Этаж',m_metro:'Метро',m_status:'Статус',m_none:'нет рядом',m_rating:'Рейтинг владельца {r} · отзывов: {n}',m_amen:'Удобства',
      m_sample:'Пример объявления. ',m_sample_p:'Этой квартиры не существует, поэтому связаться нельзя.',
      m_warn:'Будьте внимательны. ',m_warn_p:'Объявление ещё не проверено: перед переводом денег осмотрите квартиру и запросите документы.',
      m_proto:'Депозит и договор. ',m_proto_p:'Электронный договор и отдельный депозитный счёт пока не подключены: это первая версия.',
      g_title:'Оценка цены',g_ppm:'{v} /м²',g_vs:'{p}% {dir} среднего по {scope}',g_less:'дешевле',g_more:'дороже',g_near:'Близко к средней цене',g_sc_d:'объявлениям района',g_sc_all:'всем объявлениям сайта',
      g_note:'Сравнение только с объявлениями на этом сайте, это не рыночная цена.',
      copy:'Копировать',copied:'Номер скопирован.',selected:'Номер выделен, скопируйте его.',
      calc_t:'Расходы при заселении',calc_dep:'Депозит (мес.)',calc_broker:'Комиссия брокера, %',calc_with:'С брокером',calc_without:'Без брокера',calc_save:'Экономия',
      calc_note:'Учтены первый месяц, депозит и комиссия брокера. Плата Kalit не включена: тариф ещё не определён.',
      adm_t:'Для владельца сайта',adm_verify:'Отметить как проверенное',adm_unverify:'Снять отметку',adm_delete:'Удалить объявление',adm_sure:'Точно удалить?',adm_fail:'Действие не выполнено. Проверьте свои права.',
      foot_note:'Kalit пока первая, пробная версия: объявления с отметкой «Пример» вымышлены и не являются настоящими квартирами.',
      sync_none:'Общая база объявлений не подключена: новые объявления хранятся только в этом браузере.',sync_conn:'Подключение к общей базе объявлений…',
      sync_slow:'Подключение к общей базе затянулось, показанные объявления могут быть устаревшими.',sync_ok:'Общая база объявлений подключена.',sync_fail:'Не удалось подключиться к общей базе: новые объявления хранятся только в этом браузере.'
    }
  };

  Object.assign(T.uz,{
    nav_mod:'Moderatsiya',
    mine_title:'Mening eʼlonlarim',mine_sub:'Yuborgan eʼlonlaringiz holati shu yerda. Tasdiqlangach eʼlon hammaga koʻrinadi.',
    st_pending:'Tekshiruvda',st_approved:'Chop etilgan',st_rejected:'Rad etilgan',st_withdrawn:'Qaytarib olingan',st_unpublished:'Chop etish bekor qilingan',
    mine_reason:'Sababi: {r}',mine_withdraw:'Qaytarib olish',mine_remove:'Olib tashlashni soʻrash',mine_removed_req:'Olib tashlash soʻrovi yuborilgan',mine_sent:'Yuborilgan: {d}',
    mod_title:'Moderatsiya',mod_sub:'Bu boʻlim faqat tahrirlash huquqi borlarga koʻrinadi. Tasdiqlangan eʼlonni hamma koʻradi, telefon raqami ham.',
    mod_pending:'Tekshiruv navbati: {n}',mod_empty:'Navbat boʻsh.',mod_published:'Chop etilganlar: {n}',mod_pub_empty:'Hali chop etilgan eʼlon yoʻq.',
    mod_approve:'Tasdiqlash va chop etish',mod_reject:'Rad etish',mod_reason_ph:'Rad etish sababi (ixtiyoriy)',mod_unpublish:'Chop etishni bekor qilish',mod_flag:'Egasi olib tashlashni soʻradi',
    mod_ok:'Eʼlon chop etildi.',mod_rej:'Eʼlon rad etildi.',mod_unp:'Chop etish bekor qilindi.',mod_fail:'Amal bajarilmadi. Ruxsatni tekshiring.',
    sub_denied:'Eʼlon yuborib boʻlmadi. Buning uchun sahifaga Contributor huquqi bilan kirishingiz kerak.',sub_limit:'Bir vaqtda eng koʻpi bilan {n} ta eʼlon tekshiruvda turishi mumkin.',
    ok_inbox:'Eʼlon yuborildi. Moderator tekshirgach hammaga koʻrinadi.',wd_done:'Eʼlon qaytarib olindi.',rm_done:'Olib tashlash soʻrovi yuborildi.',
    add_sub:'Eʼlon avval faqat sizga va moderatorga koʻrinadi. Tasdiqlangach chop etiladi, telefon raqamingiz esa hammaga koʻrinadi.',
    q1_a:'Yangi eʼlon moderator hujjatlarni tekshirmaguncha ommaga chiqmaydi, bu vaqtda uni faqat siz “Mening eʼlonlarim” boʻlimida koʻrasiz. Tasdiqlangach eʼlon chop etiladi va “Tekshirilgan” belgisini oladi.',
    q4_a:'Eʼlon chop etilgach uni ochgan hamma koʻradi. Tekshiruv vaqtida moderator ham koʻradi. Xohlamasangiz, eʼlon yubormang.'
  });
  Object.assign(T.ru,{
    nav_mod:'Модерация',
    mine_title:'Мои объявления',mine_sub:'Здесь статус отправленных вами объявлений. После одобрения объявление увидят все.',
    st_pending:'На проверке',st_approved:'Опубликовано',st_rejected:'Отклонено',st_withdrawn:'Отозвано',st_unpublished:'Снято с публикации',
    mine_reason:'Причина: {r}',mine_withdraw:'Отозвать',mine_remove:'Попросить снять',mine_removed_req:'Запрос на снятие отправлен',mine_sent:'Отправлено: {d}',
    mod_title:'Модерация',mod_sub:'Этот раздел виден только тем, у кого есть право редактирования. Одобренное объявление видят все, включая номер телефона.',
    mod_pending:'Очередь проверки: {n}',mod_empty:'Очередь пуста.',mod_published:'Опубликовано: {n}',mod_pub_empty:'Опубликованных объявлений пока нет.',
    mod_approve:'Одобрить и опубликовать',mod_reject:'Отклонить',mod_reason_ph:'Причина отказа (по желанию)',mod_unpublish:'Снять с публикации',mod_flag:'Владелец просит снять объявление',
    mod_ok:'Объявление опубликовано.',mod_rej:'Объявление отклонено.',mod_unp:'Публикация отменена.',mod_fail:'Действие не выполнено. Проверьте права.',
    sub_denied:'Не удалось отправить объявление. Для этого нужен доступ к странице с правом Contributor.',sub_limit:'На проверке одновременно может быть не больше {n} объявлений.',
    ok_inbox:'Объявление отправлено. После проверки модератором его увидят все.',wd_done:'Объявление отозвано.',rm_done:'Запрос на снятие отправлен.',
    add_sub:'Сначала объявление видно только вам и модератору. После одобрения оно публикуется, а ваш номер телефона виден всем.',
    q1_a:'Новое объявление не публикуется, пока модератор не проверит документы, и до этого его видите только вы в разделе «Мои объявления». После одобрения оно публикуется и получает отметку «Проверено».',
    q4_a:'После публикации любой, кто откроет объявление. Во время проверки его видит и модератор. Если не хотите, не отправляйте объявление.'
  });

  Object.assign(T.uz,{nav_login:'Kirish',nav_logout:'Chiqish',
    login_needed:'Eʼlon yuborish uchun avval tizimga kiring (yuqoridagi “Kirish” havolasi).',
    sub_denied:'Eʼlon yuborib boʻlmadi. Maydonlarni tekshirib, qayta urinib koʻring.'});
  Object.assign(T.ru,{nav_login:'Войти',nav_logout:'Выйти',
    login_needed:'Чтобы отправить объявление, сначала войдите (ссылка «Войти» вверху).',
    sub_denied:'Не удалось отправить объявление. Проверьте поля и попробуйте снова.'});

  var SAMPLES=[
    {id:'s1',district:'Yunusobod',rooms:2,area:58,floor:5,floors:9,price:520,metroSt:'Minor',walk:7,verified:true,rating:'4,8',reviews:23,order:12,amenities:['furn','ac','net','lift']},
    {id:'s2',district:'Chilonzor',rooms:3,area:74,floor:3,floors:5,price:480,metroSt:'Chilonzor',walk:10,verified:true,rating:'4,6',reviews:11,order:11,amenities:['furn','wash','net']},
    {id:'s3',district:'Mirzo Ulugʻbek',rooms:1,area:38,floor:7,floors:12,price:390,metroSt:'Mirzo Ulugʻbek',walk:5,verified:true,rating:'4,9',reviews:31,order:10,amenities:['furn','ac','net','lift','park']},
    {id:'s4',district:'Shayxontohur',rooms:2,area:52,floor:2,floors:4,price:430,metroSt:'Chorsu',walk:12,verified:false,order:9,amenities:['wash']},
    {id:'s5',district:'Mirobod',rooms:2,area:61,floor:6,floors:9,price:650,metroSt:'Oybek',walk:8,verified:true,rating:'4,7',reviews:17,order:8,amenities:['furn','ac','wash','net','lift','park']},
    {id:'s6',district:'Sergeli',rooms:3,area:80,floor:4,floors:9,price:350,verified:false,order:7,amenities:['furn','pets']},
    {id:'s7',district:'Yakkasaroy',rooms:1,area:42,floor:3,floors:5,price:450,verified:true,rating:'4,5',reviews:9,order:6,amenities:['net','lift']},
    {id:'s8',district:'Olmazor',rooms:2,area:55,floor:1,floors:5,price:400,verified:false,order:5,amenities:['furn','wash','pets']},
    {id:'s9',district:'Yashnobod',rooms:2,area:60,floor:8,floors:12,price:410,verified:true,rating:'4,4',reviews:6,order:4,amenities:['ac','net','lift']},
    {id:'s10',district:'Uchtepa',rooms:1,area:36,floor:2,floors:5,price:360,metroSt:'Novza',walk:9,verified:false,order:3,amenities:['furn','net']},
    {id:'s11',district:'Yangihayot',rooms:3,area:78,floor:5,floors:9,price:330,verified:false,order:2,amenities:['park','pets']},
    {id:'s12',district:'Bektemir',rooms:2,area:57,floor:3,floors:5,price:300,verified:false,order:1,amenities:['wash','park']}
  ];
  SAMPLES.forEach(function(s){s.sample=true;s.createdAt=s.order;});

  var LAYOUTS={
    1:[['liv',10,10,100,100],['k',110,10,80,55],['b',110,65,80,45]],
    2:[['liv',10,10,90,55],['bed',10,65,90,45],['k',100,10,60,50],['b',160,10,30,50],['h',100,60,90,50]],
    3:[['liv',10,10,80,50],['bed',10,60,80,50],['bed',90,10,50,60],['k',140,10,50,50],['b',140,60,50,50],['h',90,70,50,40]],
    4:[['liv',10,10,60,50],['bed',10,60,60,50],['bed',70,10,50,50],['bed',70,60,50,50],['k',120,10,70,40],['b',120,50,35,60],['h',155,50,35,60]]
  };

  var state={district:'all',rooms:'all',maxPrice:1000,verified:false,metro:false,saved:false,amen:{},sort:'new'};
  var lang='uz',view='grid',mode='',remote=[],local=[],favs={},uid=null,subs=[],cmp=[],dbRef=null,isAdmin=false,lastFocus=null,toastTimer=null,openId=null;
  var LS_LIST='kalit-local-listings',LS_FAV='kalit-fav',LS_LANG='kalit-lang',LS_THEME='kalit-theme',LS_VIEW='kalit-view';

  function $(s){return document.querySelector(s);}
  function el(tag,props){
    var e=document.createElement(tag);
    if(props){for(var k in props){var v=props[k];
      if(k==='class')e.className=v;
      else if(k==='text')e.textContent=v;
      else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
      else if(v===true)e.setAttribute(k,'');
      else if(v!==false&&v!=null)e.setAttribute(k,v);}}
    for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)));}
    return e;
  }
  function t(k,v){
    var s=(T[lang]&&T[lang][k])||T.uz[k]||k;
    if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);
    return s;
  }
  function dn(d){return lang==='ru'?(D_RU[d]||d):d;}
  function stn(s){return lang==='ru'?(ST_RU[s]||s):s;}
  function amenLabel(k){return t('am_'+k);}
  function money(n){return '$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
  function ppm(l){return l.area?l.price/l.area:0;}
  function fmtPpm(v){return '$'+v.toFixed(1).replace('.',',');}
  function median(a){var s=a.slice().sort(function(x,y){return x-y;}),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function setHash(h){try{location.hash=h;}catch(e){}}

  /* ---- storage ---- */
  function loadLocal(){
    try{var r=JSON.parse(lsGet(LS_LIST)||'[]');if(Array.isArray(r))local=r.map(clean).filter(Boolean).map(function(x){x.localOnly=true;return x;});}catch(e){local=[];}
    try{var f=JSON.parse(lsGet(LS_FAV)||'{}');if(f&&typeof f==='object'&&!Array.isArray(f))favs=f;}catch(e){favs={};}
  }
  function saveLocal(item){
    var raw=[];try{raw=JSON.parse(lsGet(LS_LIST)||'[]');if(!Array.isArray(raw))raw=[];}catch(e){raw=[];}
    raw.unshift(item);lsSet(LS_LIST,JSON.stringify(raw.slice(0,30)));
    var c=clean(Object.assign({id:'l'+item.createdAt},item));if(c){c.localOnly=true;local.unshift(c);}
  }
  function toggleFav(id){if(favs[id])delete favs[id];else favs[id]=1;lsSet(LS_FAV,JSON.stringify(favs));render();}

  /* values from the shared store are untrusted: coerce every field */
  function num(v,min,max){v=Number(v);return isFinite(v)&&v>=min&&v<=max?Math.round(v):null;}
  function clean(d){
    if(!d||typeof d!=='object')return null;
    var district=DISTRICTS.indexOf(d.district)>=0?d.district:null;
    var rooms=num(d.rooms,1,9),area=num(d.area,10,500),floor=num(d.floor,1,60),floors=num(d.floors,1,60),price=num(d.price,50,5000);
    if(!district||!rooms||!area||!price)return null;
    return {id:String(d.id||('u'+d.createdAt)).slice(0,120),district:district,rooms:rooms,area:area,floor:floor||1,floors:floors||floor||1,price:price,
      metro:typeof d.metro==='string'?d.metro.slice(0,40):'',phone:typeof d.phone==='string'?d.phone.slice(0,24):'',
      note:typeof d.note==='string'?d.note.slice(0,300):'',createdAt:Number(d.createdAt)||0,userAdded:true,
      ownerId:typeof d.ownerId==='string'?d.ownerId.slice(0,80):'',
      amenities:AMEN.filter(function(k){return Array.isArray(d.amenities)&&d.amenities.indexOf(k)>=0;})};
  }
  function isVerified(l){return l.sample?l.verified===true:!!l.published;}
  function hasMetro(l){return !!(l.metroSt||l.metro);}
  function metroText(l){return l.metroSt?stn(l.metroSt)+', '+t('walk',{m:l.walk}):(l.metro||'');}
  function all(){return SAMPLES.concat(remote,local);}
  function findListing(id){var a=all();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}

  /* ---- floor plan drawn from room count ---- */
  function planSVG(l){
    var ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 200 120');svg.setAttribute('class','fp');svg.setAttribute('aria-hidden','true');svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    LAYOUTS[Math.min(l.rooms,4)].forEach(function(r){
      var e=document.createElementNS(ns,'rect');
      e.setAttribute('x',r[1]);e.setAttribute('y',r[2]);e.setAttribute('width',r[3]);e.setAttribute('height',r[4]);e.setAttribute('class',r[0]);svg.appendChild(e);
    });
    var tx=document.createElementNS(ns,'text');tx.setAttribute('x','17');tx.setAttribute('y','29');tx.textContent=(l.area||'—')+' m²';svg.appendChild(tx);
    return svg;
  }
  function heartIcon(){
    var ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
    var p=document.createElementNS(ns,'path');p.setAttribute('d','M12 21s-7.5-4.6-9.6-9.3C.8 8.1 3 4.5 6.5 4.5c2 0 3.6 1 5.5 3 1.9-2 3.5-3 5.5-3 3.5 0 5.7 3.6 4.1 7.2C19.5 16.4 12 21 12 21z');s.appendChild(p);return s;
  }

  /* ---- filtering ---- */
  function matches(l,skipDistrict){
    if(!skipDistrict&&state.district!=='all'&&l.district!==state.district)return false;
    if(state.rooms!=='all'){var r=Number(state.rooms);if(r===3?l.rooms<3:l.rooms!==r)return false;}
    if(l.price>state.maxPrice)return false;
    if(state.verified&&!isVerified(l))return false;
    if(state.metro&&!hasMetro(l))return false;
    if(state.saved&&!favs[l.id])return false;
    for(var k in state.amen){if(!l.amenities||l.amenities.indexOf(k)<0)return false;}
    return true;
  }
  function visible(skipDistrict){
    var list=all().filter(function(l){return matches(l,skipDistrict);});
    list.sort(function(a,b){
      if(state.sort==='asc')return a.price-b.price;
      if(state.sort==='desc')return b.price-a.price;
      if(state.sort==='area')return b.area-a.area;
      if(state.sort==='ppm')return ppm(a)-ppm(b);
      return (b.createdAt||0)-(a.createdAt||0);
    });
    return list;
  }

  /* ---- cards ---- */
  function badge(l){var v=isVerified(l);return el('span',{class:'badge '+(v?'ok':'wait'),text:t(v?'badge_ok':'badge_wait')});}
  function card(l,preview){
    var saved=!!favs[l.id],inCmp=cmp.indexOf(l.id)>=0;
    var plan=el('div',{class:'plan'});plan.append(planSVG(l));
    var chips=el('div',{class:'chips'},badge(l),
      l.sample?el('span',{class:'tag',text:t('tag_sample')}):null,
      l.localOnly?el('span',{class:'tag',text:t('tag_local')}):null);
    var top=el('div',{class:'top'},plan,chips);
    if(!preview)top.append(el('button',{class:'fav',type:'button','aria-pressed':String(saved),'aria-label':t(saved?'fav_remove':'fav_add'),onclick:function(){toggleFav(l.id);}},heartIcon()));
    var am=l.amenities||[],ams=null;
    if(am.length){
      ams=el('div',{class:'ams'});
      am.slice(0,3).forEach(function(k){ams.append(el('span',{class:'am',text:amenLabel(k)}));});
      if(am.length>3)ams.append(el('span',{class:'am',text:'+'+(am.length-3)}));
    }
    var body=el('div',{class:'card-b'},
      el('p',{class:'price num'},l.price?money(l.price):'$—',el('span',{text:t('per_month')})),
      el('h3',{text:t('district_t',{d:dn(l.district)})}),
      el('p',{class:'meta num',text:t('rooms_n',{n:l.rooms})+' · '+(l.area||'—')+' m² · '+(l.floor?t('floor_of',{f:l.floor,t:l.floors||'—'}):'—')}),
      hasMetro(l)?el('p',{class:'meta',text:t('metro_l')+' '+metroText(l)}):null,
      ams);
    if(!preview)body.append(el('div',{class:'card-actions'},
      el('button',{class:'btn ghost',type:'button',onclick:function(ev){openDetail(l,ev.currentTarget);}},t('details')),
      el('button',{class:'btn ghost',type:'button','aria-pressed':String(inCmp),onclick:function(){toggleCmp(l.id);}},t(inCmp?'cmp_on':'cmp_add'))));
    return el('article',{class:'card'},top,body);
  }

  /* ---- render ---- */
  function renderGrid(){
    var list=visible(),grid=$('#grid');
    grid.className='grid'+(view==='list'?' list':'');
    grid.textContent='';
    if(!list.length){
      var savedOnly=state.saved&&!Object.keys(favs).length;
      grid.append(el('div',{class:'empty'},el('h3',{text:t(savedOnly?'empty_saved_t':'empty_t')}),el('p',{text:t(savedOnly?'empty_saved_p':'empty_p')}),
        el('button',{class:'btn',type:'button',onclick:resetFilters},t('empty_b'))));
    } else list.forEach(function(l){grid.append(card(l));});
    $('#count').textContent=t('count',{n:list.length});
  }
  function renderMap(){
    var box=$('#tiles');box.textContent='';
    var base=visible(true),c={},mn={},mx=0;
    base.forEach(function(l){c[l.district]=(c[l.district]||0)+1;mn[l.district]=mn[l.district]?Math.min(mn[l.district],l.price):l.price;});
    TILES.forEach(function(d){mx=Math.max(mx,c[d]||0);});
    TILES.forEach(function(d){
      var n=c[d]||0,sel=state.district===d;
      var b=el('button',{class:'tile',type:'button','aria-pressed':String(sel),'aria-label':t('tile_aria',{d:dn(d),n:n}),disabled:(!n&&!sel),
        onclick:function(){state.district=sel?'all':d;$('#fDistrict').value=state.district;render();}},
        el('span',{class:'t-name',text:dn(d)}),
        el('span',{class:'t-n num',text:n?t('tile_n',{n:n}):'—'}),
        n?el('span',{class:'t-p num',text:t('tile_from',{p:money(mn[d])})}):null);
      b.style.setProperty('--a',mx?(n/mx*0.22).toFixed(3):'0');
      box.append(b);
    });
  }
  function renderChips(){
    var box=$('#chips');box.textContent='';var n=0;
    function add(label,fn){box.append(el('button',{class:'achip',type:'button','aria-label':t('ch_remove',{x:label}),onclick:fn},label+' ×'));n++;}
    if(state.district!=='all')add(dn(state.district),function(){state.district='all';$('#fDistrict').value='all';render();});
    if(state.rooms!=='all')add(state.rooms==='3'?t('ch_rooms3'):t('rooms_opt',{n:state.rooms}),function(){state.rooms='all';syncRooms();render();});
    if(state.maxPrice<1000)add(t('f_upto',{n:state.maxPrice}),function(){state.maxPrice=1000;$('#fPrice').value='1000';syncPrice();render();});
    if(state.verified)add(t('f_verified'),function(){state.verified=false;$('#fVerified').checked=false;render();});
    if(state.metro)add(t('f_metro'),function(){state.metro=false;$('#fMetro').checked=false;render();});
    if(state.saved)add(t('f_saved'),function(){state.saved=false;$('#fSaved').checked=false;render();});
    AMEN.forEach(function(k){if(state.amen[k])add(amenLabel(k),function(){delete state.amen[k];buildAmenFilter();render();});});
    if(n>1)box.append(el('button',{class:'achip clear',type:'button',onclick:resetFilters},t('ch_clear')));
    box.hidden=n===0;
  }
  function renderCmpBar(){
    cmp=cmp.filter(function(id){return !!findListing(id);});
    $('#cmpBar').hidden=!cmp.length;
    document.body.classList.toggle('has-cmp',cmp.length>0);
    $('#cmpTxt').textContent=t('cmp_bar',{n:cmp.length});
    $('#cmpOpen').disabled=cmp.length<2;
  }
  function render(){
    var nf=Object.keys(favs).length;
    $('#fSavedLbl').textContent=t('f_saved')+(nf?' ('+nf+')':'');
    renderMap();renderChips();renderGrid();renderCmpBar();renderMine();renderMod();renderAuth();
  }

  /* ---- my listings and moderation ---- */
  var mine={},subsAll=[];
  function stBadge(st){return el('span',{class:'badge '+(st==='approved'?'ok':st==='pending'?'wait':st==='rejected'?'no':'gray'),text:t('st_'+st)});}
  function itemTitle(it){return t('district_t',{d:dn(it.district)})+' · '+t('rooms_n',{n:it.rooms})+' · '+it.area+' m² · '+money(it.price)+t('per_month');}
  function fmtDate(ms){try{return new Date(ms).toLocaleDateString(lang==='ru'?'ru-RU':'uz-UZ');}catch(e){return '';}}
  function csrf(){var m=document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);return m?decodeURIComponent(m[1]):'';}
  function api(path,method,body){
    var h={'Accept':'application/json'};
    if(method&&method!=='GET'){h['X-CSRFToken']=csrf();}
    if(body){h['Content-Type']='application/json';}
    return fetch('/api/'+path,{method:method||'GET',credentials:'same-origin',headers:h,body:body?JSON.stringify(body):undefined}).then(function(r){
      return r.text().then(function(tx){
        var j=null;try{j=tx?JSON.parse(tx):null;}catch(e){}
        if(!r.ok){var er=new Error('http '+r.status);er.status=r.status;er.data=j;throw er;}
        return j;
      });
    });
  }
  function toMap(rows){var m={};(Array.isArray(rows)?rows:[]).forEach(function(x){if(x&&x.id!=null)m[x.id]=x;});return m;}
  function reloadAll(){
    var jobs=[api('listings/').then(function(rows){
      remote=(Array.isArray(rows)?rows:[]).map(function(x){var c=clean(x);if(c)c.published=true;return c;}).filter(Boolean);
    })];
    if(uid)jobs.push(api('listings/mine/').then(function(rows){mine=toMap(rows);}));
    if(isAdmin)jobs.push(api('listings/queue/').then(function(rows){subsAll=[{uid:'',items:toMap(rows)}];}));
    return Promise.all(jobs).then(function(){render();onHash();});
  }
  function patchItem(owner,id,f){
    if(f.status==='withdrawn')return api('listings/'+id+'/withdraw/','POST').then(reloadAll);
    if(f.removeRequested)return api('listings/'+id+'/request-removal/','POST').then(reloadAll);
    if(f.status==='rejected')return api('listings/'+id+'/reject/','POST',{reason:f.reason||''}).then(reloadAll);
    return Promise.reject(new Error('unsupported'));
  }
  function act(fn,okKey,btn){
    if(btn)btn.disabled=true;
    var p;try{p=Promise.resolve(fn());}catch(e){p=Promise.reject(e);}
    p.then(function(){toast(t(okKey));},function(){toast(t('mod_fail'));}).then(function(){if(btn)btn.disabled=false;});
  }
  function unpublish(id){return api('listings/'+id+'/unpublish/','POST').then(reloadAll);}
  function approve(e){return api('listings/'+e.id+'/approve/','POST').then(reloadAll);}
  function itemsOf(map,owner){
    var out=[];
    Object.keys(map||{}).forEach(function(id){
      var it=map[id],c=it&&typeof it==='object'?clean(Object.assign({id:id},it)):null;
      if(!c)return;
      var st=['pending','approved','rejected','withdrawn','unpublished'].indexOf(it.status)>=0?it.status:'pending';
      out.push({id:id,uid:owner,item:c,status:st,reason:typeof it.reason==='string'?it.reason.slice(0,200):'',flag:it.removeRequested===true,createdAt:c.createdAt});
    });
    return out;
  }
  function renderMine(){
    var box=$('#meningElonlarim'),list=$('#mineList');
    var rows=itemsOf(mine,uid).sort(function(a,b){return b.createdAt-a.createdAt;});
    box.hidden=!rows.length;list.textContent='';
    rows.forEach(function(r){
      var btns=el('div',{class:'mrow-btns'});
      if(r.status==='pending')btns.append(el('button',{class:'btn ghost',type:'button',onclick:function(ev){
        act(function(){return patchItem(uid,r.id,{status:'withdrawn'});},'wd_done',ev.currentTarget);}},t('mine_withdraw')));
      if(r.status==='approved'){
        if(r.flag)btns.append(el('span',{class:'flag',text:t('mine_removed_req')}));
        else btns.append(el('button',{class:'btn ghost',type:'button',onclick:function(ev){
          act(function(){return patchItem(uid,r.id,{removeRequested:true});},'rm_done',ev.currentTarget);}},t('mine_remove')));
      }
      list.append(el('div',{class:'mrow'},
        el('div',{class:'mrow-top'},el('strong',{text:itemTitle(r.item)}),stBadge(r.status)),
        el('div',{class:'mrow-meta',text:t('mine_sent',{d:fmtDate(r.createdAt)})}),
        r.status==='rejected'&&r.reason?el('div',{class:'mrow-meta',text:t('mine_reason',{r:r.reason})}):null,
        btns.childNodes.length?btns:null));
    });
  }
  function renderMod(){
    var sec=$('#moderatsiya'),nav=$('#navMod');
    sec.hidden=!(isAdmin&&dbRef);nav.hidden=sec.hidden;nav.textContent=t('nav_mod');
    if(sec.hidden)return;
    var q=[],flagged={};
    subsAll.forEach(function(s){itemsOf(s.items,s.uid).forEach(function(r){if(r.status==='pending')q.push(r);if(r.flag)flagged[r.id]=1;});});
    q.sort(function(a,b){return a.createdAt-b.createdAt;});
    $('#modPendTitle').textContent=t('mod_pending',{n:q.length});
    var ql=$('#modQueue');ql.textContent='';
    if(!q.length)ql.append(el('p',{class:'mrow-meta',text:t('mod_empty')}));
    q.forEach(function(r){
      var reason=el('input',{type:'text',maxlength:'200',placeholder:t('mod_reason_ph'),'aria-label':t('mod_reason_ph')});
      ql.append(el('div',{class:'mrow'},
        el('div',{class:'mrow-top'},el('strong',{text:itemTitle(r.item)}),stBadge('pending')),
        el('div',{class:'mrow-meta',text:t('floor_of',{f:r.item.floor,t:r.item.floors})+(r.item.metro?' · '+r.item.metro:'')+' · '+r.item.phone+' · '+fmtDate(r.createdAt)}),
        r.item.note?el('div',{class:'mrow-meta',text:r.item.note}):null,
        el('div',{class:'mrow-btns'},
          el('button',{class:'btn',type:'button',onclick:function(ev){act(function(){return approve(r);},'mod_ok',ev.currentTarget);}},t('mod_approve')),
          reason,
          el('button',{class:'btn ghost',type:'button',onclick:function(ev){
            act(function(){return patchItem(r.uid,r.id,{status:'rejected',reason:reason.value.trim().slice(0,200)});},'mod_rej',ev.currentTarget);}},t('mod_reject')))));
    });
    var pub=remote.slice().sort(function(a,b){return (flagged[b.id]?1:0)-(flagged[a.id]?1:0)||b.createdAt-a.createdAt;});
    $('#modPubTitle').textContent=t('mod_published',{n:pub.length});
    var pl=$('#modPub');pl.textContent='';
    if(!pub.length)pl.append(el('p',{class:'mrow-meta',text:t('mod_pub_empty')}));
    pub.forEach(function(l){
      var sure=false;
      pl.append(el('div',{class:'mrow'},
        el('div',{class:'mrow-top'},el('strong',{text:itemTitle(l)}),flagged[l.id]?el('span',{class:'flag',text:t('mod_flag')}):null),
        el('div',{class:'mrow-btns'},
          el('button',{class:'btn danger',type:'button',onclick:function(ev){
            if(!sure){sure=true;ev.currentTarget.textContent=t('adm_sure');return;}
            act(function(){return unpublish(l.id,l.ownerId);},'mod_unp',ev.currentTarget);}},t('mod_unpublish')))));
    });
  }
  function resetFilters(){
    state={district:'all',rooms:'all',maxPrice:1000,verified:false,metro:false,saved:false,amen:{},sort:state.sort};
    $('#fDistrict').value='all';$('#fPrice').value='1000';$('#fVerified').checked=false;$('#fMetro').checked=false;$('#fSaved').checked=false;
    syncRooms();syncPrice();buildAmenFilter();render();
  }
  function syncRooms(){Array.prototype.forEach.call(document.querySelectorAll('#fRooms button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-v')===state.rooms));});}
  function syncPrice(){$('#fPriceOut').textContent=state.maxPrice>=1000?t('f_anyprice'):t('f_upto',{n:state.maxPrice});}
  function syncView(){Array.prototype.forEach.call(document.querySelectorAll('.vt button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-view')===view));});}
  function toggleCmp(id){
    var i=cmp.indexOf(id);
    if(i>=0)cmp.splice(i,1);
    else if(cmp.length>=3){toast(t('cmp_max'));return;}
    else cmp.push(id);
    render();
  }

  /* ---- amenity controls ---- */
  function buildAmenFilter(){
    var box=$('#fAmen');box.textContent='';
    AMEN.forEach(function(k){
      box.append(el('button',{class:'chip',type:'button','aria-pressed':String(!!state.amen[k]),onclick:function(){
        if(state.amen[k])delete state.amen[k];else state.amen[k]=true;
        this.setAttribute('aria-pressed',String(!!state.amen[k]));render();}},amenLabel(k)));
    });
  }
  function formAmen(){
    return AMEN.filter(function(k){var i=document.getElementById('am-'+k);return i&&i.checked;});
  }
  function buildFormAmen(){
    var box=$('#aAmen'),keep={};
    formAmen().forEach(function(k){keep[k]=1;});
    box.textContent='';
    AMEN.forEach(function(k){
      var inp=el('input',{type:'checkbox',id:'am-'+k});inp.checked=!!keep[k];
      box.append(el('label',{class:'check',for:'am-'+k},inp,el('span',{text:amenLabel(k)})));
    });
  }

  /* ---- live preview of the listing being written ---- */
  function draft(){
    return {id:'draft',district:$('#aDistrict').value||DISTRICTS[0],rooms:Number($('#aRooms').value)||2,
      area:num($('#aArea').value,10,500)||0,floor:num($('#aFloor').value,1,60)||0,floors:num($('#aFloors').value,1,60)||0,price:num($('#aPrice').value,50,5000)||0,
      metro:$('#aMetro').value.trim().slice(0,40),amenities:formAmen(),verified:false,userAdded:true};
  }
  function updatePreview(){var box=$('#pvCard');box.textContent='';box.append(card(draft(),true));}

  /* ---- sheet (detail and compare share one dialog) ---- */
  function fact(k,v){return el('div',null,el('dt',{text:k}),el('dd',{text:v}));}
  function showSheet(){
    $('#sheet').classList.toggle('wide',mode==='compare');
    $('#modal').hidden=false;document.body.style.overflow='hidden';
    $('#sheet').scrollTop=0;$('#sheet').focus();
  }
  function hideSheet(fromHash){
    if($('#modal').hidden)return;
    var wasDetail=mode==='detail';
    $('#modal').hidden=true;document.body.style.overflow='';openId=null;mode='';
    if(wasDetail&&!fromHash&&/^#listing-/.test(location.hash))setHash('');
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }
  function ams(l){
    var d=el('div',{class:'ams'});(l.amenities||[]).forEach(function(k){d.append(el('span',{class:'am',text:amenLabel(k)}));});return d;
  }
  function gauge(l){
    var scope='g_sc_d',sc=all().filter(function(x){return x.district===l.district&&x.id!==l.id;});
    if(sc.length<2){scope='g_sc_all';sc=all().filter(function(x){return x.id!==l.id;});}
    if(sc.length<2)return null;
    var med=median(sc.map(ppm));if(!med)return null;
    var diff=(ppm(l)/med-1)*100,pos=Math.max(4,Math.min(96,50+diff*1.25));
    var cls=diff<-3?'low':(diff>3?'high':'');
    var txt=Math.abs(diff)<3?t('g_near'):t('g_vs',{scope:t(scope),p:Math.round(Math.abs(diff)),dir:t(diff<0?'g_less':'g_more')});
    var mark=el('span',{class:'gmark'});mark.style.left=pos+'%';
    return el('div',{class:'gauge'},
      el('div',{class:'gline'},el('h3',{text:t('g_title')}),el('strong',{class:'num',text:t('g_ppm',{v:fmtPpm(ppm(l))})})),
      el('div',{class:'gbar','aria-hidden':'true'},mark),
      el('p',{class:'gtxt '+cls,text:txt}),
      el('p',{class:'meta',text:t('g_note')}));
  }
  function openDetail(l,opener,fromHash){
    if(opener)lastFocus=opener;
    mode='detail';openId=l.id;
    var body=$('#mBody');body.textContent='';
    var big=el('div',{class:'bigplan'});big.append(planSVG(l));
    body.append(
      el('h2',{id:'mTitle',text:t('district_t',{d:dn(l.district)})+', '+t('rooms_n',{n:l.rooms})}),
      el('p',{class:'price num'},money(l.price),el('span',{text:t('per_month')})),
      big,
      el('dl',{class:'facts num'},
        fact(t('m_area'),l.area+' m²'),fact(t('m_floor'),l.floor+' / '+l.floors),
        fact(t('m_metro'),hasMetro(l)?metroText(l):t('m_none')),fact(t('m_status'),t(isVerified(l)?'badge_ok':'badge_wait'))));
    if((l.amenities||[]).length)body.append(el('div',null,el('p',{class:'meta',text:t('m_amen')}),ams(l)));
    if(l.sample&&l.rating)body.append(el('p',{class:'meta',text:t('m_rating',{r:l.rating,n:l.reviews})}));
    var g=gauge(l);if(g)body.append(g);
    if(l.note)body.append(el('p',{class:'note',text:l.note}));
    if(l.sample){
      body.append(el('p',{class:'note'},el('strong',{text:t('m_sample')}),t('m_sample_p')));
    } else if(l.phone){
      var code=el('code',{class:'num',text:l.phone});
      body.append(el('div',{class:'phone'},code,el('button',{class:'btn',type:'button',onclick:function(){copyText(l.phone,code);}},t('copy'))));
      if(!isVerified(l))body.append(el('p',{class:'note'},el('strong',{text:t('m_warn')}),t('m_warn_p')));
    }
    body.append(calc(l));
    body.append(el('p',{class:'note'},el('strong',{text:t('m_proto')}),t('m_proto_p')));
    if(isAdmin&&dbRef&&l.published)body.append(adminBox(l));
    showSheet();
    if(!fromHash&&/^[A-Za-z0-9-]+$/.test(l.id))setHash('listing-'+l.id);
  }
  function openCompare(opener){
    var ls=cmp.map(findListing).filter(Boolean);
    if(ls.length<2){toast(t('cmp_need'));return;}
    if(opener)lastFocus=opener;
    mode='compare';openId=null;
    var body=$('#mBody');body.textContent='';
    body.append(el('h2',{id:'mTitle',text:t('cmp_title')}));
    var minP=Math.min.apply(null,ls.map(function(l){return l.price;}));
    var minM=Math.min.apply(null,ls.map(ppm));
    var maxA=Math.max.apply(null,ls.map(function(l){return l.area;}));
    var head=el('tr',null,el('th',{scope:'col'}));
    ls.forEach(function(l){head.append(el('th',{scope:'col',text:dn(l.district)+', '+t('rooms_n',{n:l.rooms})}));});
    var tb=el('tbody');
    function row(label,fn,best){
      var tr=el('tr',null,el('th',{scope:'row',text:label}));
      ls.forEach(function(l){tr.append(el('td',{class:(best&&best(l))?'best':null},fn(l)));});
      tb.append(tr);
    }
    row(t('c_price'),function(l){return money(l.price)+t('per_month');},function(l){return l.price===minP;});
    row(t('c_ppm'),function(l){return fmtPpm(ppm(l));},function(l){return ppm(l)===minM;});
    row(t('c_area'),function(l){return l.area+' m²';},function(l){return l.area===maxA;});
    row(t('c_rooms'),function(l){return String(l.rooms);});
    row(t('c_floor'),function(l){return l.floor+' / '+l.floors;});
    row(t('c_metro'),function(l){return hasMetro(l)?metroText(l):t('c_none');});
    row(t('c_status'),function(l){return t(isVerified(l)?'badge_ok':'badge_wait');});
    row(t('c_amen'),function(l){return (l.amenities||[]).length?l.amenities.map(amenLabel).join(', '):t('c_none');});
    body.append(el('div',{class:'tscroll num'},el('table',{class:'ctab'},el('thead',null,head),tb)));
    showSheet();
  }
  function calc(l){
    var dep=el('select',{id:'cDep'});
    [0,1,2,3].forEach(function(n){dep.append(el('option',{value:String(n),text:String(n)}));});
    dep.value='1';
    var pct=el('input',{id:'cPct',type:'number',inputmode:'numeric',min:'0',max:'100',value:'50'});
    var rw=el('span',{class:'num'}),ro=el('span',{class:'num'}),rs=el('span',{class:'num'});
    function upd(){
      var d=Number(dep.value)||0,p=Math.max(0,Math.min(100,Number(pct.value)||0));
      var base=l.price*(1+d),fee=l.price*p/100;
      rw.textContent=money(base+fee);ro.textContent=money(base);rs.textContent=money(fee);
    }
    dep.addEventListener('change',upd);pct.addEventListener('input',upd);upd();
    return el('div',{class:'calc'},
      el('h3',{text:t('calc_t')}),
      el('div',{class:'calc-in'},
        el('div',{class:'field'},el('label',{for:'cDep',text:t('calc_dep')}),dep),
        el('div',{class:'field'},el('label',{for:'cPct',text:t('calc_broker')}),pct)),
      el('div',{class:'calc-out'},
        el('div',null,el('span',{text:t('calc_with')}),rw),
        el('div',null,el('span',{text:t('calc_without')}),ro),
        el('div',{class:'save'},el('span',{text:t('calc_save')}),rs)),
      el('p',{class:'meta',text:t('calc_note')}));
  }
  function adminBox(l){
    var sure=false;
    var ub=el('button',{class:'btn danger',type:'button',onclick:function(ev){
      if(!sure){sure=true;ev.currentTarget.textContent=t('adm_sure');return;}
      act(function(){return unpublish(l.id,l.ownerId).then(function(){hideSheet();});},'mod_unp',ev.currentTarget);
    }},t('mod_unpublish'));
    return el('div',{class:'admin'},el('p',{text:t('adm_t')}),ub);
  }
  function copyText(text,node){
    function fallback(){try{var r=document.createRange();r.selectNodeContents(node);var s=window.getSelection();s.removeAllRanges();s.addRange(r);}catch(e){}toast(t('selected'));}
    try{navigator.clipboard.writeText(text).then(function(){toast(t('copied'));},fallback);}catch(e){fallback();}
  }
  function toast(msg){
    var n=$('#toast');n.textContent=msg;n.hidden=false;clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){n.hidden=true;},4500);
  }
  function onHash(){
    var h=location.hash.replace(/^#/,'');
    if(h.indexOf('listing-')===0){
      var l=findListing(h.slice(8));
      if(l&&openId!==l.id)openDetail(l,null,true);
    } else if(mode==='detail'){hideSheet(true);}
  }

  /* ---- add listing ---- */
  function submitForm(ev){
    ev.preventDefault();
    var msg=$('#formMsg');msg.className='msg';msg.textContent='';
    var area=num($('#aArea').value,10,500),floor=num($('#aFloor').value,1,60),floors=num($('#aFloors').value,1,60),price=num($('#aPrice').value,50,5000);
    var phone=$('#aPhone').value.trim();
    function fail(k,id){msg.className='msg err';msg.textContent=t(k);if(id)$(id).focus();}
    if(!area)return fail('err_area','#aArea');
    if(!floor)return fail('err_floor','#aFloor');
    if(!floors||floors<floor)return fail('err_floors','#aFloors');
    if(!price)return fail('err_price','#aPrice');
    if(!/^\+?[0-9\s\-()]{9,18}$/.test(phone))return fail('err_phone','#aPhone');
    if(!$('#aConsent').checked)return fail('err_consent','#aConsent');
    var item={district:$('#aDistrict').value,rooms:Number($('#aRooms').value),area:area,floor:floor,floors:floors,price:price,
      phone:phone,metro:$('#aMetro').value.trim().slice(0,40),note:$('#aNote').value.trim().slice(0,300),amenities:formAmen(),status:'pending',createdAt:Date.now()};
    var btn=$('#aSubmit');btn.disabled=true;
    function done(k){btn.disabled=false;$('#form').reset();$('#aRooms').value='2';updatePreview();toast(t(k));render();}
    if(!dbRef){saveLocal(item);done('ok_local');return;}
    if(!uid){btn.disabled=false;msg.className='msg err';msg.textContent=t('login_needed');return;}
    var pend=itemsOf(mine,uid).filter(function(r){return r.status==='pending';}).length;
    if(pend>=MAXPEND){btn.disabled=false;msg.className='msg err';msg.textContent=t('sub_limit',{n:MAXPEND});return;}
    delete item.status;delete item.createdAt;
    api('listings/','POST',item).then(reloadAll).then(function(){done('ok_inbox');},function(e){
      btn.disabled=false;msg.className='msg err';
      msg.textContent=(e.status===401||e.status===403)?t('login_needed'):(e.status===429?t('sub_limit',{n:MAXPEND}):t('sub_denied'));
    });
  }

  /* ---- backend (Django REST API) ---- */
  var syncKey='sync_none',MAXPEND=3;
  function setSync(k){syncKey=k;$('#sync').textContent=t(k);}
  function renderAuth(){
    var a=$('#navAuth');if(!a)return;
    a.hidden=!dbRef;
    a.textContent=t(uid?'nav_logout':'nav_login');
    a.setAttribute('href',uid?'/logout/':'/login/?next=/');
  }
  function connect(){
    api('me/').then(function(me){
      dbRef={};uid=me&&me.authenticated?String(me.id):null;isAdmin=!!(me&&me.is_staff);
      setSync('sync_conn');
      return reloadAll().then(function(){setSync('sync_ok');});
    }).then(null,function(){dbRef=null;setSync('sync_fail');render();});
  }

  /* ---- language and theme ---- */
  function applyStatic(){
    document.documentElement.lang=lang;
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'),function(n){n.textContent=t(n.getAttribute('data-i18n'));});
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(n){n.setAttribute('placeholder',t(n.getAttribute('data-i18n-ph')));});
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'),function(n){n.setAttribute('aria-label',t(n.getAttribute('data-i18n-aria')));});
    $('#mClose').setAttribute('aria-label',t('close'));$('#themeBtn').setAttribute('aria-label',t('theme'));
    Array.prototype.forEach.call(document.querySelectorAll('.langs button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===lang));});
    $('#sync').textContent=t(syncKey);
  }
  function fillSelects(){
    var f=$('#fDistrict'),a=$('#aDistrict'),r=$('#aRooms'),fv=f.value||'all',av=a.value||DISTRICTS[0],rv=r.value||'2';
    f.textContent='';a.textContent='';r.textContent='';
    f.append(el('option',{value:'all',text:t('f_all_districts')}));
    DISTRICTS.forEach(function(d){f.append(el('option',{value:d,text:dn(d)}));a.append(el('option',{value:d,text:dn(d)}));});
    [1,2,3,4,5].forEach(function(n){r.append(el('option',{value:String(n),text:t('rooms_opt',{n:n})}));});
    f.value=fv;a.value=av;r.value=rv;
  }
  function setLang(l){
    lang=l;lsSet(LS_LANG,l);
    hideSheet();
    applyStatic();fillSelects();buildAmenFilter();buildFormAmen();syncPrice();render();updatePreview();
  }
  function effectiveDark(){
    var a=document.documentElement.getAttribute('data-theme');
    if(a)return a==='dark';
    return !!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function setTheme(v){document.documentElement.setAttribute('data-theme',v);lsSet(LS_THEME,v);}

  /* ---- init ---- */
  var stored=lsGet(LS_LANG);
  lang=(stored==='ru'||stored==='uz')?stored:((navigator.language||'').toLowerCase().indexOf('ru')===0?'ru':'uz');
  view=lsGet(LS_VIEW)==='list'?'list':'grid';
  var th=lsGet(LS_THEME);if(th==='dark'||th==='light')document.documentElement.setAttribute('data-theme',th);

  $('#fDistrict').addEventListener('change',function(e){state.district=e.target.value;render();});
  $('#fRooms').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.rooms=b.getAttribute('data-v');syncRooms();render();});
  $('#fPrice').addEventListener('input',function(e){state.maxPrice=Number(e.target.value);syncPrice();render();});
  $('#fVerified').addEventListener('change',function(e){state.verified=e.target.checked;render();});
  $('#fMetro').addEventListener('change',function(e){state.metro=e.target.checked;render();});
  $('#fSaved').addEventListener('change',function(e){state.saved=e.target.checked;render();});
  $('#fSort').addEventListener('change',function(e){state.sort=e.target.value;render();});
  Array.prototype.forEach.call(document.querySelectorAll('.vt button'),function(b){b.addEventListener('click',function(){view=b.getAttribute('data-view');lsSet(LS_VIEW,view);syncView();renderGrid();});});
  $('#bApply').addEventListener('click',function(){
    var inc=Number($('#bIncome').value);
    if(!isFinite(inc)||inc<=0){toast(t('b_err'));$('#bIncome').focus();return;}
    var cap=Math.max(200,Math.min(1000,Math.round(inc*0.3/50)*50));
    state.maxPrice=cap;$('#fPrice').value=String(cap);syncPrice();render();toast(t('b_done',{n:money(cap)}));
  });
  $('#form').addEventListener('submit',submitForm);
  $('#form').addEventListener('input',updatePreview);
  $('#form').addEventListener('change',updatePreview);
  $('#cmpOpen').addEventListener('click',function(e){openCompare(e.currentTarget);});
  $('#cmpClear').addEventListener('click',function(){cmp=[];render();});
  $('#mClose').addEventListener('click',function(){hideSheet();});
  $('#scrim').addEventListener('click',function(){hideSheet();});
  $('#themeBtn').addEventListener('click',function(){setTheme(effectiveDark()?'light':'dark');});
  Array.prototype.forEach.call(document.querySelectorAll('.langs button'),function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'));});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#modal').hidden)hideSheet();});
  $('#sheet').addEventListener('keydown',function(e){
    if(e.key!=='Tab')return;
    var sh=$('#sheet'),f=Array.prototype.filter.call(sh.querySelectorAll('button,input,select,textarea,a[href]'),function(n){return !n.disabled&&n.offsetParent!==null;});
    if(!f.length)return;
    var first=f[0],last=f[f.length-1],a=document.activeElement;
    if(e.shiftKey&&(a===first||a===sh)){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&a===last){e.preventDefault();first.focus();}
  });
  window.addEventListener('hashchange',onHash);

  loadLocal();applyStatic();fillSelects();buildAmenFilter();buildFormAmen();syncPrice();syncRooms();syncView();render();updatePreview();connect();onHash();
})();
