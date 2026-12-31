"use client";
import { useRouter } from "next/navigation";
const About = () => {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      About Page
      <button onClick={() => router.push("/contact")}>Go to Contact</button>
      <button onClick={() => router.push("/")}>Go back to Home Page</button>
    </div>
  );
};

export default About;
