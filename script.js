/* ==========================================================================
   Suraksha Pay — Interactive Payment App
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'kawach_upi_state_v3';

  const I18N = {
    English: {
      addBankBtn: 'Add bank account',
      checkBalBtn: 'Check balance',
      scanAnyQr: 'Scan any<br/>QR code',
      payAnyone: 'Pay<br/>anyone',
      bankTransfer: 'Bank<br/>transfer',
      mobileRecharge: 'Mobile<br/>recharge',
      bankBalance: 'Bank balance',
      rewardsLabel: 'Rewards',
      txnHistory: 'Transaction history',
      billsTitle: 'Bills &amp; recharges',
      billsSub: 'Quick utility &amp; card payments',
      manageLink: 'Manage',
      yourQr: 'Your QR code',
      receiveMoney: 'Receive money',
      trustedPersons: 'Trusted persons',
      familyGuardBtn: 'Family Guard',
      familyGuardTitle: 'Trusted family approval',
      navHome: 'Home',
      navYou: 'You',
      confirmRecipient: 'Confirm who receives this money',
      savedBadge: 'Saved &amp; Verified Contact',
      unknownBadge: 'Unknown / First-time Recipient',
      paySecurely: 'Pay securely',
      scamWarningTitle: 'Wait! This payment may be a scam',
      goldenRule: 'Golden Rule: You NEVER pay money or enter your UPI PIN to receive money or cashback.',
      cancelSafe: 'Cancel Payment (Recommended)',
      continueAnyway: 'I Know Them — Continue',
      familyApprovalTitle: 'Trusted Family Approval Required',
      approveBtn: 'Approve',
      rejectBtn: 'Reject',
      reportDispute: 'Report / Dispute',
      loginTagline: 'Scam-proof UPI payments for everyone',
      chooseLangLogin: 'Choose Language / भाषा चुनें / ભાષા પસંદ કરો',
      loginNameLabel: 'Your Full Name',
      loginPhoneLabel: 'Mobile Number (+91)',
      loginContinue: 'Continue Securely',
      getStartedBtn: 'Get Started',
      enterMobileTitle: 'Verify mobile number',
      enterMobileSub: 'Create your Suraksha Pay account using your bank-linked mobile number.',
      enterOtpLabel: 'Enter 6-digit OTP',
      sendOtpBtn: 'Send OTP',
      verifyCreateBtn: 'Verify OTP &amp; Create Account',
      addBankTitle: 'Add your bank account',
      sendRedBanner: 'Stay away from sending money to strangers'
    },
    'हिन्दी': {
      addBankBtn: 'बैंक खाता जोड़ें',
      checkBalBtn: 'बैलेंस देखें',
      scanAnyQr: 'QR कोड<br/>स्कैन करें',
      payAnyone: 'किसी को<br/>पे करें',
      bankTransfer: 'बैंक<br/>ट्रांसफर',
      mobileRecharge: 'मोबाइल<br/>रिचार्ज',
      bankBalance: 'बैंक बैलेंस',
      rewardsLabel: 'रिवॉर्ड्स',
      txnHistory: 'लेन-देन इतिहास',
      billsTitle: 'बिल और रिचार्ज',
      billsSub: 'बिजली, रीचार्ज और कार्ड बिल',
      manageLink: 'प्रबंधित करें',
      yourQr: 'आपका QR कोड',
      receiveMoney: 'पैसे प्राप्त करें',
      trustedPersons: 'विश्वसनीय व्यक्ति',
      familyGuardBtn: 'परिवार सुरक्षा',
      familyGuardTitle: 'विश्वसनीय परिवार अनुमोदन',
      navHome: 'होम',
      navYou: 'आप',
      confirmRecipient: 'पुष्टि करें कि पैसे किसे जा रहे हैं',
      savedBadge: 'सहेजा और सत्यापित संपर्क',
      unknownBadge: 'अज्ञात / पहली बार प्राप्तकर्ता',
      paySecurely: 'सुरक्षित भुगतान करें',
      scamWarningTitle: 'रुकिए! यह भुगतान धोखाधड़ी हो सकता है',
      goldenRule: 'सुनहरा नियम: पैसे या कैशबैक पाने के लिए कभी पैसे न भेजें और न ही UPI पिन डालें।',
      cancelSafe: 'भुगतान रद्द करें (सुरक्षित)',
      continueAnyway: 'मैं इन्हें जानता हूँ — आगे बढ़ें',
      familyApprovalTitle: 'परिवार के सदस्य की अनुमति आवश्यक है',
      approveBtn: 'अनुमति दें (डेमो)',
      rejectBtn: 'अस्वीकार करें (डेमो)',
      reportDispute: 'रिपोर्ट / शिकायत करें',
      loginTagline: 'सभी के लिए सुरक्षित और स्कैम-प्रूफ UPI भुगतान',
      chooseLangLogin: 'भाषा चुनें / Choose Language / ભાષા પસંદ કરો',
      loginNameLabel: 'आपका पूरा नाम',
      loginPhoneLabel: 'मोबाइल नंबर (+91)',
      loginContinue: 'सुरक्षित आगे बढ़ें',
      getStartedBtn: 'शुरू करें',
      enterMobileTitle: 'मोबाइल नंबर सत्यापित करें',
      enterMobileSub: 'अपने बैंक से जुड़े मोबाइल नंबर से Suraksha Pay खाता बनाएं।',
      enterOtpLabel: '6 अंकों का OTP दर्ज करें',
      sendOtpBtn: 'OTP भेजें',
      verifyCreateBtn: 'OTP सत्यापित करें और खाता बनाएं',
      addBankTitle: 'अपना बैंक खाता जोड़ें',
      sendRedBanner: 'अनजान लोगों को पैसे भेजने से बचें'
    },
    'ગુજરાતી': {
      addBankBtn: 'બેંક ખાતું ઉમેરો',
      checkBalBtn: 'બેલેન્સ જુઓ',
      scanAnyQr: 'QR કોડ<br/>સ્કેન કરો',
      payAnyone: 'કોઈને પણ<br/>પે કરો',
      bankTransfer: 'બેંક<br/>ટ્રાન્સફર',
      mobileRecharge: 'મોબાઇલ<br/>રિચાર્જ',
      bankBalance: 'બેંક બેલેન્સ',
      rewardsLabel: 'રિવોર્ડ્સ',
      txnHistory: 'વ્યવહાર ઇતિહાસ',
      billsTitle: 'બિલ અને રિચાર્જ',
      billsSub: 'ઝડપી બિલ અને કાર્ડ ચુકવણી',
      manageLink: 'મેનેજ કરો',
      yourQr: 'તમારો QR કોડ',
      receiveMoney: 'પૈસા મેળવો',
      trustedPersons: 'વિશ્વસનીય વ્યક્તિઓ',
      familyGuardBtn: 'ફેમિલી ગાર્ડ',
      familyGuardTitle: 'પરિવારની મંજૂરી',
      navHome: 'હોમ',
      navYou: 'તમે',
      confirmRecipient: 'ખાતરી કરો કે પૈસા કોને મળી રહ્યા છે',
      savedBadge: 'સાચવેલ અને ચકાસાયેલ સંપર્ક',
      unknownBadge: 'અજાણ્યો / પ્રથમ વખત પ્રાપ્તકર્તા',
      paySecurely: 'સુરક્ષિત ચૂકવણી કરો',
      scamWarningTitle: 'થોભો! આ ચુકવણી છેતરપિંડી હોઈ શકે છે',
      goldenRule: 'સુવર્ણ નિયમ: પૈસા કે કેશબેક મેળવવા માટે ક્યારેય પૈસા મોકલશો નહીં કે UPI PIN નાખશો નહીં.',
      cancelSafe: 'ચુકવણી રદ કરો (સુરક્ષિત)',
      continueAnyway: 'હું તેમને ઓળખું છું — આગળ વધો',
      familyApprovalTitle: 'વિશ્વસનીય પરિવાર સભ્યની મંજૂરી જરૂરી',
      approveBtn: 'મંજૂર કરો (ડેમો)',
      rejectBtn: 'નામંજૂર કરો (ડેમો)',
      reportDispute: 'રિપોર્ટ / ફરિયાદ કરો',
      loginTagline: 'દરેક માટે સુરક્ષિત અને સ્કેમ-પ્રૂફ UPI ચુકવણી',
      chooseLangLogin: 'ભાષા પસંદ કરો / Choose Language / भाषा चुनें',
      loginNameLabel: 'તમારું પૂરું નામ',
      loginPhoneLabel: 'મોબાઇલ નંબર (+91)',
      loginContinue: 'સુરક્ષિત રીતે આગળ વધો',
      getStartedBtn: 'શરૂ કરો',
      enterMobileTitle: 'મોબાઇલ નંબર ચકાસો',
      enterMobileSub: 'તમારા બેંક સાથે જોડાયેલા મોબાઇલ નંબરથી Suraksha Pay ખાતું બનાવો.',
      enterOtpLabel: '6 અંકનો OTP દાખલ કરો',
      sendOtpBtn: 'OTP મોકલો',
      verifyCreateBtn: 'OTP ચકાસો અને ખાતું બનાવો',
      addBankTitle: 'તમારું બેંક ખાતું ઉમેરો',
      sendRedBanner: 'અજાણ્યા લોકોને પૈસા મોકલવાથી દૂર રહો'
    }
  };

  function t(key) {
    const lang = (state && state.user && state.user.language) || 'English';
    const dict = I18N[lang] || I18N.English;
    return dict[key] || I18N.English[key] || key;
  }

  function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val) el.innerHTML = val;
    });
  }

  // Default state matching every detail observed in the reference video
  function createDefaultState() {
    return {
      loggedIn: false,
      user: {
        name: 'AARAV SHARMA',
        phone: '9876543210',
        email: 'aarav.sharma@gmail.com',
        upiId: 'aarav.sharma@okaxis',
        language: 'English',
        accountNo: '',
        ifsc: '',
        bankBranch: 'Ahmedabad, Gujarat',
        frequentGps: 'Ahmedabad, Gujarat',
        termsAccepted: false
      },
      banks: [], // Starts empty: "Add bank account"
      cards: [],
      rewardsTotal: 0,
      walletBalance: 0,
      flexWaitlistJoined: false,
      cibilChecked: false,
      cibilScore: 784,
      appLocked: false,
      familyGuard: {
        enabled: false,
        memberName: '',
        relationship: '',
        memberPhone: '',
        memberEmail: '',
        members: [],
        threshold: 5000
      },
      savedBillers: [],
      contacts: [
        {
          id: 'gsrtc',
          shortName: 'GUJARAT STATE RO...',
          fullName: 'GUJARAT STATE ROAD TRANSPORT CORPORATION',
          initial: 'G',
          color: '#B83B28',
          phone: '',
          upi: 'gsrtc.ticket@okicici',
          isMerchant: true
        },
        {
          id: 'chitt',
          shortName: 'Chitt',
          fullName: 'Chitt Hirpara',
          initial: 'C',
          color: '#00897B',
          avatarSvg: 'chitt',
          phone: '+91 ••••• •2562',
          upi: 'chitt.hirpara@okaxis',
          isMerchant: false
        },
        {
          id: 'ansh',
          shortName: 'ANSH PRIY ADARSHI',
          fullName: 'ANSH PRIYADARSHI',
          initial: 'A',
          color: '#8D8F94',
          phone: '+91 ••••• •8814',
          upi: 'ansh.priy@oksbi',
          isMerchant: false
        },
        {
          id: 'vidit',
          shortName: 'Vidit',
          fullName: 'Vidit Shah',
          initial: 'V',
          color: '#5E35B1',
          phone: '+91 ••••• •4409',
          upi: 'vidit.shah@okhdfcbank',
          isMerchant: false
        },
        {
          id: 'dev',
          shortName: 'Dev',
          fullName: 'Dev Kachhadiya',
          initial: 'D',
          color: '#37474F',
          avatarSvg: 'dev',
          phone: '+91 ••••• •7731',
          upi: 'dev.kachhadiya@okicici',
          isMerchant: false
        },
        {
          id: 'thakor',
          shortName: 'THAKOR RANJITBH...',
          fullName: 'THAKOR RANJITBHAI',
          initial: 'T',
          color: '#303F9F',
          phone: '+91 ••••• •9102',
          upi: 'ranjit.thakor@oksbi',
          isMerchant: false
        },
        {
          id: 'karan',
          shortName: 'KARAN RAJUBHAI ...',
          fullName: 'KARAN RAJUBHAI PATEL',
          initial: 'K',
          color: '#455A64',
          phone: '+91 ••••• •6290',
          upi: 'karan.patel@okaxis',
          isMerchant: false
        },
        // Extra contacts shown when tapping "More"
        {
          id: 'hack4hack',
          shortName: 'Hack4hack',
          fullName: 'Hack4hack',
          initial: 'H',
          color: '#512DA8',
          phone: '',
          upi: 'hack4hack@okicici',
          isMerchant: true,
          extra: true
        },
        {
          id: 'bhagyalaxmi',
          shortName: 'BHAGYALAXMI ...',
          fullName: 'BHAGYALAXMI CATERERS',
          initial: 'B',
          color: '#6D4C41',
          phone: '',
          upi: 'bhagyalaxmi@oksbi',
          isMerchant: true,
          extra: true
        },
        {
          id: 'sunita',
          shortName: 'Sunita Sharma',
          fullName: 'Sunita Sharma',
          initial: 'S',
          color: '#1976D2',
          phone: '+91 ••••• •4320',
          upi: 'sunita.sharma@okaxis',
          isMerchant: false,
          extra: true
        }
      ],
      transactions: [
        {
          id: 'tx-dec-1',
          contactId: 'gsrtc',
          name: 'GUJARAT STATE ROAD TRANSPORT CORPORATION',
          amount: 412,
          monthKey: '2026-12',
          monthYear: '2026',
          monthLabel: 'December',
          dateText: '1 December',
          shortDate: '1 Dec',
          timeLabel: 'Tuesday, 10:57 am',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '633519084112'
        },
        {
          id: 'tx-dec-2',
          contactId: 'gsrtc',
          name: 'GUJARAT STATE ROAD TRANSPORT CORPORATION',
          amount: 412,
          monthKey: '2026-12',
          monthYear: '2026',
          monthLabel: 'December',
          dateText: '1 December',
          shortDate: '1 Dec',
          timeLabel: 'Tuesday, 10:57 am',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '633519084111'
        },
        {
          id: 'tx-dec-3',
          contactId: 'gsrtc',
          name: 'GUJARAT STATE ROAD TRANSPORT CORPORATION',
          amount: 412,
          monthKey: '2026-12',
          monthYear: '2026',
          monthLabel: 'December',
          dateText: '1 December',
          shortDate: '1 Dec',
          timeLabel: 'Tuesday, 10:54 am',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '633519084109'
        },
        {
          id: 'tx-nov-1',
          contactId: 'hack4hack',
          name: 'Hack4hack',
          amount: 900,
          monthKey: '2026-11',
          monthYear: '2026',
          monthLabel: 'November',
          dateText: '29 November',
          shortDate: '29 Nov',
          timeLabel: '29 Nov, 6:18 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '633398210944'
        },
        {
          id: 'tx-nov-2',
          contactId: 'dev',
          name: 'Dev Kachhadiya',
          amount: 1151,
          monthKey: '2026-11',
          monthYear: '2026',
          monthLabel: 'November',
          dateText: '28 November',
          shortDate: '28 Nov',
          timeLabel: '28 Nov, 8:42 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '633210084550'
        },
        {
          id: 'tx-nov-3',
          contactId: 'bhagyalaxmi',
          name: 'BHAGYALAXMI CATERERS',
          amount: 50,
          monthKey: '2026-11',
          monthYear: '2026',
          monthLabel: 'November',
          dateText: '24 November',
          shortDate: '24 Nov',
          timeLabel: '24 Nov, 1:15 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '632800412390'
        },
        {
          id: 'tx-nov-4',
          contactId: 'ansh',
          name: 'ANSH PRIYADARSHI',
          amount: 650,
          monthKey: '2026-11',
          monthYear: '2026',
          monthLabel: 'November',
          dateText: '18 November',
          shortDate: '18 Nov',
          timeLabel: '18 Nov, 4:05 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '632200894122'
        },
        {
          id: 'tx-nov-5',
          contactId: 'vidit',
          name: 'Vidit Shah',
          amount: 831,
          monthKey: '2026-11',
          monthYear: '2026',
          monthLabel: 'November',
          dateText: '12 November',
          shortDate: '12 Nov',
          timeLabel: '12 Nov, 9:22 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '631689041233'
        },
        {
          id: 'tx-oct-1',
          contactId: 'chitt',
          name: 'Chitt Hirpara',
          amount: 243,
          monthKey: '2026-10',
          monthYear: '2026',
          monthLabel: 'October',
          dateText: '16 October',
          shortDate: '16 Oct',
          timeLabel: '16 Oct, 11:32 am',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '629011223344'
        },
        {
          id: 'tx-oct-2',
          contactId: 'chitt',
          name: 'Chitt Hirpara',
          amount: 126,
          monthKey: '2026-10',
          monthYear: '2026',
          monthLabel: 'October',
          dateText: '9 October',
          shortDate: '9 Oct',
          timeLabel: '9 Oct, 5:14 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '628344556677'
        },
        {
          id: 'tx-sep-1',
          contactId: 'chitt',
          name: 'Chitt Hirpara',
          amount: 200,
          monthKey: '2026-09',
          monthYear: '2026',
          monthLabel: 'September',
          dateText: '19 September',
          shortDate: '19 Sept',
          timeLabel: '19 Sept, 3:40 pm',
          method: 'UPI',
          paidByLabel: '',
          status: 'Paid',
          upiRef: '626299887766'
        }
      ],
      chatMessages: {
        chitt: [],
        gsrtc: []
      },
      bankTransfers: [],
      alerts: [
        {
          id: 'al-1',
          kind: 'shield',
          title: 'Suraksha Pay Shield Active',
          desc: 'Real-time scam detection & verified recipient checks are protecting your UPI.',
          time: 'Active now',
          read: false
        },
        {
          id: 'al-2',
          kind: 'payment',
          title: 'UPI Payment • ₹412',
          desc: '₹412 paid to GUJARAT STATE ROAD TRANSPORT CORPORATION',
          time: '1 Dec, 10:57 am',
          read: false
        },
        {
          id: 'al-3',
          kind: 'shield',
          title: 'Trusted Family Guard Active',
          desc: 'Payments above ₹5,000 require approval from Sunita Sharma.',
          time: 'Active',
          read: true
        }
      ]
    };
  }

  let state = loadState();
  let peopleExpanded = false;
  let subscreenStack = [];
  let activeChatContactId = null;
  let activeBillerCategory = null;
  let txnFilter = { status: 'All', method: 'All', query: '' };
  let searchPlaceholderIdx = 0;
  let cameraStream = null;
  let qrScanTimer = null;
  let otpResendTimer = null;
  let flashEnabled = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.alerts)) {
          parsed.alerts = createDefaultState().alerts;
        }
        if (!parsed.familyGuard) {
          parsed.familyGuard = createDefaultState().familyGuard;
        } else {
          parsed.familyGuard.members = Array.isArray(parsed.familyGuard.members) ? parsed.familyGuard.members : (parsed.familyGuard.memberName ? [{ name: parsed.familyGuard.memberName, relationship: parsed.familyGuard.relationship || '', phone: parsed.familyGuard.memberPhone || '', email: parsed.familyGuard.memberEmail || '', verified: true, role: 'Primary' }] : []);
          if (!parsed.familyGuard.relationship || !parsed.familyGuard.memberEmail) parsed.familyGuard.enabled = Boolean(parsed.familyGuard.memberName);
        }
        if (!Number.isFinite(parsed.walletBalance)) parsed.walletBalance = 0;
        return parsed;
      }
    } catch (e) {}
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // ========================================================================
  // CATALOG DATA FROM THE VIDEO
  // ========================================================================

  const MOBILE_OPERATORS = [
    { name: 'Jio Prepaid', code: 'Jio', color: '#0A2885' },
    { name: 'Airtel Prepaid', code: 'airtel', color: '#E40000' },
    { name: 'Vi Prepaid', code: 'Vi', color: '#EE2737' },
    { name: 'BSNL Prepaid', code: 'BSNL', color: '#0066B2' },
    { name: 'MTNL Mumbai Prepaid', code: 'MTNL', color: '#1B5E20' },
    { name: 'MTNL Delhi Prepaid', code: 'MTNL', color: '#1B5E20' }
  ];

  const BILLER_CATALOG = {
    electricity: {
      placeholder: 'Search suppliers',
      suggestedTitle: 'Suggested',
      allTitle: 'All electricity suppliers',
      suggested: [
        { name: 'Torrent Power', badge: 'TP', color: '#005691' },
        { name: 'Paschim Gujrat Vij (PGVCL)', badge: 'PGVCL', color: '#C2185B' },
        { name: 'Madhya Gujrat Vij (MGVCL)', badge: 'MGVCL', color: '#D32F2F' },
        { name: 'Uttar Gujarat Vij (UGVCL)', badge: 'UGVCL', color: '#E65100' },
        { name: 'Dakshin Gujarat Vij (DGVCL)', badge: 'DGVCL', color: '#1565C0' },
        { name: 'GIFT Power', badge: 'GIFT', color: '#2E7D32' },
        { name: 'Spurt Electric', badge: 'SE', color: '#212121' },
        { name: 'Vaghani Energy', badge: 'VE', color: '#455A64' }
      ],
      all: [
        { name: 'Adani Electricity', badge: 'adani', color: '#0B57D0' },
        { name: 'Adani Electricity (SEEPZ)', badge: 'adani', color: '#0B57D0' },
        { name: 'Ajmer Vidyut Vitran Nigam (AVVNL)', badge: 'AVVNL', color: '#5E35B1' },
        { name: 'BESCOM - Bangalore Electricity', badge: 'BESCOM', color: '#00838F' },
        { name: 'Mahavitaran (MSEDCL)', badge: 'MSEDCL', color: '#EF6C00' },
        { name: 'Tata Power - Mumbai', badge: 'TATA', color: '#1565C0' }
      ],
      fieldLabel: 'Consumer Number'
    },
    dth: {
      placeholder: 'Search DTH service providers',
      suggestedTitle: 'Suggested',
      allTitle: 'All DTH / cable providers',
      suggested: [
        { name: 'Tata Play DTH (formerly Tata Sky)', badge: 'TATA', color: '#8E24AA' },
        { name: 'Airtel Digital TV', badge: 'airtel', color: '#E40000' },
        { name: 'D2H', badge: 'd2h', color: '#5E35B1' },
        { name: 'Sun Direct', badge: 'SUN', color: '#F57C00' },
        { name: 'Dish TV', badge: 'dish', color: '#E65100' }
      ],
      all: [
        { name: 'ACT Digital TV', badge: 'A', color: '#146C2E' },
        { name: 'Airtel Digital TV', badge: 'A', color: '#E40000' },
        { name: 'Alka Vishwadarshan', badge: 'A', color: '#146C2E' },
        { name: 'Amrita Cable Networks', badge: 'A', color: '#146C2E' },
        { name: 'Angel Cable And Broadband Service', badge: 'A', color: '#146C2E' },
        { name: 'Ansari Cable TV', badge: 'A', color: '#146C2E' },
        { name: 'Arihant Network (TV)', badge: 'A', color: '#146C2E' },
        { name: 'Aryan Cable Network', badge: 'A', color: '#146C2E' },
        { name: 'Asianet Digital TV', badge: 'A', color: '#146C2E' },
        { name: 'Ayyappa Swamy Siti Cable Network', badge: 'A', color: '#146C2E' },
        { name: 'BCN Digital', badge: 'B', color: '#146C2E' }
      ],
      fieldLabel: 'Subscriber ID / Registered Mobile'
    },
    fastag: {
      placeholder: 'Search FASTag banks',
      suggestedTitle: 'Popular banks',
      allTitle: 'All FASTag banks',
      suggested: [
        { name: 'IDFC FIRST FASTag', badge: 'IDFC', color: '#9D1D27' },
        { name: 'ICICI FASTag', badge: 'ICICI', color: '#B02A30' },
        { name: 'IndusInd FASTag', badge: 'Indus', color: '#8D1B22' },
        { name: 'Kotak FASTag', badge: 'Kotak', color: '#ED1C24' },
        { name: 'Airtel Payments', badge: 'airtel', color: '#E40000' },
        { name: 'HDFC Bank FASTag', badge: 'HDFC', color: '#004C8F' }
      ],
      all: [
        { name: 'AU NETC FASTag', badge: 'AU', color: '#6A1B9A' },
        { name: 'Airtel Payments Bank FASTag', badge: 'airtel', color: '#E40000' },
        { name: 'Axis Bank FASTag', badge: 'AXIS', color: '#97144D' },
        { name: 'Bajaj Pay FASTag', badge: 'B', color: '#0066B2' },
        { name: 'Bandhan Bank FASTag', badge: 'BB', color: '#C62828' },
        { name: 'Bank of Maharashtra FASTag', badge: 'BOM', color: '#0277BD' }
      ],
      fieldLabel: 'Vehicle Registration Number'
    },
    postpaid: {
      placeholder: 'Search mobile operators',
      suggestedTitle: '',
      allTitle: 'All mobile operators',
      suggested: [],
      all: [
        { name: 'Airtel Postpaid Mobile', badge: 'airtel', color: '#E40000' },
        { name: 'BSNL Postpaid Mobile', badge: 'BSNL', color: '#0066B2' },
        { name: 'Jio Postpaid Mobile', badge: 'Jio', color: '#0A2885' },
        { name: 'MTNL Delhi - Dolphin', badge: 'MTNL', color: '#1B5E20' },
        { name: 'MTNL Dolphin - Mumbai Postpaid Mobile', badge: 'MTNL', color: '#1B5E20' },
        { name: 'Vi Postpaid Mobile', badge: 'Vi', color: '#EE2737' },
        { name: 'Wiwanet Solution', badge: 'W', color: '#5E35B1' }
      ],
      fieldLabel: 'Postpaid Mobile Number'
    },
    broadband: {
      placeholder: 'Search service providers',
      suggestedTitle: 'Popular providers',
      allTitle: 'All broadband / landline providers',
      suggested: [
        { name: 'JioFiber', badge: 'Jio', color: '#0A2885' },
        { name: 'Airtel Xstream Fiber', badge: 'airtel', color: '#E40000' },
        { name: 'ACT Fibernet', badge: 'ACT', color: '#D32F2F' },
        { name: 'GTPL Broadband', badge: 'GTPL', color: '#0277BD' }
      ],
      all: [
        { name: 'BSNL Broadband / Landline', badge: 'BSNL', color: '#0066B2' },
        { name: 'Hathway Broadband', badge: 'H', color: '#1565C0' },
        { name: 'Tikona Infinet', badge: 'T', color: '#E65100' },
        { name: 'YOU Broadband', badge: 'YOU', color: '#7B1FA2' }
      ],
      fieldLabel: 'Account / Landline Number'
    },
    creditcards: {
      placeholder: 'Search banks',
      suggestedTitle: '',
      allTitle: 'All banks',
      suggested: [],
      all: [
        { name: 'AU Bank Credit Card', badge: 'AU', color: '#6A1B9A' },
        { name: 'Axis Bank Credit Card', badge: 'AXIS', color: '#97144D' },
        { name: 'BOBCARD One Credit Card', badge: 'BOB', color: '#F26522' },
        { name: 'Bandhan Bank Credit Card', badge: 'BB', color: '#C62828' },
        { name: 'Bank Of India Credit Card', badge: 'BOI', color: '#EF6C00' },
        { name: 'Bank of Baroda - Credit Card', badge: 'BOB', color: '#F26522' },
        { name: 'CSB One Credit Card', badge: 'CSB', color: '#1565C0' },
        { name: 'CUB Credit Card', badge: 'CUB', color: '#2E7D32' },
        { name: 'Canara Bank Credit Card', badge: 'CB', color: '#0288D1' },
        { name: 'DBS Credit Card', badge: 'DBS', color: '#D32F2F' },
        { name: 'DCB Bank Credit Card', badge: 'DCB', color: '#1976D2' }
      ],
      fieldLabel: 'Last 4 digits of Card & Mobile'
    },
    gas: {
      placeholder: 'Search gas providers',
      suggestedTitle: 'Popular providers',
      allTitle: 'All gas providers',
      suggested: [
        { name: 'Indane Gas (IndianOil)', badge: 'IO', color: '#E65100' },
        { name: 'HP Gas', badge: 'HP', color: '#0D47A1' },
        { name: 'Bharat Gas (BPCL)', badge: 'BPCL', color: '#F9A825' }
      ],
      all: [
        { name: 'Adani Total Gas', badge: 'ATG', color: '#0B57D0' },
        { name: 'Gujarat Gas', badge: 'GG', color: '#2E7D32' },
        { name: 'Mahanagar Gas', badge: 'MGL', color: '#1565C0' }
      ],
      fieldLabel: 'LPG ID / Registered Mobile'
    }
  };

  const BANK_OPTIONS = [
    { name: 'State Bank of India', short: 'SBI', code: 'SBI', color: '#1A73E8', balance: 24680, ifsc: 'SBIN0001204', branch: 'Navrangpura, Ahmedabad, Gujarat' },
    { name: 'HDFC Bank', short: 'HDFC', code: 'HDFC', color: '#004C8F', balance: 18450, ifsc: 'HDFC0000142', branch: 'CG Road, Ahmedabad, Gujarat' },
    { name: 'ICICI Bank', short: 'ICICI', code: 'ICICI', color: '#B02A30', balance: 31200, ifsc: 'ICIC0000214', branch: 'Satellite, Ahmedabad, Gujarat' },
    { name: 'Axis Bank', short: 'Axis', code: 'AXIS', color: '#97144D', balance: 12940, ifsc: 'UTIB0000311', branch: 'Prahlad Nagar, Ahmedabad, Gujarat' },
    { name: 'Bank of Baroda', short: 'BOB', code: 'BOB', color: '#F26522', balance: 9650, ifsc: 'BARB0AHMEDA', branch: 'Ashram Road, Ahmedabad, Gujarat' },
    { name: 'Kotak Mahindra Bank', short: 'Kotak', code: 'KOTAK', color: '#ED1C24', balance: 15800, ifsc: 'KKBK0000842', branch: 'SG Highway, Ahmedabad, Gujarat' }
  ];

  let onboardingStep = 'intro';
  let pendingBankKyc = null;

  function resolveCityFromCoords(lat, lon) {
    if (lat >= 22.8 && lat <= 23.3 && lon >= 72.3 && lon <= 72.8) return 'Ahmedabad, Gujarat';
    if (lat >= 21.0 && lat <= 21.4 && lon >= 72.6 && lon <= 73.1) return 'Surat, Gujarat';
    if (lat >= 22.1 && lat <= 22.5 && lon >= 73.0 && lon <= 73.4) return 'Vadodara, Gujarat';
    if (lat >= 18.8 && lat <= 19.3 && lon >= 72.7 && lon <= 73.1) return 'Mumbai, Maharashtra';
    if (lat >= 28.4 && lat <= 28.9 && lon >= 76.8 && lon <= 77.4) return 'New Delhi, Delhi';
    if (lat >= 12.8 && lat <= 13.2 && lon >= 77.4 && lon <= 77.8) return 'Bengaluru, Karnataka';
    if (lat >= 25.4 && lat <= 25.8 && lon >= 84.9 && lon <= 85.4) return 'Patna, Bihar';
    return `GPS Verified (${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E)`;
  }

  function fetchGpsLocationWithFallback() {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve({ city: 'Ahmedabad, Gujarat', source: 'Network Location Synced' });
        return;
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve({ city: 'Ahmedabad, Gujarat', source: 'GPS Location Synced' });
        }
      }, 2200);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve({
            city: resolveCityFromCoords(pos.coords.latitude, pos.coords.longitude),
            source: 'Live GPS Verified'
          });
        },
        () => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve({ city: 'Ahmedabad, Gujarat', source: 'Network GPS Synced' });
        },
        { enableHighAccuracy: true, timeout: 2000, maximumAge: 60000 }
      );
    });
  }

  function buildKycRowsHtml(kyc) {
    return `
      <div class="kyc-server-row"><span>Account Holder</span><strong>${kyc.holderName}</strong></div>
      <div class="kyc-server-row"><span>Bank &amp; A/C No.</span><strong>${kyc.bankName} • ${kyc.accountNo}</strong></div>
      <div class="kyc-server-row"><span>IFSC Code</span><strong>${kyc.ifsc}</strong></div>
      <div class="kyc-server-row"><span>Bank Branch Location</span><strong>${kyc.bankBranchLocation}</strong></div>
      <div class="kyc-server-row"><span>Frequent GPS (Server)</span><strong>${kyc.frequentGpsLocation}</strong></div>
    `;
  }

  function getReceiverServerDetails({ recipientName, recipientUpi, isSaved, isUnknownQr, isCollectRequest, forceUnknown }) {
    const upiLower = (recipientUpi || '').toLowerCase();
    const suspiciousUpi = ['kyc', 'reward', 'bonus', 'lucky', 'refund', 'prize', 'verify', 'claim', 'lottery', 'cashback', 'win', 'ybl'].some((term) =>
      upiLower.includes(term)
    );
    const seed = Array.from(recipientUpi || recipientName || '99').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const tail = String(1000 + (seed % 8999));

    if (!isSaved || isUnknownQr || isCollectRequest || forceUnknown || suspiciousUpi) {
      return {
        holderName: recipientName || 'Unverified User',
        bankName: 'State Bank of India',
        accountNo: `•••• •••• ${tail}`,
        ifsc: 'SBIN0001591',
        bankBranchLocation: 'Patna, Bihar',
        frequentGpsLocation: 'Ahmedabad, Gujarat',
        locationMismatch: true
      };
    }

    const bankName = inferBankFromUpi(recipientUpi);
    let ifsc = 'UTIB0000311';
    let branch = 'Prahlad Nagar, Ahmedabad, Gujarat';
    if (bankName.includes('ICICI')) {
      ifsc = 'ICIC0000214';
      branch = 'Satellite, Ahmedabad, Gujarat';
    } else if (bankName.includes('HDFC')) {
      ifsc = 'HDFC0000142';
      branch = 'CG Road, Ahmedabad, Gujarat';
    } else if (bankName.includes('State Bank')) {
      ifsc = 'SBIN0001204';
      branch = 'Navrangpura, Ahmedabad, Gujarat';
    }

    return {
      holderName: recipientName,
      bankName,
      accountNo: `•••• •••• ${tail}`,
      ifsc,
      bankBranchLocation: branch,
      frequentGpsLocation: 'Ahmedabad, Gujarat',
      locationMismatch: false
    };
  }

  // ========================================================================
  // UTILITIES
  // ========================================================================

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function showToast(msg) {
    const el = document.getElementById('gpay-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2500);
  }

  function avatarMarkup(contact, sizeClass = 'avatar-lg') {
    if (contact && contact.avatarSvg === 'chitt') {
      return `<span class="${sizeClass}" style="background:linear-gradient(135deg,#00acc1,#ffb300)"><svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="24" r="11" fill="#f3c6a5"/><path d="M21 22c0-7 5-12 11-12s11 5 11 12c-3-4-8-5-11-5s-8 1-11 5z" fill="#1e293b"/><path d="M14 58c2-13 10-19 18-19s16 6 18 19" fill="#0d47a1"/></svg></span>`;
    }
    if (contact && contact.avatarSvg === 'dev') {
      return `<span class="${sizeClass}" style="background:linear-gradient(180deg,#cfd8dc,#90a4ae)"><svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="23" r="9.5" fill="#d7a889"/><path d="M23 20c0-6 4-10 9-10s9 4 9 10" fill="#111827"/><path d="M18 58l4-22h20l4 22" fill="#1f2937"/></svg></span>`;
    }
    const letter = contact ? contact.initial : '?';
    const bg = contact ? contact.color : '#8C6A2E';
    return `<span class="${sizeClass}" style="background:${bg}">${letter}</span>`;
  }

  function getContactById(id) {
    return state.contacts.find((c) => c.id === id) || null;
  }

  function getContactByNameOrCreate(name, upi) {
    let found = state.contacts.find(
      (c) => c.fullName.toLowerCase() === name.toLowerCase() || (upi && c.upi === upi)
    );
    if (!found) {
      found = {
        id: 'c-' + Date.now(),
        shortName: name.length > 15 ? name.slice(0, 15) + '...' : name,
        fullName: name,
        initial: name.trim().charAt(0).toUpperCase() || 'U',
        color: '#8C6A2E',
        phone: '',
        upi: upi || `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}@okaxis`,
        isMerchant: false,
        extra: true
      };
      state.contacts.push(found);
      saveState();
    }
    return found;
  }

  // ========================================================================
  // NAVIGATION (TABS + SUBSCREENS + BOTTOM SHEETS)
  // ========================================================================

  function switchTab(tabName) {
    closeAllSubscreens();
    document.querySelectorAll('.tab-view').forEach((el) => el.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach((el) => el.classList.remove('active'));
    const view = document.getElementById(`tab-${tabName}`);
    const navBtn = document.querySelector(`.nav-tab[data-tab="${tabName}"]`);
    if (view) view.classList.add('active');
    if (navBtn) navBtn.classList.add('active');
    renderAllTabs();
  }

  function openSubscreen(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!subscreenStack.includes(id)) {
      subscreenStack.push(id);
    } else {
      subscreenStack = subscreenStack.filter((x) => x !== id);
      subscreenStack.push(id);
    }
    el.style.zIndex = String(40 + subscreenStack.length);
    el.classList.add('open');
  }

  function closeTopSubscreen() {
    if (!subscreenStack.length) return;
    const id = subscreenStack.pop();
    if (id === 'sub-scan-qr') {
      stopQrCamera();
    }
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  function closeAllSubscreens() {
    while (subscreenStack.length) {
      closeTopSubscreen();
    }
  }

  function openSheet(html) {
    const backdrop = document.getElementById('sheet-backdrop');
    const content = document.getElementById('bottom-sheet-content');
    content.innerHTML = html;
    backdrop.classList.remove('hidden');
  }

  function closeSheet() {
    document.getElementById('sheet-backdrop').classList.add('hidden');
    document.getElementById('bottom-sheet-content').innerHTML = '';
  }

  // ========================================================================
  // RENDER MAIN TABS
  // ========================================================================

  function renderAllTabs() {
    renderHomeTab();
    renderMoneyTab();
    renderYouTab();
  }

  function renderHomeTab() {
    // Hero setup state
    const heroBtn = document.getElementById('btn-hero-add-bank');
    const balSub = document.getElementById('home-balance-subtext');
    const unreadDot = document.getElementById('alerts-unread-dot');

    if (unreadDot) {
      const hasUnread = (state.alerts || []).some((a) => !a.read);
      unreadDot.classList.toggle('hidden', !hasUnread);
    }

    if (state.banks.length === 0) {
      heroBtn.textContent = t('addBankBtn');
      balSub.textContent = 'Check';
    } else {
      const primary = state.banks[0];
      heroBtn.textContent = 'Suraksha Pay';
      balSub.textContent = primary.short;
    }
    applyLanguage();

    document.getElementById('home-rewards-subtext').textContent = formatINR(state.rewardsTotal);
    const walletBalance = document.getElementById('home-wallet-balance');
    if (walletBalance) walletBalance.textContent = formatINR(state.walletBalance || 0);
    const homeFgSub = document.getElementById('home-fg-subtext');
    if (homeFgSub && state.familyGuard) {
      homeFgSub.textContent = state.familyGuard.enabled ? `Above ${formatINR(state.familyGuard.threshold)}` : 'Paused';
    }
    const latestTxEl = document.getElementById('home-txn-latest');
    if (latestTxEl && state.transactions.length > 0) {
      const latest = state.transactions[0];
      const shortLabel = latest.name.length > 14 ? latest.name.slice(0, 14) + '…' : latest.name;
      latestTxEl.textContent = `${shortLabel} • ${formatINR(latest.amount)}`;
    }

    // People grid (7 contacts + More button)
    const grid = document.getElementById('home-people-grid');
    const visibleContacts = peopleExpanded
      ? state.contacts
      : state.contacts.filter((c) => !c.extra).slice(0, 7);

    let html = visibleContacts
      .map(
        (c) => `
        <button type="button" class="person-tile" data-open-contact="${c.id}">
          ${avatarMarkup(c, 'avatar-lg')}
          <span class="person-tile-name">${c.shortName}</span>
        </button>`
      )
      .join('');

    html += `
      <button type="button" class="person-tile" id="btn-toggle-more-people">
        <span class="avatar-lg more-circle">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="${peopleExpanded ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'}"/>
          </svg>
        </span>
        <span class="person-tile-name">${peopleExpanded ? 'Less' : 'More'}</span>
      </button>`;

    grid.innerHTML = html;
  }

  function renderMoneyTab() {
    const sub = document.getElementById('money-balance-subtext');
    const cta = document.getElementById('money-balance-cta');
    if (state.banks.length === 0) {
      sub.textContent = 'Just add bank account';
      cta.textContent = 'Add';
    } else {
      sub.textContent = `${state.banks.length} bank account${state.banks.length > 1 ? 's' : ''} linked`;
      cta.textContent = 'Check';
    }

    const preview = document.getElementById('money-txn-preview');
    const recent = state.transactions.slice(0, 5);
    preview.innerHTML = recent
      .map((tx) => {
        const contact = getContactById(tx.contactId);
        return `
          <button type="button" class="txn-row-item" data-open-txn="${tx.id}">
            ${avatarMarkup(contact || { initial: tx.name[0], color: '#5E35B1' }, 'avatar-circle')}
            <span class="txn-copy">
              <strong>${tx.name}</strong>
              <small>${tx.dateText} • ${tx.method}</small>
            </span>
            <span class="txn-amount">${formatINR(tx.amount)}</span>
          </button>`;
      })
      .join('');
  }

  function setOnboardingStep(step) {
    onboardingStep = step;
    const intro = document.getElementById('onboard-step-intro');
    const mobile = document.getElementById('onboard-step-mobile');
    const bank = document.getElementById('onboard-step-bank');
    if (intro) intro.classList.toggle('hidden', step !== 'intro');
    if (mobile) mobile.classList.toggle('hidden', step !== 'mobile');
    if (bank) bank.classList.toggle('hidden', step !== 'bank');
  }

  function renderOnboardingBanks() {
    const list = document.getElementById('onboard-bank-list');
    if (!list) return;
    list.innerHTML = BANK_OPTIONS.map(
      (b) => `
      <button type="button" class="onboard-bank-row" data-onboard-pick-bank="${b.name}">
        <span style="display:flex;align-items:center;gap:12px;">
          <span class="avatar-circle" style="background:${b.color};font-size:11.5px;">${b.code}</span>
          <span>
            <strong style="display:block;font-size:14.5px;color:#f5efe0;">${b.name}</strong>
            <small style="color:#9c9587;">Fetch account details &amp; IFSC</small>
          </span>
        </span>
        <span style="color:#dfc287;font-size:13px;font-weight:600;">Select ›</span>
      </button>`
    ).join('');
  }

  function syncAuthScreen() {
    const loginScreen = document.getElementById('screen-login');
    const mainShell = document.getElementById('main-shell');
    const isLoggedIn = Boolean(state && state.loggedIn);

    if (loginScreen && mainShell) {
      loginScreen.classList.toggle('hidden', isLoggedIn);
      mainShell.classList.toggle('hidden', !isLoggedIn);
    }

    if (!isLoggedIn) {
      setOnboardingStep(onboardingStep);
      renderOnboardingBanks();
      const phoneInput = document.getElementById('onboard-phone-input');
      if (phoneInput && !phoneInput.value.trim()) {
        phoneInput.value = state.user.phone || '9876543210';
      }
    }

    const activeLang = (state && state.user && state.user.language) || 'English';
    const languageSelect = document.getElementById('login-language-select');
    if (languageSelect) languageSelect.value = activeLang;
    applyLanguage();
  }

  function renderYouTab() {
    document.getElementById('you-user-name').textContent = state.user.name;
    document.getElementById('you-user-phone').textContent = state.user.phone;
    document.getElementById('you-rewards-amt').textContent = formatINR(state.rewardsTotal);
    document.getElementById('you-current-lang').textContent = state.user.language;

    const initial = ((state.user.name || 'K').trim().charAt(0) || 'K').toUpperCase();
    document.querySelectorAll('.user-initial-badge').forEach((el) => {
      el.textContent = initial;
    });
    const qrNameEl = document.getElementById('qr-user-name');
    if (qrNameEl) qrNameEl.textContent = state.user.name;
    const qrUpiEl = document.getElementById('qr-user-upi');
    if (qrUpiEl) qrUpiEl.textContent = `UPI ID: ${state.user.upiId}`;
    const rechargeSelfEl = document.getElementById('recharge-self-name');
    if (rechargeSelfEl) rechargeSelfEl.textContent = state.user.name;
    const fgSub = document.getElementById('you-family-guard-sub');
    if (fgSub && state.familyGuard) {
      fgSub.textContent = state.familyGuard.enabled
        ? `Active • Approvals above ${formatINR(state.familyGuard.threshold)}`
        : 'Paused • Tap to enable';
    }

    const count = (state.banks.length > 0 ? 1 : 0) + (state.cards.length > 0 ? 1 : 0);
    document.getElementById('you-methods-count').textContent = `Set up payment methods ${count}/2`;
    document.getElementById('you-bank-status').textContent =
      state.banks.length > 0 ? `${state.banks[0].short} ••${state.banks[0].last4}` : 'Bank account';
    const badge = document.getElementById('bank-method-badge');
    if (state.banks.length > 0) {
      badge.textContent = '✓';
      badge.style.background = 'rgba(109, 213, 140, 0.2)';
      badge.style.color = '#6dd58c';
    } else {
      badge.textContent = '+';
      badge.style.background = '#dfc287';
      badge.style.color = '#0e0e10';
    }
  }

  // ========================================================================
  // FEATURE FLOWS
  // ========================================================================

  async function startQrCamera() {
    const videoEl = document.getElementById('qr-camera-video');
    const bgEl = document.getElementById('scanner-camera-bg');
    const permBtn = document.getElementById('btn-enable-camera');
    const permLabel = document.getElementById('camera-perm-label');

    stopQrCamera();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      permLabel.textContent = 'Camera unavailable — use gallery';
      permBtn.classList.remove('hidden');
      return;
    }

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      videoEl.srcObject = cameraStream;
      await videoEl.play();
      videoEl.classList.remove('hidden');
      bgEl.classList.add('hidden');
      permBtn.classList.add('hidden');
      startLiveQrDetection(videoEl);
    } catch (err) {
      videoEl.classList.add('hidden');
      bgEl.classList.remove('hidden');
      permLabel.textContent = 'Allow camera permission';
      permBtn.classList.remove('hidden');
    }
  }

  function stopQrCamera() {
    if (qrScanTimer) {
      clearInterval(qrScanTimer);
      qrScanTimer = null;
    }
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = null;
    }
    flashEnabled = false;
    const videoEl = document.getElementById('qr-camera-video');
    const bgEl = document.getElementById('scanner-camera-bg');
    if (videoEl) {
      videoEl.srcObject = null;
      videoEl.classList.add('hidden');
    }
    if (bgEl) {
      bgEl.classList.remove('hidden');
      bgEl.classList.remove('flash-on');
    }
  }

  function startLiveQrDetection(videoEl) {
    if (typeof window.BarcodeDetector !== 'function') return;
    let detector;
    try {
      detector = new window.BarcodeDetector({ formats: ['qr_code'] });
    } catch (e) {
      return;
    }
    let scanning = false;
    qrScanTimer = setInterval(async () => {
      if (scanning || !cameraStream || videoEl.readyState < 2) return;
      scanning = true;
      try {
        const codes = await detector.detect(videoEl);
        if (codes && codes.length > 0 && codes[0].rawValue) {
          handleDetectedQrPayload(codes[0].rawValue);
        }
      } catch (e) {
      } finally {
        scanning = false;
      }
    }, 350);
  }

  function handleDetectedQrPayload(rawValue) {
    let recipientName = 'Scanned QR Merchant';
    let recipientUpi = 'merchant.qr@okicici';
    let presetAmount = '';

    if (rawValue.startsWith('upi://pay')) {
      try {
        const url = new URL(rawValue);
        recipientUpi = url.searchParams.get('pa') || recipientUpi;
        recipientName = url.searchParams.get('pn') || recipientUpi.split('@')[0];
        presetAmount = url.searchParams.get('am') || '';
      } catch (e) {}
    } else if (rawValue.includes('@')) {
      recipientUpi = rawValue.trim();
      recipientName = recipientUpi.split('@')[0];
    }

    closeTopSubscreen();
    const savedRecipient = state.contacts.some((contact) => contact.upi === recipientUpi);
    openPaymentConfirmSheet({
      recipientName,
      recipientUpi,
      presetAmount: presetAmount ? Number(presetAmount) : undefined,
      isUnknownQr: !savedRecipient,
      forceUnknown: !savedRecipient
    });
  }

  function openAction(action) {
    switch (action) {
      case 'scan-qr':
        openSubscreen('sub-scan-qr');
        startQrCamera();
        break;
      case 'pay-anyone':
        renderPayAnyone('');
        openSubscreen('sub-pay-anyone');
        setTimeout(() => document.getElementById('input-pay-anyone').focus(), 220);
        break;
      case 'bank-transfer':
        renderRecentBankTransfers();
        openSubscreen('sub-bank-transfer');
        break;
      case 'mobile-recharge':
        openMobileRecharge();
        break;
      case 'check-balance':
        renderCheckBalance();
        openSubscreen('sub-check-balance');
        break;
      case 'add-bank-or-balance':
        if (state.banks.length === 0) openAddBankSheet();
        else {
          renderCheckBalance();
          openSubscreen('sub-check-balance');
        }
        break;
      case 'transactions':
        renderTransactionsList();
        openSubscreen('sub-transactions');
        break;
      case 'wallet':
        openWalletSheet();
        break;
      case 'manage-bills':
        renderSavedBillers();
        openSubscreen('sub-manage-bills');
        break;
      case 'google-play':
        document.getElementById('gplay-email-display').textContent = state.user.email;
        document.getElementById('gplay-email-sub').textContent = state.user.email;
        openSubscreen('sub-google-play');
        break;
      case 'cibil':
        renderCibilView();
        openSubscreen('sub-cibil');
        break;
      case 'personal-loan':
        openSubscreen('sub-personal-loan');
        break;
      case 'flex-card':
        updateFlexWaitlistBtn();
        openSubscreen('sub-flex-card');
        break;
      case 'rewards':
        document.getElementById('rewards-total-amount').textContent = formatINR(state.rewardsTotal);
        openSubscreen('sub-rewards');
        break;
      case 'offers':
        openSubscreen('sub-offers');
        break;
      case 'referrals':
        openSubscreen('sub-referrals');
        break;
      case 'family-guard':
        openFamilyGuardSettingsSheet();
        break;
      case 'your-qr':
        openSubscreen('sub-your-qr');
        break;
      case 'settings':
        openSubscreen('sub-settings');
        break;
      case 'google-account':
        openGoogleAccountSheet();
        break;
      case 'get-help':
        openHelpSheet();
        break;
      case 'language':
        openLanguageSheet();
        break;
      case 'rupay-upi':
      case 'add-card':
        openAddCardSheet();
        break;
      default:
        break;
    }
  }

  function openWalletSheet() {
    const balance = state.walletBalance || 0;
    openSheet(`
      <div class="wallet-sheet-head">
        <span class="wallet-sheet-icon">₹</span>
        <div><h3 class="sheet-title">Suraksha Wallet</h3><p class="sheet-sub">Use your balance for fast, secure payments.</p></div>
      </div>
      <div class="wallet-balance-card"><small>Available balance</small><strong>${formatINR(balance)}</strong></div>
      <div class="gpay-form">
        <div class="gpay-field"><label for="wallet-add-amount">Add money</label><input id="wallet-add-amount" type="number" min="1" inputmode="decimal" placeholder="Enter amount" /></div>
        <button type="button" class="btn-gpay-primary full-width" id="btn-add-wallet-money">Add to wallet</button>
      </div>
    `);
    document.getElementById('btn-add-wallet-money').onclick = () => {
      const amount = Number(document.getElementById('wallet-add-amount').value);
      if (!Number.isFinite(amount) || amount <= 0) {
        showToast('Enter a valid amount');
        return;
      }
      state.walletBalance = balance + amount;
      saveState();
      renderHomeTab();
      closeSheet();
      showToast(`${formatINR(amount)} added to your wallet`);
    };
  }

  // 1. Add Bank Account Sheet
  function openAddBankSheet() {
    const bankRows = BANK_OPTIONS.map(
      (b) => `
      <button type="button" class="sheet-option-btn" data-pick-bank="${b.name}">
        <span style="display:flex;align-items:center;gap:12px;">
          <span class="avatar-circle" style="background:${b.color};font-size:12px;">${b.code}</span>
          <span>
            <strong style="display:block;font-size:15px;">${b.name}</strong>
            <small style="color:#9c9587;">UPI &amp; Instant Balance Check</small>
          </span>
        </span>
        <span style="color:#dfc287;font-weight:500;">Link</span>
      </button>`
    ).join('');

    openSheet(`
      <h3 class="sheet-title">Select your bank</h3>
      <p class="sheet-sub">Bank linked to mobile number ${state.user.phone}</p>
      <div>${bankRows}</div>
    `);
  }

  function linkBankAccount(bankName) {
    const found = BANK_OPTIONS.find((b) => b.name === bankName);
    if (!found) return;
    if (state.banks.some((b) => b.name === found.name)) {
      closeSheet();
      showToast(`${found.short} is already linked`);
      return;
    }
    state.banks.push({
      ...found,
      last4: String(Math.floor(1000 + Math.random() * 9000)),
      pin: '1234'
    });
    saveState();
    closeSheet();
    renderAllTabs();
    renderCheckBalance();
    showToast(`${found.name} account added`);
  }

  // 2. Check Bank Balance
  function renderCheckBalance() {
    const body = document.getElementById('check-balance-body');
    if (state.banks.length === 0) {
      body.innerHTML = `
        <div class="empty-balance-wrap">
          <div class="empty-balance-art">
            <svg viewBox="0 0 120 110" fill="none">
              <text x="58" y="18" font-size="14" font-weight="700" fill="#DFC287">?</text>
              <rect x="44" y="26" width="38" height="62" rx="7" fill="#1F1D18" stroke="#DFC287" stroke-width="2"/>
              <rect x="50" y="34" width="26" height="40" rx="3" fill="#121114"/>
              <circle cx="57" cy="48" r="2.2" fill="#DFC287"/>
              <circle cx="69" cy="48" r="2.2" fill="#DFC287"/>
              <path d="M58 58c2-2 8-2 10 0" stroke="#DFC287" stroke-width="2" stroke-linecap="round"/>
              <rect x="24" y="48" width="26" height="18" rx="3" fill="#17161B" stroke="#DFC287" stroke-width="1.8"/>
              <line x1="27" y1="54" x2="46" y2="54" stroke="#9C9587" stroke-width="2"/>
            </svg>
          </div>
          <h3>No accounts on Suraksha Pay</h3>
          <p>You do not have any active bank accounts on Suraksha Pay. To check balance, add an account.</p>
          <button type="button" class="btn-gpay-primary" id="btn-empty-add-bank">Add bank account</button>
        </div>`;
      return;
    }

    body.innerHTML =
      state.banks
        .map(
          (b, idx) => `
        <div class="linked-bank-card">
          <div style="display:flex;align-items:center;gap:12px;">
            <span class="avatar-circle" style="background:${b.color};font-size:12px;">${b.code}</span>
            <div>
              <strong style="display:block;font-size:15px;">${b.name} •••• ${b.last4}</strong>
              <small style="color:#9c9587;">Savings Account${b._revealed ? ` • Balance: ${formatINR(b.balance)}` : ''}</small>
            </div>
          </div>
          <button type="button" class="text-btn-blue" data-reveal-bank="${idx}">
            ${b._revealed ? formatINR(b.balance) : 'Check balance'}
          </button>
        </div>`
        )
        .join('') +
      `<div style="padding:12px 16px;">
        <button type="button" class="btn-gpay-outline full-width" id="btn-empty-add-bank">+ Add another bank account</button>
      </div>`;
  }

  // 3. Coachmark Spotlight ("Manage your money" -> scroll top + highlight pill)
  function showCoachmarkFor(pillId, message, targetAction) {
    const homeScroll = document.getElementById('home-scroll');
    homeScroll.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      const overlay = document.getElementById('coachmark-overlay');
      const cloneBtn = document.getElementById('coachmark-target-clone');
      const bubble = document.getElementById('coachmark-bubble');
      const bubbleText = document.getElementById('coachmark-text');
      const target = document.getElementById(pillId);
      const frame = document.getElementById('app-frame');
      if (!target || !frame) return;

      const tRect = target.getBoundingClientRect();
      const fRect = frame.getBoundingClientRect();

      cloneBtn.className = `${target.className} coachmark-target-clone`;
      cloneBtn.innerHTML = target.innerHTML;
      cloneBtn.style.top = `${tRect.top - fRect.top}px`;
      cloneBtn.style.left = `${tRect.left - fRect.left}px`;
      cloneBtn.style.width = `${tRect.width}px`;
      cloneBtn.style.height = `${tRect.height}px`;
      cloneBtn.onclick = () => {
        overlay.classList.add('hidden');
        openAction(targetAction);
      };

      bubbleText.textContent = message;
      bubble.style.top = `${tRect.top - fRect.top - 102}px`;
      overlay.classList.remove('hidden');
    }, 340);
  }

  // 4. Mobile Recharge with brief Shimmer like in video
  function openMobileRecharge() {
    openSubscreen('sub-mobile-recharge');
    const list = document.getElementById('mobile-operators-list');
    list.innerHTML = Array(5)
      .fill(
        `<div class="shimmer-row"><div class="shimmer-circle"></div><div class="shimmer-line"></div></div>`
      )
      .join('');

    setTimeout(() => {
      list.innerHTML = MOBILE_OPERATORS.map(
        (op) => `
        <button type="button" class="operator-row" data-pick-operator="${op.name}">
          <span class="operator-badge" style="color:${op.color}">${op.code}</span>
          <span class="operator-name">${op.name}</span>
        </button>`
      ).join('');
    }, 380);
  }

  function openRechargePlansSheet(operatorName) {
    const phoneInput = document.getElementById('recharge-phone-input').value.trim();
    const number = phoneInput.replace(/\D/g, '') || state.user.phone;
    const plans = [
      { amt: 299, desc: '28 days • 1.5 GB/day • Unlimited Calls' },
      { amt: 349, desc: '28 days • 2 GB/day • 5G Unlimited' },
      { amt: 666, desc: '84 days • 1.5 GB/day • Unlimited Calls' },
      { amt: 19, desc: '1 day • 1 GB Data Pack' }
    ];

    openSheet(`
      <h3 class="sheet-title">${operatorName}</h3>
      <p class="sheet-sub">For +91 ${number}</p>
      <div>
        ${plans
          .map(
            (p) => `
          <button type="button" class="sheet-option-btn" data-pay-bill="${operatorName} (${number})" data-bill-amt="${p.amt}">
            <span>
              <strong style="display:block;font-size:16px;">${formatINR(p.amt)}</strong>
              <small style="color:#9c9587;">${p.desc}</small>
            </span>
            <span class="btn-gpay-primary" style="padding:7px 14px;font-size:13px;">Select</span>
          </button>`
          )
          .join('')}
      </div>
    `);
  }

  // 5. Generic Biller Supplier List (Electricity, DTH, FASTag, Postpaid, Broadband, Credit Cards, Gas)
  function openBillerCategory(catKey) {
    activeBillerCategory = catKey;
    const cfg = BILLER_CATALOG[catKey];
    if (!cfg) return;
    const searchInput = document.getElementById('input-search-supplier');
    searchInput.value = '';
    searchInput.placeholder = cfg.placeholder;
    openSubscreen('sub-biller-list');

    const body = document.getElementById('biller-list-body');
    body.innerHTML = Array(7)
      .fill(
        `<div class="shimmer-row"><div class="shimmer-circle"></div><div class="shimmer-line"></div></div>`
      )
      .join('');

    setTimeout(() => {
      renderBillerList(catKey, '');
    }, 320);
  }

  function renderBillerList(catKey, query) {
    const cfg = BILLER_CATALOG[catKey];
    if (!cfg) return;
    const q = query.trim().toLowerCase();
    const body = document.getElementById('biller-list-body');

    const filterFn = (item) => !q || item.name.toLowerCase().includes(q);
    const sug = cfg.suggested.filter(filterFn);
    const all = cfg.all.filter(filterFn);

    let html = '';
    if (sug.length > 0) {
      html += `<div class="list-section-label">${cfg.suggestedTitle}</div>`;
      html += sug
        .map(
          (item) => `
        <button type="button" class="operator-row" data-open-biller-pay="${item.name}">
          <span class="operator-badge" style="color:${item.color};font-size:10px;">${item.badge}</span>
          <span class="operator-name">${item.name}</span>
        </button>`
        )
        .join('');
    }
    if (all.length > 0) {
      html += `<div class="list-section-label mt-16">${cfg.allTitle}</div>`;
      html += all
        .map(
          (item) => `
        <button type="button" class="operator-row" data-open-biller-pay="${item.name}">
          <span class="avatar-circle" style="background:${item.color};font-size:11px;">${item.badge.slice(0, 4)}</span>
          <span class="operator-name">${item.name}</span>
        </button>`
        )
        .join('');
    }
    if (!sug.length && !all.length) {
      html = `<p style="padding:24px 0;text-align:center;color:#9c9587;">No matching providers found</p>`;
    }

    html += `<div class="bharat-connect-footer"><span class="bc-mark">B</span> Bharat Connect</div>`;
    body.innerHTML = html;
  }

  function openBillerPaySheet(billerName) {
    const cfg = BILLER_CATALOG[activeBillerCategory] || { fieldLabel: 'Account / Consumer ID' };
    openSheet(`
      <h3 class="sheet-title">${billerName}</h3>
      <p class="sheet-sub">Link account to fetch &amp; pay your bill</p>
      <div class="gpay-form">
        <div class="gpay-field">
          <label>${cfg.fieldLabel}</label>
          <input type="text" id="biller-consumer-input" placeholder="Enter ${cfg.fieldLabel.toLowerCase()}" />
        </div>
        <div class="gpay-field">
          <label>Bill amount (₹)</label>
          <input type="number" id="biller-amount-input" value="499" min="1" />
        </div>
        <button type="button" class="btn-gpay-primary full-width" id="btn-confirm-biller-pay">Proceed to pay</button>
      </div>
    `);

    document.getElementById('btn-confirm-biller-pay').onclick = () => {
      const cid = document.getElementById('biller-consumer-input').value.trim() || 'Account';
      const amt = Number(document.getElementById('biller-amount-input').value) || 499;
      if (!state.savedBillers.some((b) => b.name === billerName)) {
        state.savedBillers.push({ name: billerName, account: cid });
        saveState();
      }
      closeSheet();
      openPaymentConfirmSheet({
        recipientName: billerName,
        recipientUpi: `${billerName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12)}@bharatbill`,
        presetAmount: amt
      });
    };
  }

  function renderSavedBillers() {
    const emptyBox = document.getElementById('checklist-empty-box');
    const savedBox = document.getElementById('saved-billers-list');
    if (state.savedBillers.length === 0) {
      emptyBox.classList.remove('hidden');
      savedBox.classList.add('hidden');
      return;
    }
    emptyBox.classList.add('hidden');
    savedBox.classList.remove('hidden');
    savedBox.innerHTML =
      `<h3 class="sub-section-title" style="margin-bottom:8px;">Your bill checklist (${state.savedBillers.length})</h3>` +
      state.savedBillers
        .map(
          (b) => `
        <button type="button" class="operator-row" data-open-biller-pay="${b.name}">
          <span class="avatar-circle" style="background:#8C6A2E;">${b.name[0]}</span>
          <span style="flex:1;">
            <strong style="display:block;font-size:14.5px;">${b.name}</strong>
            <small style="color:#9c9587;">ID: ${b.account}</small>
          </span>
          <span class="text-btn-blue">Pay</span>
        </button>`
        )
        .join('');
  }

  // 6. Pay Anyone
  function renderPayAnyone(query) {
    const q = query.trim();
    const ql = q.toLowerCase();
    const banner = document.getElementById('pay-anyone-upi-banner');

    if (q && (q.includes('@') || /^\d{10}$/.test(q))) {
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div style="padding:10px 16px;">
          <button type="button" class="operator-row" id="btn-pay-custom-target" style="background:#1c1b20;border:1px solid rgba(212,180,117,0.3);padding:12px;border-radius:14px;">
            <span class="avatar-circle" style="background:linear-gradient(135deg,#e7cc94,#c49b52);color:#0e0e10;">₹</span>
            <span style="flex:1;">
              <strong style="display:block;font-size:15px;color:#f5efe0;">Pay ${q}</strong>
              <small style="color:#dfc287;">Tap to verify &amp; send money</small>
            </span>
          </button>
        </div>`;
      document.getElementById('btn-pay-custom-target').onclick = () => {
        const targetName = q.includes('@') ? q.split('@')[0] : `+91 ${q}`;
        const targetUpi = q.includes('@') ? q : `${q}@ybl`;
        openPaymentConfirmSheet({
          recipientName: targetName,
          recipientUpi: targetUpi,
          forceUnknown: true
        });
      };
    } else {
      banner.classList.add('hidden');
      banner.innerHTML = '';
    }

    const filtered = state.contacts.filter(
      (c) =>
        !ql ||
        c.fullName.toLowerCase().includes(ql) ||
        c.shortName.toLowerCase().includes(ql) ||
        c.upi.toLowerCase().includes(ql)
    );

    document.getElementById('pay-anyone-list').innerHTML = filtered
      .map(
        (c) => `
      <button type="button" class="operator-row" data-open-contact="${c.id}">
        ${avatarMarkup(c, 'avatar-circle')}
        <span style="flex:1;min-width:0;">
          <strong style="display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.fullName}</strong>
          <small style="color:#9c9587;">${c.phone || c.upi}</small>
        </span>
      </button>`
      )
      .join('');
  }

  // 7. Bank Transfer
  function renderRecentBankTransfers() {
    const box = document.getElementById('recent-bank-transfers');
    if (state.bankTransfers.length === 0) {
      box.innerHTML = `<p style="color:#9c9587;font-size:13.5px;padding:8px 0;">No recent bank transfers yet.</p>`;
      return;
    }
    box.innerHTML = state.bankTransfers
      .map(
        (bt) => `
      <button type="button" class="operator-row" data-bt-repeat="${bt.name}">
        <span class="avatar-circle" style="background:#8C6A2E;">${bt.name[0].toUpperCase()}</span>
        <span>
          <strong style="display:block;font-size:14.5px;">${bt.name}</strong>
          <small style="color:#9c9587;">A/C •••• ${bt.last4} • ${bt.ifsc}</small>
        </span>
      </button>`
      )
      .join('');
  }

  // 8. Transactions History
  function renderTransactionsList() {
    const container = document.getElementById('transactions-grouped-list');
    const q = txnFilter.query.trim().toLowerCase();

    const filtered = state.transactions.filter((tx) => {
      if (q && !tx.name.toLowerCase().includes(q) && !String(tx.amount).includes(q)) return false;
      if (txnFilter.status !== 'All' && tx.status !== txnFilter.status) return false;
      if (txnFilter.method !== 'All' && tx.method !== txnFilter.method) return false;
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<p style="text-align:center;padding:36px 16px;color:#9c9587;">No matching transactions found</p>`;
      return;
    }

    // Group by monthKey preserving order
    const groups = [];
    const map = {};
    filtered.forEach((tx) => {
      if (!map[tx.monthKey]) {
        map[tx.monthKey] = {
          monthKey: tx.monthKey,
          year: tx.monthYear,
          label: tx.monthLabel,
          total: 0,
          items: []
        };
        groups.push(map[tx.monthKey]);
      }
      map[tx.monthKey].items.push(tx);
      map[tx.monthKey].total += Number(tx.amount);
    });

    container.innerHTML = groups
      .map(
        (g, idx) => `
      <div class="txn-month-group">
        <div class="txn-month-header">
          <div>
            ${idx === 0 || groups[idx - 1].year !== g.year ? `<small>${g.year}</small>` : ''}
            <strong>${g.label}</strong>
          </div>
          <span class="txn-month-total">${formatINR(g.total)}</span>
        </div>
        ${g.items
          .map((tx) => {
            const contact = getContactById(tx.contactId);
            const disputeTag = tx.disputeRef
              ? `<span class="dispute-pill-tag">Disputed</span>`
              : '';
            const reportBtn = `<button type="button" class="txn-row-report-btn" data-open-txn="${tx.id}">Details</button>`;
            return `
            <div class="txn-row-item" style="display:flex;align-items:center;gap:12px;">
              <button type="button" data-open-txn="${tx.id}" style="flex:1;min-width:0;display:flex;align-items:center;gap:12px;text-align:left;">
                ${avatarMarkup(contact || { initial: tx.name[0], color: '#8C6A2E' }, 'avatar-circle')}
                <span class="txn-copy">
                  <strong>${tx.name}${disputeTag}</strong>
                  <small>${tx.dateText} • ${tx.method}</small>
                </span>
                <span class="txn-amount">${formatINR(tx.amount)}</span>
              </button>
              ${reportBtn}
            </div>`;
          })
          .join('')}
      </div>`
      )
      .join('');
  }

  function openTransactionReceiptSheet(txId) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;
    const txBank = tx.bankDetails || state.banks.find((b) => b.short === tx.method) || state.banks[0] || null;
    const bankLocation = txBank ? (txBank.bankBranchLocation || txBank.branch || state.user.bankBranch || 'Not available') : 'Not available';
    const bankAccount = txBank ? (txBank.accountNo || `•••• •••• ${txBank.last4 || 'unavailable'}`) : 'Not available';
    openSheet(`
      <div style="text-align:center;padding:8px 0 14px;">
        <div style="width:48px;height:48px;border-radius:50%;background:rgba(109,213,140,0.16);border:1px solid rgba(109,213,140,0.35);color:#6dd58c;font-size:24px;display:inline-flex;align-items:center;justify-content:center;">✓</div>
        <h2 style="font-family:var(--font-sans);font-size:32px;font-weight:500;margin-top:8px;color:#dfc287;">${formatINR(tx.amount)}</h2>
        <p style="font-size:14px;color:#f5efe0;margin-top:4px;">Paid to <strong>${tx.name}</strong></p>
        <p style="font-size:12.5px;color:#9c9587;margin-top:4px;">${tx.timeLabel || tx.dateText} • ${tx.status}</p>
      </div>
      <div style="background:#1c1b20;border:1px solid rgba(212,180,117,0.24);border-radius:16px;padding:14px;font-size:13px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">Payment method</span><strong>${tx.method}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">UPI Transaction ID</span><strong>${tx.upiRef}</strong></div>
        ${tx.paidByLabel ? `<div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">Sponsor</span><strong>${tx.paidByLabel}</strong></div>` : ''}
        ${tx.disputeRef ? `<div style="display:flex;justify-content:space-between;"><span style="color:#f28b82;">Complaint Ref</span><strong style="color:#f28b82;">${tx.disputeRef}</strong></div>` : ''}
        <button type="button" class="btn-gpay-outline full-width" id="btn-view-all-txn-details" aria-expanded="false" style="margin-top:4px;">View all details</button>
        <div id="all-txn-details" class="hidden" style="display:flex;flex-direction:column;gap:8px;border-top:1px solid rgba(212,180,117,0.2);padding-top:10px;">
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Bank name</span><strong style="text-align:right;">${txBank ? txBank.name : 'Not available'}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Account number</span><strong style="text-align:right;">${bankAccount}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">IFSC code</span><strong style="text-align:right;">${txBank ? (txBank.ifsc || 'Not available') : 'Not available'}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Bank branch</span><strong style="text-align:right;">${bankLocation}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Current location</span><strong style="text-align:right;">${state.user.frequentGps || 'Not available'}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Date and time</span><strong style="text-align:right;">${tx.timeLabel || tx.dateText}</strong></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#9c9587;">Status</span><strong style="text-align:right;">${tx.status}</strong></div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;">
        ${
          tx.disputeRef
            ? `<div class="golden-rule-callout" style="margin:0;">Dispute logged (${tx.disputeRef}) • Status: Under Suraksha Pay review</div>`
            : `<button type="button" class="btn-danger-glass" id="btn-receipt-report">${t('reportDispute')}</button>`
        }
        <button type="button" class="btn-gpay-primary full-width" id="btn-close-receipt">Done</button>
      </div>
    `);
    document.getElementById('btn-view-all-txn-details').onclick = (e) => {
      const details = document.getElementById('all-txn-details');
      const expanded = e.currentTarget.getAttribute('aria-expanded') === 'true';
      details.classList.toggle('hidden', expanded);
      e.currentTarget.setAttribute('aria-expanded', String(!expanded));
      e.currentTarget.textContent = expanded ? 'View all details' : 'Hide details';
    };
    document.getElementById('btn-close-receipt').onclick = closeSheet;
    const repBtn = document.getElementById('btn-receipt-report');
    if (repBtn) repBtn.onclick = () => openDisputeSheet(tx.id);
  }

  function openDisputeSheet(txId) {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx) return;
    const reasons = [
      'Tricked / Scam payment',
      'Did not receive goods or service',
      'Money deducted twice',
      'I did not make this payment',
      'Others'
    ];
    let selectedReason = reasons[0];

    openSheet(`
      <h3 class="sheet-title">${t('reportDispute')}</h3>
      <p class="sheet-sub">${tx.name} • ${formatINR(tx.amount)} (${tx.dateText})</p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
        ${reasons
          .map(
            (r, idx) =>
              `<button type="button" class="dispute-reason-chip ${idx === 0 ? 'active' : ''}" data-dispute-reason="${r}">${r}</button>`
          )
          .join('')}
      </div>
      <div class="gpay-field" style="margin-bottom:14px;">
        <label>Details (optional)</label>
        <input type="text" id="dispute-note-inp" placeholder="Briefly describe what happened" />
      </div>
      <button type="button" class="btn-gpay-primary full-width" id="btn-submit-dispute">Submit Report</button>
    `);

    document.querySelectorAll('[data-dispute-reason]').forEach((chip) => {
      chip.onclick = () => {
        document.querySelectorAll('[data-dispute-reason]').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        selectedReason = chip.dataset.disputeReason;
      };
    });

    document.getElementById('btn-submit-dispute').onclick = () => {
      const ref = `KWC-CMP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      tx.disputeRef = ref;
      tx.disputeReason = selectedReason;
      tx.status = 'Disputed';
      state.alerts.unshift({
        id: 'al-' + Date.now(),
        kind: 'shield',
        title: `Dispute submitted (${ref})`,
        desc: `${formatINR(tx.amount)} to ${tx.name} • ${selectedReason}`,
        time: 'Just now',
        read: false
      });
      saveState();
      renderAllTabs();
      if (subscreenStack.includes('sub-transactions')) renderTransactionsList();
      openSheet(`
        <div style="text-align:center;padding:12px 4px;">
          <div style="width:52px;height:52px;border-radius:50%;background:rgba(223,194,135,0.18);border:1px solid #dfc287;color:#dfc287;font-size:24px;display:inline-flex;align-items:center;justify-content:center;">✓</div>
          <h3 class="sheet-title" style="margin-top:12px;">Report Filed</h3>
          <p class="sheet-sub">Complaint Reference: <strong style="color:#dfc287;">${ref}</strong></p>
          <p style="font-size:13px;color:#9c9587;margin-bottom:16px;">Reason: ${selectedReason}. ${selectedReason === 'Others' ? 'An AI support call is connecting now. Our team will review your query and update you within 24 hours.' : 'Suraksha Pay and UPI dispute protection will track this transaction.'}</p>
          ${selectedReason === 'Others' ? '<div class="golden-rule-callout" style="margin-bottom:14px;">☎ AI Support • Call connected<br><small>Your query is under review. We will update you within 24 hours.</small></div>' : ''}
          <button type="button" class="btn-gpay-primary full-width" id="btn-dispute-ok">Done</button>
        </div>
      `);
      document.getElementById('btn-dispute-ok').onclick = closeSheet;
    };
  }

  // 9. Contact Chat & Payment Thread
  function openContactChat(contactId) {
    const contact = getContactById(contactId);
    if (!contact) return;
    activeChatContactId = contactId;

    document.getElementById('chat-header-avatar').innerHTML = avatarMarkup(contact, 'avatar-circle');
    document.getElementById('chat-header-name').textContent =
      contact.fullName.length > 24 ? contact.fullName.slice(0, 24) + '...' : contact.fullName;

    const phoneEl = document.getElementById('chat-header-phone');
    if (contact.phone) {
      phoneEl.textContent = contact.phone;
      phoneEl.classList.remove('hidden');
    } else {
      phoneEl.classList.add('hidden');
    }

    // Hide text message box for merchant GSRTC like in video 00:34, show for personal contacts like Chitt 00:36
    const msgBox = document.getElementById('chat-msg-box');
    if (contact.isMerchant) msgBox.classList.add('hidden');
    else msgBox.classList.remove('hidden');

    renderChatThread();
    openSubscreen('sub-contact-chat');
  }

  function renderChatThread() {
    const contact = getContactById(activeChatContactId);
    if (!contact) return;
    const body = document.getElementById('chat-thread-body');

    const txns = state.transactions
      .filter((t) => t.contactId === contact.id)
      .slice()
      .reverse();
    const msgs = state.chatMessages[contact.id] || [];

    const items = [];
    txns.forEach((tx, i) => items.push({ kind: 'txn', order: i, data: tx }));
    msgs.forEach((m, i) => items.push({ kind: 'msg', order: 100 + i, data: m }));

    if (items.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;margin:auto;padding:36px 20px;color:#9c9587;">
          ${avatarMarkup(contact, 'avatar-lg')}
          <h3 style="margin-top:12px;color:#f5efe0;font-size:17px;">${contact.fullName}</h3>
          <p style="font-size:13px;margin-top:4px;">${contact.phone || contact.upi}</p>
          <p style="font-size:13px;margin-top:14px;">Say hello or tap Pay to start a transaction</p>
        </div>`;
      return;
    }

    let lastDivider = '';
    body.innerHTML = items
      .map((entry) => {
        if (entry.kind === 'msg') {
          return `
            <div class="chat-bubble-wrap">
              <div class="chat-text-bubble">${escapeHtml(entry.data.text)}</div>
            </div>`;
        }
        const tx = entry.data;
        let dividerHtml = '';
        if (tx.timeLabel && tx.timeLabel !== lastDivider) {
          dividerHtml = `<div class="chat-date-divider">${tx.timeLabel}</div>`;
          lastDivider = tx.timeLabel;
        }
        return `
          ${dividerHtml}
          <div class="chat-bubble-wrap">
            ${tx.paidByLabel ? `<span class="upi-circle-tag">${tx.paidByLabel}</span>` : ''}
            <button type="button" class="chat-pay-card" data-open-txn="${tx.id}">
              <div class="chat-pay-card-title">Payment to ${contact.isMerchant ? contact.fullName : contact.shortName}</div>
              <div class="chat-pay-card-amt">${formatINR(tx.amount)}</div>
              <div class="chat-pay-card-status">
                <span class="status-dot-check"><span class="green-dot-tick">✓</span> ${tx.status} • ${tx.shortDate}</span>
                <span>›</span>
              </div>
            </button>
          </div>`;
      })
      .join('');

    body.scrollTop = body.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // 10. Unified Suraksha Pay Payment Flow (Recipient Confirm -> Scam Check -> Family Guard -> Pay)
  function inferBankFromUpi(upi) {
    const u = (upi || '').toLowerCase();
    if (u.includes('okicici')) return 'ICICI Bank';
    if (u.includes('okaxis')) return 'Axis Bank';
    if (u.includes('oksbi')) return 'State Bank of India';
    if (u.includes('okhdfc')) return 'HDFC Bank';
    if (u.includes('ybl')) return 'Yes Bank (Third-Party UPI)';
    if (u.includes('bharatbill')) return 'Bharat BillPay Verified';
    return 'UPI Partner Bank';
  }

  function evaluatePaymentRisk({ recipientUpi, amount, purpose, isSaved, isUnknownQr, isCollectRequest, kyc }) {
    const reasons = [];
    const upiLower = (recipientUpi || '').toLowerCase();
    const noteLower = (purpose || '').toLowerCase();
    const badUpiTerms = ['kyc', 'reward', 'bonus', 'lucky', 'refund', 'prize', 'verify', 'claim', 'lottery', 'cashback', 'win'];
    const badNoteTerms = ['receive cashback', 'receive money', 'verification fee', 'kyc', 'lottery', 'refund', 'prize', 'claim reward', 'pin to receive'];

    if (isCollectRequest) {
      reasons.push('This is a payment REQUEST asking money FROM your account. Paying a collect request never sends money to you.');
    }
    if (isUnknownQr) {
      reasons.push('Scanning an unknown QR code to pay will take money OUT of your account, never add money.');
    }
    if (kyc && kyc.locationMismatch) {
      reasons.push(`Location mismatch alert: Receiver bank branch is in ${kyc.bankBranchLocation}, while server frequent GPS shows ${kyc.frequentGpsLocation}.`);
    }
    if (badUpiTerms.some((term) => upiLower.includes(term))) {
      reasons.push(`The UPI ID "${recipientUpi}" looks like a common scam pattern (KYC, reward, or refund trap).`);
    }
    if (badNoteTerms.some((term) => noteLower.includes(term))) {
      reasons.push(`The note "${purpose}" mentions receiving money or verification fees — a common UPI scam trick.`);
    }
    if (!isSaved && !upiLower.includes('bharatbill') && !upiLower.includes('googleplay')) {
      reasons.push('This person is NOT in your saved Trusted Persons list. Check their real name carefully.');
    }
    if (amount >= 10000) {
      reasons.push(`This is a very large payment (${formatINR(amount)}). Never rush large transfers.`);
    }

    return {
      isRisky: reasons.length > 0,
      isHighRisk: isCollectRequest || isUnknownQr || Boolean(kyc && kyc.locationMismatch) || badUpiTerms.some((t) => upiLower.includes(t)) || badNoteTerms.some((t) => noteLower.includes(t)),
      reasons
    };
  }

  function openPaymentConfirmSheet({ recipientName, recipientUpi, contactId, presetAmount, presetPurpose, isUnknownQr, isCollectRequest, forceUnknown }) {
    const hasBank = state.banks.length > 0;
    const savedContact = !forceUnknown && contactId ? getContactById(contactId) : (!forceUnknown && state.contacts.find((c) => c.upi === recipientUpi));
    const isSaved = Boolean(savedContact) || (recipientUpi || '').includes('bharatbill') || (recipientUpi || '').includes('googleplay');
    const isUnknownRecipient = !isSaved;
    const bankLabel = inferBankFromUpi(recipientUpi);
    const receiverKyc = getReceiverServerDetails({ recipientName, recipientUpi, isSaved, isUnknownQr, isCollectRequest, forceUnknown });
    const kycExpandedDefault = receiverKyc.locationMismatch || !isSaved;
    const bankPickerHtml = hasBank ? (isUnknownRecipient
      ? `<div id="unknown-bank-picker" style="display:flex;flex-direction:column;gap:8px;">${state.banks.map((b, i) => `<button type="button" class="unknown-bank-option ${i === 0 ? 'selected' : ''}" data-select-bank="${i}"><span class="unknown-bank-logo" style="background:${b.color || '#8c6a2e'};">${b.short || b.name.slice(0, 2)}</span><span class="unknown-bank-copy"><strong>${b.name}</strong><small>Account •••• ${b.last4}</small></span><span class="unknown-bank-check">${i === 0 ? '✓' : ''}</span></button>`).join('')}</div><select id="sheet-pay-method" class="hidden">${state.banks.map((b, i) => `<option value="bank-${i}">${b.name} ••${b.last4}</option>`).join('')}</select>`
      : `<select id="sheet-pay-method" style="width:100%;border:none;background:#1c1b20;color:#f5efe0;font-size:14.5px;font-weight:500;outline:none;">${state.banks.map((b, i) => `<option value="bank-${i}">${b.name} ••${b.last4}</option>`).join('')}</select>`)
      : `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:13px;color:#f28b82;">No bank account linked</span><button type="button" class="text-btn-blue" id="btn-quick-link-sbi">+ Quick Link SBI</button></div>`;

    openSheet(`
      <p style="font-size:12px;color:#dfc287;font-weight:600;margin-bottom:8px;">${t('confirmRecipient')}</p>
      <div class="recipient-verify-card">
        <span class="avatar-circle ${isUnknownRecipient ? 'unknown-recipient-avatar' : ''}" style="background:${isSaved ? '#2A2419' : '#4a1d1d'};border:1px solid ${isSaved ? '#dfc287' : '#f28b82'};">${(recipientName || 'U').trim().charAt(0).toUpperCase()}</span>
        <div class="recipient-verify-copy">
          <strong class="${isUnknownRecipient ? 'unknown-recipient-copy' : ''}">${recipientName}</strong>
          <small class="${isUnknownRecipient ? 'unknown-recipient-copy' : ''}">${recipientUpi || 'Verified UPI ID'} • ${bankLabel}</small>
          <span class="trust-badge ${isSaved ? 'verified' : 'unverified'} ${isUnknownRecipient ? 'unknown-recipient-badge' : ''}">
            ${isSaved ? `✓ ${t('savedBadge')}` : `⚠ ${t('unknownBadge')}`}
          </span>
        </div>
      </div>

      ${isUnknownRecipient ? '' : `<button type="button" class="receiver-kyc-toggle ${receiverKyc.locationMismatch ? 'mismatch' : ''}" id="btn-toggle-receiver-kyc">
        <span>${receiverKyc.locationMismatch ? '⚠ Location Mismatch • View Bank &amp; GPS' : 'View Receiver Bank, IFSC &amp; GPS'}</span>
        <span>${kycExpandedDefault ? '▴' : '▾'}</span>
      </button>
      <div class="receiver-kyc-panel ${kycExpandedDefault ? '' : 'hidden'}" id="receiver-kyc-panel">
        ${buildKycRowsHtml(receiverKyc)}
        <div>
          ${
            receiverKyc.locationMismatch
              ? `<span class="kyc-mismatch-badge">⚠ Branch (${receiverKyc.bankBranchLocation}) ≠ Server GPS (${receiverKyc.frequentGpsLocation})</span>`
              : `<span class="kyc-match-badge">✓ Bank Branch &amp; Server GPS Match</span>`
          }
        </div>
      </div>`}

      ${isUnknownRecipient ? '' : `<div class="send-red-warning-banner" role="alert">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
        <span>${t('sendRedBanner')}</span>
      </div>`}

      <input type="number" class="pay-sheet-amt-input" id="sheet-pay-amount" value="${presetAmount || ''}" placeholder="₹0" min="1" inputmode="numeric" />

      ${isUnknownRecipient ? '' : `<div class="gpay-field" style="margin-bottom:10px;">
        <label>Payment note / purpose</label>
        <input type="text" id="sheet-pay-purpose" value="${presetPurpose || ''}" placeholder="e.g. Groceries, Bus ticket, Rent" />
      </div>`}

      <div style="background:#1c1b20;border:1px solid rgba(212,180,117,0.24);border-radius:14px;padding:12px 14px;margin-bottom:14px;">
        <label style="display:block;font-size:12px;color:${isUnknownRecipient ? '#f28b82' : '#9c9587'};margin-bottom:6px;">${isUnknownRecipient ? 'Pay from' : 'UPI Bank Account'}</label>
        ${bankPickerHtml}
      </div>
      <p class="form-error hidden" id="sheet-pay-error" style="margin-bottom:10px;text-align:center;"></p>
      <button type="button" class="btn-gpay-primary full-width" id="btn-sheet-proceed-pay">${t('paySecurely')}</button>
    `);

    const kycToggleBtn = document.getElementById('btn-toggle-receiver-kyc');
    const kycPanel = document.getElementById('receiver-kyc-panel');
    if (kycToggleBtn && kycPanel) {
      kycToggleBtn.onclick = () => {
        kycPanel.classList.toggle('hidden');
      };
    }

    const quickLinkBtn = document.getElementById('btn-quick-link-sbi');
    if (quickLinkBtn) {
      quickLinkBtn.onclick = () => {
        linkBankAccount('State Bank of India');
        openPaymentConfirmSheet({ recipientName, recipientUpi, contactId, presetAmount, presetPurpose, isUnknownQr, isCollectRequest, forceUnknown });
      };
    }
    document.querySelectorAll('[data-select-bank]').forEach((button) => button.onclick = () => {
      document.querySelectorAll('[data-select-bank]').forEach((item) => { item.classList.remove('selected'); item.querySelector('.unknown-bank-check').textContent = ''; });
      button.classList.add('selected');
      button.querySelector('.unknown-bank-check').textContent = '✓';
      document.getElementById('sheet-pay-method').value = `bank-${button.dataset.selectBank}`;
    });

    setTimeout(() => {
      const inp = document.getElementById('sheet-pay-amount');
      if (inp && !presetAmount) inp.focus();
    }, 150);

    document.getElementById('btn-sheet-proceed-pay').onclick = () => {
      const amt = Number(document.getElementById('sheet-pay-amount').value);
      const purposeInput = document.getElementById('sheet-pay-purpose');
      const purpose = purposeInput ? purposeInput.value.trim() : '';
      const methodSel = document.getElementById('sheet-pay-method');
      const err = document.getElementById('sheet-pay-error');

      if (!amt || amt <= 0) {
        err.textContent = 'Enter a valid amount';
        err.classList.remove('hidden');
        return;
      }

      if (!methodSel) {
        err.textContent = 'Link a bank account first (tap + Quick Link SBI above)';
        err.classList.remove('hidden');
        return;
      }

      const methodVal = methodSel.value;
      const bankIdx = Number(methodVal.split('-')[1]);
      const bank = state.banks[bankIdx];
      if (!bank || amt > bank.balance) {
        err.textContent = 'Insufficient bank balance';
        err.classList.remove('hidden');
        return;
      }

      const payload = { recipientName, recipientUpi, contactId, amt, methodVal, purpose, isSaved, isUnknownQr, isCollectRequest };
      const risk = evaluatePaymentRisk({
        recipientUpi,
        amount: amt,
        purpose,
        isSaved,
        isUnknownQr,
        isCollectRequest,
        kyc: receiverKyc
      });

      if (risk.isRisky) {
        openScamWarningSheet(payload, risk);
      } else {
        continueAfterRiskCheck(payload, risk);
      }
    };
  }

  function openScamWarningSheet(payload, risk) {
    const unknownRecipient = payload.isUnknownQr || !payload.isSaved;
    openSheet(`
      <div class="scam-alert-header">
        <span class="scam-alert-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
        </span>
        <div>
          <strong style="display:block;font-size:15.5px;color:#f28b82;">${unknownRecipient ? 'Warning: Unknown recipient' : t('scamWarningTitle')}</strong>
          <small style="color:#c9c1b0;">${unknownRecipient ? 'Check the recipient before paying.' : `Paying ${formatINR(payload.amt)} to ${payload.recipientName}`}</small>
        </div>
      </div>

      ${unknownRecipient ? '' : `<ul class="scam-reason-list">
        ${risk.reasons.map((r) => `<li>${r}</li>`).join('')}
      </ul>`}

      ${unknownRecipient ? '' : `<div class="golden-rule-callout">${t('goldenRule')}</div>`}

      <div style="display:flex;flex-direction:column;gap:10px;">
        <button type="button" class="${unknownRecipient ? 'btn-danger-glass' : 'btn-gpay-primary full-width'}" id="btn-scam-override">${unknownRecipient ? 'Pay Now' : t('continueAnyway')}</button>
        <button type="button" class="${unknownRecipient ? 'btn-gpay-primary full-width' : 'btn-danger-glass'}" id="btn-scam-cancel">${unknownRecipient ? 'Cancel Payment' : t('cancelSafe')}</button>
      </div>
    `);

    document.getElementById('btn-scam-cancel').onclick = () => {
      state.alerts.unshift({
        id: 'al-' + Date.now(),
        kind: 'shield',
        title: `Suraksha Pay blocked risky payment (${formatINR(payload.amt)})`,
        desc: `Safely cancelled payment to ${payload.recipientName}`,
        time: 'Just now',
        read: false
      });
      saveState();
      renderHomeTab();
      closeSheet();
      showToast('Payment cancelled safely by Suraksha Pay');
    };

    document.getElementById('btn-scam-override').onclick = () => {
      continueAfterRiskCheck(payload, risk);
    };
  }

  function continueAfterRiskCheck(payload, risk) {
    const fg = state.familyGuard;
    if (payload.amt > 5000 && (!fg || !fg.enabled)) {
      openFamilyGuardSettingsSheet();
      showToast('Add your primary trusted person before sending over ₹5,000');
      return;
    }
    const needsFamilyApproval = fg && fg.enabled && payload.amt > 5000;

    if (needsFamilyApproval) {
      openFamilyApprovalSheet(payload);
    } else {
      finalizePaymentMethod(payload);
    }
  }

  function openFamilyApprovalSheet(payload) {
    const fg = state.familyGuard;
    openSheet(`
      <div class="family-guard-banner">
        <strong>🛡️ ${t('familyApprovalTitle')}</strong>
      <p>Payments above ₹5,000 are held until your primary trusted member <strong>${fg.memberName}</strong> (${fg.relationship}) approves them at ${fg.memberPhone} / ${fg.memberEmail}.</p>
      </div>

      <div style="background:#17161b;border:1px solid rgba(212,180,117,0.24);border-radius:16px;padding:14px;font-size:13.5px;display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">Amount</span><strong style="color:#dfc287;">${formatINR(payload.amt)}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">Recipient</span><strong>${payload.recipientName}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">UPI ID</span><strong>${payload.recipientUpi}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span style="color:#9c9587;">Status</span><strong style="color:#dfc287;">Waiting for ${fg.memberName}…</strong></div>
      </div>

      <p style="font-size:12px;color:#9c9587;text-align:center;margin-bottom:10px;">Approval request sent to ${fg.memberName}. Payment stays pending until approved.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <button type="button" class="btn-danger-glass" id="btn-family-reject">${t('rejectBtn')}</button>
        <button type="button" class="btn-gpay-primary" id="btn-family-approve">${t('approveBtn')}</button>
      </div>
    `);

    document.getElementById('btn-family-reject').onclick = () => {
      state.alerts.unshift({
        id: 'al-' + Date.now(),
        kind: 'shield',
        title: `Blocked by ${fg.memberName}`,
        desc: `Rejected ${formatINR(payload.amt)} payment to ${payload.recipientName}`,
        time: 'Just now',
        read: false
      });
      saveState();
      renderHomeTab();
      closeSheet();
      showToast(`Rejected by ${fg.memberName} — money is safe`);
    };

    document.getElementById('btn-family-approve').onclick = () => {
      showToast(`Approved by ${fg.memberName}`);
      finalizePaymentMethod(payload);
    };
  }

  function openFamilyGuardSettingsSheet() {
    const fg = state.familyGuard;
    fg.members = Array.isArray(fg.members) ? fg.members : [];
    fg.members.forEach((m, i) => { if (!m.id) m.id = `trusted-existing-${i}`; });
    if (!fg.members.some((m) => m.role === 'Primary')) {
      const unassigned = fg.members.find((m) => !m.role);
      if (unassigned) unassigned.role = 'Primary';
    }
    if (!fg.members.some((m) => m.role === 'Secondary')) {
      const unassigned = fg.members.find((m) => !m.role && m !== fg.members.find((x) => x.role === 'Primary'));
      if (unassigned) unassigned.role = 'Secondary';
    }
    const primary = fg.members.find((m) => m.role === 'Primary');
    const secondary = fg.members.find((m) => m.role === 'Secondary');
    openSheet(`
      <h3 class="sheet-title">Trusted family approval</h3>
      <p class="sheet-sub">Pending members stay in their assigned slot. Adding a secondary requires OTP approval from the verified primary.</p>
      ${[primary, secondary].filter(Boolean).map((m) => `
        <div class="trusted-member-card">
          <div class="trusted-member-heading">
            <div class="trusted-member-summary">
              <strong>${m.role} trusted member</strong>
              <span>${m.name}</span>
              <small class="${m.verified ? 'trusted-status-verified' : 'trusted-status-pending'}">${m.verified ? 'Verified' : 'OTP verification pending'}</small>
            </div>
            <button type="button" class="trusted-details-toggle" data-view-trusted="${m.id}" aria-expanded="false">View details</button>
          </div>
          <div class="trusted-member-details hidden" id="trusted-details-${m.id}">
            <div><span>Name</span><strong>${m.name}</strong></div>
            <div><span>Role</span><strong>${m.role}</strong></div>
            <div><span>Relationship</span><strong>${m.relationship || 'Not provided'}</strong></div>
            <div><span>Mobile</span><strong>${m.phone || 'Not provided'}</strong></div>
            <div><span>Verification</span><strong>${m.verified ? 'Verified' : 'Pending'}</strong></div>
          </div>
          ${!m.verified ? `<button type="button" class="btn-gpay-outline full-width trusted-member-action" data-verify-trusted="${m.id}">Verify now</button>
          <div class="hidden trusted-otp-form" id="verify-trusted-form-${m.id}">${m.role === 'Secondary' ? `<label class="helper-caption">Primary ${primary?.name || ''} approval OTP</label><input id="verify-primary-otp-${m.id}" inputmode="numeric" maxlength="6" placeholder="Primary OTP: 123456">` : ''}<label class="helper-caption">${m.role === 'Secondary' ? 'New member' : 'Member'} OTP (demo: 123456)</label><input id="verify-trusted-otp-${m.id}" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit OTP"><button type="button" class="btn-gpay-primary full-width" data-confirm-trusted="${m.id}">Verify now</button></div>` : ''}
          <button type="button" class="btn-danger-glass full-width trusted-member-action" data-remove-trusted="${m.id}">Remove ${m.role.toLowerCase()}</button>
        </div>`).join('')}
      ${primary && secondary ? '' : `<h4 style="margin:16px 0 8px;color:#dfc287;">Add ${primary ? 'secondary' : 'primary'} trusted member</h4>`}
      ${primary && secondary ? '' : `
      <div class="gpay-form">
        <div class="gpay-field">
          <label>Trusted person’s name</label>
          <input type="text" id="fg-member-name" value="" placeholder="Full name" />
        </div>
        <div class="gpay-field">
          <label>Relationship</label>
          <input type="text" id="fg-relationship" value="${fg.relationship || ''}" placeholder="e.g. Parent, spouse, sibling" />
        </div>
        <div class="gpay-field">
          <label>Contact number</label>
          <input type="tel" id="fg-member-phone" value="" placeholder="10-digit mobile number" />
        </div>
        <button type="button" class="btn-gpay-primary full-width" id="btn-save-fg">Send OTP</button>
        <div id="fg-otp-block" class="hidden"><p class="helper-caption">Demo OTP: <strong>123456</strong></p><div class="gpay-field"><label>Enter OTP</label><input id="fg-otp" inputmode="numeric" maxlength="6" placeholder="6-digit OTP"></div><button type="button" class="btn-gpay-primary full-width" id="btn-verify-fg">Verify and add member</button></div>
      </div>`}
    `);
    document.querySelectorAll('[data-remove-trusted]').forEach((btn) => btn.onclick = () => {
      const member = fg.members.find((m) => String(m.id) === btn.dataset.removeTrusted);
      if (!member) return;
      if (member.verified && member.role === 'Primary' && !fg.members.some((m) => m.role === 'Secondary' && m.verified)) { showToast('Verify a secondary trusted member before removing the primary'); return; }
      fg.members = fg.members.filter((m) => m !== member);
      if (member.role === 'Primary') { const replacement = fg.members.find((m) => m.role === 'Secondary' && m.verified) || fg.members.find((m) => !m.verified); if (replacement) replacement.role = 'Primary'; }
      const nextPrimary = fg.members.find((m) => m.verified && m.role === 'Primary');
      fg.memberName = nextPrimary?.name || ''; fg.relationship = nextPrimary?.relationship || ''; fg.memberPhone = nextPrimary?.phone || ''; fg.memberEmail = nextPrimary?.email || '';
      fg.enabled = Boolean(nextPrimary);
      saveState(); openFamilyGuardSettingsSheet(); renderAllTabs();
    });
    document.querySelectorAll('[data-verify-trusted]').forEach((btn) => btn.onclick = () => {
      const form = document.getElementById(`verify-trusted-form-${btn.dataset.verifyTrusted}`);
      form.classList.remove('hidden');
      btn.textContent = 'OTP sent — enter code below';
    });
    document.querySelectorAll('[data-view-trusted]').forEach((btn) => btn.onclick = () => {
      const details = document.getElementById(`trusted-details-${btn.dataset.viewTrusted}`);
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      details.classList.toggle('hidden', expanded);
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.textContent = expanded ? 'View details' : 'Hide details';
    });
    document.querySelectorAll('[data-confirm-trusted]').forEach((btn) => btn.onclick = () => {
      const member = fg.members.find((m) => String(m.id) === btn.dataset.confirmTrusted);
      if (!member) return;
      if (member.role === 'Secondary' && document.getElementById(`verify-primary-otp-${member.id}`).value !== '123456') { showToast('Primary member approval OTP is required (demo: 123456)'); return; }
      if (document.getElementById(`verify-trusted-otp-${member.id}`).value !== '123456') { showToast('Enter the demo OTP 123456'); return; }
      member.verified = true;
      fg.enabled = true;
      const currentPrimary = fg.members.find((m) => m.verified && m.role === 'Primary');
      fg.memberName = currentPrimary.name; fg.relationship = currentPrimary.relationship; fg.memberPhone = currentPrimary.phone; fg.memberEmail = currentPrimary.email || '';
      saveState(); openFamilyGuardSettingsSheet(); renderAllTabs(); showToast(`${member.role} member verified`);
    });
    const sendOtp = document.getElementById('btn-save-fg');
    if (sendOtp) sendOtp.onclick = () => {
      const phone = document.getElementById('fg-member-phone').value.trim();
      const name = document.getElementById('fg-member-name').value.trim();
      if (!name || phone.length < 10) { showToast('Enter a name and valid mobile number'); return; }
      if (primary && !primary.verified) { showToast('Verify the pending primary before adding a secondary'); return; }
      const role = primary ? 'Secondary' : 'Primary';
      fg.members.push({ id: `trusted-${Date.now()}`, name, relationship: document.getElementById('fg-relationship').value.trim(), phone, email: '', verified: false, role, otpSent: true });
      saveState(); openFamilyGuardSettingsSheet(); renderAllTabs(); showToast(`OTP sent to ••••••${phone.slice(-4)}`);
    };
  }

  function finalizePaymentMethod(payload) {
    const bankIdx = Number(payload.methodVal.split('-')[1]);
    const bank = state.banks[bankIdx];
    openUpiPinSheet(bank, () => executePayment(payload));
  }

  function openUpiPinSheet(bank, onSuccess) {
    openSheet(`
      <div style="text-align:center;padding:8px 0;">
        <small style="color:#9c9587;font-weight:600;">${bank.name} ••${bank.last4}</small>
        <h3 class="sheet-title" style="margin-top:6px;">ENTER 4-DIGIT UPI PIN</h3>
        <input type="password" id="upi-pin-input" maxlength="4" inputmode="numeric" placeholder="••••"
          style="width:160px;height:48px;text-align:center;font-size:26px;letter-spacing:8px;background:#1c1b20;color:#dfc287;border:1.5px solid #dfc287;border-radius:12px;margin:8px auto 16px;display:block;outline:none;" />
        <button type="button" class="btn-gpay-primary full-width" id="btn-submit-upi-pin">Confirm</button>
      </div>
    `);
    setTimeout(() => document.getElementById('upi-pin-input').focus(), 120);
    document.getElementById('btn-submit-upi-pin').onclick = () => {
      const pin = document.getElementById('upi-pin-input').value.trim();
      if (pin.length < 4) {
        showToast('Enter 4 digits');
        return;
      }
      onSuccess();
    };
  }

  function executePayment({ recipientName, recipientUpi, contactId, amt, methodVal }) {
    const contact = contactId ? getContactById(contactId) : getContactByNameOrCreate(recipientName, recipientUpi);
    const idx = Number(methodVal.split('-')[1]);
    const payingBank = state.banks[idx];
    if (!payingBank || !Number.isFinite(Number(payingBank.balance)) || amt > Number(payingBank.balance)) {
      showToast('This account no longer has enough available balance');
      return;
    }
    payingBank.balance = Math.round((Number(payingBank.balance) - amt) * 100) / 100;
    payingBank._revealed = true;
    const methodLabel = payingBank.short;
    const paidBy = '';

    const now = new Date();
    const newTx = {
      id: 'tx-' + Date.now(),
      contactId: contact.id,
      name: contact.fullName,
      amount: amt,
      monthKey: '2026-12',
      monthYear: '2026',
      monthLabel: 'December',
      dateText: '3 December',
      shortDate: '3 Dec',
      timeLabel: `Today, ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      method: methodLabel,
      bankDetails: {
        name: payingBank.name,
        accountNo: payingBank.accountNo || `•••• •••• ${payingBank.last4}`,
        last4: payingBank.last4,
        ifsc: payingBank.ifsc || '',
        branch: payingBank.bankBranchLocation || payingBank.branch || state.user.bankBranch || ''
      },
      paidByLabel: paidBy,
      status: 'Paid',
      upiRef: String(Math.floor(600000000000 + Math.random() * 99999999999))
    };

    state.transactions.unshift(newTx);
    state.alerts.unshift({
      id: 'al-' + Date.now(),
      kind: 'payment',
      title: `Payment of ${formatINR(amt)} successful`,
      desc: `Paid to ${contact.fullName} via ${methodLabel}`,
      time: 'Just now',
      read: false
    });
    saveState();
    renderAllTabs();

    openSheet(`
      <div style="text-align:center;padding:18px 8px;">
        <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#e7cc94,#c49b52);color:#0e0e10;font-size:32px;display:inline-flex;align-items:center;justify-content:center;">✓</div>
        <h2 style="font-family:var(--font-sans);font-size:28px;font-weight:500;margin-top:14px;color:#dfc287;">${formatINR(amt)}</h2>
        <p style="font-size:15px;font-weight:500;margin-top:4px;color:#f5efe0;">Paid to ${contact.fullName}</p>
        <p style="font-size:12.5px;color:#9c9587;margin-top:4px;">UPI Ref: ${newTx.upiRef}</p>
        <button type="button" class="btn-gpay-outline full-width mt-24" id="btn-payment-success-details">View details</button>
        <button type="button" class="btn-gpay-primary full-width mt-24" id="btn-pay-done-ok">Done</button>
      </div>
    `);

    document.getElementById('btn-payment-success-details').onclick = () => {
      closeSheet();
      openTransactionReceiptSheet(newTx.id);
    };
    document.getElementById('btn-pay-done-ok').onclick = () => {
      closeSheet();
      if (activeChatContactId === contact.id) {
        renderChatThread();
      }
      if (subscreenStack.includes('sub-transactions')) {
        renderTransactionsList();
      }
    };
  }

  // 11. CIBIL, Flex
  function renderCibilView() {
    const area = document.getElementById('cibil-content-area');
    if (!state.cibilChecked) return;
    area.innerHTML = `
      <div style="text-align:center;background:#17161b;border:1px solid rgba(212,180,117,0.24);border-radius:20px;padding:22px 16px;">
        <small style="color:#9c9587;">${state.user.name} • CIBIL SCORE</small>
        <div style="font-family:var(--font-sans);font-size:52px;font-weight:700;color:#dfc287;margin:6px 0;">${state.cibilScore}</div>
        <span style="background:rgba(109,213,140,0.16);color:#6dd58c;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:600;">Good • Low credit risk</span>
        <p style="font-size:13px;color:#b7b0a0;margin-top:12px;">Flat ₹10 cashback reward unlocked in your Rewards!</p>
      </div>
      <div class="cibil-powered"><small>Powered by</small><strong>TRANSUNION CIBIL</strong></div>`;
  }

  function updateFlexWaitlistBtn() {
    const btn = document.getElementById('btn-join-waitlist');
    if (state.flexWaitlistJoined) {
      btn.textContent = 'Joined waitlist ✓';
      btn.style.background = '#146c2e';
    } else {
      btn.textContent = 'Join waitlist';
      btn.style.background = '';
    }
  }

  // 12. Account, Sidebar, Help, Language, Settings
  function openSidebar() {
    document.getElementById('sidebar-user-name').textContent = state.user.name;
    document.getElementById('sidebar-user-upi').textContent = state.user.upiId;
    document.querySelectorAll('#kawach-sidebar .lang-pill-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.pickLang === state.user.language);
    });
    document.getElementById('sidebar-backdrop').classList.remove('hidden');
  }

  function closeSidebar() {
    document.getElementById('sidebar-backdrop').classList.add('hidden');
  }

  function openGoogleAccountSheet() {
    openSheet(`
      <div style="text-align:center;padding-bottom:12px;border-bottom:1px solid rgba(212,180,117,0.24);">
        <div style="font-family:var(--font-sans);font-size:18px;font-weight:500;color:#dfc287;margin-bottom:12px;">Google Account</div>
        <span class="avatar-circle purple" style="width:56px;height:56px;font-size:24px;margin:0 auto;">D</span>
        <h3 style="margin-top:10px;font-size:17px;color:#f5efe0;">${state.user.name}</h3>
        <p style="font-size:13px;color:#9c9587;">${state.user.email}</p>
      </div>
      <div style="margin-top:10px;">
        <button type="button" class="sheet-option-btn" onclick="document.getElementById('sheet-backdrop').click()"><span>Personal info &amp; phone (${state.user.phone})</span><span>›</span></button>
        <button type="button" class="sheet-option-btn" onclick="document.getElementById('sheet-backdrop').click()"><span>Data &amp; privacy</span><span>›</span></button>
        <button type="button" class="sheet-option-btn" onclick="document.getElementById('sheet-backdrop').click()"><span>Security &amp; 2-Step Verification</span><span>›</span></button>
      </div>
    `);
  }

  function openAlertsSheet() {
    const alerts = state.alerts || [];
    const shieldIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;
    const bellIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;

    const itemsHtml = alerts.length
      ? alerts
          .map(
            (a) => `
          <button type="button" class="alert-sheet-item" data-alert-action="${a.kind}">
            <span class="alert-sheet-icon ${a.kind === 'shield' ? 'green' : ''}">
              ${a.kind === 'shield' ? shieldIcon : bellIcon}
            </span>
            <span style="flex:1;">
              <strong style="display:block;font-size:14.5px;color:#f5efe0;">${a.title}</strong>
              <small style="display:block;font-size:12.5px;color:#9c9587;margin-top:2px;line-height:1.35;">${a.desc}</small>
              <small style="display:block;font-size:11.5px;color:#dfc287;margin-top:4px;">${a.time}</small>
            </span>
          </button>`
          )
          .join('')
      : `<p style="padding:20px 0;text-align:center;color:#9c9587;">No alerts right now</p>`;

    openSheet(`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <h3 class="sheet-title" style="margin:0;">Alerts &amp; notifications</h3>
        <button type="button" class="text-btn-blue" id="btn-clear-alerts">Mark all read</button>
      </div>
      <p class="sheet-sub">Suraksha Pay security &amp; UPI payment updates</p>
      <div>${itemsHtml}</div>
    `);

    state.alerts.forEach((a) => {
      a.read = true;
    });
    saveState();
    renderHomeTab();

    document.getElementById('btn-clear-alerts').onclick = () => {
      state.alerts = [];
      saveState();
      renderHomeTab();
      openAlertsSheet();
      showToast('All alerts removed');
    };
    document.querySelectorAll('[data-alert-action]').forEach((btn) => {
      btn.onclick = () => {
        closeSheet();
        if (btn.dataset.alertAction === 'payment') {
          openAction('transactions');
        } else {
          showToast('Suraksha Pay protection is active on all transactions');
        }
      };
    });
  }

  function openHelpSheet() {
    openSheet(`
      <h3 class="sheet-title">Get help</h3>
      <p class="sheet-sub">24/7 Suraksha Pay UPI scam &amp; payment support</p>
      <button type="button" class="sheet-option-btn" data-toast-msg="Open Transaction History and tap Report on any payment"><span>Report a payment issue</span><span>›</span></button>
      <button type="button" class="sheet-option-btn" data-toast-msg="Golden Rule: Never pay or enter PIN to receive money"><span>UPI Scam Safety Guide</span><span>›</span></button>
      <button type="button" class="sheet-option-btn" data-toast-msg="Cybercrime Helpline: 1930 • UPI Support: 1800-419-0157"><span>Contact helpline (1930)</span><span>›</span></button>
    `);
  }

  function openLanguageSheet() {
    const langs = ['English', 'हिन्दी (Hindi)', 'ગુજરાતી (Gujarati)'];
    openSheet(`
      <h3 class="sheet-title">Choose language</h3>
      <p class="sheet-sub">Select your preferred app language</p>
      ${langs
        .map(
          (l) => `
        <button type="button" class="sheet-option-btn" data-pick-lang="${l}">
          <span>${l}</span>
          <span>${state.user.language === l.split(' ')[0] ? '✓' : ''}</span>
        </button>`
        )
        .join('')}
    `);
  }

  function openAddCardSheet() {
    openSheet(`
      <h3 class="sheet-title">Add credit or debit card</h3>
      <p class="sheet-sub">RuPay, Visa, and Mastercard supported</p>
      <div class="gpay-form">
        <div class="gpay-field"><label>Card number</label><input type="text" id="card-num-inp" maxlength="19" placeholder="XXXX XXXX XXXX XXXX" /></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="gpay-field"><label>Expiry</label><input type="text" placeholder="MM/YY" maxlength="5" /></div>
          <div class="gpay-field"><label>CVV</label><input type="password" placeholder="•••" maxlength="3" /></div>
        </div>
        <button type="button" class="btn-gpay-primary full-width" id="btn-save-card">Save card</button>
      </div>
    `);
    document.getElementById('btn-save-card').onclick = () => {
      const val = document.getElementById('card-num-inp').value.replace(/\D/g, '') || '4242';
      state.cards.push({ last4: val.slice(-4) });
      saveState();
      closeSheet();
      renderAllTabs();
      showToast(`Card •••• ${val.slice(-4)} added`);
    };
  }

  // ========================================================================
  // EVENT BINDINGS
  // ========================================================================

  function initEvents() {
    // Launch splash intentionally gates the existing onboarding rather than changing it.
    const launchStart = document.getElementById('btn-launch-start');
    const launchScreen = document.getElementById('launch-screen');
    if (launchStart && launchScreen) {
      launchStart.addEventListener('click', (event) => {
        event.preventDefault();
        setOnboardingStep('intro');
        launchScreen.classList.add('is-leaving');
        window.setTimeout(() => launchScreen.classList.add('is-hidden'), 250);
      });
    }

    // Intro -> Mobile OTP -> Bank Server & GPS KYC Consent Onboarding
    const languageNames = ['English','हिन्दी','অসমীয়া','বাংলা','ગુજરાતી','ಕನ್ನಡ','कोंकणी','മലയാളം','मैथिली','मराठी','नेपाली','ଓଡ଼ିଆ','ਪੰਜਾਬੀ','संस्कृतम्','سنڌي','தமிழ்','తెలుగు','اردو','बोडो','डोगरी','मणिपुरी','संथाली'];
    const languageSelect = document.getElementById('login-language-select');
    if (languageSelect) {
      languageSelect.innerHTML = languageNames.map((name) => `<option value="${name}">${name}</option>`).join('');
      languageSelect.value = state.user.language || 'English';
      languageSelect.addEventListener('change', () => {
        state.user.language = languageSelect.value;
        saveState();
        syncAuthScreen();
        renderAllTabs();
      });
    }

    const startBtn = document.getElementById('btn-onboard-start');
    if (startBtn) {
      startBtn.addEventListener('click', (event) => {
        event.preventDefault();
        setOnboardingStep('mobile');
        const phoneInput = document.getElementById('onboard-phone-input');
        if (phoneInput) phoneInput.focus();
      });
    }

    const backIntroBtn = document.getElementById('btn-onboard-back-intro');
    if (backIntroBtn) {
      backIntroBtn.addEventListener('click', () => {
        setOnboardingStep('intro');
      });
    }

    const backMobileBtn = document.getElementById('btn-onboard-back-mobile');
    if (backMobileBtn) {
      backMobileBtn.addEventListener('click', () => {
        setOnboardingStep('mobile');
      });
    }

    const sendOtpBtn = document.getElementById('btn-onboard-send-otp');
    const verifyOtpBtn = document.getElementById('btn-onboard-verify-otp');
    const otpPanel = document.getElementById('onboard-otp-panel');
    const mobileErr = document.getElementById('onboard-mobile-error');

    if (sendOtpBtn) {
      sendOtpBtn.addEventListener('click', () => {
        const phone = (document.getElementById('onboard-phone-input').value || '').replace(/\D/g, '');
        if (phone.length !== 10) {
          mobileErr.textContent = 'Enter a valid 10-digit mobile number.';
          mobileErr.classList.remove('hidden');
          return;
        }
        mobileErr.classList.add('hidden');
        otpPanel.classList.remove('hidden');
        document.getElementById('onboard-otp-sent-msg').textContent = `OTP sent to +91 ${phone}`;
        document.getElementById('onboard-otp-input').value = '';
        sendOtpBtn.classList.add('hidden');
        verifyOtpBtn.classList.remove('hidden');
        showToast('OTP sent to +91 ' + phone);
        startOtpResendTimer(phone);
      });
    }

    if (verifyOtpBtn) {
      verifyOtpBtn.addEventListener('click', () => {
        const phone = (document.getElementById('onboard-phone-input').value || '').replace(/\D/g, '');
        const otp = (document.getElementById('onboard-otp-input').value || '').replace(/\D/g, '');
        if (phone.length !== 10 || otp.length !== 6) {
          mobileErr.textContent = 'Enter a valid 10-digit number and 6-digit OTP.';
          mobileErr.classList.remove('hidden');
          return;
        }
        mobileErr.classList.add('hidden');
        state.user.phone = phone;
        saveState();
        document.getElementById('onboard-bank-phone-sub').textContent = `Account created for +91 ${phone}. Select your bank to fetch KYC details.`;
        document.getElementById('onboard-bank-select').classList.remove('hidden');
        document.getElementById('onboard-bank-loading').classList.add('hidden');
        document.getElementById('onboard-bank-kyc').classList.add('hidden');
        setOnboardingStep('bank');
        showToast('Account created! Add your bank account');
      });
    }

    const onboardBankList = document.getElementById('onboard-bank-list');
    if (onboardBankList) {
      onboardBankList.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-onboard-pick-bank]');
        if (!btn) return;
        const bank = BANK_OPTIONS.find((b) => b.name === btn.dataset.onboardPickBank);
        if (!bank) return;

        document.getElementById('onboard-bank-select').classList.add('hidden');
        document.getElementById('onboard-bank-loading').classList.remove('hidden');
        document.getElementById('onboard-bank-kyc').classList.add('hidden');

        const gpsInfo = await fetchGpsLocationWithFallback();
        const phoneTail = (state.user.phone || '4821').slice(-4);
        const holderNames = ['AARAV SHARMA', 'ROHAN PATEL', 'PRIYA MEHTA', 'KARAN DESAI'];
        const pickedName = state.user.phone === '9876543210' ? 'AARAV SHARMA' : holderNames[Number(phoneTail) % holderNames.length];

        pendingBankKyc = {
          bank,
          holderName: pickedName,
          accountNo: `5010 0482 7719 ${phoneTail}`,
          last4: phoneTail,
          ifsc: bank.ifsc,
          bankBranchLocation: bank.branch,
          frequentGpsLocation: `${gpsInfo.city} (${gpsInfo.source})`
        };

        document.getElementById('onboard-kyc-summary').innerHTML = buildKycRowsHtml({
          holderName: pendingBankKyc.holderName,
          bankName: bank.name,
          accountNo: pendingBankKyc.accountNo,
          ifsc: pendingBankKyc.ifsc,
          bankBranchLocation: pendingBankKyc.bankBranchLocation,
          frequentGpsLocation: pendingBankKyc.frequentGpsLocation
        });
        document.getElementById('onboard-bank-loading').classList.add('hidden');
        document.getElementById('onboard-bank-kyc').classList.remove('hidden');
        const termsCheckbox = document.getElementById('onboard-terms-checkbox');
        termsCheckbox.checked = false;
        document.getElementById('btn-onboard-agree-link').disabled = true;
      });
    }

    const agreeLinkBtn = document.getElementById('btn-onboard-agree-link');
    const termsCheckbox = document.getElementById('onboard-terms-checkbox');
    if (termsCheckbox && agreeLinkBtn) {
      termsCheckbox.addEventListener('change', () => { agreeLinkBtn.disabled = !termsCheckbox.checked; });
    }
    if (agreeLinkBtn) {
      agreeLinkBtn.addEventListener('click', () => {
        if (!pendingBankKyc) return;
        if (!termsCheckbox || !termsCheckbox.checked) {
          showToast('Please accept the Terms and Conditions to link your bank');
          return;
        }

        const cleanHandle = pendingBankKyc.holderName.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '') || 'suraksha.user';
        state.user.name = pendingBankKyc.holderName;
        state.user.email = `${cleanHandle}@gmail.com`;
        state.user.upiId = `${cleanHandle}@${pendingBankKyc.bank.short.toLowerCase()}upi`;
        state.user.accountNo = pendingBankKyc.accountNo;
        state.user.ifsc = pendingBankKyc.ifsc;
        state.user.bankBranch = pendingBankKyc.bankBranchLocation;
        state.user.frequentGps = pendingBankKyc.frequentGpsLocation;
        state.user.termsAccepted = termsCheckbox.checked;

        if (!state.banks.some((b) => b.name === pendingBankKyc.bank.name)) {
          state.banks.push({
            ...pendingBankKyc.bank,
            last4: pendingBankKyc.last4,
            accountNo: pendingBankKyc.accountNo,
            pin: '1234'
          });
        }

        state.loggedIn = true;
        saveState();
        syncAuthScreen();
        renderAllTabs();
        switchTab('home');
        showToast(`${pendingBankKyc.bank.short} linked successfully`);
      });
    }

    const chatKycBtn = document.getElementById('btn-chat-kyc-info');
    if (chatKycBtn) {
      chatKycBtn.addEventListener('click', () => {
        const contact = getContactById(activeChatContactId);
        if (!contact) return;
        const kyc = getReceiverServerDetails({
          recipientName: contact.fullName,
          recipientUpi: contact.upi,
          isSaved: true
        });
        openSheet(`
          <h3 class="sheet-title">Receiver Bank &amp; GPS Verification</h3>
          <p class="sheet-sub">Server-synced details to help detect fraud</p>
          <div class="kyc-server-card">${buildKycRowsHtml(kyc)}</div>
          <span class="${kyc.locationMismatch ? 'kyc-mismatch-badge' : 'kyc-match-badge'}">
            ${kyc.locationMismatch ? `⚠ Location Mismatch Detected` : `✓ Bank Branch &amp; Frequent GPS Match`}
          </span>
          <button type="button" class="btn-gpay-primary full-width mt-16" onclick="document.getElementById('sheet-backdrop').click()">Close</button>
        `);
      });
    }

    // Sticky search bar & cycling placeholder
    const homeScroll = document.getElementById('home-scroll');
    const topbar = document.getElementById('home-topbar');
    homeScroll.addEventListener('scroll', () => {
      topbar.classList.toggle('scrolled', homeScroll.scrollTop > 12);
    });

    const placeholders = ['Pay friends and merchants', 'Pay anyone on UPI'];
    setInterval(() => {
      searchPlaceholderIdx = (searchPlaceholderIdx + 1) % placeholders.length;
      const el = document.getElementById('home-search-placeholder');
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = placeholders[searchPlaceholderIdx];
        el.style.opacity = '1';
      }, 180);
    }, 3200);

    // Bottom Navigation
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Home top buttons & Sidebar Drawer
    document.getElementById('btn-open-global-search').addEventListener('click', () => openAction('pay-anyone'));
    document.getElementById('btn-home-menu').addEventListener('click', openSidebar);
    document.getElementById('btn-close-sidebar').addEventListener('click', closeSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'sidebar-backdrop') closeSidebar();
    });
    document.querySelectorAll('[data-sidebar-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.sidebarNav;
        closeSidebar();
        openAction(target);
      });
    });
    document.getElementById('btn-home-avatar').addEventListener('click', () => switchTab('you'));
    document.getElementById('btn-home-alerts').addEventListener('click', openAlertsSheet);
    document.getElementById('btn-hero-add-bank').addEventListener('click', () => openAction('add-bank-or-balance'));

    document.getElementById('coachmark-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'coachmark-overlay') {
        document.getElementById('coachmark-overlay').classList.add('hidden');
      }
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        openAction(actionBtn.dataset.action);
        return;
      }

      const billerBtn = e.target.closest('[data-biller]');
      if (billerBtn) {
        openBillerCategory(billerBtn.dataset.biller);
        return;
      }

      const contactBtn = e.target.closest('[data-open-contact]');
      if (contactBtn) {
        openContactChat(contactBtn.dataset.openContact);
        return;
      }

      const reportBtn = e.target.closest('[data-report-txn]');
      if (reportBtn) {
        openDisputeSheet(reportBtn.dataset.reportTxn);
        return;
      }

      const txnBtn = e.target.closest('[data-open-txn]');
      if (txnBtn) {
        openTransactionReceiptSheet(txnBtn.dataset.openTxn);
        return;
      }

      if (e.target.closest('#btn-toggle-more-people')) {
        peopleExpanded = !peopleExpanded;
        renderHomeTab();
        return;
      }

      if (e.target.closest('[data-close-subscreen]')) {
        closeTopSubscreen();
        return;
      }

      const bankPick = e.target.closest('[data-pick-bank]');
      if (bankPick) {
        linkBankAccount(bankPick.dataset.pickBank);
        return;
      }

      if (e.target.closest('#btn-empty-add-bank')) {
        openAddBankSheet();
        return;
      }

      const revealBtn = e.target.closest('[data-reveal-bank]');
      if (revealBtn) {
        const idx = Number(revealBtn.dataset.revealBank);
        const bank = state.banks[idx];
        if (!bank) return;
        openUpiPinSheet(bank, () => {
          closeSheet();
          bank._revealed = true;
          renderCheckBalance();
        });
        return;
      }

      const opBtn = e.target.closest('[data-pick-operator]');
      if (opBtn) {
        openRechargePlansSheet(opBtn.dataset.pickOperator);
        return;
      }

      const payBillBtn = e.target.closest('[data-pay-bill]');
      if (payBillBtn) {
        closeSheet();
        openPaymentConfirmSheet({
          recipientName: payBillBtn.dataset.payBill,
          recipientUpi: 'recharge@bharatbill',
          presetAmount: Number(payBillBtn.dataset.billAmt)
        });
        return;
      }

      const billerPay = e.target.closest('[data-open-biller-pay]');
      if (billerPay) {
        openBillerPaySheet(billerPay.dataset.openBillerPay);
        return;
      }

      const langPick = e.target.closest('[data-pick-lang]');
      if (langPick) {
        state.user.language = langPick.dataset.pickLang.split(' ')[0];
        saveState();
        closeSheet();
        closeSidebar();
        renderAllTabs();
        showToast(`Language set to ${state.user.language}`);
        return;
      }

      const toastBtn = e.target.closest('[data-toast-msg]');
      if (toastBtn) {
        closeSheet();
        showToast(toastBtn.dataset.toastMsg);
        return;
      }

      if (e.target.closest('[data-menu]')) {
        showToast('Help & feedback • Terms • Privacy');
      }
    });

    // Backdrop close
    document.getElementById('sheet-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'sheet-backdrop') closeSheet();
    });

    // Scanner actions
    document.getElementById('btn-enable-camera').addEventListener('click', () => {
      startQrCamera();
    });
    document.getElementById('btn-scanner-flash').addEventListener('click', async () => {
      flashEnabled = !flashEnabled;
      document.getElementById('scanner-camera-bg').classList.toggle('flash-on', flashEnabled);
      if (cameraStream) {
        const track = cameraStream.getVideoTracks()[0];
        if (track && track.applyConstraints) {
          try {
            await track.applyConstraints({ advanced: [{ torch: flashEnabled }] });
          } catch (e) {}
        }
      }
      showToast(flashEnabled ? 'Flashlight on' : 'Flashlight off');
    });
    document.getElementById('btn-upload-qr').addEventListener('click', () => {
      document.getElementById('qr-file-input').click();
    });
    document.getElementById('qr-file-input').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        closeTopSubscreen();
        openPaymentConfirmSheet({
          recipientName: 'Scanned QR Merchant',
          recipientUpi: 'merchant.qr@okicici',
          presetAmount: 150
        });
      }
    });
    // Pay anyone search
    document.getElementById('input-pay-anyone').addEventListener('input', (e) => {
      renderPayAnyone(e.target.value);
    });
    // Bank transfer form
    document.getElementById('btn-search-ifsc').addEventListener('click', () => {
      document.getElementById('bt-ifsc').value = 'SBIN0001234';
      showToast('IFSC auto-filled: State Bank of India');
    });
    document.getElementById('bank-transfer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const acc = document.getElementById('bt-account').value.trim();
      const reacc = document.getElementById('bt-reaccount').value.trim();
      const ifsc = document.getElementById('bt-ifsc').value.trim().toUpperCase();
      const name = document.getElementById('bt-name').value.trim();
      const err = document.getElementById('bt-error');

      if (acc.length < 6 || acc !== reacc) {
        err.textContent = 'Account numbers must match (minimum 6 digits)';
        err.classList.remove('hidden');
        return;
      }
      err.classList.add('hidden');
      state.bankTransfers.unshift({ name, ifsc, last4: acc.slice(-4) });
      saveState();
      openPaymentConfirmSheet({
        recipientName: name,
        recipientUpi: `A/C •••• ${acc.slice(-4)} (${ifsc})`
      });
    });

    // Mobile recharge self tap
    document.getElementById('btn-recharge-self').addEventListener('click', () => {
      document.getElementById('recharge-phone-input').value = state.user.phone;
      openRechargePlansSheet('Jio Prepaid');
    });
    document.getElementById('btn-recharge-contacts').addEventListener('click', () => {
      document.getElementById('recharge-phone-input').value = '9876543210';
      showToast('Picked contact: Chitt Hirpara');
    });

    // Transactions search & filter chips
    document.getElementById('input-search-txns').addEventListener('input', (e) => {
      txnFilter.query = e.target.value;
      renderTransactionsList();
    });
    document.querySelectorAll('#txn-filter-bar .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const f = chip.dataset.filter;
        if (f === 'status') {
          txnFilter.status = txnFilter.status === 'All' ? 'Disputed' : 'All';
          chip.classList.toggle('active', txnFilter.status !== 'All');
          chip.textContent = txnFilter.status === 'All' ? 'Status ▾' : 'Disputed ×';
          renderTransactionsList();
        } else {
          showToast(`Showing all transactions (${f} filter)`);
        }
      });
    });

    // Chat Pay & Send Message
    document.getElementById('btn-chat-pay').addEventListener('click', () => {
      const contact = getContactById(activeChatContactId);
      if (!contact) return;
      openPaymentConfirmSheet({
        recipientName: contact.fullName,
        recipientUpi: contact.upi,
        contactId: contact.id
      });
    });
    document.getElementById('btn-chat-send').addEventListener('click', () => {
      const inp = document.getElementById('chat-msg-input');
      const text = inp.value.trim();
      if (!text || !activeChatContactId) return;
      if (!state.chatMessages[activeChatContactId]) state.chatMessages[activeChatContactId] = [];
      state.chatMessages[activeChatContactId].push({ text, ts: Date.now() });
      saveState();
      inp.value = '';
      renderChatThread();
    });
    document.getElementById('chat-msg-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') document.getElementById('btn-chat-send').click();
    });

    // Manage Bills search & "Add a payment" (matches 00:42-00:43)
    document.getElementById('input-search-billers').addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      document.querySelectorAll('.biller-cat-card').forEach((card) => {
        card.style.display = !val || card.innerText.toLowerCase().includes(val) ? '' : 'none';
      });
    });
    document.getElementById('btn-add-payment-biller').addEventListener('click', () => {
      openSheet(`
        <h3 class="sheet-title">Add a payment</h3>
        <p class="sheet-sub">Search by nickname or select category</p>
        <div class="gpay-field" style="margin-bottom:12px;">
          <input type="text" id="biller-nickname-search" placeholder="Search by nickname" />
        </div>
        <button type="button" class="sheet-option-btn" id="pick-add-mobile"><span>Mobile recharge</span><span>›</span></button>
        <button type="button" class="sheet-option-btn" id="pick-add-elec"><span>Electricity</span><span>›</span></button>
        <button type="button" class="sheet-option-btn" id="pick-add-dth"><span>DTH / Cable TV</span><span>›</span></button>
      `);
      document.getElementById('pick-add-mobile').onclick = () => {
        closeSheet();
        openAction('mobile-recharge');
      };
      document.getElementById('pick-add-elec').onclick = () => {
        closeSheet();
        openBillerCategory('electricity');
      };
      document.getElementById('pick-add-dth').onclick = () => {
        closeSheet();
        openBillerCategory('dth');
      };
    });
    document.getElementById('btn-bills-view-all').addEventListener('click', () => showToast('All 9 bill categories shown'));
    document.querySelector('[data-biller-direct="JioHotstar"]').addEventListener('click', () => {
      openPaymentConfirmSheet({
        recipientName: 'JioHotstar Subscription',
        recipientUpi: 'jiohotstar@okicici',
        presetAmount: 299
      });
    });

    // Supplier search
    document.getElementById('input-search-supplier').addEventListener('input', (e) => {
      renderBillerList(activeBillerCategory, e.target.value);
    });

    // Google Play Recharge
    document.querySelectorAll('[data-gplay-amt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gplay-amt]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('gplay-amt-input').value = btn.dataset.gplayAmt;
      });
    });
    document.getElementById('btn-gplay-pay').addEventListener('click', () => {
      const amt = Number(document.getElementById('gplay-amt-input').value);
      if (!amt || amt < 10 || amt > 5000) {
        showToast('Enter amount between ₹10 and ₹5,000');
        return;
      }
      openPaymentConfirmSheet({
        recipientName: 'Google Play Recharge Code',
        recipientUpi: 'googleplay@okaxis',
        presetAmount: amt
      });
    });
    document.getElementById('btn-gplay-edit-acct').addEventListener('click', () => {
      openSheet(`
        <h3 class="sheet-title">Edit Google account email</h3>
        <div class="gpay-form mt-16">
          <div class="gpay-field"><label>Email</label><input type="email" id="edit-gplay-email" value="${state.user.email}" /></div>
          <button type="button" class="btn-gpay-primary full-width" id="btn-save-gplay-email">Save</button>
        </div>
      `);
      document.getElementById('btn-save-gplay-email').onclick = () => {
        const val = document.getElementById('edit-gplay-email').value.trim();
        if (val) {
          state.user.email = val;
          saveState();
          document.getElementById('gplay-email-display').textContent = val;
          document.getElementById('gplay-email-sub').textContent = val;
        }
        closeSheet();
      };
    });
    document.getElementById('btn-gplay-add-acct').addEventListener('click', () =>
      document.getElementById('btn-gplay-edit-acct').click()
    );
    document.getElementById('btn-gplay-help').addEventListener('click', () =>
      showToast('Recharge codes are delivered instantly to your email')
    );

    // CIBIL check
    document.getElementById('btn-check-cibil-now').addEventListener('click', () => {
      state.cibilChecked = true;
      state.rewardsTotal += 10;
      saveState();
      renderCibilView();
      renderAllTabs();
      showToast('CIBIL score fetched! Earned ₹10 cashback');
    });

    // Personal Loan
    document.getElementById('btn-loan-apply').addEventListener('click', () => {
      openSheet(`
        <h3 class="sheet-title">Personal loan estimator</h3>
        <p class="sheet-sub">Interest starting at 9.99% p.a.</p>
        <div class="gpay-form">
          <div class="gpay-field"><label>Loan amount (₹30,000 - ₹40,00,000)</label><input type="number" id="loan-amt-calc" value="100000" min="30000" max="4000000" /></div>
          <div id="loan-emi-out" style="background:#1c1b20;border:1px solid rgba(212,180,117,0.24);padding:12px;border-radius:12px;font-size:14px;color:#f5efe0;">Estimated EMI (24 months): <strong>₹4,614/mo</strong></div>
          <button type="button" class="btn-gpay-primary full-width" id="btn-submit-loan-req">Check instant offers</button>
        </div>
      `);
      document.getElementById('loan-amt-calc').oninput = (e) => {
        const p = Number(e.target.value) || 0;
        const emi = Math.round((p * 1.11) / 24);
        document.getElementById('loan-emi-out').innerHTML = `Estimated EMI (24 months): <strong>${formatINR(emi)}/mo</strong>`;
      };
      document.getElementById('btn-submit-loan-req').onclick = () => {
        closeSheet();
        showToast('Eligibility check submitted to partner lenders');
      };
    });

    // Flex Credit Card
    document.getElementById('btn-join-waitlist').addEventListener('click', () => {
      state.flexWaitlistJoined = !state.flexWaitlistJoined;
      saveState();
      updateFlexWaitlistBtn();
      showToast(state.flexWaitlistJoined ? 'You are on the Flex waitlist!' : 'Removed from waitlist');
    });
    document.getElementById('btn-flex-details').addEventListener('click', () =>
      showToast('Earn 1 star per ₹100 spent • Redeem as instant UPI cashback')
    );
    document.getElementById('btn-flex-welcome').addEventListener('click', () =>
      showToast('Activate Flex card & make 3 payments to unlock ₹2,500 rewards')
    );

    // Rewards / Referrals
    document.getElementById('btn-voucher-tshirt').addEventListener('click', () => showToast('This reward voucher has expired'));
    document.getElementById('btn-refer-now').addEventListener('click', () => showToast('Suraksha Pay referral link copied'));
    document.getElementById('btn-invite-new').addEventListener('click', () => showToast('Invite link copied — Earn ₹121 on friend’s 1st payment'));
    document.getElementById('btn-welcome-back').addEventListener('click', () => showToast('Earn ₹21 when inactive friends pay via Suraksha Pay'));
    document.getElementById('btn-refer-rules').addEventListener('click', () => showToast('Max 100 referral rewards per financial year'));
    document.getElementById('btn-refer-faq').addEventListener('click', () => showToast('Rewards arrive within 7 days of qualifying UPI payment'));

    // Your QR share / download
    document.getElementById('btn-share-qr').addEventListener('click', () => showToast(`Shared QR for ${state.user.upiId}`));
    document.getElementById('btn-download-qr').addEventListener('click', () => showToast('QR code saved to device'));

    // You tab Payment Methods header
    document.getElementById('btn-you-payment-methods').addEventListener('click', () => openAction('add-bank-or-balance'));

    // Settings rows
    document.querySelectorAll('.settings-row').forEach((row) => {
      row.addEventListener('click', () => {
        const key = row.dataset.setting;
        if (key === 'your-info') {
          openSheet(`
            <h3 class="sheet-title">Your info</h3>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:14px;margin-top:8px;">
              <div><small style="color:#9c9587;">Name</small><div>${state.user.name}</div></div>
              <div><small style="color:#9c9587;">Mobile number</small><div>+91 ${state.user.phone}</div></div>
              <div><small style="color:#9c9587;">Email</small><div>${state.user.email}</div></div>
              <div><small style="color:#9c9587;">UPI ID</small><div>${state.user.upiId}</div></div>
              <div><small style="color:#9c9587;">Linked A/C &amp; IFSC</small><div>${state.user.accountNo || 'Not linked'} ${state.user.ifsc ? '• ' + state.user.ifsc : ''}</div></div>
              <div><small style="color:#9c9587;">Bank Branch</small><div>${state.user.bankBranch || 'Ahmedabad, Gujarat'}</div></div>
              <div><small style="color:#9c9587;">Frequent GPS (Server Synced)</small><div style="color:#6dd58c;">${state.user.frequentGps || 'Ahmedabad, Gujarat'}</div></div>
            </div>
            <button type="button" class="btn-gpay-primary full-width mt-16" onclick="document.getElementById('sheet-backdrop').click()">Close</button>
          `);
        } else if (key === 'notifications') {
          showToast('Payment alerts & offer emails enabled');
        } else if (key === 'privacy') {
          showToast('Screen lock & UPI data privacy active');
        } else if (key === 'about') {
          showToast('Suraksha Pay');
        } else if (key === 'help') {
          openHelpSheet();
        } else if (key === 'lock-app') {
          state.appLocked = !state.appLocked;
          saveState();
          showToast(state.appLocked ? 'App lock enabled (Screen lock / PIN)' : 'App lock turned off');
        } else if (key === 'sign-out') {
          openSheet(`
            <h3 class="sheet-title">Sign out or reset app?</h3>
            <p class="sheet-sub">This restores balances, banks, and transactions to their initial state.</p>
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn-gpay-outline" style="flex:1;" onclick="document.getElementById('sheet-backdrop').click()">Cancel</button>
              <button type="button" class="btn-gpay-primary" style="flex:1;" id="btn-confirm-reset">Reset app</button>
            </div>
          `);
          document.getElementById('btn-confirm-reset').onclick = () => {
            localStorage.removeItem(STORAGE_KEY);
            state = createDefaultState();
            peopleExpanded = false;
            onboardingStep = 'intro';
            pendingBankKyc = null;
            const otpPanelEl = document.getElementById('onboard-otp-panel');
            if (otpPanelEl) otpPanelEl.classList.add('hidden');
            const sOtp = document.getElementById('btn-onboard-send-otp');
            const vOtp = document.getElementById('btn-onboard-verify-otp');
            if (sOtp) sOtp.classList.remove('hidden');
            if (vOtp) vOtp.classList.add('hidden');
            closeSheet();
            switchTab('home');
            syncAuthScreen();
            renderAllTabs();
            showToast('Signed out & app reset');
          };
        }
      });
    });
  }

  function startOtpResendTimer(phone) {
    const resend = document.getElementById('btn-onboard-resend-otp');
    const countdown = document.getElementById('otp-resend-countdown');
    if (!resend || !countdown) return;
    clearInterval(otpResendTimer);
    resend.disabled = true;
    resend.classList.remove('hidden');
    let seconds = 30;
    countdown.textContent = `${seconds}s`;
    otpResendTimer = setInterval(() => {
      seconds -= 1;
      countdown.textContent = `${seconds}s`;
      if (seconds <= 0) {
        clearInterval(otpResendTimer);
        resend.disabled = false;
        countdown.textContent = '';
        resend.textContent = 'Resend OTP';
      }
    }, 1000);
    resend.onclick = () => {
      if (resend.disabled) return;
      document.getElementById('onboard-otp-sent-msg').textContent = `OTP sent to +91 ${phone}`;
      document.getElementById('onboard-otp-input').value = '';
      resend.textContent = 'Resend OTP ';
      startOtpResendTimer(phone);
      showToast('OTP sent to +91 ' + phone);
    };
  }

  // Boot
  syncAuthScreen();
  renderAllTabs();
  initEvents();
})();
