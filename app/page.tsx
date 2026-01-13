import Image from "next/image";
import Link from "next/link";

const STRAPI_URL = "http://localhost:1337";
const API_URL = `${STRAPI_URL}/api`;

interface ImageData {
  id: number;
  name: string;
  alternativeText: string | null;
  width: number;
  height: number;
  url: string;
  formats?: {
    thumbnail?: { url: string; width: number; height: number };
    small?: { url: string; width: number; height: number };
    medium?: { url: string; width: number; height: number };
    large?: { url: string; width: number; height: number };
  };
}

// HELPER: correctly determines if we need to add the localhost prefix
const getStrapiMedia = (url: string | undefined) => {
  if (!url) return null;
  
  // If it's already an external link (Cloudinary/S3), return it as is
  if (url.startsWith("http") || url.startsWith("//")) {
    return url;
  }

  // Otherwise, prepend the local Strapi URL
  return `${STRAPI_URL}${url}`;
};

export default async function Home() {
  // Added try/catch to prevent page crash if API is down
  let images: ImageData[] = [];
  try {
    const res = await fetch(API_URL + "/upload/files", { cache: "no-store" });
    if (res.ok) images = await res.json();
  } catch (error) {
    console.error("Strapi Connection Error:", error);
  }

  return (
    <div className="p-8">

      {/*
      <h1 className="text-2xl font-bold mb-4">Images ({images.length})</h1>

      {images.length === 0 ? (
        <p>No images uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((image) => {
            // FIX: Check smaller formats FIRST for better performance
            const imageSource = 
              image.formats?.medium || 
              image.formats?.small || 
              image.formats?.thumbnail || 
              image; // Fallback to original if no formats exist

            const finalUrl = getStrapiMedia(imageSource.url);

            if (!finalUrl) return null;

            return (
              <Link href="/" key={image.id}>
                <div className="border p-4 rounded hover:shadow-lg transition-shadow bg-white">
                  <h2 className="font-semibold mb-2 truncate">{image.name}</h2>

                  <div className="relative w-full aspect-video">
                    <Image
                      src={finalUrl}
                      alt={image.alternativeText || image.name}
                      width={imageSource.width || 500}
                      height={imageSource.height || 500}
                      className="object-cover rounded"
                    />
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    {/* Display actual rendered dimensions, not original 
                    {imageSource.width} x {imageSource.height} px
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
      */}
    </div>
  );
}