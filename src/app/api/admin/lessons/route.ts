import { getSupabaseAdmin } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const unitId = searchParams.get('unitId');

  let query = getSupabaseAdmin().from('lessons').select('*').order('order_num', { ascending: true });
  if (unitId) query = query.eq('unit_id', unitId);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { data, error } = await getSupabaseAdmin()
    .from('lessons')
    .upsert(body, { onConflict: 'unit_id,slug' })
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
