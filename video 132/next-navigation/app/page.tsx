"use client"

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { use } from "react";

export default function Home() {
  const searchParams = useSearchParams()
  return (
    <div>
      Hey this the page  and blog is {searchParams.get('blog')} and utm source is {searchParams.get('utm_source')} 
    </div>
  );
}
