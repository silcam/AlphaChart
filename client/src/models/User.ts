import { TKey } from "../i18n/i18n";
import { Locale } from "../i18n/i18n";
import { ObjectId } from "bson";

export interface NewUser {
  email: string;
  name: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
}

export interface CurrentUser extends User {
  email: string;
  locale?: Locale;
}

export type CurrentUserOrNot = CurrentUser | null;

export interface StoredUser extends Omit<CurrentUser, "id"> {
  _id: ObjectId;
  passwordHash: string;
  passwordSalt: string;
  passwordResetKey?: string;
}
export type NewStoredUser = Omit<StoredUser, "_id">;

export interface LoginAttempt {
  email: string;
  password: string;
}

export interface UnverifiedUser extends StoredUser {
  verification: string;
  created: number;
  verified?: boolean;
}
export type NewUnverifiedUser = Omit<UnverifiedUser, "_id">;

export function toPublicUser(user: StoredUser): User {
  return {
    id: `${user._id}`,
    name: user.name
  };
}

export function toCurrentUser(user: StoredUser): CurrentUser {
  return {
    id: `${user._id}`,
    name: user.name,
    email: user.email,
    locale: user.locale
  };
}

export function isCurrentUser(user: any): user is CurrentUser {
  return typeof user.name === "string" && typeof user.email === "string";
}

export function validationErrors(user: NewUser, passwordCheck?: string) {
  const errors: TKey[] = [];
  if (!validEmail(user.email)) errors.push("Invalid_email");
  if (!validPassword(user.password)) errors.push("Password_too_short");
  if (passwordCheck !== undefined && passwordCheck !== user.password)
    errors.push("Passwords_do_not_match");
  return errors.length > 0 ? errors : null;
}

// RFC 5321 caps a forward path at 256 octets, which leaves 254 for the address.
const MAX_EMAIL_LENGTH = 254;

// Exactly one plain address: local@domain.tld. Deliberately stricter than RFC
// 5322, because the address goes straight to the mailer as a recipient, and
// the mailer reads "a@x.com, b@y.com" as two recipients and parses quotes,
// comments and angle brackets. So no whitespace, commas, semicolons, colons,
// double quotes, angle or square brackets, parentheses, backslashes or control
// characters (which the mailer drops, leaving no recipient), and the
// domain needs a dot. Apostrophes stay allowed, as in o'brien@example.com.
const EMAIL_PATTERN = /^[^\s\x00-\x1f\x7f@,;:"<>()\[\]\\]+@[^\s\x00-\x1f\x7f@,;:"<>()\[\]\\]+\.[^\s\x00-\x1f\x7f@,;:"<>()\[\]\\.]+$/;

// New signups arrive with stray whitespace (pasted or autofilled), so the
// email is trimmed before it is checked and stored. Only signup does this:
// some existing accounts were stored with a trailing space, so login,
// password reset and resend try the exact typed string first and only then
// the trimmed one (UserData.userByTypedEmail).
// Anything that is not a string is not an email: undefined.
export function normalizeEmail(email: unknown): string | undefined {
  return typeof email === "string" ? email.trim() : undefined;
}

export function validEmail(email: unknown): email is string {
  return (
    typeof email === "string" &&
    email.length <= MAX_EMAIL_LENGTH &&
    EMAIL_PATTERN.test(email)
  );
}

export function validPassword(password: string) {
  return password.length >= 10;
}

export function userId(user: CurrentUserOrNot) {
  return user && user.id;
}
