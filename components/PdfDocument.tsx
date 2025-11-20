/* eslint-disable jsx-a11y/alt-text */
'use client'
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from '@react-pdf/renderer'
import path from 'path'

// 日本語フォントを登録
// Note: フォントファイルは public/fonts に配置する必要があります
// Font.register({
//   family: 'Noto Serif JP',
//   src: path.resolve(process.cwd(), 'public/fonts/NotoSerifJP-Regular.otf'),
// })

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica', // or 'Noto Serif JP'
  },
  imageSection: {
    width: '100%',
    height: '80%',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  textSection: {
    width: '100%',
    height: '20%',
    backgroundColor: '#FDFBF7',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textEn: {
    fontSize: 24,
    marginBottom: 10,
    textAlign: 'center',
  },
  textJa: {
    fontSize: 14,
    textAlign: 'center',
    color: '#444444',
  },
})

interface PdfDocumentProps {
  nameEn: string
  nameJa: string
  imageUrl: string
}

export const PdfDocument = ({
  nameEn,
  nameJa,
  imageUrl,
}: PdfDocumentProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.imageSection}>
        <Image style={styles.image} src={imageUrl} />
      </View>
      <View style={styles.textSection}>
        <Text style={styles.textEn}>
          This is a special story for {nameEn}.
        </Text>
        <Text style={styles.textJa}>
          これは {nameJa}ちゃん のための、特別な絵本です。
        </Text>
      </View>
    </Page>
  </Document>
)
