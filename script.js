/**
 * SurakshaPay — Complete Vanilla ES6 Application Logic
 * Prototype for first-time UPI users and elderly citizens in India.
 * Note: All balances, payments, QR scans, family approvals, and dispute
 * reports are locally simulated in the browser using localStorage.
 */

'use strict';

// ============================================================================
// 1. MOCK DATA (Contacts, Flagged Fraud Accounts, Initial Transactions)
// ============================================================================
const STORAGE_KEY = 'surakshapay_state_v1';

const MOCK_CONTACTS = [
  {
    id: 'c1',
    name: 'Priya Sharma',
    upiId: 'priya.sharma@okhdfcbank',
    bank: 'HDFC Bank',
    initials: 'PS',
    tone: 'avatar-navy',
    relation: 'Daughter',
    isKnown: true,
    isVerifiedMerchant: false,
    isSuspicious: false
  },
  {
    id: 'c2',
    name: 'Dr. Rajesh Mehta',
    upiId: 'rajesh.mehta@okicici',
    bank: 'ICICI Bank',
    initials: 'RM',
    tone: 'avatar-emerald',
    relation: 'Family Doctor',
    isKnown: true,
    isVerifiedMerchant: false,
    isSuspicious: false
  },
  {
    id: 'c3',
    name: 'Annapurna Kirana Store',
    upiId: 'annapurna.kirana@okaxis',
    bank: 'Axis Bank',
    initials: 'AK',
    tone: 'avatar-indigo',
    relation: 'Verified Local Shop',
    isKnown: true,
    isVerifiedMerchant: true,
    isSuspicious: false
  },
  {
    id: 'c4',
    name: 'Sunita Devi',
    upiId: 'sunita.devi@oksbi',
    bank: 'State Bank of India',
    initials: 'SD',
    tone: 'avatar-navy',
    relation: 'Sister',
    isKnown: true,
    isVerifiedMerchant: false,
    isSuspicious: false
  },
  {
    id: 'c5',
    name: 'MedPlus Pharmacy',
    upiId: 'medplus.health@okhdfcbank',
    bank: 'HDFC Bank',
    initials: 'MP',
    tone: 'avatar-emerald',
    relation: 'Verified Pharmacy',
    isKnown: true,
    isVerifiedMerchant: true,
    isSuspicious: false
  }
];

// Mock database of accounts reported/flagged for scam patterns
const SUSPICIOUS_ACCOUNTS = {
  'kyc.reward@ybl': {
    name: 'KYC Helpdesk (Unverified)',
    bank: 'Unknown Payment Bank',
    reasonKey: 'suspiciousKyc'
  },
  'lucky.bonus@ybl': {
    name: 'Prize Claim Desk',
    bank: 'Unverified Wallet',
    reasonKey: 'suspiciousPrize'
  },
  'lottery.prize@paytm': {
    name: 'Mega Lottery Claims',
    bank: 'Unverified Wallet',
    reasonKey: 'suspiciousPrize'
  },
  'bank.verify01@axl': {
    name: 'Account Verification Support',
    bank: 'Unknown Bank',
    reasonKey: 'suspiciousKyc'
  }
};

const SUSPICIOUS_KEYWORDS = [
  'receive cashback',
  'cashback',
  'verification fee',
  'verify',
  'lottery',
  'prize',
  'reward',
  'claim',
  'kyc',
  'refund',
  'receive money',
  'pin',
  'otp',
  'कैशबैक',
  'लॉटरी',
  'इनाम',
  'केवाईसी'
];

const LARGE_AMOUNT_THRESHOLD = 10000;

function createDefaultTransactions() {
  return [
    {
      id: 'TXN-884210',
      recipientName: 'Annapurna Kirana Store',
      upiId: 'annapurna.kirana@okaxis',
      bank: 'Axis Bank',
      initials: 'AK',
      tone: 'avatar-indigo',
      amount: 640,
      purpose: 'Groceries & Daily Needs',
      status: 'success',
      dateLabel: '02 Dec 2026, 11:20 AM',
      safetyNote: 'Verified merchant • Safe payment',
      report: null
    },
    {
      id: 'TXN-883905',
      recipientName: 'Dr. Rajesh Mehta',
      upiId: 'rajesh.mehta@okicici',
      bank: 'ICICI Bank',
      initials: 'RM',
      tone: 'avatar-emerald',
      amount: 1200,
      purpose: 'Health Checkup Consultation',
      status: 'success',
      dateLabel: '30 Nov 2026, 05:45 PM',
      safetyNote: 'Trusted contact • Verified name',
      report: null
    },
    {
      id: 'TXN-883112',
      recipientName: 'Rohan Electronics',
      upiId: 'rohan.elec@ybl',
      bank: 'Yes Bank',
      initials: 'RE',
      tone: 'avatar-amber',
      amount: 6500,
      purpose: 'Heater Repair & Parts',
      status: 'pending',
      dateLabel: '28 Nov 2026, 02:15 PM',
      safetyNote: 'Awaiting simulated family approval',
      approvalRequested: true,
      report: null
    },
    {
      id: 'TXN-882401',
      recipientName: 'KYC Helpdesk (Unverified)',
      upiId: 'kyc.reward@ybl',
      bank: 'Unknown Payment Bank',
      initials: 'KH',
      tone: 'avatar-red',
      amount: 1999,
      purpose: 'Verification fee for cashback',
      status: 'failed',
      dateLabel: '25 Nov 2026, 04:10 PM',
      safetyNote: 'Blocked by SurakshaPay Scam Alert',
      report: null
    }
  ];
}

function getDefaultState() {
  return {
    onboarded: false,
    language: 'en',
    largeText: false,
    balance: 42850,
    hideBalance: false,
    familyGuard: {
      name: 'Priya Sharma',
      relation: 'Daughter',
      phone: '+91 98765 43210',
      threshold: 5000,
      approveUnusual: true
    },
    transactions: createDefaultTransactions()
  };
}

