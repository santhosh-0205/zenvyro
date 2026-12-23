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

export async function authenticateStoredAccount(email, password) {
  const account = getStoredAccount()
  if (
    !account ||
    typeof account.email !== 'string' ||
    account.email.toLowerCase() !== email.trim().toLowerCase()
  ) {
    return null
  }

  const passwordHash = await hashPassword(password)
  return account.passwordHash === passwordHash ? account : null
}

export function storeAccount(account) {
  localStorage.setItem('zenvyroAccount', JSON.stringify(account))
  window.dispatchEvent(new Event('zenvyro-account-updated'))
}

export function updateStoredAccount(updates) {
  const account = getStoredAccount()
  if (!account) return null

  const updatedAccount = { ...account, ...updates }
  storeAccount(updatedAccount)
  return updatedAccount
}

export function clearStoredAccount() {
  localStorage.removeItem('zenvyroAccount')
  window.dispatchEvent(new Event('zenvyro-account-updated'))
}
