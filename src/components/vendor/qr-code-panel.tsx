"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function QRCodePanel({
  initialUrl,
  title = "QR code revenue kit",
}: {
  initialUrl: string;
  title?: string;
}) {
  const [url, setUrl] = useState(initialUrl);
  const [dataUrl, setDataUrl] = useState("");

  const fileName = useMemo(() => {
    try {
      return `tacotech-${new URL(url).pathname.replace(/[^a-z0-9]+/gi, "-") || "qr"}.png`;
    } catch {
      return "tacotech-qr.png";
    }
  }, [url]);

  useEffect(() => {
    let active = true;

    QRCode.toDataURL(url, {
      width: 720,
      margin: 2,
      color: {
        dark: "#111111",
        light: "#ffffff",
      },
    }).then((nextDataUrl) => {
      if (active) setDataUrl(nextDataUrl);
    });

    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className="grid gap-5 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm lg:grid-cols-[1fr_220px]">
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <QrCode className="h-4 w-4" aria-hidden="true" />
            {title}
          </div>
          <p className="mt-1 text-sm leading-6 text-neutral-600">
            Generate menu, ordering, catering, or review QR codes for counter
            cards and window stickers.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="qr-url">Destination URL</Label>
          <Input
            id="qr-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </div>
        {dataUrl ? (
          <a href={dataUrl} download={fileName}>
            <Button type="button" variant="accent">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PNG
            </Button>
          </a>
        ) : null}
      </div>
      <div className="flex aspect-square items-center justify-center rounded-md border border-neutral-200 bg-neutral-50 p-4">
        {dataUrl ? (
          <Image
            src={dataUrl}
            alt="Generated QR code"
            width={720}
            height={720}
            unoptimized
            className="h-full w-full"
          />
        ) : (
          <QrCode className="h-12 w-12 text-neutral-400" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
