"use client";

import styled from "styled-components";

export const PageShell = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
`;

export const TopNavbar = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  background: rgba(242, 237, 230, 0.82);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(211, 198, 190, 0.65);
`;

export const NavbarInner = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: var(--spacing-14) var(--horizontal-padding, 72px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-16);

  @media (max-width: 767px) {
    padding: var(--spacing-14) var(--horizontal-padding, 20px);
  }
`;

export const BrandLogo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 22px;
  font-weight: var(--font-weight-bold, 700);
  color: var(--text-wine-red, #4d0908);
  letter-spacing: -0.03em;
  text-decoration: none;

  .brand-mark {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: linear-gradient(135deg, #612525 0%, #4d0908 100%);
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    box-shadow: 0 4px 12px rgba(77, 9, 8, 0.25);
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-10);
`;

export const NavLink = styled.a`
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  color: var(--text-secondary);
  text-decoration: none;
  padding: var(--spacing-8) var(--spacing-12);
  border-radius: 999px;
  transition: color 0.2s ease, background-color 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background: rgba(77, 9, 8, 0.05);
  }

  @media (max-width: 700px) {
    display: none;
  }
`;

export const HeroWrapper = styled.section`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: var(--spacing-64, 64px);
  padding-bottom: var(--spacing-80, 80px);
  background:
    radial-gradient(
      65% 50% at 50% 0%,
      rgba(240, 148, 149, 0.18) 0%,
      rgba(242, 237, 230, 0) 70%
    ),
    radial-gradient(
      40% 35% at 80% 20%,
      rgba(77, 9, 8, 0.07) 0%,
      rgba(242, 237, 230, 0) 70%
    ),
    var(--bg-primary);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(77, 9, 8, 0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(77, 9, 8, 0.04) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 75% 65% at 50% 30%, #000 35%, transparent 100%);
    -webkit-mask-image: radial-gradient(
      ellipse 75% 65% at 50% 30%,
      #000 35%,
      transparent 100%
    );
    pointer-events: none;
  }

  @media (max-width: 767px) {
    padding-top: var(--spacing-40, 40px);
    padding-bottom: var(--spacing-48, 48px);
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 960px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  padding: 6px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border-primary);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--spacing-24);
  box-shadow: 0 4px 16px rgba(77, 9, 8, 0.06);

  span.highlight {
    color: var(--text-wine-red, #4d0908);
    font-weight: var(--font-weight-semibold);
  }

  span.divider {
    color: var(--border-primary);
  }
`;

export const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--status-dot);
  box-shadow: 0 0 0 3px rgba(104, 251, 127, 0.25);
  display: inline-block;
  animation: pulse 2s infinite ease-in-out;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.45;
      transform: scale(0.85);
    }
  }
`;

export const HeroTitle = styled.h1`
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.06;
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  letter-spacing: -0.03em;
  margin: 0;
  max-width: 780px;
`;

export const HeroHighlight = styled.span`
  background: linear-gradient(135deg, #4d0908 0%, #9b2c2c 60%, #d76a41 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const HeroDescription = styled.p`
  font-size: 18px;
  line-height: 1.6;
  font-weight: var(--font-weight-regular);
  color: var(--text-secondary);
  max-width: 620px;
  margin: var(--spacing-20) auto 0;

  @media (max-width: 767px) {
    font-size: 16px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-14);
  margin-top: var(--spacing-32);
  flex-wrap: wrap;

  @media (max-width: 767px) {
    width: 100%;
    flex-direction: column;
    gap: var(--spacing-12);

    & > * {
      width: 100%;
    }
  }
`;

export const TechStackWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-8);
  margin-top: var(--spacing-28);
`;

export const TechBadge = styled.span`
  padding: 5px 14px;
  font-size: 12px;
  font-weight: var(--font-weight-medium);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--border-secondary);
  color: var(--text-secondary);
  border-radius: 999px;
`;

export const PreviewShell = styled.div`
  position: relative;
  width: 100%;
  max-width: 940px;
  margin: var(--spacing-48, 48px) auto 0;

  &::before {
    content: "";
    position: absolute;
    inset: -16px 24px -20px;
    background: radial-gradient(
      ellipse at center,
      rgba(77, 9, 8, 0.14) 0%,
      rgba(240, 148, 149, 0.12) 45%,
      transparent 75%
    );
    filter: blur(24px);
    z-index: 0;
    pointer-events: none;
  }
`;

export const PreviewCard = styled.div`
  position: relative;
  z-index: 1;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--border-primary);
  border-radius: 16px;
  box-shadow:
    0 24px 60px rgba(77, 9, 8, 0.1),
    0 2px 8px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  text-align: left;
`;

export const PreviewTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  background: var(--bg-off-white);
  border-bottom: 1px solid var(--border-secondary);

  .dots {
    display: flex;
    gap: 6px;

    span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--border-primary);
    }

    span:first-child {
      background: #e58b88;
    }

    span:nth-child(2) {
      background: #e7c67e;
    }

    span:nth-child(3) {
      background: #87cfa0;
    }
  }

  .url {
    font-size: 12px;
    font-family: var(--font-mono);
    color: var(--text-secondary);
    background: var(--bg-secondary);
    padding: 3px 12px;
    border-radius: 999px;
    border: 1px solid var(--border-secondary);
  }

  .theme-pill {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-wine-red);
    background: var(--bg-primary);
    padding: 3px 10px;
    border-radius: 999px;
    border: 1px solid var(--border-primary);
  }
