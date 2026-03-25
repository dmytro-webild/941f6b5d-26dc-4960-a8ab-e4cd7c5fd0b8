import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Pink Panda Flowers Studio | Exquisite Floral Designs',
  description: 'Discover Pink Panda Flowers Studio for handcrafted bouquets, custom arrangements, and event floristry. Delivering fresh, beautiful blooms with passion and artistry.',
  keywords: ["flower studio, floral designs, custom bouquets, event floristry, fresh flowers, flower delivery, pink panda"],
  openGraph: {
    "title": "Pink Panda Flowers Studio | Exquisite Floral Designs",
    "description": "Discover Pink Panda Flowers Studio for handcrafted bouquets, custom arrangements, and event floristry. Delivering fresh, beautiful blooms with passion and artistry.",
    "url": "https://www.pinkpandaflowers.com",
    "siteName": "Pink Panda Flowers",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/beautiful-fresh-flowers-wooden-background-various-flowers-place-text-closeup_169016-4675.jpg",
        "alt": "Luxurious flower arrangement in a studio with soft lighting"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Pink Panda Flowers Studio | Exquisite Floral Designs",
    "description": "Discover Pink Panda Flowers Studio for handcrafted bouquets, custom arrangements, and event floristry. Delivering fresh, beautiful blooms with passion and artistry.",
    "images": [
      "http://img.b2bpic.net/free-photo/beautiful-fresh-flowers-wooden-background-various-flowers-place-text-closeup_169016-4675.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
