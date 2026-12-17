import type { AuthErrorCode, PasswordIssue } from "../types.js";
export interface AuthMessages {
  signIn: string;
  signUp: string;
  signOut: string;
  forgot: string;
  reset: string;
  verify: string;
  resend: string;
  email: string;
  password: string;
  confirmation: string;
  name: string;
  code: string;
  showPassword: string;
  hidePassword: string;
  capsLock: string;
  waiting: string;
  settling: string;
  checking: string;
  signedIn: string;
  signedOut: string;
  sent: string;
  verificationSent: string;
  passwordUpdated: string;
  verified: string;
  redirected: string;
  redirectHelp: string;
  cancelRedirect: string;
  back: string;
  other: string;
  unavailable: string;
  retry: string;
  mismatch: string;
  invalidEmail: string;
  policyTitle: string;
  passwordLength: string;
  passwordMax: string;
  byteLimit: string;
  cooldown: string;
  provider: string;
  separator: string;
  notice: string;
  success: string;
  error: string;
  errors: Record<AuthErrorCode, string>;
  issues: Record<PasswordIssue, string>;
}
export const zhTW: AuthMessages = {
  signIn: "登入",
  signUp: "建立帳號",
  signOut: "登出",
  forgot: "忘記密碼",
  reset: "設定新密碼",
  verify: "驗證 Email",
  resend: "重新寄送驗證信",
  email: "Email",
  password: "密碼",
  confirmation: "再次輸入密碼",
  name: "顯示名稱（選填）",
  code: "驗證碼",
  showPassword: "顯示密碼",
  hidePassword: "隱藏密碼",
  capsLock: "Caps Lock 已開啟。",
  waiting: "處理中…",
  settling: "前次請求尚未結束，請等待完成。",
  checking: "正在確認登入狀態…",
  signedIn: "已登入",
  signedOut: "尚未登入",
  sent: "如果此信箱已註冊，將收到重設密碼的連結或驗證碼。請檢查收件匣與垃圾郵件。",
  verificationSent:
    "如果此信箱需要驗證，將收到驗證信。請使用最新一封信中的連結或驗證碼。",
  passwordUpdated: "密碼已更新，請重新登入。",
  verified: "Email 已驗證，請登入。",
  redirected: "正在前往登入服務…",
  redirectHelp: "沒有開啟登入頁面，或已關閉登入視窗？",
  cancelRedirect: "重新確認登入狀態",
  back: "返回登入",
  other: "其他登入方式",
  unavailable: "暫時無法確認登入狀態。請重新確認後再操作。",
  retry: "重新確認",
  mismatch: "兩次輸入的密碼不一致。",
  invalidEmail: "請輸入有效的 Email。",
  policyTitle: "新密碼要求",
  passwordLength: "至少 {min} 個字元",
  passwordMax: "最多 {max} 個字元",
  byteLimit: "UTF-8 長度最多 {bytes} bytes",
  cooldown: "{seconds} 秒後可重新寄送",
  provider: "使用 {provider} 登入",
  separator: "或使用 Email",
  notice: "操作提示",
  success: "操作完成",
  error: "操作未完成",
  errors: {
    "invalid-input": "請檢查輸入欄位。",
    "invalid-credentials": "Email 或密碼不正確，請確認後再試。",
    "verification-required": "請先驗證 Email，再登入。",
    "rate-limited": "操作過於頻繁，請稍候再試。",
    unavailable: "目前無法連接登入服務，請稍後再試。",
    unsupported: "目前不支援這個登入方式。",
    expired: "驗證碼或連結已失效，請重新申請。",
    "weak-password": "密碼不符合安全要求，請查看下方條件。",
    cancelled: "操作已取消，可以重新嘗試。",
    timeout: "等待登入服務逾時，請先重新確認登入狀態。",
    unknown: "操作未完成，請稍後再試。",
  },
  issues: {
    "too-short": "密碼長度不足",
    "too-long": "密碼過長",
    "too-many-bytes": "密碼 UTF-8 長度超過限制",
    uppercase: "包含大寫字母",
    lowercase: "包含小寫字母",
    number: "包含數字",
    symbol: "包含符號",
    blocked: "請避免常見或已封鎖的密碼",
  },
};
export const en: AuthMessages = {
  signIn: "Sign in",
  signUp: "Create account",
  signOut: "Sign out",
  forgot: "Forgot password",
  reset: "Set new password",
  verify: "Verify email",
  resend: "Resend verification",
  email: "Email",
  password: "Password",
  confirmation: "Confirm password",
  name: "Display name (optional)",
  code: "Verification code",
  showPassword: "Show password",
  hidePassword: "Hide password",
  capsLock: "Caps Lock is on.",
  waiting: "Working…",
  settling: "Waiting for the previous request to finish…",
  checking: "Checking your session…",
  signedIn: "Signed in",
  signedOut: "Signed out",
  sent: "If this email is registered, a reset link or code will arrive. Check your inbox and spam folder.",
  verificationSent:
    "If this email needs verification, a message will arrive. Use the latest link or code.",
  passwordUpdated: "Password updated. Please sign in again.",
  verified: "Email verified. Please sign in.",
  redirected: "Opening the sign-in service…",
  redirectHelp: "The sign-in page did not open, or you closed the popup?",
  cancelRedirect: "Check session again",
  back: "Back to sign in",
  other: "Other sign-in methods",
  unavailable:
    "We could not verify your session. Check again before continuing.",
  retry: "Check again",
  mismatch: "The passwords do not match.",
  invalidEmail: "Enter a valid email address.",
  policyTitle: "New password requirements",
  passwordLength: "At least {min} characters",
  passwordMax: "At most {max} characters",
  byteLimit: "At most {bytes} UTF-8 bytes",
  cooldown: "Resend in {seconds}s",
  provider: "Continue with {provider}",
  separator: "Or use email",
  notice: "Notice",
  success: "Completed",
  error: "Could not complete",
  errors: {
    "invalid-input": "Check the fields below.",
    "invalid-credentials": "The email or password is incorrect.",
    "verification-required": "Verify your email before signing in.",
    "rate-limited": "Too many attempts. Please wait before trying again.",
    unavailable: "The sign-in service is unavailable. Try again later.",
    unsupported: "This sign-in method is unavailable.",
    expired: "This code or link has expired. Request a new one.",
    "weak-password": "Your password does not meet the requirements below.",
    cancelled: "Cancelled. You can try again.",
    timeout:
      "The sign-in service timed out. Check your session before retrying.",
    unknown: "Could not complete. Try again later.",
  },
  issues: {
    "too-short": "Password is too short",
    "too-long": "Password is too long",
    "too-many-bytes": "Password exceeds the UTF-8 byte limit",
    uppercase: "Include an uppercase letter",
    lowercase: "Include a lowercase letter",
    number: "Include a number",
    symbol: "Include a symbol",
    blocked: "Avoid common or blocked passwords",
  },
};
export function formatMessage(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key] ?? match) : match,
  );
}

