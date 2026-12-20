export const GARAGE = {
  title: "Arbusa Garage",
  avatar: "/garage-logo-oval.png",
  bio: "Crazy builds. Creative engineering. Pure action.",
};

type GarageSocialLink = { label: string; href: string; icon: string };

// International Arbusa Garage profiles, maintained independently of the German accounts.
export const GARAGE_SOCIAL_LINKS: GarageSocialLink[] = [
  { label: "TikTok", href: "https://www.tiktok.com/@arbusa_garage", icon: "/icons/tiktok.svg" },
  { label: "Instagram", href: "https://www.instagram.com/arbusa_garage/", icon: "/icons/instagram-small.webp" },
  { label: "YouTube", href: "https://www.youtube.com/@ArbusaGarage", icon: "/icons/youtube.svg" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595988455100#", icon: "/icons/facebook.svg" },
  { label: "Snapchat", href: "https://www.snapchat.com/@arbusa_garage", icon: "/icons/snapchat.svg" },
];
