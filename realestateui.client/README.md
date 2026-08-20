# Aurelia — Luxury Real Estate Landing

.NET 8 + React (Vite) cinematic landing page for a private residential tower.

## Stack

- **Server:** ASP.NET Core (`RealEstateUI.Server`)
- **Client:** React + Vite + Tailwind CSS v4
- **Motion:** GSAP ScrollTrigger + Lenis
- **Hero:** Canvas image-sequence scrub (`useImageSequence`) with toggleable R3F 3D orbit
- **Optional 3D:** `@react-three/fiber` + `drei` (`/models/building.glb` if present)

## Run

```bash
# from solution root
dotnet run --project RealEstateUI.Server

# or client only (API proxied when server is up)
cd realestateui.client
npm run dev
```

Client: `https://localhost:54334`  
API: proxied `/api/*` → ASP.NET

## Hero sequence

Frames live at:

```
public/seq/tower_0001.webp … tower_0120.webp
```

Regenerate the procedural fly-in placeholders:

```bash
npm run generate:seq
```

Replace with real drone/orbit captures for production. On mobile / `prefers-reduced-motion`, the sequence is disabled and a poster/video fallback is used.

Optional mobile clip: `public/video/hero-mobile.mp4`  
Optional GLB: `public/models/building.glb`

## API

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/availability` | Residence availability status |
| `POST` | `/api/enquiry` | Private enquiry form |

### Enquiry body

```json
{
  "name": "Ayesha Khan",
  "email": "ayesha@example.com",
  "phone": "+92 300 000 0000",
  "unitType": "2BR",
  "message": "Requesting a private viewing"
}
```

## Sections

1. Hero — pinned canvas sequence / 3D toggle  
2. Story — pinned word-stagger copy  
3. Amenities — horizontal scroll gallery with image parallax  
4. Residences — 1BR / 2BR / 3BR / Penthouse tabs + animated floor-plan SVG  
5. Location — map pins + road draw-on  
6. Gallery — masonry clip-path reveal  
7. Enquire — sticky form + live availability  

## Design

Warm neutrals (bone / taupe / charcoal), Cormorant Garamond display, Manrope body, thin gold hairlines, generous negative space.
