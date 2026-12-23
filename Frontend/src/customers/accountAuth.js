export async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await window.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function getStoredAccount() {
  try {
    return JSON.parse(localStorage.getItem('zenvyroAccount')) || null
  } catch {
    return null
  }
}

export function storeAccount(account) {
  localStorage.setItem('zenvyroAccount', JSON.stringify(account))
  window.dispatchEvent(new Event('zenvyro-account-updated'))
}
