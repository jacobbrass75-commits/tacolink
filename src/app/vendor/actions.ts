"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type MenuPayloadItem = {
  id: string;
  category: string;
  name: string;
  nameEs: string;
  description: string;
  descriptionEs: string;
  price: number;
};

type PhotoPayloadItem = {
  id: string;
  imageUrl: string;
  caption: string;
  sortOrder: number;
  isHero: boolean;
};

export async function saveVendorProfileAction(formData: FormData) {
  const slug = getRequiredString(formData, "merchant_slug");
  const cateringModes = formData.getAll("catering_modes").map(String);

  if (hasSupabaseAdminConfig) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase
      .from("merchants")
      .update({
        business_name: getRequiredString(formData, "business_name"),
        public_description: getRequiredString(formData, "public_description"),
        public_description_es: getString(formData, "public_description_es"),
        phone: getString(formData, "phone"),
        email: getString(formData, "email"),
        address_line: getString(formData, "address_line"),
        city: getString(formData, "city"),
        service_area: getString(formData, "service_area"),
        instagram_url: getString(formData, "instagram_url"),
        tiktok_url: getString(formData, "tiktok_url"),
        ordering_link: getString(formData, "ordering_link"),
        payment_link: getString(formData, "payment_link"),
        catering_available: formData.get("catering_available") === "on",
        catering_modes: cateringModes,
        sms_keyword: getString(formData, "sms_keyword"),
        weekly_special: getString(formData, "weekly_special"),
      })
      .eq("slug", slug);

    if (error) {
      redirect(`/vendor/profile?error=${encodeURIComponent(error.message)}`);
    }
  }

  revalidateVendor(slug);
  redirect(`/vendor/profile?saved=${hasSupabaseAdminConfig ? "1" : "demo"}`);
}

export async function saveVendorMenuAction(formData: FormData) {
  const slug = getRequiredString(formData, "merchant_slug");
  const payload = parseJson<MenuPayloadItem[]>(
    getRequiredString(formData, "items_json"),
    [],
  );

  if (hasSupabaseAdminConfig) {
    const supabase = createSupabaseAdminClient();
    const { data: merchant, error: merchantError } = await supabase
      .from("merchants")
      .select("id")
      .eq("slug", slug)
      .single();

    if (merchantError) {
      redirect(`/vendor/menu?error=${encodeURIComponent(merchantError.message)}`);
    }

    const enMenu = await ensureMenu(merchant.id, "Main Menu", "en");
    const esMenu = await ensureMenu(merchant.id, "Menu Principal", "es");

    await supabase.from("menu_items").delete().eq("menu_id", enMenu.id);
    await supabase.from("menu_items").delete().eq("menu_id", esMenu.id);

    if (payload.length) {
      const englishItems = payload.map((item, index) => ({
        menu_id: enMenu.id,
        category: item.category,
        name: item.name,
        description: item.description,
        price: Number(item.price) || 0,
        is_available: true,
        sort_order: index,
      }));
      const spanishItems = payload.map((item, index) => ({
        menu_id: esMenu.id,
        category: item.category,
        name: item.nameEs,
        description: item.descriptionEs,
        price: Number(item.price) || 0,
        is_available: true,
        sort_order: index,
      }));

      const { error: insertError } = await supabase
        .from("menu_items")
        .insert([...englishItems, ...spanishItems]);

      if (insertError) {
        redirect(`/vendor/menu?error=${encodeURIComponent(insertError.message)}`);
      }
    }
  }

  revalidateVendor(slug);
  redirect(`/vendor/menu?saved=${hasSupabaseAdminConfig ? "1" : "demo"}`);
}

export async function saveVendorPhotosAction(formData: FormData) {
  const slug = getRequiredString(formData, "merchant_slug");
  const payload = parseJson<PhotoPayloadItem[]>(
    getRequiredString(formData, "photos_json"),
    [],
  );
  const hero = payload.find((photo) => photo.isHero) ?? payload[0];

  if (hasSupabaseAdminConfig) {
    const supabase = createSupabaseAdminClient();
    const { data: merchant, error: merchantError } = await supabase
      .from("merchants")
      .select("id")
      .eq("slug", slug)
      .single();

    if (merchantError) {
      redirect(`/vendor/photos?error=${encodeURIComponent(merchantError.message)}`);
    }

    if (hero?.imageUrl) {
      const { error: heroError } = await supabase
        .from("merchants")
        .update({ hero_image_url: hero.imageUrl })
        .eq("id", merchant.id);

      if (heroError) {
        redirect(`/vendor/photos?error=${encodeURIComponent(heroError.message)}`);
      }
    }

    await supabase.from("merchant_photos").delete().eq("merchant_id", merchant.id);

    const galleryRows = payload
      .filter((photo) => photo.imageUrl && !photo.isHero)
      .map((photo) => ({
        merchant_id: merchant.id,
        image_url: photo.imageUrl,
        caption: photo.caption,
        sort_order: Number(photo.sortOrder) || 0,
      }));

    if (galleryRows.length) {
      const { error: insertError } = await supabase
        .from("merchant_photos")
        .insert(galleryRows);

      if (insertError) {
        redirect(`/vendor/photos?error=${encodeURIComponent(insertError.message)}`);
      }
    }
  }

  revalidateVendor(slug);
  redirect(`/vendor/photos?saved=${hasSupabaseAdminConfig ? "1" : "demo"}`);
}

async function ensureMenu(
  merchantId: string,
  title: string,
  language: "en" | "es",
) {
  const supabase = createSupabaseAdminClient();
  const { data: existing, error: selectError } = await supabase
    .from("menus")
    .select("id")
    .eq("merchant_id", merchantId)
    .eq("language", language)
    .maybeSingle();

  if (selectError) throw selectError;
  if (existing) return existing;

  const { data, error } = await supabase
    .from("menus")
    .insert({
      merchant_id: merchantId,
      title,
      language,
      is_active: true,
    })
    .select("id")
    .single();

  if (error) throw error;
  return data;
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return value ? String(value) : null;
}

function getRequiredString(formData: FormData, key: string) {
  const value = formData.get(key);
  if (!value) throw new Error(`Missing ${key}`);
  return String(value);
}

function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function revalidateVendor(slug: string) {
  revalidatePath("/vendor");
  revalidatePath("/vendor/profile");
  revalidatePath("/vendor/menu");
  revalidatePath("/vendor/photos");
  revalidatePath("/vendor/preview");
  revalidatePath(`/spot/${slug}`);
  revalidatePath("/sgv");
}
