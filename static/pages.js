'use strict';
const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
const language=read('quickdl_language')||navigator.language.slice(0,2);
if(read('quickdl_theme')==='light')document.documentElement.classList.add('light');
if(['ar','so'].includes(language)){
  const arabic=language==='ar';
  document.documentElement.lang=language;
  document.documentElement.dir=arabic?'rtl':'ltr';
  const q=selector=>document.querySelector(selector);
  const write=(selector,text)=>{q(selector).textContent=text};
  const list=(selector,values)=>document.querySelectorAll(selector).forEach((el,i)=>el.textContent=values[i]);
  write('.back',arabic?'العودة إلى QuickDL ←':'← Ku noqo QuickDL');
  write('.foot','© '+new Date().getFullYear()+' QuickDL · '+(arabic?'منتج من Tavort':'Waxa iska leh Tavort'));
  if(document.body.dataset.page==='owner'){
    write('.eyebrow',arabic?'نبذة عن QuickDL':'Ku saabsan QuickDL');
    write('.gradient',arabic?'من Tavort':'ee Tavort');
    write('.lead',arabic?'تمتلك Tavort وتدير QuickDL وتطبيقه لأندرويد DL-Tavort.':'Tavort ayaa leh oo maamusha QuickDL iyo app-ka Android ee DL-Tavort.');
    write('h2',arabic?'مكتبة واحدة لتنزيلاتك':'Hal kayd oo faylashaada ah');
    write('.body p',arabic?'ألصق رابطًا عامًا واختر الفيديو أو MP3 أو الصورة. عاين النتيجة وابحث في السجل بالعنوان أو المنصة وأضف ما تحب إلى المفضلة.':'Geli xiriir dadweyne. Dooro muuqaal, MP3 ama sawir, ka dibna daawo. Ka raadi magaca ama madasha taariikhda oo calaamadee kuwa aad jeceshahay.');
    list('.value b',arabic?['على الويب','على أندرويد','الخيار لك']:['Webka','Android','Adiga ayaa dooranaya']);
    list('.value span',arabic?['استخدم QuickDL دون حساب. الملفات مؤقتة على الخادم، فاحتفظ بنسخة منها.','شارك الرابط مع DL-Tavort وتابع التنزيل وشغّل الملفات دون اتصال.','فعّل الزر العائم من إعدادات أندرويد أو استخدم التطبيق دون أذونات إضافية.']:['Akoon uma baahnid. Faylasha server-ka waa ku meel gaar, ee nuqul kaydso.','La wadaag xiriirka DL-Tavort, la soco soo dejinta oo daawo internet la’aan.','Ka daar badhanka sabbaynaya dejinta Android ama isticmaal app-ka oggolaansho dheeraad ah la’aan.']);
    list('.contact a',arabic?['تواصل مع Tavort','الخصوصية','افتح QuickDL']:['La xiriir Tavort','Asturnaanta','Fur QuickDL']);
  }
  if(document.body.dataset.page==='contact'){
    write('.eyebrow',arabic?'الدعم · Tavort':'Tavort · Taageerada');
    write('h1',arabic?'كيف نساعدك؟':'Sideen kuu caawinnaa?');
    write('.lead',arabic?'أخبر Tavort بالمنصة التي استخدمتها وما حدث. تجنّب إرسال كلمات المرور والروابط الخاصة.':'U sheeg Tavort madasha aad isticmaashay iyo wixii dhacay. Ha dirin furaha sirta ama xiriir gaar ah.');
    list('label',arabic?['الاسم (اختياري)','البريد الإلكتروني (اختياري)','رسالتك']:['Magaca (ikhtiyaari)','Iimaylka (ikhtiyaari)','Farriintaada']);
    q('#name').placeholder=arabic?'اسمك':'Magacaaga';
    q('textarea').placeholder=arabic?'اكتب رسالتك هنا':'Farriinta ku qor halkan';
    write('#submitBtn',arabic?'إرسال الرسالة':'Dir farriinta');
    window.contactCopy=arabic?['جارٍ الإرسال…','أُرسلت رسالتك. شكرًا لك.','تعذّر إرسال الرسالة. حاول مجددًا.']:['Waa la dirayaa…','Farriinta waa la diray. Mahadsanid.','Farriinta lama dirin. Mar kale isku day.'];
  }
  if(document.body.dataset.page==='privacy'){
    write('.eyebrow',arabic?'الخصوصية · Tavort':'Tavort · Asturnaanta');
    write('h1',arabic?'خصوصيتك':'Asturnaantaada');
    write('.lead',arabic?'كيف يستخدم QuickDL من Tavort بياناتك.':'Sida QuickDL oo ay leedahay Tavort u adeegsato xogtaada.');
    list('h2',arabic?['معرّف الزائر','سجل التنزيلات','أندرويد والحفظ السريع','التفضيلات','رسائل الدعم','منصات الوسائط','تواصل معنا']:['Aqoonsiga booqdaha','Taariikhda soo dejinta','Android iyo kaydinta degdegga ah','Doorashooyinka','Farriimaha taageerada','Madalaha kale','Nala xiriir']);
    list('h2+p',arabic?[
      'يربط ملف تعريف الارتباط vexdou_visitor المتصفح بطلباته وسجل التنزيلات من خلال معرّف مجهول.',
      'يحتفظ QuickDL بسجلات التنزيلات المكتملة ليتمكن الزائر من الرجوع إليها. تُحذف ملفات الوسائط المؤقتة من الخادم دوريًا.',
      'يرسل DL-Tavort معرّف التثبيت والإصدار وإشارات النشاط إلى QuickDL ويحفظ مراجع الملفات والمفضلة محليًا. تتعرّف خدمة تسهيل الاستخدام الاختيارية على تغيّر التطبيق لإظهار الزر العائم دون قراءة محتوى الشاشة. عند الضغط على ألصق واحفظ يُرسل الرابط المنسوخ إلى QuickDL إذا طابق المنصة الحالية. يمكنك تعطيل الخدمة في إعدادات تسهيل الاستخدام في أندرويد.',
      'يحفظ المتصفح اللغة والمظهر والصيغة ومعرّفات المفضلة. مسح بيانات الموقع يزيلها ويزيل أيضًا ملف تعريف الارتباط الذي يتيح لك الوصول إلى السجل.',
      'يمكن حفظ الاسم والبريد الإلكتروني والرسالة للرد على استفسارك.',
      'يعالج QuickDL الروابط العامة التي ترسلها. قد لا تتوفر الوسائط الخاصة أو المحمية بحقوق رقمية أو بتسجيل الدخول أو اختبار CAPTCHA.',
      'للاستفسار عن الخصوصية استخدم نموذج التواصل.'
    ]:[
      'QuickDL wuxuu adeegsadaa cookie-ga vexdou_visitor si uu biraawsarkaaga ugu xiro taariikhdaada iyo codsiyadaada isagoo isticmaalaya aqoonsi qarsoon.',
      'Diiwaanka faylasha la dhammeeyay waa la kaydin karaa si aad mar kale u aragto. Faylasha laftoodu waa ku meel gaar, waxaana server-ka laga tirtiraa xilliyo cayiman.',
      'DL-Tavort wuxuu QuickDL u diraa aqoonsiga rakibidda, nooca app-ka iyo calaamadaha isticmaalka. Tixraacyada faylasha iyo kuwa aad jeceshahay waxay ku kaydsan yihiin qalabkaaga. Accessibility waa ikhtiyaari. Wuxuu ogaadaa app-ka furan si uu u muujiyo badhanka sabbaynaya. Shaashadda waxa ku qoran ma akhriyo. Marka aad taabato Dheji oo kaydi, xiriirka la koobiyey ee la midka ah madasha hadda furan ayaa loo diraa QuickDL. Waad ka damin kartaa dejinta Accessibility ee Android.',
      'Biraawsarku wuxuu hayaa luuqadda, midabka, qaabka faylka iyo aqoonsiyada faylasha aad jeceshahay. Nadiifinta xogta bogga waxay sidoo kale tirtirtaa cookie-ga taariikhda lagu helo.',
      'Magacaaga, iimaylkaaga iyo farriintaada waa la kaydin karaa si kooxda taageeradu kuugu jawaabto.',
      'QuickDL wuxuu farsameeyaa xiriirka dadweynaha ee aad bixiso. Lama hubo helitaanka faylasha gaarka ah ama kuwa u baahan gelitaan, CAPTCHA ama leh ilaalinta DRM.',
      'Wixii su’aalo ah ee asturnaanta ku saabsan naga soo xiriir foomka.'
    ]);
    const contact=document.createElement('a');
    contact.href='/contact';contact.textContent=arabic?'تواصل معنا':'Nala xiriir';
    q('.card').append(contact);
  }
}
