/**
 * Input validation utilities
 *
 * Constraints:
 * - Text inputs: max 500 chars (prevents localStorage bloat)
 * - Names/titles: max 100 chars
 * - Numbers: bounded to prevent overflow
 */

export const LIMITS = {
  TITLE_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 500,
  NAME_MAX_LENGTH: 50,
  MAX_QUESTS: 100,
  MAX_OBJECTIVES: 50,
  MAX_CONTRACTS: 50,
  MAX_OMENS: 20,
  MAX_XP: 999999,
  MAX_LEVEL: 100,
  MAX_STREAK: 9999,
} as const;

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  sanitized: string;
}

/**
 * Sanitize and validate text input
 */
export function validateText(
  input: string,
  maxLength: number,
  fieldName: string
): ValidationResult {
  if (typeof input !== 'string') {
    return { isValid: false, error: `${fieldName} must be a string`, sanitized: '' };
  }

  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { isValid: false, error: `${fieldName} is required`, sanitized: '' };
  }

  if (trimmed.length > maxLength) {
    return {
      isValid: false,
      error: `${fieldName} must be ${maxLength} characters or less`,
      sanitized: trimmed.slice(0, maxLength),
    };
  }

  return { isValid: true, sanitized: trimmed };
}

/**
 * Validate optional text (can be empty)
 */
export function validateOptionalText(
  input: string,
  maxLength: number
): ValidationResult {
  if (typeof input !== 'string') {
    return { isValid: true, sanitized: '' };
  }

  const trimmed = input.trim();

  if (trimmed.length > maxLength) {
    return {
      isValid: true,
      sanitized: trimmed.slice(0, maxLength),
    };
  }

  return { isValid: true, sanitized: trimmed };
}

/**
 * Validate numeric input within bounds
 */
export function validateNumber(
  input: unknown,
  min: number,
  max: number,
  defaultValue: number
): number {
  if (typeof input !== 'number' || Number.isNaN(input)) {
    return defaultValue;
  }
  return Math.min(max, Math.max(min, Math.floor(input)));
}

/**
 * Validate array length doesn't exceed limit
 */
export function canAddToArray<T>(array: T[], limit: number): boolean {
  return array.length < limit;
}

/**
 * Sanitize quest title
 */
export function sanitizeQuestTitle(title: string): ValidationResult {
  return validateText(title, LIMITS.TITLE_MAX_LENGTH, 'Quest title');
}

/**
 * Sanitize quest description
 */
export function sanitizeDescription(description: string): ValidationResult {
  return validateOptionalText(description, LIMITS.DESCRIPTION_MAX_LENGTH);
}

/**
 * Sanitize objective text
 */
export function sanitizeObjectiveText(text: string): ValidationResult {
  return validateText(text, LIMITS.DESCRIPTION_MAX_LENGTH, 'Objective');
}
