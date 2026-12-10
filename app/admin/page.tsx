import AdminDashboard, { type AdminCar } from "./AdminDashboard";
import { serverClient } from "@/lib/sanity.server";
import { isAdmin } from "@/lib/admin-auth";
import AdminLogin from "./login";

export const instant = false;

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin />;
  let cars: AdminCar[] = [];
  let inventoryUnavailable = false;
  try {
    cars = await serverClient.fetch<AdminCar[]>(
      `*[_type == "car"] | order(_createdAt desc){_id,_createdAt,title,make,model,year,price,availability,fuelType,gearbox,mileage,doors,bodyType,color,engine,description,features,isFeatured,images[]{_key,asset->{url}}}`,
    );
  } catch {
    inventoryUnavailable = true;
    console.warn("Admin inventory could not connect to Sanity.");
  }
  return (
    <AdminDashboard
      initialCars={cars}
      inventoryUnavailable={inventoryUnavailable}
    />
  );
}
