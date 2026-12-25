"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/styles/common";
import { HomeHeroSectionProps } from "@/global/appTypes";
import { authClient } from "@/lib/auth-client";
import Button from "@/components/Button";
import { BUTTON_VARIANTS, BUTTON_SIZES } from "@/global/constant";
import {
  PageShell,
  TopNavbar,
  NavbarInner,
  BrandLogo,
  NavActions,
  NavLink,
  HeroWrapper,
  HeroContent,
  StatusBadge,
  StatusDot,
  HeroTitle,
  HeroHighlight,
  HeroDescription,
  ButtonGroup,
  TechStackWrapper,
  TechBadge,
  PreviewShell,
  PreviewCard,
  PreviewTopBar,
  PreviewLayout,
  PreviewSidebar,
  PreviewBody,
  PreviewPanel,
  PreviewRow,
  FeaturesSection,
  SectionHeader,
  FeaturesGrid,
  FeatureCard,
  WorkflowSection,
  StepsGrid,
  StepCard,
  CtaSection,
  CtaBanner,
  Footer,
  FooterInner,
} from "./styles";

const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Create your account",
    description:
      "Sign up in seconds with email and password, backed by secure session cookies.",
  },
  {
    step: "2",
    title: "Personalize your space",
    description:
      "Add your profile photo, role, timezone, bio, and switch between light or dark mode.",
  },
  {
    step: "3",
    title: "Track your daily flow",
    description:
      "Log workspace milestones and view your live stats and activity history from anywhere.",
  },
];

