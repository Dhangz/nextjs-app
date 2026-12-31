"use client";

import { useRouter } from "next/navigation";

const Contact = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      Contact Page
      <button onClick={() => router.push("/about")}>Go to About</button>
    </div>
  );
};

export default Contact;