export const ja: AuthMessages = {
  signIn: "ログイン",
  signUp: "アカウントを作成",
  signOut: "ログアウト",
  forgot: "パスワードを忘れた場合",
  reset: "新しいパスワードを設定",
  verify: "メールアドレスを確認",
  resend: "確認メールを再送",
  email: "メールアドレス",
  password: "パスワード",
  confirmation: "パスワードを再入力",
  name: "表示名（任意）",
  code: "確認コード",
  showPassword: "パスワードを表示",
  hidePassword: "パスワードを隠す",
  capsLock: "Caps Lock がオンになっています。",
  waiting: "処理中…",
  settling: "前のリクエストが完了するまでお待ちください。",
  checking: "ログイン状態を確認中…",
  signedIn: "ログイン中",
  signedOut: "ログアウト中",
  sent: "登録済みのメールアドレスには、再設定用のリンクまたはコードが届きます。受信トレイと迷惑メールフォルダをご確認ください。",
  verificationSent:
    "メールアドレスの確認が必要な場合は、確認メールが届きます。最新のメールにあるリンクまたはコードを使用してください。",
  passwordUpdated: "パスワードを更新しました。もう一度ログインしてください。",
  verified: "メールアドレスを確認しました。ログインしてください。",
  redirected: "ログインページを開いています…",
  redirectHelp:
    "ログインページが開かなかった場合や閉じてしまった場合は、ログイン状態を再確認してください。",
  cancelRedirect: "ログイン状態を再確認",
  back: "ログインに戻る",
  other: "その他のログイン方法",
  unavailable: "ログイン状態を確認できませんでした。もう一度確認してください。",
  retry: "再確認",
  mismatch: "パスワードが一致しません。",
  invalidEmail: "有効なメールアドレスを入力してください。",
  policyTitle: "新しいパスワードの条件",
  passwordLength: "{min} 文字以上",
  passwordMax: "{max} 文字以下",
  byteLimit: "UTF-8 で {bytes} バイト以下",
  cooldown: "{seconds} 秒後に再送できます",
  provider: "{provider} でログイン",
  separator: "またはメールアドレスを使用",
  notice: "お知らせ",
  success: "完了",
  error: "処理できませんでした",
  errors: {
    "invalid-input": "入力内容を確認してください。",
    "invalid-credentials": "メールアドレスまたはパスワードが正しくありません。",
    "verification-required":
      "メールアドレスを確認してからログインしてください。",
    "rate-limited":
      "試行回数が多すぎます。しばらくしてからもう一度お試しください。",
    unavailable:
      "現在ログインサービスに接続できません。しばらくしてからもう一度お試しください。",
    unsupported: "このログイン方法は利用できません。",
    expired:
      "コードまたはリンクの有効期限が切れています。再度リクエストしてください。",
    "weak-password":
      "パスワードが条件を満たしていません。下の条件をご確認ください。",
    cancelled: "操作をキャンセルしました。もう一度お試しいただけます。",
    timeout: "応答がタイムアウトしました。ログイン状態を確認してください。",
    unknown: "処理できませんでした。しばらくしてからもう一度お試しください。",
  },
  issues: {
    "too-short": "パスワードが短すぎます",
    "too-long": "パスワードが長すぎます",
    "too-many-bytes": "UTF-8 のバイト数が上限を超えています",
    uppercase: "大文字を含めてください",
    lowercase: "小文字を含めてください",
    number: "数字を含めてください",
    symbol: "記号を含めてください",
    blocked: "よく使われるパスワードや禁止されたパスワードは使用できません",
  },
};

