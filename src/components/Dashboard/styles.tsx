"use client";

import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.4;
    transform: scale(0.85);
  }
`;

export const DashboardContainer = styled.div<{ $compact?: boolean }>`
  min-height: 100vh;
  width: 100%;
  background-color: var(--bg-primary, #f2ede6);
  color: var(--text-primary, #0f0e0e);
  display: flex;
  flex-direction: column;
  transition: background-color 0.25s ease, color 0.25s ease;

  &[data-theme="dark"] {
    --bg-primary: #141214;
    --bg-secondary: #1e1a1d;
    --bg-off-white: #262124;
    --header-bg: rgba(24, 20, 23, 0.88);
    --welcome-bg: linear-gradient(
      135deg,
      rgba(44, 33, 38, 0.96) 0%,
      rgba(30, 26, 29, 0.96) 100%
    );
    --text-primary: #f5f0eb;
    --text-secondary: #b5aba5;
    --text-wine-red: #f09495;
    --border-primary: #3b3237;
    --border-secondary: #2d262a;
    --bg-success: rgba(22, 101, 52, 0.24);
    --text-success: #86efac;
    --bg-error: rgba(153, 27, 27, 0.25);
    --text-error: #fca5a5;
    --box-shadow: 0px 0px 2px 0px rgba(0, 0, 0, 0.4);
  }

  ${({ $compact }) =>
    $compact &&
    `
    main {
      gap: var(--spacing-16);
      padding-top: var(--spacing-24);
      padding-bottom: var(--spacing-40);
    }
  `}
`;

export const DashboardHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: var(--header-bg, rgba(255, 255, 255, 0.88));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-secondary, #e8dfdf);
  padding: var(--spacing-16) var(--horizontal-padding, 72px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-16);

  @media (max-width: 767px) {
    padding: var(--spacing-14) var(--horizontal-padding, 20px);
  }
`;

export const BrandSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-12);
`;

export const BrandLogo = styled.span`
  font-size: var(--font-size-h5, 24px);
  font-weight: var(--font-weight-bold, 700);
  color: var(--text-wine-red, #4d0908);
  letter-spacing: -0.02em;
  text-decoration: none;
`;

export const UserNavSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-16);
`;

export const UserPill = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-10);
  padding: var(--spacing-6) var(--spacing-14);
  background: var(--bg-primary, #f2ede6);
  border: 1px solid var(--border-primary, #d3c6be);
  border-radius: var(--spacing-50, 50px);
`;

export const UserAvatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--wine-red, #4d0908);
  color: var(--text-white, #ffffff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: var(--font-weight-semibold, 600);
  text-transform: uppercase;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const UserMeta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.2;

  .name {
    font-size: 13px;
    font-weight: var(--font-weight-semibold, 600);
    color: var(--text-primary, #0f0e0e);
    max-width: 140px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .role {
    font-size: 11px;
    color: var(--text-secondary, #595b59);
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export const DashboardContent = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-40) var(--horizontal-padding, 72px) var(--spacing-80);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);

  @media (max-width: 1179px) {
    padding: var(--spacing-32) var(--horizontal-padding, 24px) var(--spacing-60);
  }

  @media (max-width: 767px) {
    padding: var(--spacing-24) var(--horizontal-padding, 20px) var(--spacing-40);
    gap: var(--spacing-24);
  }
`;

export const WelcomeCard = styled.div`
  background: var(
    --welcome-bg,
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(248, 245, 245, 0.9) 100%
    )
  );
  border: 1px solid var(--border-secondary, #e8dfdf);
  border-radius: var(--radius-8, 8px);
  padding: var(--spacing-32);
  box-shadow: var(--box-shadow);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-20);
  flex-wrap: wrap;

  @media (max-width: 767px) {
    padding: var(--spacing-20);
  }
`;

export const WelcomeText = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  h1 {
    font-size: var(--font-size-h4, 32px);
    font-weight: var(--font-weight-bold, 700);
    color: var(--text-primary, #0f0e0e);
    letter-spacing: -0.02em;
    margin: 0;

    @media (max-width: 767px) {
      font-size: var(--font-size-h5, 24px);
    }
  }

  p {
    font-size: var(--font-size-body-xs, 16px);
    color: var(--text-secondary, #595b59);
    margin: 0;
  }
`;

export const LiveBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);
  padding: var(--spacing-6) var(--spacing-16);
  background: var(--bg-secondary, #ffffff);
  border: 1px solid var(--border-primary, #d3c6be);
  border-radius: var(--spacing-50, 50px);
  font-size: var(--font-size-body-xxs, 14px);
  font-weight: var(--font-weight-medium, 500);
  color: var(--text-secondary, #595b59);
  box-shadow: var(--box-shadow);
`;

export const StatusDot = styled.span`
  width: var(--spacing-8, 8px);
  height: var(--spacing-8, 8px);
  border-radius: 50%;
  background-color: var(--status-dot, #68fb7f);
  display: inline-block;
  animation: ${pulse} 2s infinite ease-in-out;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-16);

  @media (max-width: 991px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: var(--bg-secondary, #ffffff);
  border: 1px solid var(--border-secondary, #e8dfdf);
  border-radius: var(--radius-8, 8px);
  padding: var(--spacing-20) var(--spacing-24);
  box-shadow: var(--box-shadow);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--box-shadow-secondary);
  }

  .stat-label {
    font-size: 13px;
    font-weight: var(--font-weight-medium, 500);
    color: var(--text-secondary, #595b59);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .stat-value {
    font-size: 28px;
    font-weight: var(--font-weight-bold, 700);
    color: var(--text-primary, #0f0e0e);
    line-height: 1.1;
  }

  .stat-footer {
    display: flex;
    align-items: center;
    gap: var(--spacing-6);
    font-size: 12px;
    color: var(--text-secondary, #595b59);

    .trend-up {
      color: var(--text-success-trend, #15803d);
      font-weight: var(--font-weight-semibold, 600);
    }
  }
`;

export const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-24);

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: var(--bg-secondary, #ffffff);
  border: 1px solid var(--border-secondary, #e8dfdf);
  border-radius: var(--radius-8, 8px);
  padding: var(--spacing-28);
  box-shadow: var(--box-shadow);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-20);

  @media (max-width: 767px) {
    padding: var(--spacing-20);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-12);
  border-bottom: 1px solid var(--border-secondary, #e8dfdf);
  padding-bottom: var(--spacing-16);

  h2 {
    font-size: 18px;
    font-weight: var(--font-weight-bold, 700);
    color: var(--text-primary, #0f0e0e);
    margin: 0;
  }

  .subtitle {
    font-size: 13px;
    color: var(--text-secondary, #595b59);
  }
`;

export const WorkflowList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
`;

export const WorkflowItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-14) var(--spacing-16);
  border: 1px solid var(--border-secondary, #e8dfdf);
  border-radius: var(--radius-6, 6px);
  background: var(--bg-off-white, #f8f5f5);
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: var(--border-primary, #d3c6be);
    background: var(--bg-secondary, #ffffff);
  }

  .wf-info {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-4);

    .wf-name {
      font-size: 14px;
      font-weight: var(--font-weight-semibold, 600);
      color: var(--text-primary, #0f0e0e);
    }

    .wf-meta {
      font-size: 12px;
      color: var(--text-secondary, #595b59);
    }
  }

  .wf-status {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-6);
    padding: var(--spacing-4) var(--spacing-10);
    border-radius: var(--spacing-50, 50px);
    font-size: 12px;
    font-weight: var(--font-weight-medium, 500);
    background: var(--bg-success, #dcfce7);
    color: var(--text-success, #166534);

    ${StatusDot} {
      width: 6px;
      height: 6px;
    }
  }
`;

export const AccountDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
`;

export const DetailRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);

  .label {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--text-secondary, #595b59);
    font-weight: var(--font-weight-medium, 500);
  }

  .value {
    font-size: 14px;
    font-weight: var(--font-weight-semibold, 600);
    color: var(--text-primary, #0f0e0e);
    word-break: break-all;

    &.status-active {
      color: var(--text-success, #166534);
    }

    &.status-pending {
      color: var(--orange, #d76a41);
    }

    &.user-id {
      font-size: 12px;
      font-family: var(--font-mono, monospace);
    }
  }
`;

export const QuickActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-10);
  margin-top: var(--spacing-8);
`;

export const LoadingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: var(--spacing-16);
  background-color: var(--bg-primary, #f2ede6);
  color: var(--text-secondary, #595b59);
`;

export const ActivityForm = styled.form`
  display: flex;
  gap: var(--spacing-10);
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const TextInput = styled.input`
  width: 100%;
  padding: var(--spacing-10) var(--spacing-12);
  border: 1px solid var(--border-primary, #d3c6be);
  border-radius: var(--radius-6, 6px);
  background: var(--bg-off-white, #f8f5f5);
  color: var(--text-primary, #0f0e0e);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:focus {
    border-color: var(--wine-red, #4d0908);
    background: var(--bg-secondary, #ffffff);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: var(--spacing-10) var(--spacing-12);
  border: 1px solid var(--border-primary, #d3c6be);
  border-radius: var(--radius-6, 6px);
  background: var(--bg-off-white, #f8f5f5);
  color: var(--text-primary, #0f0e0e);
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  min-height: 76px;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:focus {
    border-color: var(--wine-red, #4d0908);
    background: var(--bg-secondary, #ffffff);
  }
`;

export const CategorySelect = styled.select`
  padding: var(--spacing-10) var(--spacing-12);
  border: 1px solid var(--border-primary, #d3c6be);
  border-radius: var(--radius-6, 6px);
  background: var(--bg-off-white, #f8f5f5);
  color: var(--text-primary, #0f0e0e);
  font-size: 13px;
  outline: none;

  &:focus {
    border-color: var(--wine-red, #4d0908);
  }
`;

export const ProfileForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-14);
`;

export const FormField = styled.label`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

  span {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--text-secondary, #595b59);
    font-weight: var(--font-weight-medium, 500);
  }
`;

export const FormActions = styled.div`
  display: flex;
  gap: var(--spacing-10);
  margin-top: var(--spacing-4);
`;

export const FeedbackBanner = styled.div<{ $variant: "success" | "error" }>`
  padding: var(--spacing-10) var(--spacing-12);
  border-radius: var(--radius-6, 6px);
  font-size: 13px;
  font-weight: var(--font-weight-medium, 500);
  background: ${({ $variant }) =>
    $variant === "success"
      ? "var(--bg-success, #dcfce7)"
      : "var(--bg-error, #fee2e2)"};
  color: ${({ $variant }) =>
    $variant === "success"
      ? "var(--text-success, #166534)"
      : "var(--text-error, #991b1b)"};
`;

export const EmptyState = styled.div`
  padding: var(--spacing-24);
  text-align: center;
  border: 1px dashed var(--border-primary, #d3c6be);
  border-radius: var(--radius-6, 6px);
  color: var(--text-secondary, #595b59);
  font-size: 14px;
`;

export const CategoryBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  padding: var(--spacing-4) var(--spacing-10);
  border-radius: var(--spacing-50, 50px);
  font-size: 12px;
  font-weight: var(--font-weight-medium, 500);
  text-transform: capitalize;
  background: var(--bg-primary, #f2ede6);
  color: var(--text-wine-red, #4d0908);
  border: 1px solid var(--border-secondary, #e8dfdf);
  flex-shrink: 0;
`;

export const ThemeToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  padding: var(--spacing-8) var(--spacing-12);
  border-radius: var(--spacing-50, 50px);
  border: 1px solid var(--border-primary, #d3c6be);
  background: var(--bg-primary, #f2ede6);
  color: var(--text-primary, #0f0e0e);
  font-size: 13px;
  font-weight: var(--font-weight-medium, 500);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover:not(:disabled) {
    border-color: var(--text-wine-red, #4d0908);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const AvatarUploadRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-14);
`;

export const ProfileAvatarLarge = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--wine-red, #4d0908);
  color: var(--text-white, #ffffff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: var(--font-weight-bold, 700);
  text-transform: uppercase;
  flex-shrink: 0;
  overflow: hidden;
  border: 2px solid var(--border-primary, #d3c6be);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const AvatarActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  flex: 1;

  .avatar-buttons {
    display: flex;
    gap: var(--spacing-8);
    flex-wrap: wrap;
  }

  .avatar-hint {
    font-size: 12px;
    color: var(--text-secondary, #595b59);
  }
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

export const SettingsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-12);
`;

export const SettingRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-16);
  padding: var(--spacing-12) var(--spacing-14);
  border: 1px solid var(--border-secondary, #e8dfdf);
  border-radius: var(--radius-6, 6px);
  background: var(--bg-off-white, #f8f5f5);
`;

export const SettingInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  .setting-title {
    font-size: 14px;
    font-weight: var(--font-weight-semibold, 600);
    color: var(--text-primary, #0f0e0e);
  }

  .setting-desc {
    font-size: 12px;
    color: var(--text-secondary, #595b59);
  }
`;

export const ToggleSwitch = styled.button<{ $checked: boolean }>`
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 999px;
  border: 1px solid
    ${({ $checked }) =>
      $checked ? "var(--wine-red, #4d0908)" : "var(--border-primary, #d3c6be)"};
  background: ${({ $checked }) =>
    $checked ? "var(--wine-red, #4d0908)" : "var(--border-secondary, #e8dfdf)"};
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: 2px;
    left: ${({ $checked }) => ($checked ? "22px" : "2px")};
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
    transition: left 0.2s ease;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

