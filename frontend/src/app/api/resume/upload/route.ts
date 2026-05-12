import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File;
    const title = formData.get('title') as string;
    
    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    console.log('File received:', file.name);
    console.log('File size:', file.size);
    console.log('File type:', file.type);

    // Forward the file to the backend
    const backendFormData = new FormData();
    backendFormData.append('resume', file);
    backendFormData.append('title', title || file.name.replace(/\.[^/.]+$/, ''));

    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5009';
    const response = await fetch(`${backendUrl}/api/resume/upload`, {
      method: 'POST',
      body: backendFormData,
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Backend error:', errorData);
      return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
