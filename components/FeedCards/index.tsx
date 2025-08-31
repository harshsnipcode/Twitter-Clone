import React from 'react';
import Image from 'next/image';
import { AiOutlineMessage } from 'react-icons/ai';
import { AiOutlineRetweet } from 'react-icons/ai';
import { FaRegHeart } from 'react-icons/fa';
import { BiUpload } from 'react-icons/bi';
const FeedCard : React.FC = () =>{
    return (
    <div className='border border-l-0 border-r-0 border-b-0 border-gray-500 p-5 hover:bg-gray-900 transition-all cursor-pointer'>
        <div className='grid grid-cols-12'>
            <div className='col-span-1'>
                <Image src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000" alt='user-image' height={50} width={50}/>
            </div>
            <div className='col-span-11'>
               <h5> Harsh Sharma </h5>
               <p>💻 Coding is like magic—except the spells are bugs, and the wand is Ctrl+Z.
                ⚡ Turn coffee into code, errors into lessons, and ideas into reality.
                </p>
                <div className='pt-4 flex justify-between items-center p-2 text-xl w-[94%]'>
                    <div>
                        <AiOutlineMessage/>
                    </div>
                    <div>
                        <AiOutlineRetweet/>
                    </div>
                    <div>
                        <FaRegHeart/>
                    </div>
                    <div>
                        <BiUpload/>
                    </div>
                </div>
            </div>
        </div>
    </div>)
};

export default FeedCard;