export type AuthMessageOverrides = Partial<
  Omit<AuthMessages, "errors" | "issues">
> & {
  errors?: Partial<AuthMessages["errors"]>;
  issues?: Partial<AuthMessages["issues"]>;
};

export const ko: AuthMessages = {
  signIn: "로그인",
  signUp: "계정 만들기",
  signOut: "로그아웃",
  forgot: "비밀번호를 잊으셨나요?",
  reset: "새 비밀번호 설정",
  verify: "이메일 인증",
  resend: "인증 메일 다시 보내기",
  email: "이메일",
  password: "비밀번호",
  confirmation: "비밀번호 확인",
  name: "표시 이름(선택)",
  code: "인증 코드",
  showPassword: "비밀번호 표시",
  hidePassword: "비밀번호 숨기기",
  capsLock: "Caps Lock이 켜져 있습니다.",
  waiting: "처리 중…",
  settling: "이전 요청이 끝날 때까지 기다려 주세요.",
  checking: "로그인 상태 확인 중…",
  signedIn: "로그인됨",
  signedOut: "로그아웃됨",
  sent: "등록된 이메일 주소인 경우 비밀번호 재설정 링크 또는 코드가 전송됩니다. 받은편지함과 스팸함을 확인해 주세요.",
  verificationSent:
    "이메일 인증이 필요한 경우 인증 메일이 전송됩니다. 가장 최근 메일의 링크 또는 코드를 사용해 주세요.",
  passwordUpdated: "비밀번호가 변경되었습니다. 다시 로그인해 주세요.",
  verified: "이메일 인증이 완료되었습니다. 로그인해 주세요.",
  redirected: "로그인 페이지를 여는 중…",
  redirectHelp:
    "로그인 페이지가 열리지 않거나 닫힌 경우 로그인 상태를 다시 확인해 주세요.",
  cancelRedirect: "로그인 상태 다시 확인",
  back: "로그인으로 돌아가기",
  other: "다른 로그인 방법",
  unavailable: "로그인 상태를 확인할 수 없습니다. 다시 시도해 주세요.",
  retry: "다시 확인",
  mismatch: "비밀번호가 일치하지 않습니다.",
  invalidEmail: "올바른 이메일 주소를 입력해 주세요.",
  policyTitle: "새 비밀번호 조건",
  passwordLength: "최소 {min}자",
  passwordMax: "최대 {max}자",
  byteLimit: "UTF-8 기준 최대 {bytes}바이트",
  cooldown: "{seconds}초 후 다시 보낼 수 있습니다",
  provider: "{provider} 계정으로 로그인",
  separator: "또는 이메일로 로그인",
  notice: "안내",
  success: "완료",
  error: "처리하지 못했습니다",
  errors: {
    "invalid-input": "입력한 내용을 확인해 주세요.",
    "invalid-credentials": "이메일 또는 비밀번호가 올바르지 않습니다.",
    "verification-required": "로그인하기 전에 이메일을 인증해 주세요.",
    "rate-limited": "시도 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요.",
    unavailable:
      "로그인 서비스를 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    unsupported: "이 로그인 방법을 사용할 수 없습니다.",
    expired: "코드 또는 링크가 만료되었습니다. 새로 요청해 주세요.",
    "weak-password": "아래 비밀번호 조건을 확인해 주세요.",
    cancelled: "취소되었습니다. 다시 시도할 수 있습니다.",
    timeout:
      "로그인 요청 시간이 초과되었습니다. 다시 시도하기 전에 로그인 상태를 확인해 주세요.",
    unknown: "처리하지 못했습니다. 잠시 후 다시 시도해 주세요.",
  },
  issues: {
    "too-short": "비밀번호가 너무 짧습니다",
    "too-long": "비밀번호가 너무 깁니다",
    "too-many-bytes": "UTF-8 바이트 제한을 초과했습니다",
    uppercase: "영문 대문자 포함",
    lowercase: "영문 소문자 포함",
    number: "숫자 포함",
    symbol: "특수문자 포함",
    blocked: "흔하거나 금지된 비밀번호는 사용할 수 없습니다",
  },
};
