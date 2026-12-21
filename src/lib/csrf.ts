let cachedToken: string | null = null;
let cachedExpiry = 0;

export async function fetchCsrfToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && Date.now() < cachedExpiry - 60_000) {
    return cachedToken;
  }
  const response = await fetch('/api/csrf', {
    method: 'GET',
    headers: { 'X-Requested-With': 'fetch' },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('Unable to establish a secure form session.');
  }
  const data = (await response.json()) as { token?: string; expiresAt?: number };
  if (!data.token) {
    throw new Error('Unable to establish a secure form session.');
  }
  cachedToken = data.token;
  cachedExpiry = typeof data.expiresAt === 'number' ? data.expiresAt : Date.now() + 30 * 60 * 1000;
  return cachedToken;
}

export interface ApiSubmitResult {
  ok: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export async function submitProtectedForm(
  endpoint: '/api/quote' | '/api/contact',
  payload: Record<string, unknown>,
): Promise<ApiSubmitResult> {
  let token = await fetchCsrfToken();

  const send = (csrfToken: string) =>
    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'fetch',
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(payload),
    });

  let response = await send(token);

  // Retry once cleanly if the ephemeral token expired
  if (response.status === 403) {
    token = await fetchCsrfToken(true);
    response = await send(token);
  }

  let data: ApiSubmitResult;
  try {
    data = (await response.json()) as ApiSubmitResult;
  } catch {
    return {
      ok: false,
      error: 'Something went wrong while sending your request. Please try again.',
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: data.error || 'Please review your entries and try again.',
      fieldErrors: data.fieldErrors,
    };
  }

  return data;
}
