// Client-side ZIP (Store mode with CRC32) generator for instant Promoter Asset Vault downloads

function buildCrc32Table(): Uint32Array {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = buildCrc32Table();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntryInput {
  name: string;
  data: Uint8Array;
}

export function createZipBlob(entries: ZipEntryInput[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const data = entry.data;
    const sum = crc32(data);

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8
    lv.setUint16(8, 0, true); // store (no compression)
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0x5421, true); // mod date
    lv.setUint32(14, sum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, data);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  let centralSize = 0;
  for (const part of centralParts) {
    centralSize += part.length;
  }

  const endRecord = new Uint8Array(22);
  const ev = new DataView(endRecord.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => new Uint8Array(u)),
    ...centralParts.map((u) => new Uint8Array(u)),
    new Uint8Array(endRecord),
  ];

  return new Blob(blobParts, { type: 'application/zip' });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function fetchBytes(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

async function createDarkPngFromWhiteLogo(logoUrl: string): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1200;
        canvas.height = img.naturalHeight || 1200;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          // Invert bright white pixels to deep obsidian black while preserving alpha
          if (data[i + 3] > 0) {
            data[i] = 10;
            data[i + 1] = 10;
            data[i + 2] = 12;
          }
        }
        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob(async (blob) => {
          if (!blob) {
            resolve(null);
            return;
          }
          const buf = await blob.arrayBuffer();
          resolve(new Uint8Array(buf));
        }, 'image/png');
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = logoUrl;
  });
}

function buildLogoSvg(fillColor: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 220" width="1200" height="220" role="img" aria-label="JUST DENNIS">
  <text x="600" y="148" text-anchor="middle" fill="${fillColor}" font-family="Arial Black, Helvetica Neue, Arial, sans-serif" font-weight="900" font-size="136" letter-spacing="12">JUST DENNIS</text>
</svg>
`;
}

export async function downloadPressPhotosZip(
  photos: { filename: string; url: string }[]
): Promise<void> {
  const encoder = new TextEncoder();
  const entries: ZipEntryInput[] = [
    {
      name: 'JUST_DENNIS_Press_Photos_Guide.txt',
      data: encoder.encode(
        [
          'JUST DENNIS — OFFICIAL PROMOTER PRESS PHOTOS',
          '==============================================',
          'Included high-resolution live booth, festival stage, and editorial portrait photographs.',
          'Approved for club flyers, festival announcements, press articles, and event ticketing.',
          '',
          'Artist Credit: JUST DENNIS',
          'Bookings Email: TWNTY5records@gmail.com',
          'Instagram: https://www.instagram.com/justdennisibiza/',
          'Spotify: https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
        ].join('\n')
      ),
    },
  ];

  const results = await Promise.all(
    photos.map(async (photo) => {
      const bytes = await fetchBytes(photo.url);
      return bytes ? { name: photo.filename, data: bytes } : null;
    })
  );

  for (const item of results) {
    if (item) entries.push(item);
  }

  const zipBlob = createZipBlob(entries);
  triggerBlobDownload(zipBlob, 'JUST_DENNIS_Press_Photos.zip');
}

export async function downloadVectorLogosZip(whiteLogoPngUrl: string): Promise<void> {
  const encoder = new TextEncoder();
  const entries: ZipEntryInput[] = [
    {
      name: 'JUST_DENNIS_Logo_White.svg',
      data: encoder.encode(buildLogoSvg('#FFFFFF')),
    },
    {
      name: 'JUST_DENNIS_Logo_Black.svg',
      data: encoder.encode(buildLogoSvg('#0A0A0C')),
    },
    {
      name: 'LOGO_USAGE.txt',
      data: encoder.encode(
        [
          'JUST DENNIS — OFFICIAL LOGO KIT',
          '================================',
          '- JUST_DENNIS_Official_White.png: Official artist wordmark PNG for dark posters/LED screens.',
          '- JUST_DENNIS_Official_Black.png: Inverted dark PNG for light flyers/white backgrounds.',
          '- JUST_DENNIS_Logo_White.svg & Black.svg: Scalable vector lockups.',
          '',
          'Please maintain clear margin around the wordmark and avoid stretching or adding drop shadows.',
        ].join('\n')
      ),
    },
  ];

  const [whiteBytes, blackBytes] = await Promise.all([
    fetchBytes(whiteLogoPngUrl),
    createDarkPngFromWhiteLogo(whiteLogoPngUrl),
  ]);

  if (whiteBytes) {
    entries.push({ name: 'JUST_DENNIS_Official_White.png', data: whiteBytes });
  }
  if (blackBytes) {
    entries.push({ name: 'JUST_DENNIS_Official_Black.png', data: blackBytes });
  }

  const zipBlob = createZipBlob(entries);
  triggerBlobDownload(zipBlob, 'JUST_DENNIS_Vector_Logos.zip');
}
