import Image from "next/image";
import { anton } from "@/app/fonts";
import { BRAND } from "@/lib/content";
import type { ReactNode } from "react";

export default function BrandHeader({ title, bio, children, avatar = BRAND.avatar, avatarAlt = "Arbusa Logo", unoptimizedAvatar = false, squareAvatar = false }: {
  title: string; bio: string; children?: ReactNode; avatar?: string; avatarAlt?: string; unoptimizedAvatar?: boolean; squareAvatar?: boolean;
}) {
  return (
    <>
      <div className="flex justify-center">
        <div className={`relative w-[260px] ${squareAvatar ? "h-[260px]" : "h-[160px]"} mx-auto flex items-center justify-center`}>
          <Image src={avatar} alt={avatarAlt} fill className="object-contain"
            unoptimized={unoptimizedAvatar}
            sizes={unoptimizedAvatar ? "260px" : "(max-width: 420px) 220px, 260px"} />
        </div>
      </div>
      <div className="space-y-2">
        <h1 className={`${anton.className} text-3xl md:text-4xl font-extrabold tracking-tight px-6 py-2`}
          style={{ color: "red", WebkitTextStroke: "2px black", textShadow: "0 0 25px green, 0 0 30px green" }}>
          {title}
        </h1>
        <p className="text-neutral-300">{bio}</p>
        {children}
      </div>
    </>
  );
}
