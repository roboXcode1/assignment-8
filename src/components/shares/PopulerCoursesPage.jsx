import Image from 'next/image';
import React from 'react';

const PopulerCoursesPage = ({courses}) => { 
    console.log(courses)
    return (
        <div>
            <div>
               <Image
                   width={600}
                   height={400}
                   src={courses.image}
                   alt={courses.title}
                   className="h-auto w-full max-w-[600px] object-cover"
               />
            </div> 
            <div>
             <p className='rounded-2xl bg-amber-300 '>{courses.title}</p> 
             <h2 className='text-2xl font-bold'>{courses.description}</h2> 
              <div className='flex gap-1'>
                <p>{courses.instructor}</p> 
                <p>{courses.duration}</p>
                <p>{courses.level}</p>
              </div>
            </div>
            <div className='flex gap-2 items-center'>
                <p>Rating: {courses.rating}</p>
                <button className='btn text-white bg-blue-400'>View Details</button>
            </div>
        </div>
    );
};

export default PopulerCoursesPage;