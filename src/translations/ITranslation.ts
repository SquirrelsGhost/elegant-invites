export interface IMetaCopy {
  title: string;
  description: string;
  tags: string[];
  url: string;
}

export interface ITranslation {
  HomeMeta: IMetaCopy;
  TemplatesMeta: IMetaCopy;
  PricingMeta: IMetaCopy;
  LegalMeta: IMetaCopy;
  PrivacyMeta: IMetaCopy;
  TermsMeta: IMetaCopy;
  LoginMeta: IMetaCopy;
  Nav: {
    templates: string;
    pricing: string;
    studio: string;
    login: string;
    account: string;
  };
  Hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustLine: string;
  };
  Showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    previewCta: string;
    customizeCta: string;
    allTemplatesCta: string;
    categories: Record<"all" | "wedding" | "engagement" | "sunnet" | "kina" | "vip-soiree", string>;
  };
  HowItWorks: {
    eyebrow: string;
    title: string;
    steps: readonly { num: string; title: string; desc: string }[];
  };
  Pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    oneTimeLabel: string;
    ctaLabel: string;
    tierFeatures: Record<"essential" | "signature" | "royal", readonly string[]>;
  };
  InvitePreview: {
    rsvpTitle: string;
    nameLabel: string;
    emailLabel: string;
    attendingYes: string;
    attendingNo: string;
    guestsLabel: string;
    noteLabel: string;
    rsvpMessageLabel: string;
    submitLabel: string;
    successMessage: string;
    craftedBadge: string;
    tapToOpen: string;
    replayEnvelope: string;
    countdownDays: string;
    countdownHours: string;
    countdownMinutes: string;
    countdownSeconds: string;
    eventDayLabel: string;
    scheduleTitle: string;
    addToCalendar: string;
    openMaps: string;
    shareWhatsApp: string;
    dressCodeLabel: string;
    invitedEyebrow: string;
    rsvpAgain: string;
    rsvpError: string;
  };
  Studio: {
    title: string;
    subtitle: string;
    newInvite: string;
    tabEditor: string;
    tabRsvps: string;
    saveDraft: string;
    publishLive: string;
    publishedBadge: string;
    draftBadge: string;
    previewCard: string;
    previewEnvelope: string;
    exportCsv: string;
    copyLink: string;
    shareWhatsApp: string;
    conciergeToggle: string;
    whiteLabelToggle: string;
    unlockPassCta: string;
  };
  Auth: {
    title: string;
    subtitle: string;
    loginTab: string;
    registerTab: string;
    nameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    totpLabel: string;
    submitLogin: string;
    submitRegister: string;
    powSolving: string;
    forgotPasswordLink: string;
    backToLogin: string;
    forgotTitle: string;
    forgotSubtitle: string;
    sendResetLink: string;
    resetSent: string;
    resetTitle: string;
    resetSubtitle: string;
    newPasswordLabel: string;
    submitReset: string;
    resetDone: string;
    verifyTitle: string;
    verifyPending: string;
    verifySuccess: string;
    verifyError: string;
    goToStudio: string;
    checkoutPaidBanner: string;
  };
  Account: {
    title: string;
    subtitle: string;
    signOut: string;
    openStudio: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    resendVerify: string;
    verifyMailSent: string;
    activeSessions: string;
    passesTitle: string;
    noPasses: string;
    viewInvoice: string;
    passwordTitle: string;
    currentPassword: string;
    newPassword: string;
    updatePassword: string;
    passwordUpdated: string;
  };
  Footer: {
    tagline: string;
    templates: string;
    pricing: string;
    legal: string;
    privacy: string;
    terms: string;
    copyright: string;
  };
}
