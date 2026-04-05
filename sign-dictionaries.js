// YouTube Sign Language Translator - Multi-Language Dictionaries
(function() {
  'use strict';

  // Fingerspelling Alphabets
  const ALPHABETS = {
    ASL: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    BSL: { type: 'two-handed', letters: { a:'👆✋',b:'🖐️👆',c:'🤏🤏',d:'👆👆',e:'👆🤚',f:'✌️👆',g:'👆👉',h:'✌️✋',i:'🤙✋',j:'🤙✋',k:'✌️👆',l:'👆🤚',m:'🤛🤜',n:'🤜🤛',o:'👌👌',p:'👇✋',q:'👇👇',r:'🤞✋',s:'✊✋',t:'👊✋',u:'✌️✋',v:'✌️✋',w:'🤟✋',x:'👆✋',y:'🤙✋',z:'👆✋' }},
    ISL: { type: 'one-handed', letters: { a:'🤚',b:'🤚',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    Auslan: { type: 'two-handed', letters: { a:'👆✋',b:'🖐️👆',c:'🤏🤏',d:'👆👆',e:'👆🤚',f:'✌️👆',g:'👆👉',h:'✌️✋',i:'🤙✋',j:'🤙✋',k:'✌️👆',l:'👆🤚',m:'🤛🤜',n:'🤜🤛',o:'👌👌',p:'👇✋',q:'👇👇',r:'🤞✋',s:'✊✋',t:'👊✋',u:'✌️✋',v:'✌️✋',w:'🤟✋',x:'👆✋',y:'🤙✋',z:'👆✋' }},
    NZSL: { type: 'two-handed', letters: { a:'👆✋',b:'🖐️👆',c:'🤏🤏',d:'👆👆',e:'👆🤚',f:'✌️👆',g:'👆👉',h:'✌️✋',i:'🤙✋',j:'🤙✋',k:'✌️👆',l:'👆🤚',m:'🤛🤜',n:'🤜🤛',o:'👌👌',p:'👇✋',q:'👇👇',r:'🤞✋',s:'✊✋',t:'👊✋',u:'✌️✋',v:'✌️✋',w:'🤟✋',x:'👆✋',y:'🤙✋',z:'👆✋' }},
    LSF: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    DGS: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    JSL: { type: 'syllabary', letters: { a:'🖐️',b:'✊',c:'🤏',d:'👆',e:'✋',f:'👌',g:'👉',h:'🤞',i:'👆',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    CSL: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    LSE: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    Libras: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    RSL: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    KSL: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    IPSL: { type: 'one-handed', letters: { a:'🤚',b:'🤚',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }},
    ArSL: { type: 'one-handed', letters: { a:'✊',b:'🖐️',c:'🤏',d:'👆',e:'✊',f:'👌',g:'👉',h:'🤞',i:'🤙',j:'🤙',k:'✌️',l:'🤟',m:'🤛',n:'🤜',o:'👌',p:'👇',q:'👇',r:'🤞',s:'✊',t:'👊',u:'✌️',v:'✌️',w:'🤟',x:'👆',y:'🤙',z:'👆' }}
  };

  // Base word categories
  const BASE_WORDS = {
    hello:{cat:'greeting'},hi:{cat:'greeting'},goodbye:{cat:'greeting'},bye:{cat:'greeting'},good:{cat:'adj'},morning:{cat:'time'},night:{cat:'time'},evening:{cat:'time'},please:{cat:'polite'},thank:{cat:'polite'},thanks:{cat:'polite'},sorry:{cat:'polite'},welcome:{cat:'polite'},
    i:{cat:'pronoun'},me:{cat:'pronoun'},you:{cat:'pronoun'},he:{cat:'pronoun'},she:{cat:'pronoun'},we:{cat:'pronoun'},they:{cat:'pronoun'},my:{cat:'pronoun'},your:{cat:'pronoun'},it:{cat:'pronoun'},this:{cat:'pronoun'},that:{cat:'pronoun'},
    is:{cat:'verb'},am:{cat:'verb'},are:{cat:'verb'},was:{cat:'verb'},were:{cat:'verb'},have:{cat:'verb'},has:{cat:'verb'},do:{cat:'verb'},does:{cat:'verb'},go:{cat:'verb'},come:{cat:'verb'},see:{cat:'verb'},look:{cat:'verb'},watch:{cat:'verb'},hear:{cat:'verb'},listen:{cat:'verb'},speak:{cat:'verb'},talk:{cat:'verb'},say:{cat:'verb'},tell:{cat:'verb'},think:{cat:'verb'},know:{cat:'verb'},understand:{cat:'verb'},learn:{cat:'verb'},teach:{cat:'verb'},help:{cat:'verb'},want:{cat:'verb'},need:{cat:'verb'},like:{cat:'verb'},love:{cat:'verb'},make:{cat:'verb'},take:{cat:'verb'},give:{cat:'verb'},get:{cat:'verb'},work:{cat:'verb'},play:{cat:'verb'},eat:{cat:'verb'},drink:{cat:'verb'},sleep:{cat:'verb'},walk:{cat:'verb'},run:{cat:'verb'},stop:{cat:'verb'},start:{cat:'verb'},try:{cat:'verb'},use:{cat:'verb'},find:{cat:'verb'},show:{cat:'verb'},read:{cat:'verb'},write:{cat:'verb'},wait:{cat:'verb'},ask:{cat:'verb'},answer:{cat:'verb'},
    what:{cat:'question'},who:{cat:'question'},where:{cat:'question'},when:{cat:'question'},why:{cat:'question'},how:{cat:'question'},which:{cat:'question'},
    one:{cat:'number'},two:{cat:'number'},three:{cat:'number'},four:{cat:'number'},five:{cat:'number'},six:{cat:'number'},seven:{cat:'number'},eight:{cat:'number'},nine:{cat:'number'},ten:{cat:'number'},
    big:{cat:'adj'},small:{cat:'adj'},little:{cat:'adj'},new:{cat:'adj'},old:{cat:'adj'},young:{cat:'adj'},happy:{cat:'adj'},sad:{cat:'adj'},angry:{cat:'adj'},tired:{cat:'adj'},hot:{cat:'adj'},cold:{cat:'adj'},fast:{cat:'adj'},slow:{cat:'adj'},easy:{cat:'adj'},hard:{cat:'adj'},important:{cat:'adj'},beautiful:{cat:'adj'},right:{cat:'adj'},wrong:{cat:'adj'},true:{cat:'adj'},false:{cat:'adj'},same:{cat:'adj'},different:{cat:'adj'},ready:{cat:'adj'},
    person:{cat:'noun'},people:{cat:'noun'},man:{cat:'noun'},woman:{cat:'noun'},child:{cat:'noun'},children:{cat:'noun'},boy:{cat:'noun'},girl:{cat:'noun'},baby:{cat:'noun'},family:{cat:'noun'},mother:{cat:'noun'},father:{cat:'noun'},friend:{cat:'noun'},teacher:{cat:'noun'},student:{cat:'noun'},doctor:{cat:'noun'},house:{cat:'noun'},home:{cat:'noun'},school:{cat:'noun'},car:{cat:'noun'},book:{cat:'noun'},phone:{cat:'noun'},computer:{cat:'noun'},water:{cat:'noun'},food:{cat:'noun'},money:{cat:'noun'},time:{cat:'noun'},day:{cat:'noun'},week:{cat:'noun'},month:{cat:'noun'},year:{cat:'noun'},today:{cat:'noun'},tomorrow:{cat:'noun'},yesterday:{cat:'noun'},name:{cat:'noun'},world:{cat:'noun'},country:{cat:'noun'},language:{cat:'noun'},video:{cat:'noun'},music:{cat:'noun'},game:{cat:'noun'},
    and:{cat:'connector'},or:{cat:'connector'},but:{cat:'connector'},with:{cat:'connector'},without:{cat:'connector'},for:{cat:'connector'},to:{cat:'connector'},from:{cat:'connector'},in:{cat:'connector'},on:{cat:'connector'},at:{cat:'connector'},about:{cat:'connector'},the:{cat:'connector'},a:{cat:'connector'},an:{cat:'connector'},very:{cat:'connector'},more:{cat:'connector'},most:{cat:'connector'},also:{cat:'connector'},not:{cat:'connector'},no:{cat:'connector'},yes:{cat:'connector'},maybe:{cat:'connector'},ok:{cat:'connector'},okay:{cat:'connector'},
    subscribe:{cat:'youtube'},like:{cat:'youtube'},share:{cat:'youtube'},comment:{cat:'youtube'},channel:{cat:'youtube'},click:{cat:'youtube'}
  };

  // Language-specific signs
  const SIGNS = {
    ASL: {hello:'👋',hi:'👋',goodbye:'👋✨',good:'👍',morning:'🌅👐',night:'🌙🤲',please:'🤚❤️',thank:'🤚😊',thanks:'🤚',sorry:'✊🔄',i:'👆',me:'👆',you:'👉',we:'👆🔄',they:'👉👉',what:'🤷👐',who:'👆🔄',where:'👆❓',when:'👆⏰',why:'🤔👆',how:'👐❓',yes:'✊👆',no:'✌️❌',one:'☝️',two:'✌️',three:'🤟',four:'🖖',five:'🖐️',love:'🤟',help:'👍✋',want:'🤲⬅️',go:'👉➡️',come:'🤙⬅️',see:'✌️👀',think:'👆🧠',know:'👆🧠',happy:'👐😊',sad:'👇😢',big:'👐📏',small:'🤏',work:'✊✊',eat:'🤌👄',friend:'👆🔗👆',family:'👨‍👩‍👧‍👦',home:'🤌😴',school:'👏👏'},
    BSL: {hello:'🤚👋',hi:'🤚',goodbye:'👋🤚',good:'👍✋',morning:'🌅✋',night:'🌙✋',please:'✋🔄',thank:'✋👄',thanks:'✋',sorry:'✊✋',i:'👆✋',me:'👆',you:'👉✋',we:'👆✋🔄',they:'👉👉✋',what:'🤷✋✋',who:'👆✋❓',where:'👆✋📍',when:'👆✋⏰',why:'✋❓🤔',how:'✋✋❓',yes:'✊✋',no:'✋❌',one:'☝️✋',two:'✌️✋',three:'🤟✋',four:'🖖✋',five:'🖐️✋',love:'🤗✋',help:'✋👍',want:'✋⬅️',go:'✋➡️',come:'✋⬅️',see:'👀✋',think:'✋🧠',know:'✋💡',happy:'✋😊',sad:'✋😢',big:'✋✋📏',small:'✋🤏',work:'✋✊',eat:'✋👄',friend:'✋🤝✋',family:'✋👨‍👩‍👧‍👦',home:'✋🏠',school:'✋📚'},
    ISL: {hello:'🙏👋',hi:'🙏',goodbye:'🙏👋',good:'👍',morning:'🌅🤲',night:'🌙🤲',please:'🙏',thank:'🙏😊',thanks:'🙏',sorry:'🙏😔',i:'👆',me:'👆',you:'👉',we:'👆👥',they:'👉👥',what:'❓🤷',who:'❓👤',where:'❓📍',when:'❓⏰',why:'❓🤔',how:'❓👐',yes:'✅👍',no:'❌👎',one:'1️⃣☝️',two:'2️⃣✌️',three:'3️⃣🤟',four:'4️⃣🖖',five:'5️⃣🖐️',love:'❤️🤗',help:'🤝',want:'🤲⬅️',go:'👉➡️',come:'🤙⬅️',see:'👀',think:'🤔',know:'🧠👆',happy:'😊',sad:'😢',big:'👐📏',small:'🤏',work:'🔨',eat:'🍽️👄',friend:'🤝',family:'👨‍👩‍👧‍👦',home:'🏠❤️',school:'🏫',india:'🇮🇳',namaste:'🙏'},
    Auslan: {hello:'👋✋',hi:'👋',goodbye:'👋🤚',good:'👍✋',morning:'🌅✋✋',night:'🌙✋✋',please:'✋🔄❤️',thank:'✋👄😊',thanks:'✋👄',sorry:'✊✋🔄',i:'👆✋',me:'👆',you:'👉✋',we:'👆✋↔️',they:'👉👉✋',what:'🤷✋✋❓',who:'👆✋❓👤',where:'👆✋📍❓',when:'👆✋⏰❓',why:'✋❓🤔❓',how:'✋✋❓❓',yes:'✊✋👍',no:'✋❌❌',love:'🤗✋❤️',help:'✋👍🤝',mate:'🤝👍',aussie:'🇦🇺'},
    NZSL: {hello:'👋✋🇳🇿',hi:'👋',goodbye:'👋🤚',good:'👍✋',please:'✋🔄',thank:'✋👄',yes:'✊',no:'❌','kia ora':'👋😊',whanau:'👨‍👩‍👧‍👦❤️',aroha:'❤️🤗'},
    LSF: {hello:'👋🇫🇷',hi:'👋',goodbye:'👋✨',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',bonjour:'👋☀️',merci:'🙏😊',oui:'👍',non:'👎'},
    DGS: {hello:'👋🇩🇪',hi:'👋',goodbye:'👋',good:'👍',please:'🙏',thank:'🙏',yes:'👍',no:'👎',hallo:'👋',danke:'🙏',ja:'👍',nein:'👎'},
    JSL: {hello:'🙇👋',hi:'👋',goodbye:'🙇👋',good:'👍',morning:'🌅🙇',night:'🌙🙇',please:'🙇🙏',thank:'🙇😊',yes:'🙇👍',no:'🙅',konnichiwa:'🙇👋',arigatou:'🙇😊',hai:'🙇👍',iie:'🙅'},
    CSL: {hello:'👋🇨🇳',hi:'👋',goodbye:'👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',nihao:'👋😊',xiexie:'🙏😊',shi:'👍',bu:'👎'},
    LSE: {hello:'👋🇪🇸',hi:'👋',goodbye:'👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',hola:'👋😊',gracias:'🙏😊',si:'👍'},
    Libras: {hello:'👋🇧🇷',hi:'👋',goodbye:'👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',ola:'👋😊',obrigado:'🙏😊',sim:'👍',nao:'👎'},
    RSL: {hello:'👋🇷🇺',hi:'👋',goodbye:'👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',privet:'👋😊',spasibo:'🙏😊',da:'👍',nyet:'👎'},
    KSL: {hello:'🙇👋🇰🇷',hi:'👋',goodbye:'🙇👋',good:'👍',please:'🙇🙏',thank:'🙇😊',yes:'🙇👍',no:'🙅',annyeong:'🙇👋',kamsahamnida:'🙇😊',ne:'🙇👍',aniyo:'🙅'},
    IPSL: {hello:'🙏👋',hi:'👋',goodbye:'🙏👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',salam:'🙏👋',shukriya:'🙏😊',haan:'👍',nahi:'👎'},
    ArSL: {hello:'🙏👋🇸🇦',hi:'👋',goodbye:'🙏👋',good:'👍',please:'🙏',thank:'🙏😊',yes:'👍',no:'👎',marhaba:'🙏👋',shukran:'🙏😊',naam:'👍',la:'👎'}
  };

  // Default signs for categories
  const CAT_ICONS = {greeting:'👋',polite:'🙏',pronoun:'👆',verb:'👐',question:'❓',number:'🔢',adj:'✨',noun:'📦',connector:'🔗',youtube:'▶️',time:'⏰'};

  // Get sign for a word
  function getSign(word, language) {
    const w = word.toLowerCase().trim();
    const langSigns = SIGNS[language] || SIGNS.ASL;
    
    if (langSigns[w]) {
      const base = BASE_WORDS[w] || { cat: 'word' };
      return { sign: langSigns[w], category: base.cat, language };
    }
    
    if (BASE_WORDS[w]) {
      return { sign: CAT_ICONS[BASE_WORDS[w].cat] || '📝', category: BASE_WORDS[w].cat, language };
    }
    
    return null;
  }

  // Fingerspell a word
  function fingerspell(word, language) {
    const alphabet = ALPHABETS[language] || ALPHABETS.ASL;
    const letters = word.toLowerCase().split('').map(l => 
      alphabet.letters[l] ? { letter: l.toUpperCase(), sign: alphabet.letters[l] } : null
    ).filter(Boolean);
    
    return {
      sign: letters.map(l => l.sign).join(''),
      letters,
      category: 'fingerspell',
      alphabetType: alphabet.type,
      language
    };
  }

  // Export
  window.SignLanguage = { getSign, fingerspell, ALPHABETS, SIGNS, BASE_WORDS, SUPPORTED: Object.keys(ALPHABETS) };
})();
