"use client";

import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const Page = (props) => {
  const params = React.use(props.params);

  const [data, setData] = useState(null);

  const fetchData = async () => {
    const res = await axios.get("/api/blog", {
      params: {
        id: params.id,
      },
    });

    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return data ? (
    <>
      <div className="bg-gray-200 py-5 px-5 md:px-12 lg:px-28">
        <Navbar />
        <div className="text-center my-24 ">
          <h1 className="text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto">
            {data.title}
          </h1>
          <Image
            src={data.authorImage}
            width={60}
            height={60}
            alt="author-img"
            className="mx-auto mt-6 border border-white rounded-full"
          />
          <p className="mt-1 pb-2 text-lg max-w-[740px] mx-auto">
            {data.author}
          </p>
        </div>
      </div>
      <div className="mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10 ">
        <Image
          src={data.image}
          width={1280}
          height={720}
          alt="img"
          className="border-4 border-white"
        />
        
        <div className="blog-content" dangerouslySetInnerHTML={{__html:data.description}}></div>

        <div className="my-24 ">
          <p className="text-black font-semibold">
            Share this article on social media
          </p>
          <div className="flex">
            <Image src={assets.facebook_icon} alt="facebook-icon" width={50} />
            <Image src={assets.twitter_icon} alt="twitter-icon" width={50} />
            <Image
              src={assets.googleplus_icon}
              alt="googlePlus-icon"
              width={50}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <></>
  );
};

export default Page;