// ============================================================================
// 2. TRANSLATION DICTIONARY (ENGLISH & SIMPLE ELDERLY-FRIENDLY HINDI)
// ============================================================================
const I18N = {
  en: {
    prototypeBadge: 'SurakshaPay • Secure UPI Payments',
    welcomeTagline: 'Your money. Your safety.',
    chooseLanguage: 'Choose Your Language / अपनी भाषा चुनें',
    howItProtects: 'How SurakshaPay protects you',
    prot1Title: 'See real name before paying',
    prot1Desc: "Always verify the recipient's bank name and UPI ID clearly.",
    prot2Title: 'Instant scam warnings',
    prot2Desc: 'Alerts you before paying unknown IDs or fake cashback requests.',
    prot3Title: 'Trusted family approval',
    prot3Desc: "Get a family member's check on large or unusual payments.",
    continueBtn: 'Continue',
    simDisclaimerShort: 'Demo prototype: No real bank account or UPI PIN is used.',
    simChip: 'SIMULATED',
    welcomeBack: 'Safe Payments Mode',
    greetingNamaste: 'Namaste, Abhishek',
    shieldActive: 'Protected',
    availableBalance: 'Available Balance (Simulated)',
    sendMoney: 'Send Money',
    scanQR: 'Scan QR',
    requestMoney: 'Request Money',
    safetyCardTitle: 'Suraksha Safety Shield: Active',
    safetyCardDesc: 'Scam detection, name verification, and high-value checks are protecting your payments.',
    goldenRule: 'Golden Rule: You never enter a PIN or pay money to receive money.',
    trustedFamilyTitle: 'Trusted Family Guard',
    manageBtn: 'Manage',
    recentContacts: 'Trusted Contacts',
    sendNewBtn: 'Pay New ID',
    recentTransactions: 'Recent Transactions',
    viewAll: 'View All',
    navHome: 'Home',
    navHistory: 'History',
    navProfile: 'Profile',
    backBtn: 'Back',
    cancelBtn: 'Cancel',
    sendMoneyTitle: 'Send Money',
    step1Heading: 'Who are you paying?',
    step1Subtext: 'Select a saved contact or type a UPI ID carefully.',
    enterUpiLabel: 'Enter UPI ID',
    verifyBtn: 'Verify',
    quickDemoTests: 'Quick test scenarios:',
    chipUnknown: 'Unknown UPI',
    chipSuspicious: 'Suspicious ID',
    chipCollect: 'Collect Request',
    savedContacts: 'Saved & Verified Contacts',
    step2Heading: 'Verify Recipient Details',
    step2Subtext: 'Confirm this is the exact person you want to pay.',
    confirmRecipientBtn: 'Yes, This Is Correct — Continue',
    changeRecipientBtn: 'Choose Someone Else',
    enterAmountLabel: 'Enter Amount (₹)',
    paymentPurposeLabel: 'Payment Purpose',
    purposeGroceries: 'Groceries',
    purposeMedical: 'Medicine',
    purposeFamily: 'Family',
    purposeBill: 'Bill',
    reviewPaymentBtn: 'Review Payment',
    step4Heading: 'Review Before Paying',
    step4Subtext: 'Check every detail carefully. Never rush a payment.',
    noPinNotice: 'Prototype notice: No UPI PIN is collected and no real bank transfer occurs.',
    confirmPaymentBtn: 'Confirm Simulated Payment',
    scanQRTitle: 'Safe QR Scanner',
    qrRuleBanner: 'Scanning a QR code to send money will not earn you money.',
    qrCameraNote: 'Simulated QR scanner — camera is not accessed',
    qrPermissionText: 'Camera permission explanation: SurakshaPay only uses your camera while scanning a merchant QR and checks the recipient before you pay.',
    simQrSafeBtn: 'Simulate Scan: Verified Kirana Store',
    simQrUnknownBtn: 'Simulate Scan: Unknown Person QR',
    requestMoneyTitle: 'Request Money',
    safeToReceiveBadge: 'Receiving Money Is Always Safe',
    yourUpiTitle: 'Your Verified UPI ID',
    copyBtn: 'Copy',
    receiveExplanation: 'To receive money from someone, simply share your UPI ID above. You NEVER need to approve a payment request or enter a PIN to receive money.',
    scamAlertDemoTag: 'Hackathon Scam Simulation',
    fakeCollectTitle: 'Incoming Collect Request Example',
    fakeCollectDesc: 'Fraudsters often send a "Collect Request" pretending you won a prize or cashback. Test how SurakshaPay protects you:',
    testCollectBtn: 'Test Clicking This Collect Request',
    familyApprovalTitle: 'Family Approval',
    historyTitle: 'Transaction History',
    searchPlaceholder: 'Search by name, UPI ID, or purpose',
    filterAll: 'All',
    filterSuccess: 'Successful',
    filterPending: 'Pending',
    filterFailed: 'Failed',
    txnDetailsTitle: 'Transaction Details',
    reportTitle: 'Report / Dispute',
    profileTitle: 'Profile & Safety',
    simAccountTag: 'Simulated Demo Account',
    accessibilityHeading: 'Language & Readability',
    languageLabel: 'App Language',
    languageDesc: 'Switch between English and Hindi',
    largeTextLabel: 'Large Text Mode',
    largeTextDesc: 'Bigger, easier-to-read text and buttons',
    familySettingsHeading: 'Trusted Family Guard',
    editBtn: 'Edit',
    demoControlsHeading: 'Demo Controls',
    viewWelcomeBtn: 'View Welcome Screen Again',
    resetDemoBtn: 'Reset Demo Data',
    prototypeFullDisclaimer: 'Disclaimer: SurakshaPay is a hackathon prototype. No real bank accounts, UPI PINs, SMS alerts, or real payments are processed.',
    scamModalHeadline: 'STOP! You are sending money to an unknown person.',
    scamRuleHighlight: 'You never need to send money to receive money.',
    cancelPaymentBtn: 'Cancel Payment',
    continueAnywayBtn: 'I Understand, Continue',
    familyModalTitle: 'Trusted Family Member',
    familyNameLabel: 'Family Member Name',
    familyRelationLabel: 'Relationship',
    familyPhoneLabel: 'Phone Number',
    familyThresholdLabel: 'Require Approval Above (₹)',
    approveUnusualLabel: 'Approve Unusual Payments',
    approveUnusualDesc: 'Ask family member if a payment triggers a scam alert',
    familyModalSimNote: 'Simulated setting: No real SMS or bank alert is sent.',
    saveFamilyBtn: 'Save Family Guard',

    // Dynamic strings
    switchLangBtnText: 'हिन्दी',
    statusSuccess: 'Success',
    statusPending: 'Pending',
    statusFailed: 'Failed',
    reportDisputeBtn: 'Report / Dispute',
    reportedBadge: 'Dispute Reported',
    verifiedMatchBanner: 'Verified: Recipient name matches saved bank details.',
    unknownRecipientBanner: 'Caution: First-time or unknown recipient. Verify carefully.',
    suspiciousRecipientBanner: 'High Risk: This UPI ID matches known scam/fraud reports!',
    invalidUpiError: 'Please enter a valid UPI ID (example: name@okicici).',
    invalidAmountError: 'Please enter an amount between ₹1 and your available balance.',
    insufficientBalanceError: 'Amount exceeds your available simulated balance.',
    familyActiveDesc: 'Approvals above',
    familyNotSet: 'No trusted family member added yet.',
    addFamilyNow: 'Add Family Member',
    payingLabel: 'Paying To',
    upiIdLabel: 'UPI ID',
    bankNameLabel: 'Bank Name',
    amountLabel: 'Amount',
    purposeLabel: 'Purpose',
    safetyCheckLabel: 'Safety Check',
    safetyNormalPass: 'Passed • Verified Recipient',
    safetyCautionPass: 'Proceeded after Scam Warning',
    riskDetectedHeader: 'Why SurakshaPay stopped this payment:',
    riskUnknown: 'The recipient is NOT in your saved contacts.',
    riskSuspicious: 'This UPI ID is flagged as suspicious in our fraud list.',
    riskLargeAmount: 'This is an unusually large payment amount (₹10,000 or more).',
    riskCollect: 'This is a Collect Request — approving it sends money OUT of your account.',
    riskKeyword: 'The payment description contains common scam words (like cashback, prize, or verification fee).',
    familyRequiredTitle: 'Family Approval Required',
    familyRequiredDesc: 'To keep your money safe, this payment needs a quick check from your trusted family member.',
    familyReasonThreshold: 'Amount exceeds your family limit of',
    familyReasonUnusual: 'This payment was flagged as unusual or high-risk.',
    familySimNotice: 'Simulated in-app approval only. No real SMS, UPI payment, or bank approval is sent.',
    sendApprovalReqBtn: 'Send Simulated Approval Request',
    pendingApprovalTitle: 'Waiting for Family Approval',
    pendingApprovalDesc: 'A simulated approval alert has been shared with',
    simApproverHeading: 'Hackathon Demo: Simulated Family Member View',
    approveAsBtn: 'Approve as',
    rejectAsBtn: 'Reject as',
    paymentSuccessTitle: 'Simulated Payment Successful!',
    paymentSuccessSub: 'Demo payment completed safely. No real money was transferred.',
    paymentRejectedTitle: 'Payment Stopped by Family Guard',
    paymentRejectedSub: 'Your balance is safe. No money was deducted.',
    doneHomeBtn: 'Back to Home',
    viewHistoryBtn: 'View in History',
    proceedToAmountBtn: 'Proceed to Enter Amount',
    qrVerifiedMerchant: 'Verified Merchant QR',
    qrUnknownWarning: 'Warning: This QR belongs to an unknown recipient!',
    noTxnsFound: 'No matching transactions found.',
    txnRefLabel: 'Reference ID',
    txnDateLabel: 'Date & Time',
    txnStatusLabel: 'Status',
    txnSafetyLabel: 'Safety Summary',
    reportSimBanner: 'Simulated In-App Report: For demonstration only. No real bank or cybercrime complaint is filed.',
    chooseReasonLabel: 'Why are you reporting this transaction?',
    reasonWrongPerson: 'I paid the wrong person',
    reasonFraud: 'I suspect fraud',
    reasonNotReceived: 'Money was deducted but not received',
    reasonUnauthorized: 'I did not authorize this payment',
    reportNoteLabel: 'Extra details (optional)',
    reportNotePlaceholder: 'Briefly describe what happened...',
    submitReportBtn: 'Submit Simulated Report',
    reportSuccessTitle: 'Simulated Report Submitted',
    reportSuccessSub: 'Your in-app complaint has been recorded for demonstration.',
    complaintRefLabel: 'Mock Complaint Reference',
    upiCopiedToast: 'Your simulated UPI ID was copied!',
    familySavedToast: 'Trusted Family Guard updated.',
    demoResetToast: 'Demo data restored to defaults.',
    largeTextOnToast: 'Large Text Mode enabled',
    largeTextOffToast: 'Standard Text Size restored',
    paymentCancelledToast: 'Payment safely cancelled. No money was sent.'
  },

  hi: {
    prototypeBadge: 'सुरक्षापे • सुरक्षित UPI भुगतान',
    welcomeTagline: 'आपका पैसा। आपकी सुरक्षा।',
    chooseLanguage: 'अपनी भाषा चुनें / Choose Your Language',
    howItProtects: 'सुरक्षापे (SurakshaPay) आपको कैसे बचाता है',
    prot1Title: 'पैसे भेजने से पहले असली नाम देखें',
    prot1Desc: 'पेमेंट से पहले सामने वाले का बैंक नाम और UPI ID साफ़ दिखता है।',
    prot2Title: 'तुरंत धोखाधड़ी (स्कैम) चेतावनी',
    prot2Desc: 'अनजान ID या झूठे कैशबैक मांगने पर तुरंत अलर्ट देता है।',
    prot3Title: 'परिवार की भरोसेमंद मंज़ूरी',
    prot3Desc: 'बड़े या संदिग्ध पेमेंट से पहले परिवार के सदस्य की जांच।',
    continueBtn: 'आगे बढ़ें',
    simDisclaimerShort: 'डेमो प्रोटोटाइप: कोई असली बैंक खाता या UPI पिन उपयोग नहीं होता।',
    simChip: 'डेमो',
    welcomeBack: 'सुरक्षित पेमेंट मोड',
    greetingNamaste: 'नमस्ते, अभिषेक',
    shieldActive: 'सुरक्षित',
    availableBalance: 'उपलब्ध बैलेंस (सिमुलेटेड)',
    sendMoney: 'पैसे भेजें',
    scanQR: 'QR स्कैन करें',
    requestMoney: 'पैसे मंगाएं',
    safetyCardTitle: 'सुरक्षा शील्ड: सक्रिय है',
    safetyCardDesc: 'स्कैम जांच, नाम सत्यापन और बड़े पेमेंट की सुरक्षा चालू है।',
    goldenRule: 'सुनहरा नियम: पैसे पाने के लिए कभी पिन डालने या पैसे भेजने की ज़रूरत नहीं होती।',
    trustedFamilyTitle: 'परिवार सुरक्षा (Family Guard)',
    manageBtn: 'बदलें',
    recentContacts: 'भरोसेमंद संपर्क',
    sendNewBtn: 'नया UPI लिखें',
    recentTransactions: 'हाल के लेन-देन',
    viewAll: 'सभी देखें',
    navHome: 'होम',
    navHistory: 'इतिहास',
    navProfile: 'प्रोफ़ाइल',
    backBtn: 'वापस',
    cancelBtn: 'रद्द करें',
    sendMoneyTitle: 'पैसे भेजें',
    step1Heading: 'आप किसे पैसे भेज रहे हैं?',
    step1Subtext: 'नीचे से संपर्क चुनें या ध्यान से UPI ID लिखें।',
    enterUpiLabel: 'UPI ID लिखें',
    verifyBtn: 'जांचें',
    quickDemoTests: 'तुरंत टेस्ट करने के लिए:',
    chipUnknown: 'अनजान UPI',
    chipSuspicious: 'संदिग्ध ID',
    chipCollect: 'कलेक्ट रिक्वेस्ट',
    savedContacts: 'सहेजे गए भरोसेमंद संपर्क',
    step2Heading: 'प्राप्तकर्ता का विवरण जांचें',
    step2Subtext: 'पक्का करें कि आप इसी सही व्यक्ति को पैसे भेज रहे हैं।',
    confirmRecipientBtn: 'हाँ, यह सही है — आगे बढ़ें',
    changeRecipientBtn: 'किसी और को चुनें',
    enterAmountLabel: 'राशि लिखें (₹)',
    paymentPurposeLabel: 'पेमेंट का कारण',
    purposeGroceries: 'किराना',
    purposeMedical: 'दवाई',
    purposeFamily: 'परिवार',
    purposeBill: 'बिल',
    reviewPaymentBtn: 'पेमेंट की समीक्षा करें',
    step4Heading: 'पैसे भेजने से पहले जांचें',
    step4Subtext: 'हर जानकारी ध्यान से पढ़ें। कभी जल्दबाज़ी न करें।',
    noPinNotice: 'डेमो सूचना: यहाँ कोई UPI पिन नहीं मांगा जाता और असली पैसे नहीं कटते।',
    confirmPaymentBtn: 'डेमो पेमेंट की पुष्टि करें',
    scanQRTitle: 'सुरक्षित QR स्कैनर',
    qrRuleBanner: 'पैसे भेजने वाला QR कोड स्कैन करने से आपको पैसे नहीं मिलते।',
    qrCameraNote: 'सिमुलेटेड QR स्कैनर — कैमरा चालू नहीं किया गया है',
    qrPermissionText: 'कैमरा अनुमति जानकारी: असली ऐप में कैमरा केवल QR स्कैन करते समय चलता है और पेमेंट से पहले नाम जांचता है।',
    simQrSafeBtn: 'स्कैन टेस्ट: सत्यापित किराना स्टोर',
    simQrUnknownBtn: 'स्कैन टेस्ट: अनजान व्यक्ति का QR',
    requestMoneyTitle: 'पैसे मंगाएं',
    safeToReceiveBadge: 'पैसे पाना हमेशा सुरक्षित होता है',
    yourUpiTitle: 'आपका सत्यापित UPI ID',
    copyBtn: 'कॉपी करें',
    receiveExplanation: 'किसी से पैसे पाने के लिए बस अपना UPI ID साझा करें। पैसे पाने के लिए कभी किसी रिक्वेस्ट को मंज़ूर करने या पिन डालने की ज़रूरत नहीं होती।',
    scamAlertDemoTag: 'हैकथॉन स्कैम डेमो',
    fakeCollectTitle: 'नकली कलेक्ट रिक्वेस्ट का उदाहरण',
    fakeCollectDesc: 'ठग अक्सर इनाम या कैशबैक के नाम पर "Collect Request" भेजते हैं। देखें सुरक्षापे कैसे बचाता है:',
    testCollectBtn: 'इस कलेक्ट रिक्वेस्ट को टेस्ट करें',
    familyApprovalTitle: 'परिवार की मंज़ूरी',
    historyTitle: 'लेन-देन का इतिहास',
    searchPlaceholder: 'नाम, UPI ID या कारण से खोजें',
    filterAll: 'सभी',
    filterSuccess: 'सफल',
    filterPending: 'बाकी (Pending)',
    filterFailed: 'असफल',
    txnDetailsTitle: 'लेन-देन का विवरण',
    reportTitle: 'शिकायत / रिपोर्ट करें',
    profileTitle: 'प्रोफ़ाइल और सुरक्षा',
    simAccountTag: 'सिमुलेटेड डेमो खाता',
    accessibilityHeading: 'भाषा और पढ़ने में आसानी',
    languageLabel: 'ऐप की भाषा',
    languageDesc: 'अंग्रेज़ी और हिन्दी के बीच बदलें',
    largeTextLabel: 'बड़े अक्षर (Large Text)',
    largeTextDesc: 'पढ़ने में आसान बड़े अक्षर और बटन',
    familySettingsHeading: 'परिवार सुरक्षा सेटिंग्स',
    editBtn: 'बदलें',
    demoControlsHeading: 'डेमो नियंत्रण',
    viewWelcomeBtn: 'स्वागत स्क्रीन फिर से देखें',
    resetDemoBtn: 'डेमो डेटा रीसेट करें',
    prototypeFullDisclaimer: 'अस्वीकरण: सुरक्षापे एक हैकथॉन प्रोटोटाइप है। इसमें कोई असली बैंक खाता, UPI पिन, SMS या असली पेमेंट शामिल नहीं है।',
    scamModalHeadline: 'रुकें! आप किसी अनजान व्यक्ति को पैसे भेज रहे हैं।',
    scamRuleHighlight: 'पैसे पाने के लिए कभी पैसे भेजने की ज़रूरत नहीं होती।',
    cancelPaymentBtn: 'पेमेंट रद्द करें',
    continueAnywayBtn: 'मैं समझ गया, आगे बढ़ें',
    familyModalTitle: 'भरोसेमंद परिवार सदस्य',
    familyNameLabel: 'परिवार के सदस्य का नाम',
    familyRelationLabel: 'रिश्ता',
    familyPhoneLabel: 'फ़ोन नंबर',
    familyThresholdLabel: 'इससे अधिक राशि पर मंज़ूरी लें (₹)',
    approveUnusualLabel: 'असामान्य पेमेंट पर मंज़ूरी',
    approveUnusualDesc: 'स्कैम चेतावनी वाले पेमेंट पर परिवार से पूछें',
    familyModalSimNote: 'सिमुलेटेड सेटिंग: कोई असली SMS या बैंक अलर्ट नहीं भेजा जाता।',
    saveFamilyBtn: 'परिवार सुरक्षा सहेजें',

    // Dynamic strings
    switchLangBtnText: 'English',
    statusSuccess: 'सफल',
    statusPending: 'लंबित (Pending)',
    statusFailed: 'असफल',
    reportDisputeBtn: 'शिकायत / रिपोर्ट',
    reportedBadge: 'रिपोर्ट दर्ज है',
    verifiedMatchBanner: 'सत्यापित: प्राप्तकर्ता का नाम बैंक रिकॉर्ड से मेल खाता है।',
    unknownRecipientBanner: 'सावधान: यह अनजान या नया प्राप्तकर्ता है। ध्यान से जांचें।',
    suspiciousRecipientBanner: 'बड़ा खतरा: यह UPI ID संदिग्ध / धोखाधड़ी सूची में है!',
    invalidUpiError: 'कृपया सही UPI ID लिखें (उदाहरण: name@okicici)।',
    invalidAmountError: 'कृपया ₹1 से अपने बैलेंस के बीच सही राशि लिखें।',
    insufficientBalanceError: 'यह राशि आपके उपलब्ध डेमो बैलेंस से अधिक है।',
    familyActiveDesc: 'इससे ऊपर मंज़ूरी:',
    familyNotSet: 'अभी कोई परिवार सदस्य नहीं जोड़ा गया है।',
    addFamilyNow: 'सदस्य जोड़ें',
    payingLabel: 'प्राप्तकर्ता',
    upiIdLabel: 'UPI ID',
    bankNameLabel: 'बैंक का नाम',
    amountLabel: 'राशि',
    purposeLabel: 'कारण',
    safetyCheckLabel: 'सुरक्षा जांच',
    safetyNormalPass: 'सुरक्षित • सत्यापित प्राप्तकर्ता',
    safetyCautionPass: 'चेतावनी के बाद आगे बढ़े',
    riskDetectedHeader: 'सुरक्षापे ने यह पेमेंट क्यों रोका:',
    riskUnknown: 'यह व्यक्ति आपके सहेजे गए संपर्कों में नहीं है।',
    riskSuspicious: 'यह UPI ID हमारे धोखाधड़ी डेटाबेस में संदिग्ध पाई गई है।',
    riskLargeAmount: 'यह बहुत बड़ी राशि है (₹10,000 या अधिक)।',
    riskCollect: 'यह एक Collect Request है — इसे मानने पर आपके खाते से पैसे कटेंगे।',
    riskKeyword: 'पेमेंट के कारण में ठगी से जुड़े शब्द हैं (जैसे कैशबैक, इनाम या फीस)।',
    familyRequiredTitle: 'परिवार की मंज़ूरी ज़रूरी है',
    familyRequiredDesc: 'आपके पैसों की सुरक्षा के लिए इस पेमेंट पर परिवार के सदस्य की जांच आवश्यक है।',
    familyReasonThreshold: 'राशि आपकी तय सीमा से अधिक है:',
    familyReasonUnusual: 'यह पेमेंट असामान्य या जोखिम भरा पाया गया है।',
    familySimNotice: 'केवल ऐप के अंदर सिमुलेटेड मंज़ूरी। कोई असली SMS या बैंक अप्रूवल नहीं भेजा जाता।',
    sendApprovalReqBtn: 'सिमुलेटेड मंज़ूरी अनुरोध भेजें',
    pendingApprovalTitle: 'परिवार की मंज़ूरी का इंतज़ार',
    pendingApprovalDesc: 'एक डेमो मंज़ूरी सूचना भेजी गई है:',
    simApproverHeading: 'हैकथॉन डेमो: परिवार सदस्य का दृश्य',
    approveAsBtn: 'मंज़ूर करें:',
    rejectAsBtn: 'रोकें (अस्वीकार):',
    paymentSuccessTitle: 'डेमो पेमेंट सफल रहा!',
    paymentSuccessSub: 'सिमुलेटेड पेमेंट सुरक्षित पूरा हुआ। कोई असली पैसा नहीं कटा।',
    paymentRejectedTitle: 'परिवार सुरक्षा द्वारा पेमेंट रोका गया',
    paymentRejectedSub: 'आपका बैलेंस सुरक्षित है। कोई पैसा नहीं कटा।',
    doneHomeBtn: 'होम पर जाएं',
    viewHistoryBtn: 'इतिहास में देखें',
    proceedToAmountBtn: 'राशि भरने के लिए आगे बढ़ें',
    qrVerifiedMerchant: 'सत्यापित दुकानदार QR',
    qrUnknownWarning: 'चेतावनी: यह QR किसी अनजान व्यक्ति का है!',
    noTxnsFound: 'कोई लेन-देन नहीं मिला।',
    txnRefLabel: 'रेफरेंस नंबर',
    txnDateLabel: 'दिनांक और समय',
    txnStatusLabel: 'स्थिति',
    txnSafetyLabel: 'सुरक्षा जानकारी',
    reportSimBanner: 'सिमुलेटेड इन-ऐप रिपोर्ट: केवल प्रदर्शन के लिए। कोई असली बैंक या पुलिस शिकायत दर्ज नहीं होती।',
    chooseReasonLabel: 'आप इस लेन-देन की शिकायत क्यों कर रहे हैं?',
    reasonWrongPerson: 'मैंने गलत व्यक्ति को पैसे भेज दिए',
    reasonFraud: 'मुझे धोखाधड़ी (फ्रॉड) का शक है',
    reasonNotReceived: 'पैसे कट गए लेकिन सामने वाले को नहीं मिले',
    reasonUnauthorized: 'मैंने यह पेमेंट नहीं किया था',
    reportNoteLabel: 'अतिरिक्त जानकारी (वैकल्पिक)',
    reportNotePlaceholder: 'संक्षेप में लिखें कि क्या हुआ...',
    submitReportBtn: 'सिमुलेटेड रिपोर्ट भेजें',
    reportSuccessTitle: 'सिमुलेटेड रिपोर्ट दर्ज हो गई',
    reportSuccessSub: 'आपकी डेमो शिकायत ऐप में सहेज ली गई है।',
    complaintRefLabel: 'डेमो शिकायत नंबर',
    upiCopiedToast: 'आपका डेमो UPI ID कॉपी हो गया!',
    familySavedToast: 'परिवार सुरक्षा सेटिंग सहेजी गई।',
    demoResetToast: 'डेमो डेटा शुरू वाली स्थिति में आ गया।',
    largeTextOnToast: 'बड़े अक्षर (Large Text) चालू किए गए',
    largeTextOffToast: 'सामान्य अक्षर आकार चालू किया गया',
    paymentCancelledToast: 'पेमेंट सुरक्षित रद्द किया गया। कोई पैसा नहीं कटा।'
  }
};

