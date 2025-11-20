import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { renderToBuffer, Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import React from 'react';

// --- Resend Client ---
const resend = new Resend('re_dsbUeyJv_5VzQMtTCk3cRyEZxPkVGykKa');

// --- PDF Design ---
const styles = StyleSheet.create({
  page: { flexDirection: 'column', backgroundColor: '#ffffff' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  textSection: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '25%', backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', padding: 30, textAlign: 'center', justifyContent: 'center' },
  title: { fontSize: 28, marginBottom: 12, fontFamily: 'Helvetica-Bold' },
  subtitle: { fontSize: 16, fontFamily: 'Helvetica', color: '#4A4A4A' },
});

const PdfDocument = ({ nameEn, title, imageUrl }: { nameEn: string; title: string; imageUrl: string }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Image src={imageUrl} style={styles.image} />
      <View style={styles.textSection}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>A special story for {nameEn}.</Text>
      </View>
    </Page>
  </Document>
);

// --- API Endpoint ---
export async function POST(request: NextRequest) {
  try {
    const { nameEn, nameJa, email, storyId } = await request.json();

    if (!nameEn || !nameJa || !email || !storyId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Determine content based on storyId
    let imageUrl = '';
    let title = '';
    if (storyId === 'dino') {
      imageUrl = 'https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?auto=format&fit=crop&w=800&q=80';
      title = "The Dino Adventure";
    } else if (storyId === 'magic') {
      imageUrl = 'https://images.unsplash.com/photo-1448375240586-dfd8d395ea6c?auto=format&fit=crop&w=800&q=80';
      title = "The Magic Forest";
    } else {
      return NextResponse.json({ error: 'Invalid storyId' }, { status: 400 });
    }

    // Generate PDF
    const pdfBuffer = await renderToBuffer(
      <PdfDocument nameEn={nameEn} title={title} imageUrl={imageUrl} />
    );

    // Send email
    const { data, error } = await resend.emails.send({
      from: 'MyStory <onboarding@resend.dev>',
      to: [email],
      subject: `【MyStory】${nameJa}ちゃんの絵本が届きました！`,
      html: `<p>${nameJa}ちゃんのための特別な絵本が完成しました！添付ファイルをご確認ください。</p>`,
      attachments: [{ filename: 'MyStory.pdf', content: pdfBuffer }],
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });

  } catch (err: any) {
    console.error("API Error:", err);
    return NextResponse.json({ error: err.message || 'An unexpected error occurred.' }, { status: 500 });
  }
}
