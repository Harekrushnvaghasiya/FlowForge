import { Images } from "@/assets/images";
import { HomeHeroData, AuthPageData } from "@/global/appTypes";

export const homeHeroData: HomeHeroData = {
  badge: {
    highlight: "FlowForge Workspace",
    text: "Personal Activity & Profile Hub",
  },
  title: {
    prefix: "Organize your work, ",
    highlight: "stay in flow.",
  },
  description:
    "Your individual workspace to track daily milestones, customize your profile and avatar, and keep your preferences synced across every session.",
  buttons: {
    primary: {
      label: "Start Free Workspace",
      href: "/signup",
    },
    secondary: {
      label: "Explore Features",
      href: "#features",
      isExternal: false,
    },
  },
  highlights: [
    "Personalized Dashboard",
    "Real-Time Activity Feed",
    "Light & Dark Themes",
    "Custom Avatar & Bio",
    "Session Synced",
  ],
  features: [
    {
      tag: "Activity",
      title: "Personal Activity Feed",
      description:
        "Log workspace notes, automation milestones, and security updates with instant PostgreSQL persistence.",
    },
    {
      tag: "Identity",
      title: "Custom Profile & Avatar",
      description:
        "Upload a profile photo, set your role and timezone, and tailor your workspace bio to match your focus.",
    },
    {
      tag: "Preferences",
      title: "Light & Dark Workspace",
      description:
        "Switch between warm ivory and charcoal dark mode, compact layout, and notification preferences per account.",
    },
  ],
};

export const signInData: AuthPageData = {
  title: "Log In",
  submitButtonText: "Log In",
  forgotPasswordText: "Forgot password?",
  forgotPasswordHref: "/forgot-password",
  dividerText: "or",
  socialButtons: {
    googleText: "Google",
    facebookText: "Facebook",
  },
  bottomPrompt: {
    text: "Don't have an account?",
    actionText: "Sign Up",
    actionHref: "/signup",
  },
  quote: {
    quoteText: {
      start: "The future belongs to those who ",
      highlight1: "believe",
      middle: " in the ",
      highlight2: "beauty of their dreams.",
    },
    author: "- Eleanor Roosevelt",
    imageUrl:Images.SignInBg,
    imageAlt: "Minimalist workspace desk with chair",
  },
};

export const signUpData: AuthPageData = {
  title: "Sign Up",
  submitButtonText: "Sign Up",
  dividerText: "or",
  socialButtons: {
    googleText: "Google",
    facebookText: "Facebook",
  },
  bottomPrompt: {
    text: "Already have an account?",
    actionText: "Log In",
    actionHref: "/signin",
  },
  quote: {
    quoteText: {
      start: "The only way to ",
      highlight1: "do great work",
      middle: " is to ",
      highlight2: "love what you do.",
    },
    author: "- Steve Jobs",
    imageUrl:Images.SignUpBg  ,
    imageAlt: "Green eucalyptus stems in a glass vase",
  },
};