// ============================================================================
// 3. APPLICATION STATE & LOCALSTORAGE HELPERS
// ============================================================================
let state = loadState();

// Ephemeral UI navigation & active payment draft state
const ui = {
  currentView: 'home',
  previousView: 'home',
  sendStep: 1,
  historyFilter: 'all',
  historySearch: '',
  selectedTxnId: null,
  reportTxnId: null,
  pendingFamilyTxnId: null,
  draftPayment: null, // { recipient, amount, purpose, isCollectRequest, risk }
  scamContinueHandler: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
      familyGuard: {
        ...getDefaultState().familyGuard,
        ...(parsed.familyGuard || {})
      },
      transactions: Array.isArray(parsed.transactions) && parsed.transactions.length
        ? parsed.transactions.map((txn) => (
          txn.status === 'pending' && /family approval/i.test(txn.safetyNote || '')
            ? { ...txn, approvalRequested: true }
            : txn
        ))
        : createDefaultTransactions()
    };
  } catch (err) {
    console.warn('Could not read localStorage state, using defaults.', err);
    return getDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist state to localStorage.', err);
  }
}

function t(key) {
  const langTable = I18N[state.language] || I18N.en;
  return langTable[key] || I18N.en[key] || key;
}

function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 2
  });
}

function getInitials(name) {
  const words = (name || 'U').trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function formatCurrentTimestamp() {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const timePart = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
  return `${datePart}, ${timePart}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============================================================================
// 4. DOM REFERENCES & INITIALIZATION
// ============================================================================
const els = {
  screenOnboarding: document.getElementById('screen-onboarding'),
  appShell: document.getElementById('app-shell'),
  appMain: document.getElementById('app-main'),
  bottomNav: document.getElementById('bottom-nav'),
  headerLangLabel: document.getElementById('header-lang-label'),
  btnToggleTextSize: document.getElementById('btn-toggle-textsize'),
  toggleLargeTextCheckbox: document.getElementById('toggle-large-text'),
  toast: document.getElementById('toast'),
  scamModal: document.getElementById('scam-modal'),
  familyModal: document.getElementById('family-modal')
};

function initApp() {
  bindEvents();
  applyLanguage();
  applyLargeTextPreference();

  if (state.onboarded) {
    showMainApp('home');
  } else {
    showOnboarding();
  }
}

// ============================================================================
// 5. NAVIGATION & ACCESSIBILITY CONTROLS
// ============================================================================
function showOnboarding() {
  els.screenOnboarding.classList.remove('hidden');
  els.appShell.classList.add('hidden');
  syncOnboardingLangButtons();
}

function showMainApp(initialView = 'home') {
  els.screenOnboarding.classList.add('hidden');
  els.appShell.classList.remove('hidden');
  navigateTo(initialView);
}

function navigateTo(viewName) {
  ui.previousView = ui.currentView;
  ui.currentView = viewName;

  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${viewName}`);
  });

  // Update bottom navigation highlight & visibility
  const primaryTabs = ['home', 'history', 'profile'];
  const showBottomNav = primaryTabs.includes(viewName);
  els.bottomNav.classList.toggle('hidden', !showBottomNav);

  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });

  els.appMain.scrollTop = 0;

  // Render view-specific dynamic content
  if (viewName === 'home') renderHome();
  if (viewName === 'history') renderHistory();
  if (viewName === 'profile') renderProfile();
  if (viewName === 'family-details') renderFamilyDetails();
}

