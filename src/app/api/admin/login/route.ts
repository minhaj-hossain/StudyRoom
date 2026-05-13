import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { sessionOptions, SessionData } from '@/lib/session';

export async function POST(request: Request) {
  const { password } = await request.json();
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);

  if (password === process.env.ADMIN_PASSWORD) {
    session.isAdmin = true;
    await session.save();
    return Response.json({ success: true });
  }

  return Response.json({ success: false }, { status: 401 });
}
