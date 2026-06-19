export default function Page({ params }) {
  let languages = ["pythone", "java", "javascript", "cpp", "cs"]
  if (languages.includes(params.slug)) {
    return <div> My Post: {params.slug}</div>
  }
  else {
    return <div>  Post not found</div>

  }
  return <div> My Post: {params.slug}</div>
}

//[slug] 1 veriable hy
//  http://localhost:3000/blogpost/rishi likhoe to my post rishi aayega likhke server pe 