export function HomeHeroSection({ data }: HomeHeroSectionProps) {
  const { badge, title, description, buttons, highlights, features } = data;
  const { data: session } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  return (
    <PageShell>
      {/* Top Navigation */}
      <TopNavbar>
        <NavbarInner>
          <BrandLogo href="/">
            <span className="brand-mark">F</span>
            <span>FlowForge</span>
          </BrandLogo>

          <NavActions>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#workflow">How It Works</NavLink>
            {isAuthenticated ? (
              <Button
                href="/dashboard"
                variant={BUTTON_VARIANTS.BRAND}
                size={BUTTON_SIZES.SM}
              >
                Open Dashboard
              </Button>
            ) : (
              <>
                <Button
                  href="/signin"
                  variant={BUTTON_VARIANTS.SECONDARY}
                  size={BUTTON_SIZES.SM}
                >
                  Sign In
                </Button>
                <Button
                  href="/signup"
                  variant={BUTTON_VARIANTS.BRAND}
                  size={BUTTON_SIZES.SM}
                >
                  Get Started
                </Button>
              </>
            )}
          </NavActions>
        </NavbarInner>
      </TopNavbar>

      {/* Hero Section */}
      <HeroWrapper>
        <Container>
          <HeroContent>
            <StatusBadge>
              <StatusDot />
              <span className="highlight">{badge.highlight}</span>
              <span className="divider">•</span>
              <span>{badge.text}</span>
            </StatusBadge>

            <HeroTitle>
              {title.prefix}
              <HeroHighlight>{title.highlight}</HeroHighlight>
            </HeroTitle>

            <HeroDescription>{description}</HeroDescription>

            <ButtonGroup>
              <Button
                href={isAuthenticated ? "/dashboard" : buttons.primary.href}
                variant={BUTTON_VARIANTS.BRAND}
                size={BUTTON_SIZES.LG}
              >
                {isAuthenticated ? "Go to My Dashboard" : buttons.primary.label}
              </Button>
              <Button
                href={buttons.secondary.href}
                variant={BUTTON_VARIANTS.SECONDARY}
                size={BUTTON_SIZES.LG}
              >
                {buttons.secondary.label}
              </Button>
            </ButtonGroup>

            <TechStackWrapper>
              {highlights.map((item) => (
                <TechBadge key={item}>{item}</TechBadge>
              ))}
            </TechStackWrapper>

            {/* Elevated Workspace Preview */}
            <PreviewShell>
              <PreviewCard>
                <PreviewTopBar>
                  <div className="dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="url">flowforge.app/dashboard</span>
                  <span className="theme-pill">Light / Dark Synced</span>
                </PreviewTopBar>

                <PreviewLayout>
                  <PreviewSidebar>
                    <div className="sidebar-user">
                      <div className="avatar">H</div>
                      <div className="info">
                        <strong>Harry</strong>
                        <span>GTM Engineer</span>
                      </div>
                    </div>
                    <div className="nav-item active">Overview</div>
                    <div className="nav-item">Activity Feed</div>
                    <div className="nav-item">Profile &amp; Avatar</div>
                    <div className="nav-item">Preferences</div>
                  </PreviewSidebar>

                  <PreviewBody>
                    <PreviewPanel>
                      <span className="panel-title">Personal Activity Feed</span>
                      <PreviewRow>
                        <div>
                          <div>Shipped v2.1 workspace onboarding</div>
                          <div className="row-meta">Just now</div>
                        </div>
                        <span className="pill">Workspace</span>
                      </PreviewRow>
                      <PreviewRow>
                        <div>
                          <div>Updated personal profile &amp; photo</div>
                          <div className="row-meta">12m ago</div>
                        </div>
                        <span className="pill">Profile</span>
                      </PreviewRow>
                      <PreviewRow>
                        <div>
                          <div>Enabled dark mode &amp; compact layout</div>
                          <div className="row-meta">1h ago</div>
                        </div>
                        <span className="pill">Preferences</span>
                      </PreviewRow>
                    </PreviewPanel>

                    <PreviewPanel>
                      <span className="panel-title">Workspace Snapshot</span>
                      <PreviewRow>
                        <span>Profile Completion</span>
                        <strong>100%</strong>
                      </PreviewRow>
                      <PreviewRow>
                        <span>Active Sessions</span>
                        <strong>1 device</strong>
                      </PreviewRow>
                      <PreviewRow>
                        <span>Theme Mode</span>
                        <span className="pill">Dark Mode</span>
                      </PreviewRow>
                    </PreviewPanel>
                  </PreviewBody>
                </PreviewLayout>
              </PreviewCard>
            </PreviewShell>
          </HeroContent>
        </Container>
      </HeroWrapper>

      {/* Features Section */}
      <FeaturesSection id="features">
        <Container>
          <SectionHeader>
            <span className="eyebrow">Capabilities</span>
            <h2>Built for your personal workflow</h2>
            <p>
              Everything you need to keep your individual workspace organized,
              personalized, and synced across sessions.
            </p>
          </SectionHeader>

          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={feature.title}>
                <div className="card-top">
                  <span className="tag">{feature.tag}</span>
                  <span className="step-num">0{index + 1}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </Container>
      </FeaturesSection>

      {/* How It Works Section */}
      <WorkflowSection id="workflow">
        <Container>
          <SectionHeader>
            <span className="eyebrow">How It Works</span>
            <h2>Ready in under a minute</h2>
            <p>
              A streamlined personal workspace that adapts to your preferences
              from the first sign-in.
            </p>
          </SectionHeader>

          <StepsGrid>
            {HOW_IT_WORKS_STEPS.map((item) => (
              <StepCard key={item.step}>
                <span className="step-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </StepCard>
            ))}
          </StepsGrid>
        </Container>
      </WorkflowSection>

      {/* Bottom CTA Banner */}
      <CtaSection>
        <Container>
          <CtaBanner>
            <div>
              <h2>Ready to build your personal workspace?</h2>
              <p>
                Create your FlowForge account to track your activity feed,
                upload your avatar, and customize your theme.
              </p>
            </div>
            <Button
              href={isAuthenticated ? "/dashboard" : "/signup"}
              variant={BUTTON_VARIANTS.PRIMARY}
              size={BUTTON_SIZES.LG}
            >
              {isAuthenticated ? "Open Dashboard" : "Create Free Account"}
            </Button>
          </CtaBanner>
        </Container>
      </CtaSection>

      {/* Footer */}
      <Footer>
        <FooterInner>
          <span>FlowForge — Personal Workspace Platform</span>
          <div className="links">
            <Link href="/signin">Sign In</Link>
            <Link href="/signup">Sign Up</Link>
            <Link href="/dashboard">Dashboard</Link>
          </div>
        </FooterInner>
      </Footer>
    </PageShell>
  );
}

export default HomeHeroSection;
