export const runtime = 'nodejs';

function candidateUrls(): string[] {
  return [
    // Official RPSC base; exact PDF path may change over time
    'https://rpsc.rajasthan.gov.in/StaticFiles/ExamSyllabus/RAS_Prelims_Syllabus.pdf',
    'https://rpsc.rajasthan.gov.in/StaticFiles/ExamSyllabus/RAS_Syllabus_Pre.pdf',
    // Public mirror/alternatives (may rotate/change)
    'https://rpsc.rajasthan.gov.in/StaticFiles/ExamSyllabus/ras-pre-syllabus.pdf',
    'https://rpsc.rajasthan.gov.in/StaticFiles/ExamSyllabus/RAS-Pre-Syllabus.pdf'
  ];
}

async function tryFetchPdf(url: string): Promise<Response | null> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('pdf')) {
      // Still allow if server misses content-type but returns bytes
      const size = Number(res.headers.get('content-length') || '0');
      if (size <= 0) return null;
    }
    return res;
  } catch {
    return null;
  }
}

export async function GET() {
  for (const url of candidateUrls()) {
    const res = await tryFetchPdf(url);
    if (res) {
      const filename = 'ras-pre-syllabus.pdf';
      return new Response(res.body, {
        status: 200,
        headers: {
          'content-type': 'application/pdf',
          'content-disposition': `attachment; filename="${filename}"`,
          'cache-control': 'no-store'
        }
      });
    }
  }
  return new Response(
    JSON.stringify({ error: 'Syllabus PDF not available right now. Please try again later.' }),
    { status: 502, headers: { 'content-type': 'application/json' } }
  );
}
