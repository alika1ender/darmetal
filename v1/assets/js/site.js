/* =========================================================================
   DAR METAL — site.js
   Injects header + footer, handles EN/AR (RTL) i18n, mobile menu, reveals.
   ========================================================================= */
(function () {
  'use strict';

  var LOGO  = 'https://www.darmetal.com.sa/wp-content/uploads/2019/10/Logo.png';
  var LOGO_W = 'https://www.darmetal.com.sa/wp-content/uploads/2019/10/logo1.png';

  /* ---- i18n dictionary (chrome + common UI) ---- */
  var T = {
    home:        ['Home', 'الرئيسية'],
    about:       ['About', 'من نحن'],
    vision:      ['Vision & Mission', 'الرؤية والرسالة'],
    documents:   ['Official Documents', 'الوثائق الرسمية'],
    orgchart:    ['Organizational Chart', 'الهيكل التنظيمي'],
    metal:       ['Metal Division', 'قسم المعادن'],
    wood:        ['Wood Division', 'قسم الأخشاب'],
    cms:         ['CMS Division', 'قسم حوامل الكابلات'],
    introduction:['Introduction', 'مقدمة'],
    projects:    ['Executed Projects', 'المشاريع المنفذة'],
    factory:     ['Factory & Production', 'المصنع والإنتاج'],
    clients:     ['Consultants & Clients', 'الاستشاريون والعملاء'],
    suppliers:   ['Our Suppliers', 'الموردون'],
    approval:    ['Consultant Approval', 'اعتماد الاستشاريين'],
    spec:        ['Cable Tray Specification', 'مواصفات حوامل الكابلات'],
    qaqc:        ['QA / QC', 'ضمان وضبط الجودة'],
    contact:     ['Contact Us', 'اتصل بنا'],
    quote:       ['Request a Quote', 'اطلب عرض سعر'],
    prequal:     ['Pre-Qualification', 'التأهيل المسبق'],
    scope:       ['Scope of Work', 'نطاق العمل'],
    menu:        ['Menu', 'القائمة'],
    profiles:    ['Company Profiles', 'ملفات الشركة'],
    metalProfile:['Metal Profile', 'ملف المعادن'],
    woodProfile: ['Wood Profile', 'ملف الأخشاب'],
    cableProfile:['Cable Tray Profile', 'ملف حوامل الكابلات'],
    footerAbout: ['DAR Metal Industries was founded to provide tangible solutions to the market\u2019s growing need for structural and architectural metal works \u2014 cost-effective in price and delivery, uncompromising on quality.',
                  'تأسست دار المعادن لتقديم حلول ملموسة لاحتياجات السوق المتنامية في أعمال المعادن الإنشائية والمعمارية، بأسعار ومواعيد تسليم تنافسية ودون تنازل عن الجودة.'],
    addressK:    ['Address', 'العنوان'],
    phoneK:      ['Phone', 'الهاتف'],
    faxK:        ['Fax', 'الفاكس'],
    emailK:      ['Email', 'البريد الإلكتروني'],
    addressV:    ['Riyadh: Exit 18, East Ring Road<br>Kharj Factory: MODON New Industrial Area',
                  'الرياض: مخرج ١٨، الطريق الدائري الشرقي<br>مصنع الخرج: مدينة المدن الصناعية الجديدة'],
    rights:      ['Dar Metal Industries \u00a9 ' + new Date().getFullYear() + ' \u2014 All rights reserved.',
                  'دار المعادن للصناعة © ' + new Date().getFullYear() + ' — جميع الحقوق محفوظة.'],
    langName:    ['العربية', 'EN']
  };

  var lang = (localStorage.getItem('dm-lang') === 'ar') ? 'ar' : 'en';
  function t(key){ return (T[key] || ['',''])[lang === 'ar' ? 1 : 0]; }

  /* ---- Nav model ---- */
  var NAV = [
    { key:'home', href:'index.html' },
    { key:'about', href:'about.html', children:[
      { key:'vision', href:'vision-mission.html', n:'01' },
      { key:'documents', href:'official-documents.html', n:'02' },
      { key:'orgchart', href:'organizational-chart.html', n:'03' }
    ]},
    { key:'metal', href:'metal-division.html', children:[
      { key:'introduction', href:'metal-division.html', n:'01' },
      { key:'projects', href:'metal-projects.html', n:'02' },
      { key:'factory', href:'metal-factory.html', n:'03' },
      { key:'clients', href:'metal-division.html#clients', n:'04' },
      { sep:true },
      { key:'prequal', href:'https://darmetal.com.sa/wp-content/uploads/2021/09/PRE-QUALIFICATION%20(METAL%20DIVISION).pdf', pdf:true, ext:true }
    ]},
    { key:'wood', href:'wood-division.html', children:[
      { key:'introduction', href:'wood-division.html', n:'01' },
      { key:'approval', href:'wood-division.html#approval', n:'02' },
      { key:'projects', href:'wood-projects.html', n:'03' },
      { key:'factory', href:'wood-factory.html', n:'04' },
      { sep:true },
      { key:'prequal', href:'https://darmetal.com.sa/wp-content/uploads/2021/09/Pre-qualification%20(Wood%20Division).pdf', pdf:true, ext:true }
    ]},
    { key:'cms', href:'cms-division.html', children:[
      { key:'introduction', href:'cms-division.html', n:'01' },
      { key:'spec', href:'https://darmetal.com.sa/wp-content/uploads/2021/08/1-GENERAL-COMPLAINCE-rev.pdf', pdf:true, ext:true, n:'02' },
      { key:'approval', href:'cms-division.html#approval', n:'03' },
      { key:'projects', href:'cms-projects.html', n:'04' },
      { key:'factory', href:'cms-factory.html', n:'05' },
      { key:'qaqc', href:'cms-qa-qc.html', n:'06' }
    ]},
    { key:'contact', href:'contact.html' }
  ];

  var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function isActive(item){
    var h = (item.href||'').split('#')[0].toLowerCase();
    if (!h || item.ext) return false;
    if (h === current) return true;
    return false;
  }

  /* ---- Build header ---- */
  function buildHeader(){
    var navHtml = NAV.map(function(item){
      var active = isActive(item) ? ' active' : '';
      if (item.children){
        var dd = item.children.map(function(c){
          if (c.sep) return '<div class="dd-sep"></div>';
          var tgt = c.ext ? ' target="_blank" rel="noopener"' : '';
          var pdf = c.pdf ? ' is-pdf' : '';
          var num = c.n ? '<span class="dnum">'+c.n+'</span>' : '';
          return '<a class="'+pdf.trim()+'" href="'+c.href+'"'+tgt+'>'+num+'<span data-i18n="'+c.key+'">'+t(c.key)+'</span></a>';
        }).join('');
        return '<div class="nav-item"><a class="nav-link'+active+'" href="'+item.href+'"><span data-i18n="'+item.key+'">'+t(item.key)+'</span>'+
          '<svg class="chev" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6"/></svg></a>'+
          '<div class="dropdown">'+dd+'</div></div>';
      }
      return '<div class="nav-item"><a class="nav-link'+active+'" href="'+item.href+'"><span data-i18n="'+item.key+'">'+t(item.key)+'</span></a></div>';
    }).join('');

    var header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="wrap wrap-wide header-inner">'+
        '<a class="brand" href="index.html" aria-label="Dar Metal home">'+
          '<img src="'+LOGO+'" alt="Dar Metal Industries" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'">'+
          '<span class="brand-fallback" style="display:none">DAR<span>METAL</span></span>'+
        '</a>'+
        '<nav class="nav" aria-label="Primary">'+navHtml+'</nav>'+
        '<div class="header-actions">'+
          '<button class="lang-toggle" id="langToggle" aria-label="Switch language">'+t('langName')+'</button>'+
          '<a class="btn btn--primary header-cta" href="contact.html"><span data-i18n="quote">'+t('quote')+'</span></a>'+
          '<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>'+
        '</div>'+
      '</div>';
    document.body.prepend(header);

    // mobile menu
    var mm = document.createElement('div');
    mm.className = 'mobile-menu'; mm.id = 'mobileMenu';
    mm.innerHTML = NAV.map(function(item){
      if (item.children){
        var subs = item.children.filter(function(c){return !c.sep;}).map(function(c){
          var tgt = c.ext ? ' target="_blank" rel="noopener"' : '';
          return '<a href="'+c.href+'"'+tgt+' data-i18n="'+c.key+'">'+t(c.key)+'</a>';
        }).join('');
        return '<div class="m-group"><button class="m-top"><span data-i18n="'+item.key+'">'+t(item.key)+'</span><span class="plus">+</span></button><div class="m-sub">'+subs+'</div></div>';
      }
      return '<div class="m-group"><a class="m-top" href="'+item.href+'" style="text-decoration:none"><span data-i18n="'+item.key+'">'+t(item.key)+'</span></a></div>';
    }).join('') + '<a class="btn btn--primary" style="margin-top:28px;width:100%;justify-content:center" href="contact.html"><span data-i18n="quote">'+t('quote')+'</span></a>';
    document.body.appendChild(mm);

    // interactions
    var header_el = header;
    window.addEventListener('scroll', function(){
      header_el.classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive:true });

    var burger = document.getElementById('burger');
    burger.addEventListener('click', function(){
      var open = mm.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mm.querySelectorAll('.m-group').forEach(function(g){
      var btn = g.querySelector('button.m-top');
      if (btn) btn.addEventListener('click', function(){ g.classList.toggle('open'); });
    });

    document.getElementById('langToggle').addEventListener('click', function(){
      lang = (lang === 'en') ? 'ar' : 'en';
      localStorage.setItem('dm-lang', lang);
      applyLang();
    });
  }

  /* ---- Footer ---- */
  function buildFooter(){
    var menu = [['home','index.html'],['about','about.html'],['metal','metal-division.html'],
                ['wood','wood-division.html'],['cms','cms-division.html'],['contact','contact.html']];
    var footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="blueprint-navy"></div>'+
      '<div class="wrap wrap-wide footer-inner">'+
        '<div class="footer-grid">'+
          '<div class="footer-brand">'+
            '<img src="'+LOGO_W+'" alt="Dar Metal" onerror="this.style.display=\'none\'">'+
            '<p data-i18n="footerAbout">'+t('footerAbout')+'</p>'+
            '<div class="footer-social">'+
              social('https://www.facebook.com/Dar-Metal-Industries-1374261266232749/','M13 3h-2.5C8 3 7 4.5 7 6.5V9H5v3h2v8h3v-8h2.2l.4-3H10V6.8c0-.6.2-1 1-1H13V3z')+
              social('https://twitter.com/dar_metal','M21 5.8c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.3.9A3.6 3.6 0 0 0 12 8.5c0 .3 0 .6.1.8-3-.1-5.6-1.6-7.4-3.8-.3.6-.5 1.2-.5 1.9 0 1.2.6 2.3 1.6 3-.6 0-1.1-.2-1.6-.4 0 1.7 1.2 3.2 2.9 3.5-.3.1-.6.1-.9.1l-.6-.1c.4 1.4 1.7 2.4 3.2 2.4A7.3 7.3 0 0 1 3 18.6 10.2 10.2 0 0 0 8.6 20c6.6 0 10.2-5.5 10.2-10.2v-.5c.7-.5 1.3-1.1 1.8-1.8z')+
              social('https://www.linkedin.com/company/dar-metal-industry-company-limited','M6.5 8.5h-3V20h3V8.5zM5 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 5 4zm6 4.5h-2.9V20h3v-6c0-1.6.3-3.1 2.3-3.1 1.9 0 2 1.8 2 3.2V20h3v-6.5c0-2.9-.6-5.1-4-5.1-1.6 0-2.7.9-3.1 1.7h-.3V8.5z')+
              social('http://www.instagram.com/darmetalindustries','M12 7.6A4.4 4.4 0 1 0 12 16.4 4.4 4.4 0 0 0 12 7.6zm0 7.2A2.8 2.8 0 1 1 12 9.2a2.8 2.8 0 0 1 0 5.6zm4.5-7.4a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM20 7.6c-.1-1.4-.4-2.6-1.4-3.6S16.4 2.7 15 2.6C13.6 2.5 9.4 2.5 8 2.6 6.6 2.7 5.4 3 4.4 4S2.7 6.6 2.6 8C2.5 9.4 2.5 13.6 2.6 15c.1 1.4.4 2.6 1.4 3.6S6.6 20.3 8 20.4c1.4.1 5.6.1 7 0 1.4-.1 2.6-.4 3.6-1.4s1.3-2.2 1.4-3.6c.1-1.4.1-5.6 0-7zM18.2 16a3 3 0 0 1-1.7 1.7c-1.2.5-3.9.4-5.2.4s-4 .1-5.2-.4A3 3 0 0 1 4.4 16c-.5-1.2-.4-3.9-.4-5.2s-.1-4 .4-5.2A3 3 0 0 1 6.1 3.9c1.2-.5 3.9-.4 5.2-.4s4-.1 5.2.4A3 3 0 0 1 18.2 5.6c.5 1.2.4 3.9.4 5.2s.1 4-.4 5.2z')+
            '</div>'+
          '</div>'+
          '<div class="footer-col">'+
            '<h4 class="footer-h" data-i18n="contact">'+t('contact')+'</h4>'+
            '<ul class="footer-contact">'+
              '<li><span class="k" data-i18n="addressK">'+t('addressK')+'</span><span data-i18n-html="addressV">'+t('addressV')+'</span></li>'+
              '<li><span class="k" data-i18n="phoneK">'+t('phoneK')+'</span>920000242<br>(00966) 11 242 1401</li>'+
              '<li><span class="k" data-i18n="faxK">'+t('faxK')+'</span>(00966) 11 242 0958</li>'+
              '<li><span class="k" data-i18n="emailK">'+t('emailK')+'</span><a href="mailto:Info@darmetal.com.sa">Info@darmetal.com.sa</a><br><a href="mailto:Gm@darmetal.com.sa">Gm@darmetal.com.sa</a></li>'+
            '</ul>'+
          '</div>'+
          '<div class="footer-col">'+
            '<h4 class="footer-h" data-i18n="menu">'+t('menu')+'</h4>'+
            '<ul class="footer-menu">'+
              menu.map(function(m){return '<li><a href="'+m[1]+'" data-i18n="'+m[0]+'">'+t(m[0])+'</a></li>';}).join('')+
            '</ul>'+
          '</div>'+
        '</div>'+
        '<div class="footer-bottom">'+
          '<span data-i18n="rights">'+t('rights')+'</span>'+
          '<div class="profiles">'+
            '<a href="https://darmetal.com.sa/wp-content/uploads/METAL%20COMPANY%20PROFILE.pdf" target="_blank" rel="noopener" data-i18n="metalProfile">'+t('metalProfile')+'</a>'+
            '<a href="https://darmetal.com.sa/wp-content/uploads/2021/09/Pre-qualification%20(Wood%20Division).pdf" target="_blank" rel="noopener" data-i18n="woodProfile">'+t('woodProfile')+'</a>'+
            '<a href="https://darmetal.com.sa/wp-content/uploads/2021/08/Cable-Tray-Division-Profile.pdf" target="_blank" rel="noopener" data-i18n="cableProfile">'+t('cableProfile')+'</a>'+
          '</div>'+
        '</div>'+
      '</div>';
    document.body.appendChild(footer);
  }
  function social(href, d){
    return '<a href="'+href+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg></a>';
  }

  /* ---- Apply language ---- */
  function applyLang(){
    var html = document.documentElement;
    html.lang = lang;
    html.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n');
      if (T[k]) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){
      var k = el.getAttribute('data-i18n-html');
      if (T[k]) el.innerHTML = t(k);
    });
    // page-level translations: elements carrying data-en/data-ar
    document.querySelectorAll('[data-ar]').forEach(function(el){
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      el.innerHTML = (lang === 'ar') ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
    var lt = document.getElementById('langToggle');
    if (lt) lt.textContent = t('langName');
  }

  /* ---- Reveal on scroll ---- */
  function initReveal(){
    var els = document.querySelectorAll('.reveal');
    var doc = document.documentElement;
    // Failsafe: guarantee everything becomes visible even if IO never fires or
    // transitions are throttled (backgrounded tabs / capture tools).
    setTimeout(function(){ doc.classList.add('reveals-safe'); }, 1100);
    if (!('IntersectionObserver' in window)) { doc.classList.add('reveals-safe'); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function(e){ io.observe(e); });
    // Reveal anything already in view on load (covers 0-height-at-init cases).
    requestAnimationFrame(function(){
      els.forEach(function(e){
        var r = e.getBoundingClientRect();
        if (r.top < (window.innerHeight || 800) * 0.98) e.classList.add('in');
      });
    });
  }

  /* ---- Tweaks (vanilla, cross-page via localStorage) ---- */
  var ACCENTS = {
    steel:  { name:'Steel',  s:'#1C5D99', d:'#1E6FB3', b:'#2E86C1', sw:'#1C5D99' },
    cobalt: { name:'Cobalt', s:'#1E50A8', d:'#2A63C4', b:'#3B7DE0', sw:'#1E50A8' },
    petrol: { name:'Petrol', s:'#0F6E80', d:'#138196', b:'#1AA0B8', sw:'#0F6E80' },
    slate:  { name:'Slate',  s:'#3A5A82', d:'#46699A', b:'#5A82B0', sw:'#3A5A82' },
    indigo: { name:'Indigo', s:'#3B4DA6', d:'#4A5DC0', b:'#6072DB', sw:'#3B4DA6' }
  };
  var TW_DEFAULTS = { accent:'steel', font:'archivo', grid:true, yellow:true };
  var tw;
  try { tw = Object.assign({}, TW_DEFAULTS, JSON.parse(localStorage.getItem('dm-tweaks') || '{}')); }
  catch(e){ tw = Object.assign({}, TW_DEFAULTS); }

  function applyTweaks(){
    var a = ACCENTS[tw.accent] || ACCENTS.steel;
    var r = document.documentElement.style;
    r.setProperty('--steel', a.s);
    r.setProperty('--steel-600', a.d);
    r.setProperty('--steel-bright', a.b);
    if (tw.yellow) { r.setProperty('--accent', '#F4B72A'); r.setProperty('--accent-deep', '#E8A50E'); }
    else { r.setProperty('--accent', a.b); r.setProperty('--accent-deep', a.d); }
    if (tw.font === 'plex') r.setProperty('--font-display', "'IBM Plex Sans', system-ui, sans-serif");
    else r.removeProperty('--font-display');
    document.body.classList.toggle('no-grid', !tw.grid);
  }

  function buildTweaks(){
    var panel = document.createElement('div');
    panel.className = 'dm-tweaks';
    panel.id = 'dmTweaks';
    var swatches = Object.keys(ACCENTS).map(function(k){
      return '<button data-acc="'+k+'" title="'+ACCENTS[k].name+'" style="background:'+ACCENTS[k].sw+'" class="'+(tw.accent===k?'sel':'')+'"></button>';
    }).join('');
    panel.innerHTML =
      '<div class="dm-tw-head"><h4>Tweaks</h4><button class="dm-tw-close" id="dmTwClose" aria-label="Close">'+
        '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6"/></svg></button></div>'+
      '<div class="dm-tw-body">'+
        '<div class="dm-tw-sec"><span>Accent colour</span><div class="dm-sw" id="dmAcc">'+swatches+'</div></div>'+
        '<div class="dm-tw-sec"><span>Heading typeface</span><div class="dm-seg" id="dmFont">'+
          '<button data-font="archivo" class="'+(tw.font==='archivo'?'sel':'')+'">Archivo</button>'+
          '<button data-font="plex" class="'+(tw.font==='plex'?'sel':'')+'">Plex Sans</button>'+
        '</div></div>'+
        '<div class="dm-tw-sec"><div class="dm-row"><span>Yellow accents</span><div class="dm-toggle '+(tw.yellow?'on':'')+'" id="dmYellow" role="switch"></div></div></div>'+
        '<div class="dm-tw-sec"><div class="dm-row"><span>Blueprint grid</span><div class="dm-toggle '+(tw.grid?'on':'')+'" id="dmGrid" role="switch"></div></div></div>'+
      '</div>';
    document.body.appendChild(panel);

    panel.querySelector('#dmAcc').addEventListener('click', function(e){
      var b = e.target.closest('button[data-acc]'); if(!b) return;
      tw.accent = b.getAttribute('data-acc');
      panel.querySelectorAll('#dmAcc button').forEach(function(x){ x.classList.toggle('sel', x===b); });
      saveTweaks();
    });
    panel.querySelector('#dmFont').addEventListener('click', function(e){
      var b = e.target.closest('button[data-font]'); if(!b) return;
      tw.font = b.getAttribute('data-font');
      panel.querySelectorAll('#dmFont button').forEach(function(x){ x.classList.toggle('sel', x===b); });
      saveTweaks();
    });
    panel.querySelector('#dmYellow').addEventListener('click', function(){
      tw.yellow = !tw.yellow;
      this.classList.toggle('on', tw.yellow);
      saveTweaks();
    });
    panel.querySelector('#dmGrid').addEventListener('click', function(){
      tw.grid = !tw.grid;
      this.classList.toggle('on', tw.grid);
      saveTweaks();
    });
    panel.querySelector('#dmTwClose').addEventListener('click', function(){
      panel.classList.remove('open');
      try { window.parent.postMessage({ type:'__edit_mode_dismissed' }, '*'); } catch(e){}
    });

    // host protocol
    window.addEventListener('message', function(e){
      var t = e && e.data && e.data.type;
      if (t === '__activate_edit_mode') panel.classList.add('open');
      else if (t === '__deactivate_edit_mode') panel.classList.remove('open');
    });
    try { window.parent.postMessage({ type:'__edit_mode_available' }, '*'); } catch(e){}
  }

  function saveTweaks(){
    try { localStorage.setItem('dm-tweaks', JSON.stringify(tw)); } catch(e){}
    applyTweaks();
    try { window.parent.postMessage({ type:'__edit_mode_set_keys', edits: tw }, '*'); } catch(e){}
  }

  /* ---- Init ---- */
  function init(){
    applyTweaks();
    buildHeader();
    buildFooter();
    applyLang();
    initReveal();
    buildTweaks();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