function applyLanguage() {
  document.documentElement.lang = state.language === 'hi' ? 'hi' : 'en';

  // Update static data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  // Update header toggle & placeholders
  els.headerLangLabel.textContent = t('switchLangBtnText');
  const searchInput = document.getElementById('history-search-input');
  if (searchInput) searchInput.placeholder = t('searchPlaceholder');

  syncOnboardingLangButtons();
  syncProfileLangButtons();

  // Re-render dynamic screens so translated labels appear immediately
  renderHome();
  renderHistory();
  renderProfile();
  if (ui.currentView === 'family-details') renderFamilyDetails();
  if (ui.currentView === 'send') {
    if (ui.sendStep === 1) renderSendContacts();
    if (ui.sendStep === 2) renderStep2Verify();
    if (ui.sendStep === 3) renderStep3Banner();
    if (ui.sendStep === 4) renderStep4Review();
  }
  if (ui.currentView === 'txn-detail' && ui.selectedTxnId) {
    renderTxnDetail(ui.selectedTxnId);
  }
  if (ui.currentView === 'family-approval' && ui.draftPayment) {
    renderFamilyApprovalScreen(Boolean(ui.pendingFamilyTxnId));
  }
}

function syncOnboardingLangButtons() {
  document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
    const active = btn.dataset.langChoice === state.language;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function syncProfileLangButtons() {
  document.querySelectorAll('[data-profile-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.profileLang === state.language);
  });
}

function applyLargeTextPreference() {
  document.body.classList.toggle('large-text', Boolean(state.largeText));
  els.btnToggleTextSize.classList.toggle('active', Boolean(state.largeText));
  els.toggleLargeTextCheckbox.checked = Boolean(state.largeText);
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2600);
}

// ============================================================================
// 6. HOME DASHBOARD RENDERING
// ============================================================================
function renderHome() {
  const balanceEl = document.getElementById('home-balance-display');
  balanceEl.textContent = state.hideBalance ? '₹ ••••••' : formatINR(state.balance);

  // Trusted Family Member Home Card
  const familyContainer = document.getElementById('home-family-content');
  const fg = state.familyGuard;
  if (fg && fg.name) {
    familyContainer.innerHTML = `
      <div class="family-summary-row">
        <div>
          <strong>${escapeHtml(fg.name)} (${escapeHtml(fg.relation)})</strong>
          <span>${escapeHtml(t('familyActiveDesc'))} ${formatINR(fg.threshold)}</span>
        </div>
        <span class="threshold-badge">&gt; ${formatINR(fg.threshold)}</span>
      </div>
    `;
  } else {
    familyContainer.innerHTML = `
      <div class="family-summary-row">
        <span>${escapeHtml(t('familyNotSet'))}</span>
        <button type="button" class="btn btn-sm btn-primary" id="btn-home-add-family">${escapeHtml(t('addFamilyNow'))}</button>
      </div>
    `;
    const addBtn = document.getElementById('btn-home-add-family');
    if (addBtn) addBtn.addEventListener('click', openFamilyModal);
  }

  // Recent Contacts Strip
  const contactsStrip = document.getElementById('home-contacts-strip');
  contactsStrip.innerHTML = MOCK_CONTACTS.map((c) => `
    <button type="button" class="contact-chip-card" data-quick-contact="${escapeHtml(c.id)}">
      <span class="avatar ${escapeHtml(c.tone)}">${escapeHtml(c.initials)}</span>
      <span class="contact-chip-name">${escapeHtml(c.name.split(' ')[0])}</span>
    </button>
  `).join('');

  contactsStrip.querySelectorAll('[data-quick-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = MOCK_CONTACTS.find((c) => c.id === btn.dataset.quickContact);
      if (contact) startSendFlowWithRecipient(contact);
    });
  });

  // Recent Transactions (last 4)
  const recentContainer = document.getElementById('home-recent-txns');
  const recentTxns = state.transactions.slice(0, 4);
  recentContainer.innerHTML = recentTxns.map(renderTransactionCardHtml).join('');
  attachTxnCardListeners(recentContainer);
}

function renderFamilyDetails() {
  const container = document.getElementById('family-details-content');
  const fg = state.familyGuard;
  if (!container) return;
  if (!fg || !fg.name) {
    container.innerHTML = `<div class="card"><h3 class="step-heading">Add a trusted family member</h3><p class="step-subtext">Choose someone you trust to help review important payments.</p><button type="button" class="btn btn-primary btn-block" id="btn-details-add-family">Add family member</button></div>`;
    document.getElementById('btn-details-add-family').addEventListener('click', openFamilyModal);
    return;
  }
  const pendingRequests = state.transactions.filter((txn) => txn.status === 'pending' && txn.approvalRequested);
  const pendingHtml = pendingRequests.length
    ? `<div class="card approval-requests-card"><div class="card-header-row"><h3 class="settings-heading">Approval requests</h3><span class="count-pill">${pendingRequests.length}</span></div><p class="step-subtext">Review each request. Your OTP is required before money can be sent.</p>${pendingRequests.map((txn) => `<div class="approval-request-row"><div><strong>${escapeHtml(txn.recipientName)}</strong><span>${formatINR(txn.amount)} · ${escapeHtml(txn.purpose)}</span></div><button type="button" class="btn btn-primary btn-sm" data-review-request="${escapeHtml(txn.id)}">Review</button></div>`).join('')}</div>`
    : `<div class="card no-requests-card"><strong>No approval requests right now</strong><p class="step-subtext">Requests above ${formatINR(fg.threshold)} will appear here.</p></div>`;
  container.innerHTML = `
    <div class="card family-hero-card"><span class="family-status-pill">Family Guard active</span><h3>${escapeHtml(fg.name)}</h3><p>${escapeHtml(fg.relation)} · ${escapeHtml(fg.phone)}</p></div>
    <div class="card"><h3 class="settings-heading">Protection settings</h3><div class="family-detail-list"><div><span>Approval needed above</span><strong>${formatINR(fg.threshold)}</strong></div><div><span>Unusual payment check</span><strong>${fg.approveUnusual ? 'On' : 'Off'}</strong></div><div><span>Contact method</span><strong>Family approval request</strong></div></div></div>
    ${pendingHtml}
    <div class="card"><h3 class="settings-heading">How your Family Guard helps</h3><ul class="family-protection-list"><li>Reviews higher-value payments before they are completed.</li><li>Adds an extra check when a payment looks unusual or risky.</li><li>Lets you cancel a payment if something does not look right.</li></ul></div>
    <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-details-edit-family">Edit Family Guard</button>`;
  document.getElementById('btn-details-edit-family').addEventListener('click', openFamilyModal);
  container.querySelectorAll('[data-review-request]').forEach((btn) => btn.addEventListener('click', () => openGuardianRequest(btn.dataset.reviewRequest)));
}

