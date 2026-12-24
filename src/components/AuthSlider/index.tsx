"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import SVGIcon from "@/assets/icons/SVGIcon";
import { signInData, signUpData } from "@/helpers/raw";
import {
  validateSignInInput,
  validateSignUpInput,
  type AuthFieldErrors,
} from "@/helpers/authValidation";
import {
  AuthContainer,
  LeftBgImage,
  RightBgImage,
  SlidingFormPanel,
  FormCard,
  FormContent,
  Title,
  Form,
  Field,
  InputGroup,
  IconSlot,
  Input,
  FieldError,
  FormErrorMessage,
  ForgotPassword,
  Divider,
  SocialRow,
  BottomPrompt,
  SlidingQuotePanel,
  QuoteLayer,
  QuoteBox,
  QuoteText,
  Author,
} from "./styles";
import { AuthSliderProps } from "@/global/appTypes";
import Button from "@/components/Button";
import { BUTTON_VARIANTS } from "@/global/constant";

export default function AuthSlider({ initialMode = "signin" }: AuthSliderProps) {
  const pathname = usePathname();

  const [isSignUp, setIsSignUp] = useState(
    initialMode === "signup" || (typeof window !== "undefined" && window.location.pathname.includes("signup"))
  );

  // Form input refs for focus management between transitions
  const signInFirstInputRef = useRef<HTMLInputElement>(null);
  const signUpFirstInputRef = useRef<HTMLInputElement>(null);
  const isInitialMount = useRef(true);
  const router = useRouter();

  // Shift focus to the active form's first input to maintain keyboard & screen-reader context
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const timer = setTimeout(() => {
      if (isSignUp) {
        signUpFirstInputRef.current?.focus();
      } else {
        signInFirstInputRef.current?.focus();
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [isSignUp]);

  // Keep document metadata in sync with the active form
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = isSignUp ? "Sign Up - FlowForge" : "Log In - FlowForge";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        isSignUp
          ? "Sign up to your FlowForge account"
          : "Log in to your FlowForge account"
      );
    }
  }, [isSignUp]);

  // Sync state if user clicks browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setIsSignUp(window.location.pathname.includes("signup"));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Adjust state during render if pathname changes
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsSignUp(pathname.includes("signup"));
  }

  // Smooth sliding transition handler
  const handleSwitch = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    target: "signin" | "signup"
  ) => {
    // Preserve standard browser behaviors (Cmd/Ctrl click to open in new tab)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    const isTargetSignUp = target === "signup";
    setIsSignUp(isTargetSignUp);
    setSignInError(null);
    setSignInFieldErrors({});
    setSignUpError(null);
    setSignUpFieldErrors({});

    // Update URL smoothly without unmounting the slider or interrupting the CSS animation
    window.history.pushState(null, "", href);
  };

  // Sign In form state
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInFieldErrors, setSignInFieldErrors] = useState<AuthFieldErrors>({});
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Sign Up form state
  const [signUpFullName, setSignUpFullName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUpFieldErrors, setSignUpFieldErrors] = useState<AuthFieldErrors>({});
  const [isSigningUp, setIsSigningUp] = useState(false);

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignInError(null);

    const fieldErrors = validateSignInInput({
      email: signInEmail,
      password: signInPassword,
    });
    setSignInFieldErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setIsSigningIn(true);

    try {
      const { error } = await authClient.signIn.email({
        email: signInEmail.trim(),
        password: signInPassword,
      });

      if (error) {
        setSignInError(error.message || "Invalid email or password.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setSignInError("Network error. Please try again.");
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError(null);

    const fieldErrors = validateSignUpInput({
      name: signUpFullName,
      email: signUpEmail,
      password: signUpPassword,
      confirmPassword: repeatPassword,
    });
    setSignUpFieldErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setIsSigningUp(true);

    try {
      const { error } = await authClient.signUp.email({
        name: signUpFullName.trim(),
        email: signUpEmail.trim(),
        password: signUpPassword,
      });

      if (error) {
        setSignUpError(error.message || "Unable to create your account.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setSignUpError("Network error. Please try again.");
    } finally {
      setIsSigningUp(false);
    }
  };

  return (
    <AuthContainer>
      {/* ============================================================ */}
      {/* 1. FIXED BACKGROUND IMAGES (Stay in place, only crossfade)   */}
      {/* ============================================================ */}
      {/* Left side image: Eucalyptus (visible only in Sign Up) */}
      <LeftBgImage $isVisible={isSignUp}>
        <Image
          src={signUpData.quote.imageUrl}
          alt={signUpData.quote.imageAlt || "Sign Up Background"}
          fill
          priority={initialMode === "signup"}
          sizes="(max-width: 991px) 0vw, 50vw"
          style={{ objectFit: "cover", objectPosition: "0% bottom", zIndex: 0 }}
        />
      </LeftBgImage>

      {/* Right side image: Desk & Chair (visible only in Log In) */}
      <RightBgImage $isVisible={!isSignUp}>
        <Image
          src={signInData.quote.imageUrl}
          alt={signInData.quote.imageAlt || "Sign In Background"}
          fill
          priority={initialMode !== "signup"}
          sizes="(max-width: 991px) 0vw, 50vw"
          style={{ objectFit: "cover", objectPosition: "93% bottom", zIndex: 0 }}
        />
      </RightBgImage>

      {/* ============================================================ */}
      {/* 2. SLIDING FORM PANEL (Moves Left <-> Right across columns)  */}
      {/* ============================================================ */}
      <SlidingFormPanel $isSignUp={isSignUp}>
        <FormCard>
          {/* LOG IN FORM */}
          <FormContent $isActive={!isSignUp}>
            <Title>{signInData.title}</Title>
            <Form onSubmit={handleSignInSubmit} noValidate>
              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="email" height="21.5" width="17.2" />
                  </IconSlot>
                  <Input
                    ref={signInFirstInputRef}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Your mail"
                    value={signInEmail}
                    onChange={(e) => {
                      setSignInEmail(e.target.value);
                      if (signInError) setSignInError(null);
                      if (signInFieldErrors.email) {
                        setSignInFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    $hasError={Boolean(signInFieldErrors.email)}
                    aria-invalid={Boolean(signInFieldErrors.email)}
                    aria-describedby={signInFieldErrors.email ? "signin-email-error" : undefined}
                    required
                  />
                </InputGroup>
                {signInFieldErrors.email && (
                  <FieldError id="signin-email-error" role="alert">
                    {signInFieldErrors.email}
                  </FieldError>
                )}
              </Field>

              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="key" height="19" width="19" />
                  </IconSlot>
                  <Input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    placeholder="password"
                    value={signInPassword}
                    onChange={(e) => {
                      setSignInPassword(e.target.value);
                      if (signInError) setSignInError(null);
                      if (signInFieldErrors.password) {
                        setSignInFieldErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    $hasError={Boolean(signInFieldErrors.password)}
                    aria-invalid={Boolean(signInFieldErrors.password)}
                    aria-describedby={signInFieldErrors.password ? "signin-password-error" : undefined}
                    required
                  />
                </InputGroup>
                {signInFieldErrors.password && (
                  <FieldError id="signin-password-error" role="alert">
                    {signInFieldErrors.password}
                  </FieldError>
                )}
              </Field>

              {signInError && (
                <FormErrorMessage role="alert" aria-live="assertive">
                  {signInError}
                </FormErrorMessage>
              )}

              <Button
                type="submit"
                variant={BUTTON_VARIANTS.PRIMARY}
                fullWidth
                isLoading={isSigningIn}
              >
                {signInData.submitButtonText}
              </Button>

              {signInData.forgotPasswordText && (
                <ForgotPassword href={signInData.forgotPasswordHref || "/forgot-password"}>
                  {signInData.forgotPasswordText}
                </ForgotPassword>
              )}

              <Divider>
                <span>{signInData.dividerText}</span>
              </Divider>

              {signInData.socialButtons && (
                <SocialRow>
                  <Button
                    type="button"
                    variant={BUTTON_VARIANTS.SOCIAL}
                    fullWidth
                    icon={<SVGIcon name="google" width="18" height="18" />}
                  >
                    {signInData.socialButtons.googleText}
                  </Button>
                  <Button
                    type="button"
                    variant={BUTTON_VARIANTS.SOCIAL}
                    fullWidth
                    icon={<SVGIcon name="facebook" width="18" height="18" />}
                  >
                    {signInData.socialButtons.facebookText}
                  </Button>
                </SocialRow>
              )}

              <BottomPrompt>
                {signInData.bottomPrompt.text}
                <Link
                  href={signInData.bottomPrompt.actionHref}
                  onClick={(e) =>
                    handleSwitch(e, signInData.bottomPrompt.actionHref, "signup")
                  }
                >
                  {signInData.bottomPrompt.actionText}
                </Link>
              </BottomPrompt>
            </Form>
          </FormContent>

          {/* SIGN UP FORM */}
          <FormContent $isActive={isSignUp}>
            <Title>{signUpData.title}</Title>
            <Form onSubmit={handleSignUpSubmit} noValidate>
              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="user" height="19" width="19" />
                  </IconSlot>
                  <Input
                    ref={signUpFirstInputRef}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={signUpFullName}
                    onChange={(e) => {
                      setSignUpFullName(e.target.value);
                      if (signUpError) setSignUpError(null);
                      if (signUpFieldErrors.name) {
                        setSignUpFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    $hasError={Boolean(signUpFieldErrors.name)}
                    aria-invalid={Boolean(signUpFieldErrors.name)}
                    aria-describedby={signUpFieldErrors.name ? "signup-name-error" : undefined}
                    required
                  />
                </InputGroup>
                {signUpFieldErrors.name && (
                  <FieldError id="signup-name-error" role="alert">
                    {signUpFieldErrors.name}
                  </FieldError>
                )}
              </Field>

              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="email" height="21.5" width="17.2" />
                  </IconSlot>
                  <Input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Your email"
                    value={signUpEmail}
                    onChange={(e) => {
                      setSignUpEmail(e.target.value);
                      if (signUpError) setSignUpError(null);
                      if (signUpFieldErrors.email) {
                        setSignUpFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    $hasError={Boolean(signUpFieldErrors.email)}
                    aria-invalid={Boolean(signUpFieldErrors.email)}
                    aria-describedby={signUpFieldErrors.email ? "signup-email-error" : undefined}
                    required
                  />
                </InputGroup>
                {signUpFieldErrors.email && (
                  <FieldError id="signup-email-error" role="alert">
                    {signUpFieldErrors.email}
                  </FieldError>
                )}
              </Field>

              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="key" height="19" width="19" />
                  </IconSlot>
                  <Input
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    placeholder="Password"
                    value={signUpPassword}
                    onChange={(e) => {
                      setSignUpPassword(e.target.value);
                      if (signUpError) setSignUpError(null);
                      if (signUpFieldErrors.password) {
                        setSignUpFieldErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    $hasError={Boolean(signUpFieldErrors.password)}
                    aria-invalid={Boolean(signUpFieldErrors.password)}
                    aria-describedby={signUpFieldErrors.password ? "signup-password-error" : undefined}
                    required
                  />
                </InputGroup>
                {signUpFieldErrors.password && (
                  <FieldError id="signup-password-error" role="alert">
                    {signUpFieldErrors.password}
                  </FieldError>
                )}
              </Field>

              <Field>
                <InputGroup>
                  <IconSlot>
                    <SVGIcon name="key" height="19" width="19" />
                  </IconSlot>
                  <Input
                    type="password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    placeholder="Repeat Password"
                    value={repeatPassword}
                    onChange={(e) => {
                      setRepeatPassword(e.target.value);
                      if (signUpError) setSignUpError(null);
                      if (signUpFieldErrors.confirmPassword) {
                        setSignUpFieldErrors((prev) => ({
                          ...prev,
                          confirmPassword: undefined,
                        }));
                      }
                    }}
                    $hasError={Boolean(signUpFieldErrors.confirmPassword)}
                    aria-invalid={Boolean(signUpFieldErrors.confirmPassword)}
                    aria-describedby={
                      signUpFieldErrors.confirmPassword ? "signup-confirm-password-error" : undefined
                    }
                    required
                  />
                </InputGroup>
                {signUpFieldErrors.confirmPassword && (
                  <FieldError id="signup-confirm-password-error" role="alert">
                    {signUpFieldErrors.confirmPassword}
                  </FieldError>
                )}
              </Field>

              {signUpError && (
                <FormErrorMessage role="alert" aria-live="assertive">
                  {signUpError}
                </FormErrorMessage>
              )}

              <Button
                type="submit"
                variant={BUTTON_VARIANTS.PRIMARY}
                fullWidth
                isLoading={isSigningUp}
              >
                {signUpData.submitButtonText}
              </Button>

              <Divider>
                <span>{signUpData.dividerText}</span>
              </Divider>

              {signUpData.socialButtons && (
                <SocialRow>
                  <Button
                    type="button"
                    variant={BUTTON_VARIANTS.SOCIAL}
                    fullWidth
                    icon={<SVGIcon name="google" width="18" height="18" />}
                  >
                    {signUpData.socialButtons.googleText}
                  </Button>
                  <Button
                    type="button"
                    variant={BUTTON_VARIANTS.SOCIAL}
                    fullWidth
                    icon={<SVGIcon name="facebook" width="18" height="18" />}
                  >
                    {signUpData.socialButtons.facebookText}
                  </Button>
                </SocialRow>
              )}

              <BottomPrompt>
                {signUpData.bottomPrompt.text}
                <Link
                  href={signUpData.bottomPrompt.actionHref}
                  onClick={(e) =>
                    handleSwitch(e, signUpData.bottomPrompt.actionHref, "signin")
                  }
                >
                  {signUpData.bottomPrompt.actionText}
                </Link>
              </BottomPrompt>
            </Form>
          </FormContent>
        </FormCard>
      </SlidingFormPanel>

      {/* ============================================================ */}
      {/* 3. SLIDING QUOTE PANEL (Moves Right <-> Left across columns) */}
      {/* ============================================================ */}
      <SlidingQuotePanel $isSignUp={isSignUp}>
        {/* Log In Quote (Eleanor Roosevelt) */}
        <QuoteLayer $isActive={!isSignUp}>
          <QuoteBox>
            <QuoteText>
              {signInData.quote.quoteText.start}
              <span className="highlight">{signInData.quote.quoteText.highlight1}</span>
              {signInData.quote.quoteText.middle}
              <span className="highlight">{signInData.quote.quoteText.highlight2}</span>
            </QuoteText>
            {signInData.quote.author && <Author>{signInData.quote.author}</Author>}
          </QuoteBox>
        </QuoteLayer>

        {/* Sign Up Quote (Steve Jobs) */}
        <QuoteLayer $isActive={isSignUp}>
          <QuoteBox>
            <QuoteText>
              {signUpData.quote.quoteText.start}
              <span className="highlight">{signUpData.quote.quoteText.highlight1}</span>
              {signUpData.quote.quoteText.middle}
              <span className="highlight">{signUpData.quote.quoteText.highlight2}</span>
            </QuoteText>
            {signUpData.quote.author && <Author>{signUpData.quote.author}</Author>}
          </QuoteBox>
        </QuoteLayer>
      </SlidingQuotePanel>
    </AuthContainer>
  );
}
