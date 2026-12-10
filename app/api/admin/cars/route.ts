import { NextResponse } from "next/server";
import { serverClient } from "@/lib/sanity.server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { randomUUID } from "node:crypto";

type CarImage = {
  _type: "image";
  _key: string;
  asset: { _type: "reference"; _ref: string };
};

function value(form: FormData, key: string) {
  const entry = form.get(key);
  return typeof entry === "string" ? entry.trim() : "";
}

function vehicleFields(form: FormData) {
  const title = value(form, "title");
  const make = value(form, "make");
  const model = value(form, "model");
  const year = Number(value(form, "year"));
  const price = Number(value(form, "price"));
  const mileage = value(form, "mileage");
  const doors = value(form, "doors");
  const availability = value(form, "availability") || "available";

  if (
    !title ||
    !make ||
    !model ||
    !Number.isInteger(year) ||
    year < 1900 ||
    year > 2035 ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    throw new Error(
      "Enter a title, make, model, valid year and positive price.",
    );
  }
  if (availability !== "available" && availability !== "sold") {
    throw new Error("Choose a valid availability status.");
  }
  if (mileage && (!Number.isFinite(Number(mileage)) || Number(mileage) < 0)) {
    throw new Error("Mileage must be zero or greater.");
  }
  if (doors && ![2, 3, 4, 5].includes(Number(doors))) {
    throw new Error("Choose a valid number of doors.");
  }

  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    title,
    slug: { _type: "slug" as const, current: slug },
    make,
    model,
    year,
    price,
    availability,
    engine: value(form, "engine") || undefined,
    mileage: mileage ? Number(mileage) : undefined,
    doors: doors ? Number(doors) : undefined,
    gearbox: value(form, "gearbox") || undefined,
    fuelType: value(form, "fuelType") || undefined,
    bodyType: value(form, "bodyType") || undefined,
    color: value(form, "color") || undefined,
    description: value(form, "description") || undefined,
    features: value(form, "features")
      .split(",")
      .map((feature) => feature.trim())
      .filter(Boolean),
    isFeatured: form.get("isFeatured") === "true",
  };
}

async function uploadImages(form: FormData): Promise<CarImage[] | undefined> {
  const entries = form
    .getAll("images")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (entries.length > 12)
    throw new Error("You can upload up to 12 photos per vehicle.");
  if (
    entries.some(
      (file) => !file.type.startsWith("image/") || file.size > 10 * 1024 * 1024,
    )
  ) {
    throw new Error("Each photo must be an image smaller than 10 MB.");
  }

  if (!entries.length) return undefined;
  const images: CarImage[] = [];
  for (const file of entries) {
    const asset = await serverClient.assets.upload(
      "image",
      Buffer.from(await file.arrayBuffer()),
      {
        filename: file.name,
        contentType: file.type,
      },
    );
    images.push({
      _type: "image",
      _key: randomUUID(),
      asset: { _type: "reference", _ref: asset._id },
    });
  }
  return images;
}

function revalidateInventory() {
  revalidatePath("/");
  revalidatePath("/browser-cars");
  revalidatePath("/admin");
}

function errorResponse(error: unknown) {
  if (
    error instanceof Error &&
    (error.message.startsWith("Enter ") ||
      error.message.startsWith("Choose ") ||
      error.message.startsWith("Mileage ") ||
      error.message.startsWith("You can ") ||
      error.message.startsWith("Each photo"))
  ) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Car mutation failed", error);
  return NextResponse.json(
    {
      error:
        "Could not save this car. Check the Sanity connection and try again.",
    },
    { status: 500 },
  );
}

async function authorize() {
  if (!(await isAdmin()))
    return NextResponse.json(
      { error: "Sign in to manage vehicles." },
      { status: 401 },
    );
  if (!process.env.SANITY_WRITE_TOKEN)
    return NextResponse.json(
      { error: "Set SANITY_WRITE_TOKEN to enable publishing." },
      { status: 503 },
    );
  return null;
}

export async function POST(request: Request) {
  const denied = await authorize();
  if (denied) return denied;
  try {
    const form = await request.formData();
    const fields = vehicleFields(form);
    const images = await uploadImages(form);
    const doc = await serverClient.create({
      _type: "car",
      ...fields,
      images: images || [],
    });
    revalidateInventory();
    return NextResponse.json(
      {
        id: doc._id,
        createdAt: doc._createdAt,
        ...fields,
        images: images || [],
      },
      { status: 201 },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request) {
  const denied = await authorize();
  if (denied) return denied;
  try {
    const form = await request.formData();
    const id = value(form, "id");
    if (!id)
      return NextResponse.json(
        { error: "Vehicle ID is required." },
        { status: 400 },
      );
    const existing = await serverClient.fetch<{ _id: string } | null>(
      '*[_type == "car" && _id == $id][0]{_id}',
      { id },
    );
    if (!existing)
      return NextResponse.json(
        { error: "This vehicle no longer exists." },
        { status: 404 },
      );

    const fields = vehicleFields(form);
    const images = await uploadImages(form);
    const updated = await serverClient
      .patch(id)
      .set({ ...fields, ...(images ? { images } : {}) })
      .commit();
    revalidateInventory();
    return NextResponse.json({
      id: updated._id,
      createdAt: updated._createdAt,
      ...fields,
      images,
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  const denied = await authorize();
  if (denied) return denied;
  try {
    const { id } = (await request.json()) as { id?: unknown };
    if (typeof id !== "string" || !id.trim())
      return NextResponse.json(
        { error: "Vehicle ID is required." },
        { status: 400 },
      );
    const existing = await serverClient.fetch<{ _id: string } | null>(
      '*[_type == "car" && _id == $id][0]{_id}',
      { id },
    );
    if (!existing)
      return NextResponse.json(
        { error: "This vehicle no longer exists." },
        { status: 404 },
      );
    await serverClient.delete(id);
    revalidateInventory();
    return NextResponse.json({ id });
  } catch (error) {
    return errorResponse(error);
  }
}
