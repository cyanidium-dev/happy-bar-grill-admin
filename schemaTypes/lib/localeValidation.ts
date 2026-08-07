export type LocaleStringValue = {
  uk?: string
  ru?: string
}

export type LocaleArrayValue = {
  uk?: unknown[]
  ru?: unknown[]
}

function isStringFilled(value?: string | null): boolean {
  return Boolean(value?.trim())
}

function isArrayFilled(value?: unknown[] | null): boolean {
  return Array.isArray(value) && value.length > 0
}

/**
 * Обидві мови обовʼязкові, якщо поле required;
 * для опційних — якщо заповнена одна, має бути й інша.
 */
export function validateLocaleStrings(
  value: LocaleStringValue | undefined,
  {required = false}: {required?: boolean} = {},
): true | string {
  const uk = isStringFilled(value?.uk)
  const ru = isStringFilled(value?.ru)

  if (required) {
    if (!uk) return 'Заповніть українською'
    if (!ru) return 'Заповніть російською'
    return true
  }

  if (uk && !ru) return 'Якщо заповнено українською — заповніть також російською'
  if (ru && !uk) return 'Якщо заповнено російською — заповніть також українською'
  return true
}

export function validateLocaleArrays(
  value: LocaleArrayValue | undefined,
  {required = false}: {required?: boolean} = {},
): true | string {
  const uk = isArrayFilled(value?.uk)
  const ru = isArrayFilled(value?.ru)

  if (required) {
    if (!uk) return 'Заповніть українською'
    if (!ru) return 'Заповніть російською'
    return true
  }

  if (uk && !ru) return 'Якщо заповнено українською — заповніть також російською'
  if (ru && !uk) return 'Якщо заповнено російською — заповніть також українською'
  return true
}

export function validateLocaleStringMaxLength(
  value: LocaleStringValue | undefined,
  max: number,
): true | string {
  if (value?.uk && value.uk.length > max) {
    return `Українська: максимум ${max} символів`
  }
  if (value?.ru && value.ru.length > max) {
    return `Російська: максимум ${max} символів`
  }
  return true
}
