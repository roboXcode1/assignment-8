'use client'
import { motion } from 'motion/react';
import Image from 'next/image';
import React from 'react';

const PopulerCoursesPage = ({courses}) => { 
    console.log(courses)
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
        >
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
        </motion.div>
    );
};

export default PopulerCoursesPage;