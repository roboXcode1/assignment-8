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
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
        >
            <div>
               <Image
                   width={600}
                   height={400}
                   src={courses.image}
                   alt={courses.title}
                   className="h-48 sm:h-52 w-full object-cover"
               />
            </div> 
            <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
              <div className="space-y-2.5">
                <p className='inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'>{courses.title}</p> 
                <h2 className='text-base sm:text-lg font-bold text-slate-900 leading-snug'>{courses.description}</h2> 
                <div className='flex flex-wrap gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500'>
                  <p className="font-medium text-slate-700">{courses.instructor}</p> 
                  <p>&bull; {courses.duration}</p>
                  <p>&bull; {courses.level}</p>
                </div>
              </div>
              <div className='flex flex-wrap justify-between gap-2 items-center border-t border-slate-100 pt-3'>
                  <p className="rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">Rating: {courses.rating}</p>
                  <button className='btn btn-sm sm:btn-md bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl'>View Details</button>
              </div>
            </div>
        </motion.div>
    );
};

export default PopulerCoursesPage;