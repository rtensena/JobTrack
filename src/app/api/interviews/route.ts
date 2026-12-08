import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { readInterviews, writeInterview } from '@/lib/sheets';
import { interviewSchema, InterviewInput } from '@/lib/validation';

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const interviews = await readInterviews();
    return NextResponse.json(interviews);
  } catch (error) {
    console.error('Error reading interviews:', error);
    return NextResponse.json({ error: 'Failed to fetch interviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body: InterviewInput = await request.json();
    const parsed = interviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 });
    }

    const newInterview = await writeInterview(parsed.data);
    return NextResponse.json(newInterview, { status: 201 });
  } catch (error) {
    console.error('Error creating interview:', error);
    return NextResponse.json({ error: 'Failed to create interview' }, { status: 500 });
  }
}