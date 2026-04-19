import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { socialMediaHours, streamingHours, gamingHours, workScreenHours, readingHours, otherHours, weekVsWeekend, biggestDistraction, goals } = await req.json();
    const total = ((parseFloat(socialMediaHours)||0)+(parseFloat(streamingHours)||0)+(parseFloat(gamingHours)||0)+(parseFloat(workScreenHours)||0)+(parseFloat(readingHours)||0)+(parseFloat(otherHours)||0)).toFixed(1);
    const prompt = `You are a digital wellness AI. Analyze screen time data and create a digital detox plan.

**Screen Time Data (avg daily hours):**
- Social media: ${socialMediaHours || '0'}h
- Streaming (YouTube/Netflix): ${streamingHours || '0'}h
- Gaming: ${gamingHours || '0'}h
- Work/productivity: ${workScreenHours || '0'}h
- Reading (e-books): ${readingHours || '0'}h
- Other: ${otherHours || '0'}h
- **Total:** ${total}h
- Week vs Weekend pattern: ${weekVsWeekend || 'standard pattern'}
- Biggest distraction: ${biggestDistraction || 'not specified'}
- Wellness goals: ${goals || 'not specified'}

Provide:

## 📊 Screen Time Summary
- Total daily hours with category breakdown (%)
- Comparison to recommended limits by age group
- Pattern analysis (week vs weekend)

## 🎯 Impact Analysis
- How this screen time affects: sleep, focus, mood, productivity
- Specific risks from highest-usage categories

## 🧘 7-Day Digital Detox Plan
- Daily reduction targets by category
- Specific activities to replace screen time
- Daily screen time budget limits

## 🚫 Distraction Blocking Strategy
- App-specific tips for ${biggestDistraction || 'your biggest distraction'}
- Technical tools to help (app blockers, grayscale mode, notification limits)
- Environment changes to reduce temptation

## ✅ Weekly Tracking Template
- Daily log format
- Progress checkpoint questions

Format as clean markdown with emoji. Be specific and actionable.`;
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7 }),
    });
    if (!response.ok) { const e = await response.json().catch(() => ({})); throw new Error(e.error?.message || `API error ${response.status}`); }
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || 'No result generated.' });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Internal error' }, { status: 500 });
  }
}