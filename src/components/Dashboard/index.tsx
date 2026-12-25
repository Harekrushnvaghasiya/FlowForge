"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import type {
  DashboardActivityItem,
  DashboardData,
  DashboardProfile,
  DashboardSettings,
} from "@/lib/dashboard";
import Button from "@/components/Button";
import { BUTTON_VARIANTS, BUTTON_SIZES } from "@/global/constant";
import {
  DashboardContainer,
  DashboardHeader,
  BrandSection,
  BrandLogo,
  UserNavSection,
  UserPill,
  UserAvatar,
  UserMeta,
  DashboardContent,
  WelcomeCard,
  WelcomeText,
  LiveBadge,
  StatusDot,
  StatsGrid,
  StatCard,
  MainGrid,
  Card,
  CardHeader,
  WorkflowList,
  WorkflowItem,
  AccountDetails,
  DetailRow,
  QuickActions,
  ActivityForm,
  TextInput,
  TextArea,
  CategorySelect,
  ProfileForm,
  FormField,
  FormActions,
  FeedbackBanner,
  EmptyState,
  CategoryBadge,
  ThemeToggleButton,
  AvatarUploadRow,
  ProfileAvatarLarge,
  AvatarActions,
  HiddenFileInput,
  SettingsList,
  SettingRow,
  SettingInfo,
  ToggleSwitch,
} from "./styles";

interface DashboardProps {
  initialData: DashboardData;
}

const computeProfileCompletion = (profile: DashboardProfile): number => {
  const fields = [
    profile.name,
    profile.role,
    profile.timezone,
    profile.bio,
    profile.image,
  ];
  const filled = fields.filter(
    (value) => typeof value === "string" && value.trim().length > 0
  ).length;
  return Math.round((filled / fields.length) * 100);
};

const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatRelativeTime = (isoString: string): string => {
  const diffSeconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(isoString).getTime()) / 1000)
  );
  if (diffSeconds < 60) return "Just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return formatDate(isoString);
};

const resizeImageToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported."));
          return;
        }
        const scale = Math.max(size / img.width, size / img.height);
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        const dx = (size - drawWidth) / 2;
        const dy = (size - drawHeight) / 2;
        ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

