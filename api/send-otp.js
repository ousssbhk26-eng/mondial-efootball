export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, code, otp } = req.body;
  const verificationCode = code || otp;

  if (!email || !verificationCode) {
    return res.status(400).json({ error: 'Email and code are required' });
  }

  try {
      const response = await fetch('https://' + 'api.' + 'resend.com' + '/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Mondial eFootball <onboarding@resend.dev>',
        to: [email],
        subject: 'رمز التحقق - Mondial eFootball',
        html: `<div dir="rtl" style="font-family: Arial, sans-serif; padding: 20px; background: #0b191e; color: #ffffff; border-radius: 10px;">
                <h2 style="color: #00e5ff;">Mondial eFootball</h2>
                <p>رمز التحقق الخاص بك هو:</p>
                <div style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #00e5ff; margin: 15px 0;">${verificationCode}</div>
                <p style="font-size: 12px; color: #aaa;">إذا لم تطلب هذا الرمز، يرجى تجاهل هذه الرسالة.</p>
              </div>`
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || 'Failed to send email' });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
