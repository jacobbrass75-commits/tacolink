import QRCode from "qrcode";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url") ?? "http://localhost:3000";
  const png = await QRCode.toBuffer(url, {
    type: "png",
    width: 960,
    margin: 2,
    color: {
      dark: "#111111",
      light: "#ffffff",
    },
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": 'attachment; filename="tacotech-qr.png"',
      "Cache-Control": "no-store",
    },
  });
}