export default function Dashboard({ initialData }: DashboardProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<DashboardProfile>(initialData.profile);
  const [settings, setSettings] = useState<DashboardSettings>(
    initialData.settings
  );
  const [activities, setActivities] = useState<DashboardActivityItem[]>(
    initialData.activities
  );
  const [totalActivities, setTotalActivities] = useState<number>(
    initialData.stats.totalActivities
  );
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Activity composer state
  const [activityTitle, setActivityTitle] = useState("");
  const [activityCategory, setActivityCategory] = useState("workspace");
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [activityError, setActivityError] = useState<string | null>(null);

  // Profile editing state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name ?? "");
  const [imageInput, setImageInput] = useState<string>(profile.image ?? "");
  const [roleInput, setRoleInput] = useState(profile.role ?? "");
  const [timezoneInput, setTimezoneInput] = useState(
    profile.timezone ??
      (typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : "UTC")
  );
  const [bioInput, setBioInput] = useState(profile.bio ?? "");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Settings state
  const [isSavingSetting, setIsSavingSetting] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const displayName =
    profile.name || profile.email.split("@")[0] || "FlowForge Creator";
  const userInitial = displayName.charAt(0).toUpperCase();
  const profileCompletion = computeProfileCompletion(profile);
  const isDark = settings.theme === "dark";

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      router.push("/signin");
      router.refresh();
    } catch (err) {
      console.error("Sign out error:", err);
      router.push("/signin");
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = activityTitle.trim();
    if (!trimmed) return;

    setActivityError(null);
    setIsAddingActivity(true);

    try {
      const res = await fetch("/api/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmed, category: activityCategory }),
      });

      const data = await res.json();
      if (!res.ok) {
        setActivityError(data.error || "Could not log activity.");
        return;
      }

      setActivities((prev) => [data.activity, ...prev].slice(0, 20));
      setTotalActivities((prev) => prev + 1);
      setActivityTitle("");
    } catch {
      setActivityError("Network error. Please try again.");
    } finally {
      setIsAddingActivity(false);
    }
  };

  const handleImageFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProfileFeedback(null);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setImageInput(dataUrl);
    } catch (err) {
      setProfileFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Could not process image.",
      });
    } finally {
      e.target.value = "";
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileFeedback(null);
    setIsSavingProfile(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput,
          image: imageInput.trim() || null,
          role: roleInput,
          timezone: timezoneInput,
          bio: bioInput,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setProfileFeedback({
          type: "error",
          message: data.error || "Failed to update profile.",
        });
        return;
      }

      setProfile(data.profile);
      setImageInput(data.profile.image ?? "");
      if (data.activity) {
        setActivities((prev) => [data.activity, ...prev].slice(0, 20));
        setTotalActivities((prev) => prev + 1);
      }
      setIsEditingProfile(false);
      setProfileFeedback({
        type: "success",
        message: "Profile updated and saved.",
      });
      router.refresh();
    } catch {
      setProfileFeedback({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleCancelEdit = () => {
    setNameInput(profile.name ?? "");
    setImageInput(profile.image ?? "");
    setRoleInput(profile.role ?? "");
    setTimezoneInput(profile.timezone ?? "");
    setBioInput(profile.bio ?? "");
    setProfileFeedback(null);
    setIsEditingProfile(false);
  };

  const updateSetting = async (patch: Partial<DashboardSettings>) => {
    const previous = settings;
    const optimistic = { ...settings, ...patch };
    setSettings(optimistic);
    setSettingsFeedback(null);
    setIsSavingSetting(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });

      const data = await res.json();
      if (!res.ok) {
        setSettings(previous);
        setSettingsFeedback({
          type: "error",
          message: data.error || "Could not save setting.",
        });
        return;
      }

      setSettings(data.settings);
    } catch {
      setSettings(previous);
      setSettingsFeedback({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSavingSetting(false);
    }
  };

  return (
    <DashboardContainer
      data-theme={settings.theme}
      $compact={settings.compactMode}
    >
      {/* Top Navigation Bar */}
      <DashboardHeader>
        <BrandSection>
          <Link href="/" style={{ textDecoration: "none" }}>
            <BrandLogo>FlowForge</BrandLogo>
          </Link>
          <LiveBadge>
            <StatusDot />
            <span>Personal Workspace</span>
          </LiveBadge>
        </BrandSection>

        <UserNavSection>
          <ThemeToggleButton
            type="button"
            onClick={() => updateSetting({ theme: isDark ? "light" : "dark" })}
            disabled={isSavingSetting}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            <span>{isDark ? "☀ Light" : "☾ Dark"}</span>
          </ThemeToggleButton>

          <UserPill>
            <UserAvatar>
              {profile.image ? (
                <img src={profile.image} alt={displayName} />
              ) : (
                userInitial
              )}
            </UserAvatar>
            <UserMeta>
              <span className="name">{displayName}</span>
              <span className="role">{profile.role || profile.email}</span>
            </UserMeta>
          </UserPill>

          <Button
            variant={BUTTON_VARIANTS.SECONDARY}
            size={BUTTON_SIZES.SM}
            onClick={handleSignOut}
            disabled={isSigningOut}
            isLoading={isSigningOut}
          >
            Sign Out
          </Button>
        </UserNavSection>
      </DashboardHeader>

      {/* Main Dashboard Content */}
      <DashboardContent>
        {/* Welcome Section */}
        <WelcomeCard>
          <WelcomeText>
            <h1>Welcome back, {displayName}!</h1>
            <p>
              {profile.bio
                ? profile.bio
                : "Your personal FlowForge workspace is ready. Customize your profile, avatar, and theme below."}
            </p>
          </WelcomeText>

          <Button
            variant={BUTTON_VARIANTS.BRAND}
            size={BUTTON_SIZES.SM}
            onClick={() => setIsEditingProfile(true)}
          >
            {profileCompletion < 100 ? "Complete Profile" : "Edit Profile"}
          </Button>
        </WelcomeCard>

        {/* 4 Personalized Overview Metric Cards */}
        <StatsGrid>
          <StatCard>
            <span className="stat-label">Profile Completion</span>
            <span className="stat-value">{profileCompletion}%</span>
            <div className="stat-footer">
              {profileCompletion === 100 ? (
                <span className="trend-up">All details set</span>
              ) : (
                "Add photo, role & bio"
              )}
            </div>
          </StatCard>

          <StatCard>
            <span className="stat-label">Active Sessions</span>
            <span className="stat-value">{initialData.stats.activeSessions}</span>
            <div className="stat-footer">Signed-in devices</div>
          </StatCard>

          <StatCard>
            <span className="stat-label">Activity Events</span>
            <span className="stat-value">{totalActivities}</span>
            <div className="stat-footer">Logged in your feed</div>
          </StatCard>

          <StatCard>
            <span className="stat-label">Member Since</span>
            <span className="stat-value">{initialData.stats.daysActive}d</span>
            <div className="stat-footer">
              Joined {formatDate(profile.createdAt)}
            </div>
          </StatCard>
        </StatsGrid>

        {/* Two-column Main Grid */}
        <MainGrid>
          {/* Left Column: Personal Activity Feed */}
          <Card>
            <CardHeader>
              <h2>Personal Activity Feed</h2>
              <span className="subtitle">{totalActivities} total</span>
            </CardHeader>

            <ActivityForm onSubmit={handleAddActivity}>
              <TextInput
                type="text"
                placeholder="Log a workspace note or milestone..."
                value={activityTitle}
                onChange={(e) => setActivityTitle(e.target.value)}
                maxLength={160}
                required
              />
              <CategorySelect
                value={activityCategory}
                onChange={(e) => setActivityCategory(e.target.value)}
                aria-label="Activity category"
              >
                <option value="workspace">Workspace</option>
                <option value="automation">Automation</option>
                <option value="security">Security</option>
              </CategorySelect>
              <Button
                type="submit"
                variant={BUTTON_VARIANTS.BRAND}
                size={BUTTON_SIZES.SM}
                isLoading={isAddingActivity}
              >
                Log
              </Button>
            </ActivityForm>

            {activityError && (
              <FeedbackBanner $variant="error">{activityError}</FeedbackBanner>
            )}

            <WorkflowList>
              {activities.length === 0 ? (
                <EmptyState>
                  No personal activity yet. Log a note above or update your
                  profile to get started.
                </EmptyState>
              ) : (
                activities.map((item) => (
                  <WorkflowItem key={item.id}>
                    <div className="wf-info">
                      <span className="wf-name">{item.title}</span>
                      <span className="wf-meta">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>
                    <CategoryBadge>{item.category}</CategoryBadge>
                  </WorkflowItem>
                ))
              )}
            </WorkflowList>
          </Card>

          {/* Right Column: Profile & Individual Settings */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <Card>
              <CardHeader>
                <h2>Profile</h2>
                {!isEditingProfile && (
                  <Button
                    variant={BUTTON_VARIANTS.SECONDARY}
                    size={BUTTON_SIZES.SM}
                    onClick={() => {
                      setProfileFeedback(null);
                      setIsEditingProfile(true);
                    }}
                  >
                    Edit
                  </Button>
                )}
              </CardHeader>

              {profileFeedback && (
                <FeedbackBanner $variant={profileFeedback.type}>
                  {profileFeedback.message}
                </FeedbackBanner>
              )}

              {isEditingProfile ? (
                <ProfileForm onSubmit={handleSaveProfile}>
                  <AvatarUploadRow>
                    <ProfileAvatarLarge>
                      {imageInput ? (
                        <img src={imageInput} alt={displayName} />
                      ) : (
                        userInitial
                      )}
                    </ProfileAvatarLarge>
                    <AvatarActions>
                      <div className="avatar-buttons">
                        <HiddenFileInput
                          ref={fileInputRef}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleImageFileChange}
                        />
                        <Button
                          type="button"
                          variant={BUTTON_VARIANTS.SECONDARY}
                          size={BUTTON_SIZES.SM}
                          onClick={() => fileInputRef.current?.click()}
                        >
                          Upload Photo
                        </Button>
                        {imageInput && (
                          <Button
                            type="button"
                            variant={BUTTON_VARIANTS.OUTLINE}
                            size={BUTTON_SIZES.SM}
                            onClick={() => setImageInput("")}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                      <span className="avatar-hint">
                        Upload an image or paste a URL below.
                      </span>
                    </AvatarActions>
                  </AvatarUploadRow>

                  <FormField>
                    <span>Profile Picture URL (Optional)</span>
                    <TextInput
                      type="text"
                      value={imageInput.startsWith("data:") ? "" : imageInput}
                      onChange={(e) => setImageInput(e.target.value)}
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </FormField>

                  <FormField>
                    <span>Full Name</span>
                    <TextInput
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Your name"
                      minLength={2}
                      maxLength={80}
                      required
                    />
                  </FormField>

                  <FormField>
                    <span>Role / Title</span>
                    <TextInput
                      type="text"
                      value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      placeholder="e.g. Full-Stack Developer"
                      maxLength={80}
                    />
                  </FormField>

                  <FormField>
                    <span>Timezone</span>
                    <TextInput
                      type="text"
                      value={timezoneInput}
                      onChange={(e) => setTimezoneInput(e.target.value)}
                      placeholder="e.g. Asia/Kolkata"
                      maxLength={60}
                    />
                  </FormField>

                  <FormField>
                    <span>Bio / Workspace Focus</span>
                    <TextArea
                      value={bioInput}
                      onChange={(e) => setBioInput(e.target.value)}
                      placeholder="What are you building in FlowForge?"
                      maxLength={280}
                    />
                  </FormField>

                  <FormActions>
                    <Button
                      type="submit"
                      variant={BUTTON_VARIANTS.BRAND}
                      size={BUTTON_SIZES.SM}
                      fullWidth
                      isLoading={isSavingProfile}
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant={BUTTON_VARIANTS.OUTLINE}
                      size={BUTTON_SIZES.SM}
                      fullWidth
                      onClick={handleCancelEdit}
                      disabled={isSavingProfile}
                    >
                      Cancel
                    </Button>
                  </FormActions>
                </ProfileForm>
              ) : (
                <AccountDetails>
                  <AvatarUploadRow>
                    <ProfileAvatarLarge>
                      {profile.image ? (
                        <img src={profile.image} alt={displayName} />
                      ) : (
                        userInitial
                      )}
                    </ProfileAvatarLarge>
                    <DetailRow>
                      <span className="label">Full Name</span>
                      <span className="value">{displayName}</span>
                    </DetailRow>
                  </AvatarUploadRow>

                  <DetailRow>
                    <span className="label">Role / Title</span>
                    <span className="value">
                      {profile.role || "Not set yet"}
                    </span>
                  </DetailRow>

                  <DetailRow>
                    <span className="label">Timezone</span>
                    <span className="value">
                      {profile.timezone || "Not set yet"}
                    </span>
                  </DetailRow>

                  <DetailRow>
                    <span className="label">Email Address</span>
                    <span className="value">{profile.email}</span>
                  </DetailRow>

                  <DetailRow>
                    <span className="label">Account Status</span>
                    <span
                      className={`value ${
                        profile.emailVerified
                          ? "status-active"
                          : "status-pending"
                      }`}
                    >
                      {profile.emailVerified
                        ? "Active & Verified"
                        : "Pending Verification"}
                    </span>
                  </DetailRow>
                </AccountDetails>
              )}
            </Card>

            {/* Personal Workspace Settings Card */}
            <Card>
              <CardHeader>
                <h2>Preferences & Settings</h2>
                <span className="subtitle">Saved per user</span>
              </CardHeader>

              {settingsFeedback && (
                <FeedbackBanner $variant={settingsFeedback.type}>
                  {settingsFeedback.message}
                </FeedbackBanner>
              )}

              <SettingsList>
                <SettingRow>
                  <SettingInfo>
                    <span className="setting-title">Dark Mode</span>
                    <span className="setting-desc">
                      Switch your dashboard between light and dark theme
                    </span>
                  </SettingInfo>
                  <ToggleSwitch
                    type="button"
                    role="switch"
                    aria-checked={isDark}
                    aria-label="Toggle dark mode"
                    $checked={isDark}
                    disabled={isSavingSetting}
                    onClick={() =>
                      updateSetting({ theme: isDark ? "light" : "dark" })
                    }
                  />
                </SettingRow>

                <SettingRow>
                  <SettingInfo>
                    <span className="setting-title">Compact Layout</span>
                    <span className="setting-desc">
                      Use tighter spacing across cards and activity items
                    </span>
                  </SettingInfo>
                  <ToggleSwitch
                    type="button"
                    role="switch"
                    aria-checked={settings.compactMode}
                    aria-label="Toggle compact layout"
                    $checked={settings.compactMode}
                    disabled={isSavingSetting}
                    onClick={() =>
                      updateSetting({ compactMode: !settings.compactMode })
                    }
                  />
                </SettingRow>

                <SettingRow>
                  <SettingInfo>
                    <span className="setting-title">Email Notifications</span>
                    <span className="setting-desc">
                      Receive alerts for workspace and account activity
                    </span>
                  </SettingInfo>
                  <ToggleSwitch
                    type="button"
                    role="switch"
                    aria-checked={settings.emailNotifications}
                    aria-label="Toggle email notifications"
                    $checked={settings.emailNotifications}
                    disabled={isSavingSetting}
                    onClick={() =>
                      updateSetting({
                        emailNotifications: !settings.emailNotifications,
                      })
                    }
                  />
                </SettingRow>

                <SettingRow>
                  <SettingInfo>
                    <span className="setting-title">Weekly Digest</span>
                    <span className="setting-desc">
                      Get a weekly summary of your FlowForge activity
                    </span>
                  </SettingInfo>
                  <ToggleSwitch
                    type="button"
                    role="switch"
                    aria-checked={settings.weeklyDigest}
                    aria-label="Toggle weekly digest"
                    $checked={settings.weeklyDigest}
                    disabled={isSavingSetting}
                    onClick={() =>
                      updateSetting({ weeklyDigest: !settings.weeklyDigest })
                    }
                  />
                </SettingRow>
              </SettingsList>

              <QuickActions>
                <Button
                  href="/"
                  variant={BUTTON_VARIANTS.SECONDARY}
                  size={BUTTON_SIZES.SM}
                  fullWidth
                >
                  Back to Home
                </Button>
                <Button
                  variant={BUTTON_VARIANTS.OUTLINE}
                  size={BUTTON_SIZES.SM}
                  fullWidth
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                >
                  Log Out
                </Button>
              </QuickActions>
            </Card>
          </div>
        </MainGrid>
      </DashboardContent>
    </DashboardContainer>
  );
}
