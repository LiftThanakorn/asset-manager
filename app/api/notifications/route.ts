import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { Client } from '@line/bot-sdk';
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function POST() {
  const today = new Date().toISOString().split('T')[0];

  const { data: pending } = await supabase
    .from('notifications')
    .select('*')
    .eq('status', 'pending')
    .lte('due_date', today);

  let sentCount = 0;

  for (const notif of pending) {
    for (const userId of notif.notified_users) {
      const { data: user } = await supabase
        .from('users')
        .select('email, line_id')
        .eq('id', userId)
        .single();

      // ส่ง Line
      if (user?.line_id && notif.channel !== 'email') {
        const line = new Client({ channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN! });
        await line.pushMessage(user.line_id, {
          type: 'text',
          text: `แจ้งเตือน: ${notif.type}\nทรัพย์สิน ID: ${notif.asset_id}\nครบกำหนด: ${notif.due_date}`,
        });
      }

      // ส่ง Email
      if (user?.email && notif.channel !== 'line') {
        await sgMail.send({
          to: user.email,
          from: 'noreply@asset.com',
          subject: `แจ้งเตือน: ${notif.type}`,
          text: `ครบกำหนดวันที่ ${notif.due_date}`,
        });
      }
    }

    await supabase
      .from('notifications')
      .update({ status: 'sent', sent_at: new Date() })
      .eq('id', notif.id);

    sentCount++;
  }

  return NextResponse.json({ success: true, sent: sentCount });
}