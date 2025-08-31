import React from "react";
import { FaTwitter } from "react-icons/fa";
import { FaHome } from 'react-icons/fa';
import { FaHashtag } from 'react-icons/fa';
import { FaBell } from 'react-icons/fa';
import { BiMessageAlt } from 'react-icons/bi';
import { BiBookmark } from 'react-icons/bi';
import { BiSolidUser } from 'react-icons/bi';
import { BiMoney } from 'react-icons/bi';
import { FiMoreHorizontal } from 'react-icons/fi';
import FeedCard from "@/components/FeedCards";


interface TwitterSidebarButton {
  title: string;
  icon: React.ReactNode;
};

const sidebarMenuItems : TwitterSidebarButton[] = [
  {
    title: 'Home',
    icon: <FaHome/>
  },
  {
    title: "Explore",
    icon: <FaHashtag/>
  },
  {
    title: "Notifications",
    icon: <FaBell/>
  },
  {
    title: "Messages",
    icon: <BiMessageAlt/>
  },
  {
    title: "Bookmarks",
    icon: <BiBookmark/>
  },
  {
    title: "TwitterBlue",
    icon: <BiMoney/>
  },
  {
    title: "MoreOptions",
    icon: <FiMoreHorizontal/>
  },
  {
    title: "profile",
    icon: <BiSolidUser/>
  }
]
export default function Home() {
  return (
    <div >
    <div className="grid grid-cols-12 w-full h-screen pl-42"> 
      <div className="col-span-3 justify-start pt-8 ml-28">
        <div className="text-4xl p-2 rounded-full h-fit w-fit hover:bg-gray-800 transition-all cursor-pointer">
        <FaTwitter />
        </div>
        <div>
          <ul>
            {sidebarMenuItems.map(item => <li className="flex pl-3 items-center justify-start gap-2 font-bold hover:bg-gray-400 rounded-full px-4 py-2 w-fit mt-2" key={item.title} ><span>{item.icon}</span> <span>{item.title}</span></li>)}
          </ul>
          <div className="flex justify-center items-center pr-6 pt-3">
          <button className="font-xl p-3 rounded-full w-full bg-blue-600 ">Tweet</button>
          </div>
        </div>
      </div>
      <div className="col-span-5 border-l-1 border-gray-800 border-r-1 overflow-scroll">
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
        <FeedCard/>
      </div>
      <div className="col-span-3 "></div>
    </div>
    </div>
  );
}
