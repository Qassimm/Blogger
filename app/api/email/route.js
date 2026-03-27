import { dbConnection } from "@/lib/config/db";
import BlogModel from "@/lib/models/blogModel";
import EmailModel from "@/lib/models/emailModel";
import { NextResponse } from "next/server";


export async function POST(req) {
  try {
    await dbConnection();
    const formData = await req.formData();
    const email = formData.get("email");

    if (!email) {
      return NextResponse.json({ success: false, msg: "Email is required" });
    }
    await EmailModel.create({ email });
    return NextResponse.json({ success: true, msg: "Email subscribed" });
  } catch (error) {
    return NextResponse.json({ success: false, msg: error.message });
  }
}


export async function GET(req){
        const email = await EmailModel.find({})
        return NextResponse.json({email});
}

export async function DELETE(req){
        const id = await req.nextUrl.searchParams.get("id");
         await EmailModel.findByIdAndDelete(id);
        return NextResponse.json({success:true, msg:"Email deleted"})
}