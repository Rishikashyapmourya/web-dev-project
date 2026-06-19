import {NextResponse} from "next/server"

export async function POST(request) {
    let data = await request.json()
    console.log(data)
    return NextResponse.json({success:true,data:"yes"})//yha ager yes ko hta ke sirf data rakha jaye to jo data hy vo server me console me dikhega or abhi vo terminal me hy
}
 