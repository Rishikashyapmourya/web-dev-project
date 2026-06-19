import React from 'react'
import Script from 'next/script'

const page = () => {
  return (
    <div>
      <script>
        {`alert("welcome to contact page");`}
      </script>
      this the Contact of the page
    </div>
  )
}

export default page
//ye server pe page ke title kon change karta hy 
export const metadata = {
  title: "Facebook - connect with the wark",
  description: " this is contact of the facebook and we can cennect with the world",
};
