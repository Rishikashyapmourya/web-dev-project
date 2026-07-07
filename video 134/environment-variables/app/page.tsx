// "use client"
import Image from "next/image";

export default function Home() {
  // console.log("this id is: ", process.env.ID) //ye server side pe id secret print karega clint site pe nhi process.env
  // console.log("this Secret is: ", process.env.SECRET) ye id secret print karne ke liye likha hy server side pe 
  return (
   <div>
    this is the home. and the id is {process.env.NEXT_PUBLIC_ID} and the secret is {process.env.SECRET}
   </div>
  );
}