// ============================================================================
// 7. SEND MONEY FLOW (4 STEPS) & RECIPIENT RESOLUTION
// ============================================================================
function startSendFlow(step = 1) {
  ui.draftPayment = {
    recipient: null,
    amount: 0,
    purpose: 'Groceries & Daily Needs',
    isCollectRequest: false,
    risk: null
  };
  document.getElementById('input-upi-id').value = '';
  document.getElementById('upi-error-msg').classList.add('hidden');
  document.getElementById('input-amount').value = '';
  document.getElementById('amount-error-msg').classList.add('hidden');
  document.getElementById('input-purpose').value = 'Groceries & Daily Needs';

  setSendStep(step);
  navigateTo('send');
  renderSendContacts();
}

function startSendFlowWithRecipient(recipient, startAtStep = 2, preset = {}) {
  startSendFlow(startAtStep);
  ui.draftPayment.recipient = recipient;
  ui.draftPayment.isCollectRequest = Boolean(preset.isCollectRequest);
  if (preset.amount) {
    ui.draftPayment.amount = preset.amount;
    document.getElementById('input-amount').value = preset.amount;
  }
  if (preset.purpose) {
    ui.draftPayment.purpose = preset.purpose;
    document.getElementById('input-purpose').value = preset.purpose;
  }
  setSendStep(startAtStep);
}

function setSendStep(step) {
  ui.sendStep = step;
  document.getElementById('send-step-pill').textContent = `${step} / 4`;
  document.getElementById('send-progress-bar').style.width = `${step * 25}%`;

  document.querySelectorAll('.send-step').forEach((el) => {
    el.classList.toggle('active', el.id === `send-step-${step}`);
  });

  if (step === 1) renderSendContacts();
  if (step === 2) renderStep2Verify();
  if (step === 3) renderStep3Banner();
  if (step === 4) renderStep4Review();

  els.appMain.scrollTop = 0;
}

function renderSendContacts() {
  const list = document.getElementById('send-contacts-list');
  list.innerHTML = MOCK_CONTACTS.map((c) => `
    <button type="button" class="contact-row-btn" data-select-contact="${escapeHtml(c.id)}">
      <span class="avatar ${escapeHtml(c.tone)}">${escapeHtml(c.initials)}</span>
      <div class="contact-row-body">
        <div class="contact-row-top">
          <strong class="contact-name">${escapeHtml(c.name)}</strong>
          <span class="verified-tag">${escapeHtml(c.relation)}</span>
        </div>
        <span class="contact-meta">${escapeHtml(c.upiId)} • ${escapeHtml(c.bank)}</span>
      </div>
      <span class="contact-chevron" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </span>
    </button>
  `).join('');

  list.querySelectorAll('[data-select-contact]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contact = MOCK_CONTACTS.find((c) => c.id === btn.dataset.selectContact);
      if (contact) {
        ui.draftPayment.recipient = contact;
        ui.draftPayment.isCollectRequest = false;
        setSendStep(2);
      }
    });
  });

  const recentEl = document.getElementById('send-recent-txns');
  if (recentEl) {
    recentEl.innerHTML = state.transactions.slice(0, 4).map(renderTransactionCardHtml).join('');
    attachTxnCardListeners(recentEl);
  }
}

function resolveRecipientByUpi(rawUpi) {
  const cleanUpi = rawUpi.trim().toLowerCase();
  const known = MOCK_CONTACTS.find((c) => c.upiId.toLowerCase() === cleanUpi);
  if (known) return known;

  if (SUSPICIOUS_ACCOUNTS[cleanUpi]) {
    const sus = SUSPICIOUS_ACCOUNTS[cleanUpi];
    return {
      id: 'sus-' + cleanUpi,
      name: sus.name,
      upiId: cleanUpi,
      bank: sus.bank,
      initials: getInitials(sus.name),
      tone: 'avatar-red',
      isKnown: false,
      isVerifiedMerchant: false,
      isSuspicious: true
    };
  }

  // Generate realistic simulated name & bank from unknown UPI ID
  const handlePart = cleanUpi.split('@')[0] || 'Unknown';
  const bankSuffix = cleanUpi.split('@')[1] || 'upi';
  const prettyName = handlePart
    .replace(/[._-]+/g, ' ')
    .replace(/\d+/g, '')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase()) || 'Unverified User';

  const bankLookup = {
    okicici: 'ICICI Bank',
    okhdfcbank: 'HDFC Bank',
    oksbi: 'State Bank of India',
    okaxis: 'Axis Bank',
    ybl: 'Yes Bank (Third-Party App)',
    paytm: 'Paytm Payments Bank'
  };

  return {
    id: 'unk-' + cleanUpi,
    name: `${prettyName} (Unverified)`,
    upiId: cleanUpi,
    bank: bankLookup[bankSuffix] || 'Unknown / Unverified Bank',
    initials: getInitials(prettyName),
    tone: 'avatar-amber',
    isKnown: false,
    isVerifiedMerchant: false,
    isSuspicious: false
  };
}

function renderStep2Verify() {
  const r = ui.draftPayment?.recipient;
  if (!r) return;

  let bannerClass = 'verify-warn';
  let bannerText = t('unknownRecipientBanner');
  let iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;

  if (r.isSuspicious) {
    bannerClass = 'verify-danger';
    bannerText = t('suspiciousRecipientBanner');
  } else if (r.isKnown) {
    bannerClass = 'verify-safe';
    bannerText = t('verifiedMatchBanner');
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  }

  document.getElementById('verify-recipient-card').innerHTML = `
    <div class="recipient-verified-mark"><span class="avatar avatar-lg ${escapeHtml(r.tone)}">${escapeHtml(r.initials)}</span>${r.isKnown ? '<span class="trusted-tick" aria-label="Trusted contact">✓</span>' : ''}</div>
    <div>
      <h4 class="verify-name">${escapeHtml(r.name)}</h4>
      <p class="verify-upi">${escapeHtml(r.upiId)}</p>
    </div>
    <div class="account-details-card"><span class="account-details-label">Account details</span><strong>${escapeHtml(r.bank)}</strong><span>${r.isVerifiedMerchant ? 'Verified merchant account' : r.isKnown ? 'Trusted saved account' : 'New account — verify before paying'}</span></div>
    <div class="verify-status-banner ${bannerClass}">
      ${iconSvg}
      <span>${escapeHtml(bannerText)}</span>
    </div>
  `;
}

function renderStep3Banner() {
  const r = ui.draftPayment?.recipient;
  if (!r) return;
  document.getElementById('step3-recipient-banner').innerHTML = `
    <span class="avatar ${escapeHtml(r.tone)}">${escapeHtml(r.initials)}</span>
    <div>
      <strong>${escapeHtml(r.name)}</strong>
      <span>${escapeHtml(r.upiId)} • ${escapeHtml(r.bank)}</span>
    </div>
  `;
}

function renderStep4Review() {
  const { recipient, amount, purpose } = ui.draftPayment || {};
  if (!recipient) return;

  const risk = evaluatePaymentRisk(ui.draftPayment);
  ui.draftPayment.risk = risk;

  document.getElementById('review-summary-card').innerHTML = `
    <div class="review-amount-hero">
      <span>${escapeHtml(t('amountLabel'))}</span>
      <strong>${formatINR(amount)}</strong>
    </div>
    <div class="detail-kv-list">
      <div class="detail-kv">
        <span>${escapeHtml(t('payingLabel'))}</span>
        <strong>${escapeHtml(recipient.name)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('upiIdLabel'))}</span>
        <strong>${escapeHtml(recipient.upiId)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('bankNameLabel'))}</span>
        <strong>${escapeHtml(recipient.bank)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('purposeLabel'))}</span>
        <strong>${escapeHtml(purpose || '—')}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('safetyCheckLabel'))}</span>
        <strong>${escapeHtml(risk.isRisky ? t('riskDetectedHeader').replace(':', '') : t('safetyNormalPass'))}</strong>
      </div>
    </div>
  `;
}

// ============================================================================
// 8. REAL-TIME SCAM DETECTION & INTERRUPTING WARNING MODAL
// ============================================================================
function evaluatePaymentRisk(payment) {
  const reasons = [];
  const r = payment.recipient;
  const amount = Number(payment.amount || 0);
  const purposeLower = String(payment.purpose || '').toLowerCase();

  if (!r.isKnown && !r.isVerifiedMerchant) {
    reasons.push(t('riskUnknown'));
  }
  if (r.isSuspicious) {
    reasons.push(t('riskSuspicious'));
  }
  if (amount >= LARGE_AMOUNT_THRESHOLD) {
    reasons.push(t('riskLargeAmount'));
  }
  if (payment.isCollectRequest) {
    reasons.push(t('riskCollect'));
  }
  if (SUSPICIOUS_KEYWORDS.some((kw) => purposeLower.includes(kw))) {
    reasons.push(t('riskKeyword'));
  }

  return {
    isRisky: reasons.length > 0,
    isCritical: r.isSuspicious || payment.isCollectRequest || reasons.length >= 2,
    reasons
  };
}

function showScamWarningModal(risk, onContinue) {
  ui.scamContinueHandler = onContinue;

  const iconCircle = document.getElementById('scam-icon-circle');
  iconCircle.classList.toggle('amber', !risk.isCritical);

  const reasonsBox = document.getElementById('scam-reasons-box');
  reasonsBox.innerHTML = `
    <strong>${escapeHtml(t('riskDetectedHeader'))}</strong>
    <ul>
      ${risk.reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join('')}
    </ul>
  `;

  els.scamModal.classList.remove('hidden');
}

function closeScamModal() {
  els.scamModal.classList.add('hidden');
  ui.scamContinueHandler = null;
}

function handleConfirmPaymentClick() {
  if (!ui.draftPayment) return;
  const risk = evaluatePaymentRisk(ui.draftPayment);
  ui.draftPayment.risk = risk;

  if (risk.isRisky) {
    showScamWarningModal(risk, () => {
      proceedAfterScamCheck(true);
    });
  } else {
    proceedAfterScamCheck(false);
  }
}

