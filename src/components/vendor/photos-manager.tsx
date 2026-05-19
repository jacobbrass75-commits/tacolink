"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ImagePlus, Plus, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveVendorPhotosAction } from "@/app/vendor/actions";
import type { Merchant } from "@/lib/merchants";

type EditablePhoto = {
  id: string;
  imageUrl: string;
  caption: string;
  sortOrder: number;
  isHero: boolean;
};

export function PhotosManager({ merchant }: { merchant: Merchant }) {
  const [photos, setPhotos] = useState<EditablePhoto[]>([
    {
      id: `${merchant.id}_hero`,
      imageUrl: merchant.heroImageUrl,
      caption: "Hero photo",
      sortOrder: 0,
      isHero: true,
    },
    ...merchant.photos.map((photo, index) => ({
      id: `${merchant.id}_${index}`,
      imageUrl: photo,
      caption: `Menu photo ${index + 1}`,
      sortOrder: index + 1,
      isHero: false,
    })),
  ]);

  const hero = photos.find((photo) => photo.isHero) ?? photos[0];
  const sortedPhotos = useMemo(
    () => [...photos].sort((a, b) => a.sortOrder - b.sortOrder),
    [photos],
  );

  function patchPhoto(id: string, patch: Partial<EditablePhoto>) {
    setPhotos((current) =>
      current.map((photo) => (photo.id === id ? { ...photo, ...patch } : photo)),
    );
  }

  function setHero(id: string) {
    setPhotos((current) =>
      current.map((photo) => ({ ...photo, isHero: photo.id === id })),
    );
  }

  function removePhoto(id: string) {
    setPhotos((current) => current.filter((photo) => photo.id !== id));
  }

  function addPhoto() {
    setPhotos((current) => [
      ...current,
      {
        id: `draft_${Date.now()}`,
        imageUrl:
          "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80",
        caption: "New merchant-approved photo",
        sortOrder: current.length + 1,
        isHero: false,
      },
    ]);
  }

  return (
    <form
      action={saveVendorPhotosAction}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"
    >
      <input type="hidden" name="merchant_slug" value={merchant.slug} />
      <input type="hidden" name="photos_json" value={JSON.stringify(photos)} />
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="green">Merchant-approved photos</Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950">
              Photo manager
            </h1>
            <p className="mt-1 text-sm leading-6 text-neutral-600">
              Curate hero, menu, catering, and social proof images for the microsite.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={addPhoto}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add photo
            </Button>
            <Button type="submit">Save photos</Button>
          </div>
        </div>

        <div className="grid gap-4">
          {sortedPhotos.map((photo) => (
            <Card key={photo.id}>
              <CardContent className="grid gap-4 p-4 md:grid-cols-[180px_minmax(0,1fr)_auto]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-neutral-100">
                  <Image
                    src={photo.imageUrl}
                    alt={photo.caption}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                  {photo.isHero ? (
                    <span className="absolute left-2 top-2 rounded-full bg-amber-300 px-2 py-1 text-xs font-semibold text-neutral-950">
                      Hero
                    </span>
                  ) : null}
                </div>
                <div className="grid gap-3">
                  <div className="space-y-2">
                    <Label htmlFor={`caption-${photo.id}`}>Caption</Label>
                    <Input
                      id={`caption-${photo.id}`}
                      value={photo.caption}
                      onChange={(event) =>
                        patchPhoto(photo.id, { caption: event.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_110px]">
                    <div className="space-y-2">
                      <Label htmlFor={`url-${photo.id}`}>Image URL</Label>
                      <Input
                        id={`url-${photo.id}`}
                        value={photo.imageUrl}
                        onChange={(event) =>
                          patchPhoto(photo.id, { imageUrl: event.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`sort-${photo.id}`}>Sort</Label>
                      <Input
                        id={`sort-${photo.id}`}
                        type="number"
                        value={photo.sortOrder}
                        onChange={(event) =>
                          patchPhoto(photo.id, {
                            sortOrder: Number(event.target.value),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 md:flex-col">
                  <Button
                    type="button"
                    variant={photo.isHero ? "accent" : "secondary"}
                    size="icon"
                    onClick={() => setHero(photo.id)}
                    aria-label={`Set ${photo.caption} as hero`}
                  >
                    <Star className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removePhoto(photo.id)}
                    aria-label={`Remove ${photo.caption}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <aside className="space-y-5">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ImagePlus className="h-5 w-5 text-red-700" aria-hidden="true" />
              <CardTitle>Hero preview</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {hero ? (
              <div className="overflow-hidden rounded-lg border border-neutral-200">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={hero.imageUrl}
                    alt={hero.caption}
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xl font-semibold">{merchant.businessName}</p>
                    <p className="mt-1 text-sm text-neutral-200">{hero.caption}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Physical kit assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-sm text-neutral-700">
              <p>Counter QR card</p>
              <p>Menu QR card</p>
              <p>Catering QR card</p>
              <p>Window sticker</p>
              <p>Instagram/TikTok link hub tile</p>
            </div>
          </CardContent>
        </Card>
      </aside>
    </form>
  );
}