`;

export const PreviewLayout = styled.div`
  display: grid;
  grid-template-columns: 185px 1fr;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`;

export const PreviewSidebar = styled.aside`
  background: var(--bg-off-white);
  border-right: 1px solid var(--border-secondary);
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  .sidebar-user {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    margin-bottom: 10px;
    background: var(--bg-secondary);
    border: 1px solid var(--border-secondary);
    border-radius: 10px;

    .avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: linear-gradient(135deg, #612525 0%, #4d0908 100%);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;

      strong {
        font-size: 12px;
        color: var(--text-primary);
      }

      span {
        font-size: 10px;
        color: var(--text-secondary);
      }
    }
  }

  .nav-item {
    padding: 8px 10px;
    border-radius: 7px;
    font-size: 12px;
    font-weight: 500;
    color: var(--text-secondary);

    &.active {
      background: rgba(77, 9, 8, 0.08);
      color: var(--text-wine-red);
      font-weight: 600;
    }
  }

  @media (max-width: 767px) {
    display: none;
  }
`;

export const PreviewBody = styled.div`
  padding: 20px;
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: 16px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    padding: 16px;
  }
`;

export const PreviewPanel = styled.div`
  background: var(--bg-off-white);
  border: 1px solid var(--border-secondary);
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  .panel-title {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    font-weight: var(--font-weight-semibold);
    color: var(--text-secondary);
  }
`;

export const PreviewRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-secondary);
  border-radius: 8px;
  font-size: 13px;

  .row-meta {
    color: var(--text-secondary);
    font-size: 11px;
    margin-top: 2px;
  }

  .pill {
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    background: var(--bg-primary);
    color: var(--text-wine-red);
    border: 1px solid var(--border-secondary);
    flex-shrink: 0;
  }
`;

export const FeaturesSection = styled.section`
  width: 100%;
  padding: var(--spacing-80, 80px) 0;
  border-top: 1px solid var(--border-secondary);
  background: var(--bg-secondary);
`;

export const SectionHeader = styled.div`
  text-align: center;
  max-width: 640px;
  margin: 0 auto var(--spacing-48, 48px);

  .eyebrow {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--text-wine-red);
    margin-bottom: 10px;
  }

  h2 {
    font-size: clamp(26px, 4vw, 38px);
    font-weight: var(--font-weight-bold);
    color: var(--text-primary);
    margin: 0 0 12px;
    letter-spacing: -0.02em;
  }

  p {
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-secondary);
    margin: 0;
  }
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-24);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.div`
  background: var(--bg-off-white);
  border: 1px solid var(--border-secondary);
  border-radius: 14px;
  padding: var(--spacing-28, 28px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--border-primary);
    box-shadow: 0 14px 32px rgba(77, 9, 8, 0.07);
  }

  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .step-num {
    font-size: 12px;
    font-family: var(--font-mono);
    font-weight: 700;
    color: var(--text-muted-rose, #a88786);
  }

  .tag {
    padding: 4px 11px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: var(--font-weight-semibold);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    background: var(--bg-secondary);
    color: var(--text-wine-red);
    border: 1px solid var(--border-primary);
  }

  h3 {
    margin: 6px 0 0;
    font-size: 20px;
    font-weight: var(--font-weight-bold);
    color: var(--text-primary);
    letter-spacing: -0.01em;
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.65;
    color: var(--text-secondary);
  }
`;

export const WorkflowSection = styled.section`
  width: 100%;
  padding: var(--spacing-80, 80px) 0;
  background: var(--bg-primary);
  border-top: 1px solid var(--border-secondary);
`;

export const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-24);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const StepCard = styled.div`
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--border-primary);
  border-radius: 14px;
  padding: var(--spacing-24);
  display: flex;
  flex-direction: column;
  gap: 8px;

  .step-badge {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--wine-red, #4d0908);
    color: #ffffff;
    font-size: 13px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 6px;
  }

  h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 700;
    color: var(--text-primary);
  }

  p {
    margin: 0;
    font-size: 14px;
    line-height: 1.55;
    color: var(--text-secondary);
  }
`;

export const CtaSection = styled.section`
  width: 100%;
  padding: 0 0 var(--spacing-80, 80px);
  background: var(--bg-primary);
`;

export const CtaBanner = styled.div`
  background: linear-gradient(135deg, #612525 0%, #4d0908 55%, #2e0505 100%);
  border-radius: 18px;
  padding: 48px 40px;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  box-shadow: 0 24px 48px rgba(77, 9, 8, 0.22);

  h2 {
    margin: 0 0 8px;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #ffffff;
  }

  p {
    margin: 0;
    font-size: 15px;
    color: rgba(255, 255, 255, 0.8);
    max-width: 520px;
  }

  @media (max-width: 767px) {
    padding: 32px 24px;
  }
`;

export const Footer = styled.footer`
  margin-top: auto;
  width: 100%;
  border-top: 1px solid var(--border-secondary);
  background: var(--bg-secondary);
`;

export const FooterInner = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: var(--spacing-24) var(--horizontal-padding, 72px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-16);
  flex-wrap: wrap;
  font-size: 13px;
  color: var(--text-secondary);

  .links {
    display: flex;
    gap: var(--spacing-16);

    a {
      color: var(--text-secondary);
      text-decoration: none;

      &:hover {
        color: var(--text-wine-red);
      }
    }
  }

  @media (max-width: 767px) {
    padding: var(--spacing-20) var(--horizontal-padding, 20px);
  }
`;
