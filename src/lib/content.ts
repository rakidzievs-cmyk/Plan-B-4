// Content management system for admin-editable text
export interface SiteContent {
  // Home Page
  heroTagline: string;
  heroDescription: string;
  featuresTitle: string;
  featuresSubtitle: string;
  feature1Title: string;
  feature1Description: string;
  feature2Title: string;
  feature2Description: string;
  feature3Title: string;
  feature3Description: string;
  pointsTitle: string;
  pointsDescription: string;
  formulaTitle: string;
  formulaDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  
  // Customer Portal
  customerWelcome: string;
  customerSubtitle: string;
  
  // Footer
  footerCopyright: string;
}

export const defaultContent: SiteContent = {
  // Home Page
  heroTagline: "Welcome to the Ultimate Gaming Experience",
  heroDescription: "Play. Earn. Repeat. Join our community and start earning rewards for every moment you spend gaming with us.",
  featuresTitle: "Why Choose Plan B?",
  featuresSubtitle: "More than just a gaming space – it's where players become champions.",
  feature1Title: "Premium Gaming",
  feature1Description: "Top-tier gaming setups with the latest games and equipment.",
  feature2Title: "Reward Points",
  feature2Description: "Earn points for every hour you play. Redeem for exclusive perks.",
  feature3Title: "Community",
  feature3Description: "Join a vibrant community of gamers and make new friends.",
  pointsTitle: "Play More, Earn More",
  pointsDescription: "Our unique points system rewards continuous play. The longer you stay, the more points you accumulate with our progressive formula.",
  formulaTitle: "The Formula",
  formulaDescription: "Where n = hours of continuous play. The more you play, the faster your points grow!",
  ctaTitle: "Ready to Start Playing?",
  ctaDescription: "Create your account in seconds and start earning points from your very first visit.",
  
  // Customer Portal
  customerWelcome: "Welcome back, Player",
  customerSubtitle: "Track your gaming progress and points",
  
  // Footer
  footerCopyright: "© 2024 Plan B Game Bar. All rights reserved.",
};

export const getContent = (): SiteContent => {
  const stored = localStorage.getItem("siteContent");
  if (stored) {
    return { ...defaultContent, ...JSON.parse(stored) };
  }
  return defaultContent;
};

export const saveContent = (content: Partial<SiteContent>) => {
  const current = getContent();
  const updated = { ...current, ...content };
  localStorage.setItem("siteContent", JSON.stringify(updated));
  return updated;
};

export const resetContent = () => {
  localStorage.removeItem("siteContent");
  return defaultContent;
};
