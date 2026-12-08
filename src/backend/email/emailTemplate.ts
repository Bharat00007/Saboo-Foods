import { escapeHtml, SanitizedContactInput } from '../contact/validation.js';

export const EMAIL_SUBJECT = 'New Enquiry – Saboo Foods Website';

export function buildEnquiryEmail(
  data: SanitizedContactInput,
  submittedAt: Date = new Date()
): { subject: string; text: string; html: string } {
  const formattedDate = submittedAt.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });

  const safeName = escapeHtml(data.name);
  const safePhone = escapeHtml(data.phone);
  const safeEmail = escapeHtml(data.email);
  const safeEnquiryType = escapeHtml(data.enquiryType);
  const safeMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br />');
  const safeDate = escapeHtml(formattedDate);

  const text = [
    'New enquiry received from the Saboo Foods website.',
    '',
    'Customer Details:',
    `- Name: ${data.name}`,
    `- Phone Number: ${data.phone}`,
    `- Email Address: ${data.email}`,
    `- Enquiry Type: ${data.enquiryType}`,
    '',
    'Message:',
    data.message,
    '',
    `Submission Date: ${formattedDate}`,
    'Website: Saboo Foods',
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${EMAIL_SUBJECT}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#f7f4ed;font-family:Arial,Helvetica,sans-serif;color:#1f1c19;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #ebe7de;">
      <tr>
        <td style="background-color:#27231f;padding:24px 28px;color:#ffffff;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#cf5151;font-weight:bold;">Saboo Foods</p>
          <h1 style="margin:0;font-size:22px;font-weight:600;">New Enquiry – Saboo Foods Website</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#5c5750;">
            New enquiry received from the Saboo Foods website.
          </p>

          <h2 style="margin:0 0 12px;font-size:14px;text-transform:uppercase;letter-spacing:0.8px;color:#1f1c19;">Customer Details</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:24px;">
            <tr>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:13px;color:#6c6760;width:140px;"><strong>Name</strong></td>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:14px;color:#1f1c19;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:13px;color:#6c6760;"><strong>Phone Number</strong></td>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:14px;color:#1f1c19;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:13px;color:#6c6760;"><strong>Email Address</strong></td>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:14px;color:#1f1c19;">
                <a href="mailto:${safeEmail}" style="color:#cf5151;text-decoration:none;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:13px;color:#6c6760;"><strong>Enquiry Type</strong></td>
              <td style="padding:10px 12px;border-bottom:1px solid #ebe7de;font-size:14px;color:#1f1c19;">${safeEnquiryType}</td>
            </tr>
          </table>

          <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.8px;color:#1f1c19;">Message</h2>
          <div style="background-color:#fffdf8;border:1px solid #ebe7de;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#1f1c19;margin-bottom:24px;">
            ${safeMessage}
          </div>

          <p style="margin:0;font-size:12px;color:#8b857c;">
            <strong>Submission Date:</strong> ${safeDate}<br />
            <strong>Website:</strong> Saboo Foods
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject: EMAIL_SUBJECT, text, html };
}
