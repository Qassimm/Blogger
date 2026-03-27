    import { dbConnection } from "@/lib/config/db";
    import { NextResponse } from "next/server";
    import {writeFile} from "fs/promises";
    import BlogModel from "@/lib/models/blogModel";
    import fs from "fs";


        const dbConnect = async () => {
        await dbConnection();
        }
        dbConnect();

        //API endpoint to showcase blog data

        export async function GET(req){

            const blogId =await req.nextUrl.searchParams.get("id");

            if(blogId){
                const blog = await BlogModel.findById(blogId);
                return NextResponse.json(blog);
            }else{
                const blogss =await BlogModel.find({});
                return NextResponse.json({blogss})
            }
            
        }

        //api endpoint for deleting the blog data by ID

       export async function DELETE(req){
            const Id =await req.nextUrl.searchParams.get('id');
            const blog = await BlogModel.findById(Id);
            fs.unlink(`./public${blog.image}`,() => {});
            await BlogModel.findByIdAndDelete(Id);
           return NextResponse.json({msg:"blog deleted"});
       }
    

        //API endpoint for posting blogs to database

    export async function POST(req) {
        await dbConnection();

        const formData = await req.formData();
        const image = formData.get("image");

        const date = Date.now();
        const imageBytes = await image.arrayBuffer();
        const buffer = Buffer.from(imageBytes);
        const path = `./public/${date}_${image.name}`;

        await writeFile(path, buffer);

        const imgUrl = `/${date}_${image.name}`;

        const blogData = {
            title: formData.get("title"),
            description: formData.get("description"),
            category: formData.get("category"),
            author: formData.get("author"),
            authorImage: formData.get("authorImage"),
            image: imgUrl,
        };

        await BlogModel.create(blogData);

        return NextResponse.json({ success: true, msg: "Blog has been added successfully"});
    }

    
