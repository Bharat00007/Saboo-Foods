export interface ContactSubmissionPayload {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
  companyFax?: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function submitContactEnquiry(
  payload: ContactSubmissionPayload
): Promise<{ ok: boolean; data: ContactSubmissionResponse | null }> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response
    .json()
    .catch(() => null)) as ContactSubmissionResponse | null;

  return {
    ok: response.ok && Boolean(data?.success),
    data,
  };
}