function proceedAfterScamCheck(continuedPastWarning) {
  const payment = ui.draftPayment;
  const fg = state.familyGuard;
  const needsThresholdApproval = fg && fg.name && Number(payment.amount) > Number(fg.threshold);
  const needsUnusualApproval = fg && fg.name && fg.approveUnusual && payment.risk?.isRisky;

  if (needsThresholdApproval || needsUnusualApproval) {
    ui.pendingFamilyTxnId = null;
    ui.draftPayment.continuedPastWarning = continuedPastWarning;
    ui.draftPayment.familyReasons = [];
    if (needsThresholdApproval) {
      ui.draftPayment.familyReasons.push(`${t('familyReasonThreshold')} ${formatINR(fg.threshold)}`);
    }
    if (needsUnusualApproval) {
      ui.draftPayment.familyReasons.push(t('familyReasonUnusual'));
    }
    renderFamilyApprovalScreen(false);
    navigateTo('family-approval');
    return;
  }

  // Normal safe payment completes immediately
  finalizeSimulatedPayment('success', continuedPastWarning ? t('safetyCautionPass') : t('safetyNormalPass'));
}

// ============================================================================
// 9. TRUSTED FAMILY MEMBER APPROVAL SIMULATION
// ============================================================================
function renderFamilyApprovalScreen(isPendingState) {
  const fg = state.familyGuard;
  const payment = ui.draftPayment;
  if (!fg || !payment) return;

  const card = document.getElementById('family-gate-card');
  const reasonsList = (payment.familyReasons || [])
    .map((msg) => `<li>${escapeHtml(msg)}</li>`)
    .join('');

  if (!isPendingState) {
    card.innerHTML = `
      <div class="gate-hero">
        <div class="gate-icon gate-icon-amber" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h3 class="step-heading">${escapeHtml(t('familyRequiredTitle'))}</h3>
        <p class="step-subtext">${escapeHtml(t('familyRequiredDesc'))}</p>
      </div>

      <div class="detail-kv-list">
        <div class="detail-kv">
          <span>${escapeHtml(t('familyNameLabel'))}</span>
          <strong>${escapeHtml(fg.name)} (${escapeHtml(fg.relation)})</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('familyPhoneLabel'))}</span>
          <strong>${escapeHtml(fg.phone)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('payingLabel'))}</span>
          <strong>${escapeHtml(payment.recipient.name)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('amountLabel'))}</span>
          <strong>${formatINR(payment.amount)}</strong>
        </div>
      </div>

      <div class="scam-reasons-box">
        <ul>${reasonsList}</ul>
      </div>

      <div class="sim-notice-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
        <span>${escapeHtml(t('familySimNotice'))}</span>
      </div>

      <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-send-family-req">
        ${escapeHtml(t('sendApprovalReqBtn'))}
      </button>
    `;

    document.getElementById('btn-send-family-req').addEventListener('click', () => {
      // Create a pending transaction record right away
      const txn = recordTransaction({
        status: 'pending',
        safetyNote: `Awaiting simulated approval from ${fg.name}`
      });
      txn.approvalRequested = true;
      saveState();
      ui.pendingFamilyTxnId = txn.id;
      renderFamilyApprovalScreen(true);
    });
  } else {
    card.innerHTML = `
      <div class="pending-pulse-box">
        <strong>${escapeHtml(t('pendingApprovalTitle'))}</strong>
        <p>${escapeHtml(t('pendingApprovalDesc'))} <strong>${escapeHtml(fg.name)}</strong> (${escapeHtml(fg.phone)})</p>
      </div>

      <div class="detail-kv-list">
        <div class="detail-kv">
          <span>${escapeHtml(t('payingLabel'))}</span>
          <strong>${escapeHtml(payment.recipient.name)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('amountLabel'))}</span>
          <strong>${formatINR(payment.amount)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnStatusLabel'))}</span>
          <strong>${escapeHtml(t('statusPending'))}</strong>
        </div>
      </div>

      <div class="sim-approver-box">
        <span class="sim-approver-title">${escapeHtml(t('simApproverHeading'))}</span>
        <p class="sim-disclaimer" style="text-align:left">Enter the guardian OTP to approve this one payment. Demo OTP: <strong>2468</strong>.</p>
        <input id="family-approval-otp" class="text-input otp-input" inputmode="numeric" maxlength="4" placeholder="Enter 4-digit OTP" aria-label="Guardian approval OTP" />
        <p class="field-error hidden" id="family-otp-error"></p>
        <div class="approver-btn-row">
          <button type="button" class="btn btn-emerald" id="btn-family-approve">
            ${escapeHtml(t('approveAsBtn'))} ${escapeHtml(fg.name.split(' ')[0])}
          </button>
          <button type="button" class="btn btn-danger-outline" id="btn-family-reject">
            ${escapeHtml(t('rejectAsBtn'))} ${escapeHtml(fg.name.split(' ')[0])}
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-family-approve').addEventListener('click', () => approveWithGuardianOtp());
    document.getElementById('btn-family-reject').addEventListener('click', () => {
      resolvePendingFamilyTxn('failed');
    });
  }
}

function resolvePendingFamilyTxn(outcome) {
  const fg = state.familyGuard;
  const txn = state.transactions.find((item) => item.id === ui.pendingFamilyTxnId);

  if (txn) {
    txn.status = outcome;
    if (outcome === 'success') {
      state.balance = Math.max(0, Number(state.balance) - Number(txn.amount));
      txn.safetyNote = `Approved by ${fg.name} with guardian OTP (Simulated)`;
      txn.approvalUsed = true;
    } else {
      txn.safetyNote = `Rejected by ${fg.name} (Simulated)`;
    }
    saveState();
    showPaymentResultScreen(txn);
  }
  ui.pendingFamilyTxnId = null;
}

function approveWithGuardianOtp() {
  const input = document.getElementById('family-approval-otp');
  const error = document.getElementById('family-otp-error');
  if (!input || input.value.trim() !== '2468') {
    if (error) {
      error.textContent = 'Enter the correct 4-digit guardian OTP.';
      error.classList.remove('hidden');
    }
    return;
  }
  resolvePendingFamilyTxn('success');
}

function openGuardianRequest(txnId) {
  const txn = state.transactions.find((item) => item.id === txnId && item.status === 'pending');
  const fg = state.familyGuard;
  if (!txn || !fg) return;
  ui.pendingFamilyTxnId = txn.id;
  document.getElementById('family-gate-card').innerHTML = `
    <div class="gate-hero"><div class="gate-icon gate-icon-amber">✓</div><h3 class="step-heading">Approval request</h3><p class="step-subtext">Approve this single payment only after checking the recipient and amount.</p></div>
    <div class="detail-kv-list"><div class="detail-kv"><span>Recipient</span><strong>${escapeHtml(txn.recipientName)}</strong></div><div class="detail-kv"><span>Amount</span><strong>${formatINR(txn.amount)}</strong></div><div class="detail-kv"><span>Purpose</span><strong>${escapeHtml(txn.purpose)}</strong></div><div class="detail-kv"><span>Requested by</span><strong>Abhishek</strong></div></div>
    <div class="sim-approver-box"><span class="sim-approver-title">Guardian confirmation</span><p class="sim-disclaimer" style="text-align:left">Enter your OTP to approve this one transaction. Demo OTP: <strong>2468</strong>.</p><input id="family-approval-otp" class="text-input otp-input" inputmode="numeric" maxlength="4" placeholder="Enter 4-digit OTP" /><p class="field-error hidden" id="family-otp-error"></p><div class="approver-btn-row"><button type="button" class="btn btn-emerald" id="btn-family-approve">Approve payment</button><button type="button" class="btn btn-danger-outline" id="btn-family-reject">Reject</button></div></div>`;
  document.getElementById('btn-family-approve').addEventListener('click', approveWithGuardianOtp);
  document.getElementById('btn-family-reject').addEventListener('click', () => resolvePendingFamilyTxn('failed'));
  navigateTo('family-approval');
}

function recordTransaction({ status, safetyNote }) {
  const payment = ui.draftPayment;
  const txn = {
    id: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
    recipientName: payment.recipient.name,
    upiId: payment.recipient.upiId,
    bank: payment.recipient.bank,
    initials: payment.recipient.initials,
    tone: payment.recipient.tone,
    amount: Number(payment.amount),
    purpose: payment.purpose || 'UPI Payment',
    status,
    dateLabel: formatCurrentTimestamp(),
    safetyNote,
    report: null
  };

  if (status === 'success') {
    state.balance = Math.max(0, Number(state.balance) - txn.amount);
  }
  state.transactions.unshift(txn);
  saveState();
  return txn;
}

function finalizeSimulatedPayment(status, safetyNote) {
  const txn = recordTransaction({ status, safetyNote });
  showPaymentResultScreen(txn);
}

function showPaymentResultScreen(txn) {
  const isSuccess = txn.status === 'success';
  const card = document.getElementById('payment-result-card');

  card.innerHTML = `
    <div class="gate-hero">
      <div class="gate-icon ${isSuccess ? 'gate-icon-green' : 'gate-icon-red'}" aria-hidden="true">
        ${isSuccess
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M20 6L9 17l-5-5"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        }
      </div>
      <h3 class="step-heading">${escapeHtml(isSuccess ? t('paymentSuccessTitle') : t('paymentRejectedTitle'))}</h3>
      <p class="step-subtext">${escapeHtml(isSuccess ? t('paymentSuccessSub') : t('paymentRejectedSub'))}</p>
    </div>

    <div class="review-amount-hero">
      <span>${escapeHtml(t('amountLabel'))}</span>
      <strong>${formatINR(txn.amount)}</strong>
    </div>

    <div class="detail-kv-list">
      <div class="detail-kv">
        <span>${escapeHtml(t('payingLabel'))}</span>
        <strong>${escapeHtml(txn.recipientName)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('upiIdLabel'))}</span>
        <strong>${escapeHtml(txn.upiId)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('txnRefLabel'))}</span>
        <strong>${escapeHtml(txn.id)}</strong>
      </div>
      <div class="detail-kv">
        <span>${escapeHtml(t('txnSafetyLabel'))}</span>
        <strong>${escapeHtml(txn.safetyNote)}</strong>
      </div>
    </div>

    <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-result-home">${escapeHtml(t('doneHomeBtn'))}</button>
    <button type="button" class="btn btn-secondary btn-block" id="btn-result-history">${escapeHtml(t('viewHistoryBtn'))}</button>
  `;

  navigateTo('payment-result');

  document.getElementById('btn-result-home').addEventListener('click', () => navigateTo('home'));
  document.getElementById('btn-result-history').addEventListener('click', () => navigateTo('history'));
}

// ============================================================================
// 10. QR CODE SAFETY SIMULATOR
// ============================================================================
function simulateQrScan(type) {
  const previewCard = document.getElementById('qr-preview-card');
  const recipient = type === 'safe'
    ? MOCK_CONTACTS.find((c) => c.id === 'c3') // Annapurna Kirana Store
    : resolveRecipientByUpi('unknown.qrpay77@ybl');

  const isSafe = Boolean(recipient.isKnown || recipient.isVerifiedMerchant);

  previewCard.innerHTML = `
    <div class="verify-status-banner ${isSafe ? 'verify-safe' : 'verify-warn'}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
        ${isSafe
          ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
          : '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
        }
      </svg>
      <span>${escapeHtml(isSafe ? t('qrVerifiedMerchant') : t('qrUnknownWarning'))}</span>
    </div>

    <div class="mini-recipient-banner mt-sm">
      <span class="avatar ${escapeHtml(recipient.tone)}">${escapeHtml(recipient.initials)}</span>
      <div>
        <strong>${escapeHtml(recipient.name)}</strong>
        <span>${escapeHtml(recipient.upiId)} • ${escapeHtml(recipient.bank)}</span>
      </div>
    </div>

    <button type="button" class="btn btn-primary btn-lg btn-block mt-sm" id="btn-qr-proceed">
      ${escapeHtml(t('proceedToAmountBtn'))}
    </button>
  `;

  previewCard.classList.remove('hidden');
  document.getElementById('btn-qr-proceed').addEventListener('click', () => {
    startSendFlowWithRecipient(recipient, 3);
  });
}

// ============================================================================
// 11. TRANSACTION HISTORY, DETAILS & ONE-TAP REPORT / DISPUTE
// ============================================================================
function renderTransactionCardHtml(txn) {
  const statusMap = {
    success: { cls: 'status-success', text: t('statusSuccess') },
    pending: { cls: 'status-pending', text: t('statusPending') },
    failed: { cls: 'status-failed', text: t('statusFailed') }
  };
  const st = statusMap[txn.status] || statusMap.pending;
  const reportLabel = txn.report ? t('reportedBadge') : t('reportDisputeBtn');

  return `
    <article class="txn-card">
      <button type="button" class="txn-main-row" data-open-txn="${escapeHtml(txn.id)}">
        <div class="txn-left">
          <span class="avatar ${escapeHtml(txn.tone)}">${escapeHtml(txn.initials)}</span>
          <div class="txn-info">
            <div class="txn-name">${escapeHtml(txn.recipientName)}</div>
            <div class="txn-meta">${escapeHtml(txn.dateLabel)}</div>
          </div>
        </div>
        <div class="txn-right">
          <div class="txn-amount">${formatINR(txn.amount)}</div>
          <span class="status-pill ${st.cls}">${escapeHtml(st.text)}</span>
        </div>
      </button>
      <div class="txn-footer-row">
        <span class="txn-purpose-tag">${escapeHtml(txn.purpose)}</span>
        <button type="button" class="btn-report-inline ${txn.report ? 'reported' : ''}" data-report-txn="${escapeHtml(txn.id)}">
          ${escapeHtml(reportLabel)}
        </button>
      </div>
    </article>
  `;
}

function attachTxnCardListeners(container) {
  container.querySelectorAll('[data-open-txn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openTxnDetail(btn.dataset.openTxn);
    });
  });

  container.querySelectorAll('[data-report-txn]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openReportFlow(btn.dataset.reportTxn);
    });
  });
}

function renderHistory() {
  const listEl = document.getElementById('history-txn-list');
  const countPill = document.getElementById('history-count-pill');

  const query = ui.historySearch.trim().toLowerCase();
  const filtered = state.transactions.filter((txn) => {
    const matchesStatus = ui.historyFilter === 'all' || txn.status === ui.historyFilter;
    const matchesQuery = !query ||
      txn.recipientName.toLowerCase().includes(query) ||
      txn.upiId.toLowerCase().includes(query) ||
      txn.purpose.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  countPill.textContent = filtered.length;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(t('noTxnsFound'))}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(renderTransactionCardHtml).join('');
  attachTxnCardListeners(listEl);
}

function openTxnDetail(txnId) {
  ui.selectedTxnId = txnId;
  renderTxnDetail(txnId);
  navigateTo('txn-detail');
}

function renderTxnDetail(txnId) {
  const txn = state.transactions.find((item) => item.id === txnId);
  if (!txn) return;

  const statusText = txn.status === 'success'
    ? t('statusSuccess')
    : txn.status === 'pending'
      ? t('statusPending')
      : t('statusFailed');

  const reportBlock = txn.report
    ? `
      <div class="verify-status-banner verify-safe">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <div>
          <strong>${escapeHtml(t('reportedBadge'))}: ${escapeHtml(txn.report.refId)}</strong><br/>
          <span>${escapeHtml(txn.report.reason)}</span>
        </div>
      </div>
    `
    : '';

  document.getElementById('txn-detail-content').innerHTML = `
    <div class="card review-card">
      <div class="review-amount-hero">
        <span>${escapeHtml(t('amountLabel'))}</span>
        <strong>${formatINR(txn.amount)}</strong>
      </div>

      <div class="detail-kv-list">
        <div class="detail-kv">
          <span>${escapeHtml(t('payingLabel'))}</span>
          <strong>${escapeHtml(txn.recipientName)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('upiIdLabel'))}</span>
          <strong>${escapeHtml(txn.upiId)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('bankNameLabel'))}</span>
          <strong>${escapeHtml(txn.bank)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnRefLabel'))}</span>
          <strong>${escapeHtml(txn.id)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnDateLabel'))}</span>
          <strong>${escapeHtml(txn.dateLabel)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnStatusLabel'))}</span>
          <strong>${escapeHtml(statusText)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('purposeLabel'))}</span>
          <strong>${escapeHtml(txn.purpose)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnSafetyLabel'))}</span>
          <strong>${escapeHtml(txn.safetyNote)}</strong>
        </div>
      </div>

      ${reportBlock}

      <button type="button" class="btn btn-danger-outline btn-lg btn-block" id="btn-detail-report">
        ${escapeHtml(txn.report ? t('reportedBadge') : t('reportDisputeBtn'))}
      </button>
    </div>
  `;

  document.getElementById('btn-detail-report').addEventListener('click', () => {
    openReportFlow(txn.id);
  });
}

function openReportFlow(txnId) {
  ui.reportTxnId = txnId;
  const txn = state.transactions.find((item) => item.id === txnId);
  if (!txn) return;

  if (txn.report) {
    renderReportConfirmation(txn, txn.report);
  } else {
    renderReportForm(txn);
  }
  navigateTo('report');
}

function renderReportForm(txn) {
  const reasons = [
    { id: 'wrong', text: t('reasonWrongPerson') },
    { id: 'fraud', text: t('reasonFraud') },
    { id: 'deducted', text: t('reasonNotReceived') },
    { id: 'unauth', text: t('reasonUnauthorized') }
  ];

  const container = document.getElementById('report-flow-container');
  container.innerHTML = `
    <div class="sim-notice-box mb-sm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
      <span>${escapeHtml(t('reportSimBanner'))}</span>
    </div>

    <div class="card mb-sm">
      <div class="detail-kv-list">
        <div class="detail-kv">
          <span>${escapeHtml(t('payingLabel'))}</span>
          <strong>${escapeHtml(txn.recipientName)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('amountLabel'))}</span>
          <strong>${formatINR(txn.amount)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnDateLabel'))}</span>
          <strong>${escapeHtml(txn.dateLabel)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('txnRefLabel'))}</span>
          <strong>${escapeHtml(txn.id)}</strong>
        </div>
      </div>
    </div>

    <form id="report-form" class="card">
      <label class="input-label">${escapeHtml(t('chooseReasonLabel'))}</label>
      <div class="reason-list" id="report-reasons-list">
        ${reasons.map((r, idx) => `
          <label class="reason-option ${idx === 0 ? 'selected' : ''}">
            <input type="radio" name="reportReason" value="${escapeHtml(r.text)}" ${idx === 0 ? 'checked' : ''} />
            <span>${escapeHtml(r.text)}</span>
          </label>
        `).join('')}
      </div>

      <label class="input-label" for="report-note-input">${escapeHtml(t('reportNoteLabel'))}</label>
      <input type="text" id="report-note-input" class="text-input mb-sm" placeholder="${escapeHtml(t('reportNotePlaceholder'))}" />

      <button type="submit" class="btn btn-primary btn-lg btn-block">${escapeHtml(t('submitReportBtn'))}</button>
    </form>
  `;

  container.querySelectorAll('input[name="reportReason"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      container.querySelectorAll('.reason-option').forEach((opt) => opt.classList.remove('selected'));
      radio.closest('.reason-option').classList.add('selected');
    });
  });

  document.getElementById('report-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = container.querySelector('input[name="reportReason"]:checked')?.value || reasons[0].text;
    const note = document.getElementById('report-note-input').value.trim();

    const reportObj = {
      refId: 'SP-CMP-2026-' + Math.floor(1000 + Math.random() * 9000),
      reason: chosen,
      note,
      submittedAt: formatCurrentTimestamp()
    };

    txn.report = reportObj;
    saveState();
    renderReportConfirmation(txn, reportObj);
  });
}

function renderReportConfirmation(txn, reportObj) {
  const container = document.getElementById('report-flow-container');
  container.innerHTML = `
    <div class="card result-card">
      <div class="gate-hero">
        <div class="gate-icon gate-icon-green" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h3 class="step-heading">${escapeHtml(t('reportSuccessTitle'))}</h3>
        <p class="step-subtext">${escapeHtml(t('reportSuccessSub'))}</p>
      </div>

      <div class="review-amount-hero">
        <span>${escapeHtml(t('complaintRefLabel'))}</span>
        <strong style="font-size:1.35rem">${escapeHtml(reportObj.refId)}</strong>
      </div>

      <div class="detail-kv-list">
        <div class="detail-kv">
          <span>${escapeHtml(t('txnRefLabel'))}</span>
          <strong>${escapeHtml(txn.id)}</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('payingLabel'))}</span>
          <strong>${escapeHtml(txn.recipientName)} (${formatINR(txn.amount)})</strong>
        </div>
        <div class="detail-kv">
          <span>${escapeHtml(t('chooseReasonLabel'))}</span>
          <strong>${escapeHtml(reportObj.reason)}</strong>
        </div>
      </div>

      <div class="sim-notice-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
        <span>${escapeHtml(t('reportSimBanner'))}</span>
      </div>

      <button type="button" class="btn btn-primary btn-lg btn-block" id="btn-report-done-history">
        ${escapeHtml(t('viewHistoryBtn'))}
      </button>
    </div>
  `;

  document.getElementById('btn-report-done-history').addEventListener('click', () => {
    navigateTo('history');
  });
}

// ============================================================================
// 12. PROFILE & TRUSTED FAMILY GUARD MODAL
// ============================================================================
function renderProfile() {
  syncProfileLangButtons();
  const fg = state.familyGuard;
  const summaryEl = document.getElementById('profile-family-summary');

  if (fg && fg.name) {
    summaryEl.innerHTML = `
      <div class="family-summary-row">
        <div>
          <strong>${escapeHtml(fg.name)} (${escapeHtml(fg.relation)})</strong>
          <span>${escapeHtml(fg.phone)} • ${escapeHtml(t('familyActiveDesc'))} ${formatINR(fg.threshold)}</span>
        </div>
        <span class="threshold-badge">&gt; ${formatINR(fg.threshold)}</span>
      </div>
    `;
  } else {
    summaryEl.innerHTML = `<p class="step-subtext">${escapeHtml(t('familyNotSet'))}</p>`;
  }
}

function openFamilyModal() {
  const fg = state.familyGuard || {};
  document.getElementById('family-name-input').value = fg.name || '';
  document.getElementById('family-relation-input').value = fg.relation || '';
  document.getElementById('family-phone-input').value = fg.phone || '';
  document.getElementById('family-threshold-input').value = fg.threshold || 5000;
  document.getElementById('family-unusual-toggle').checked = fg.approveUnusual !== false;
  els.familyModal.classList.remove('hidden');
}

function closeFamilyModal() {
  els.familyModal.classList.add('hidden');
}

// ============================================================================
// 13. EVENT LISTENERS
// ============================================================================
function bindEvents() {
  // Onboarding language selector
  document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.language = btn.dataset.langChoice;
      saveState();
      applyLanguage();
    });
  });

  // Onboarding Continue
  document.getElementById('btn-onboarding-continue').addEventListener('click', () => {
    state.onboarded = true;
    saveState();
    showMainApp('home');
  });

  // Header Controls
  document.getElementById('btn-header-home').addEventListener('click', () => navigateTo('home'));

  document.getElementById('btn-header-lang').addEventListener('click', () => {
    state.language = state.language === 'en' ? 'hi' : 'en';
    saveState();
    applyLanguage();
  });

  els.btnToggleTextSize.addEventListener('click', () => {
    state.largeText = !state.largeText;
    saveState();
    applyLargeTextPreference();
    showToast(state.largeText ? t('largeTextOnToast') : t('largeTextOffToast'));
  });

  // Bottom Nav
  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
  });

  // Home Dashboard actions
  document.getElementById('btn-toggle-balance').addEventListener('click', () => {
    state.hideBalance = !state.hideBalance;
    saveState();
    renderHome();
  });

  document.getElementById('btn-qa-send').addEventListener('click', () => startSendFlow(1));
  document.getElementById('btn-home-all-contacts').addEventListener('click', () => startSendFlow(1));
  document.getElementById('btn-send-see-history').addEventListener('click', () => navigateTo('history'));
  document.getElementById('btn-qa-scan').addEventListener('click', () => {
    document.getElementById('qr-preview-card').classList.add('hidden');
    navigateTo('qr');
  });
  document.getElementById('btn-qa-request').addEventListener('click', () => navigateTo('request'));
  document.getElementById('btn-qa-bank').addEventListener('click', () => showToast('Bank transfer setup is coming soon. Use Send Money for UPI transfers.'));
  document.getElementById('btn-dashboard-promo').addEventListener('click', () => startSendFlow(1));
  document.getElementById('btn-services-all').addEventListener('click', () => showToast('More bill payment services are coming soon.'));
  document.querySelectorAll('[data-service]').forEach((btn) => {
    btn.addEventListener('click', () => showToast(`${btn.dataset.service} service is coming soon.`));
  });
  document.getElementById('btn-home-see-history').addEventListener('click', () => navigateTo('history'));
  document.getElementById('btn-home-manage-family').addEventListener('click', () => navigateTo('family-details'));

  // Generic subview back buttons
  document.querySelectorAll('[data-nav-back]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.navBack));
  });

  // Send Money Step navigation
  document.getElementById('btn-send-back').addEventListener('click', () => {
    if (ui.sendStep > 1) {
      setSendStep(ui.sendStep - 1);
    } else {
      navigateTo('home');
    }
  });

  document.getElementById('btn-verify-upi').addEventListener('click', () => {
    const input = document.getElementById('input-upi-id');
    const errEl = document.getElementById('upi-error-msg');
    const val = input.value.trim();
    const isValidUpi = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(val);

    if (!isValidUpi) {
      errEl.textContent = t('invalidUpiError');
      errEl.classList.remove('hidden');
      return;
    }

    errEl.classList.add('hidden');
    ui.draftPayment.recipient = resolveRecipientByUpi(val);
    ui.draftPayment.isCollectRequest = false;
    setSendStep(2);
  });

  // Demo quick scenario chips in Send Step 1
  document.querySelectorAll('[data-test-upi]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const upi = chip.dataset.testUpi;
      document.getElementById('input-upi-id').value = upi;
      document.getElementById('upi-error-msg').classList.add('hidden');
      ui.draftPayment.recipient = resolveRecipientByUpi(upi);
      ui.draftPayment.isCollectRequest = false;
      setSendStep(2);
    });
  });

  document.getElementById('btn-trigger-collect-demo').addEventListener('click', triggerCollectRequestDemo);
  document.getElementById('btn-test-collect-scam').addEventListener('click', triggerCollectRequestDemo);

  document.getElementById('btn-step2-continue').addEventListener('click', () => setSendStep(3));
  document.getElementById('btn-step2-change').addEventListener('click', () => setSendStep(1));

  // Quick amount chips
  document.getElementById('input-amount').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
  });

  document.querySelectorAll('.amt-chip[data-amt]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.getElementById('input-amount').value = chip.dataset.amt;
      document.getElementById('amount-error-msg').classList.add('hidden');
    });
  });

  // Purpose pills
  document.querySelectorAll('.purpose-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.purpose-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      document.getElementById('input-purpose').value = pill.dataset.purpose;
    });
  });

  document.getElementById('btn-step3-continue').addEventListener('click', () => {
    const amountVal = Number(document.getElementById('input-amount').value);
    const errEl = document.getElementById('amount-error-msg');

    if (!Number.isFinite(amountVal) || amountVal <= 0) {
      errEl.textContent = t('invalidAmountError');
      errEl.classList.remove('hidden');
      return;
    }
    if (amountVal > state.balance) {
      errEl.textContent = t('insufficientBalanceError');
      errEl.classList.remove('hidden');
      return;
    }

    errEl.classList.add('hidden');
    ui.draftPayment.amount = amountVal;
    ui.draftPayment.purpose = document.getElementById('input-purpose').value.trim() || 'UPI Payment';
    setSendStep(4);
  });

  document.getElementById('btn-confirm-payment').addEventListener('click', handleConfirmPaymentClick);

  // Scam Warning Modal Actions
  document.getElementById('btn-scam-cancel').addEventListener('click', () => {
    closeScamModal();
    showToast(t('paymentCancelledToast'));
    navigateTo('home');
  });

  document.getElementById('btn-scam-continue').addEventListener('click', () => {
    const handler = ui.scamContinueHandler;
    closeScamModal();
    if (typeof handler === 'function') handler();
  });

  // Family Approval Cancel
  document.getElementById('btn-family-cancel-flow').addEventListener('click', () => {
    ui.pendingFamilyTxnId = null;
    showToast(t('paymentCancelledToast'));
    navigateTo('home');
  });

  // QR Simulation Buttons
  document.getElementById('btn-sim-qr-safe').addEventListener('click', () => simulateQrScan('safe'));
  document.getElementById('btn-sim-qr-unknown').addEventListener('click', () => simulateQrScan('unknown'));

  // Request Money Copy UPI
  document.getElementById('btn-copy-my-upi').addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('abhishek.verma@okaxis').catch(() => {});
    }
    showToast(t('upiCopiedToast'));
  });

  // History Search & Filters
  document.getElementById('history-search-input').addEventListener('input', (e) => {
    ui.historySearch = e.target.value;
    renderHistory();
  });

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      ui.historyFilter = pill.dataset.filter;
      renderHistory();
    });
  });

  document.getElementById('btn-detail-back').addEventListener('click', () => {
    navigateTo(ui.previousView === 'home' ? 'home' : 'history');
  });

  document.getElementById('btn-report-back').addEventListener('click', () => {
    navigateTo('history');
  });

  // Profile Controls
  document.querySelectorAll('[data-profile-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.language = btn.dataset.profileLang;
      saveState();
      applyLanguage();
    });
  });

  els.toggleLargeTextCheckbox.addEventListener('change', (e) => {
    state.largeText = e.target.checked;
    saveState();
    applyLargeTextPreference();
  });

  document.getElementById('btn-profile-edit-family').addEventListener('click', openFamilyModal);

  document.getElementById('btn-revisit-welcome').addEventListener('click', () => {
    showOnboarding();
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    const keepLang = state.language;
    state = getDefaultState();
    state.onboarded = true;
    state.language = keepLang;
    saveState();
    applyLanguage();
    applyLargeTextPreference();
    showToast(t('demoResetToast'));
    navigateTo('home');
  });

  // Family Guard Modal Form
  document.getElementById('btn-close-family-modal').addEventListener('click', closeFamilyModal);
  document.querySelectorAll('[data-thresh]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('family-threshold-input').value = btn.dataset.thresh;
    });
  });

  document.getElementById('family-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.familyGuard = {
      name: document.getElementById('family-name-input').value.trim(),
      relation: document.getElementById('family-relation-input').value.trim(),
      phone: document.getElementById('family-phone-input').value.trim(),
      threshold: Math.max(500, Number(document.getElementById('family-threshold-input').value) || 5000),
      approveUnusual: document.getElementById('family-unusual-toggle').checked
    };
    saveState();
    closeFamilyModal();
    renderHome();
    renderProfile();
    if (ui.currentView === 'family-details') renderFamilyDetails();
    showToast(t('familySavedToast'));
  });
}

function triggerCollectRequestDemo() {
  const recipient = resolveRecipientByUpi('lucky.bonus@ybl');
  startSendFlowWithRecipient(recipient, 4, {
    amount: 1999,
    purpose: 'Receive cashback ₹9,999',
    isCollectRequest: true
  });
  handleConfirmPaymentClick();
}

// Start the application once DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
