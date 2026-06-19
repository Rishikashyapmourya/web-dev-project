
import {SubmitAction} from "@/action/form"
export default function Home() {

  
  return (
    <div className="w-2/3 mx-auto my-12">
      <form action={SubmitAction}>

      <label htmlFor="name">Name </label>
      <input name="name" id="name" className=" text-black mx-4 border border-black" type="text" />
    <div>
      <label htmlFor=" address"> address</label>
      <input name="add" id="add" className=" text-black mx-4 border border-black" type="text"></input>
    </div>
    <div>
      <button className="border border-black px-3"> submit</button>
    </div>
      </form>
    </div>
  );
}
