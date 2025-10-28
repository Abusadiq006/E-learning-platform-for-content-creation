import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"


export default function Dashboard() {
    const navigate = useNavigate()

    const courses = [
        // {
        //     title: "Photography",
        //     description: "Master the art of capturing moments with precision and creativity.",
        //     Image: "/public/images/a.jpg",
        //     path: "/courses/photography",
        // },
        {
            title: "Photography",
            description: "Learn how to shoot cinematic videos that tell powerful stories.",
            image: "/public/images/photo-1.jpg",
            path: "/courses/photo-1",
        },
        {
            title: "Photo Shooting",
            description: "Edit and enhance your photos like a pro using modern tools and techniques.",
            image: "/public/images/photo-2.jpg",
            path: "/courses/photo-edit",
        },
         {
            title: "video Editing & Production",
            description: "Edit and enhance your photos like a pro using modern tools and techniques.",
            image: "/public/images/photo-edit-1.jpg",
            path: "/courses/photo-edit",
        },
         {
            title: "Photo Editing & Production",
            description: "Edit and enhance your photos like a pro using modern tools and techniques.",
            image: "/public/images/photo-edit-2.jpeg",
            path: "/courses/photo-edit",
        },
         {
            title: "Photo Editing & Production",
            description: "Edit and enhance your photos like a pro using modern tools and techniques.",
            image: "/public/images/video-1.jpg",
            path: "/courses/photo-edit",
        },
         {
            title: "Photo Editing & Production",
            description: "Edit and enhance your photos like a pro using modern tools and techniques.",
            image: "/public/images/video-2.jpeg",
            path: "/courses/photo-edit",
        },
        
    ]

    return (
        <div className="min-h-screen w-full 
        bg-gradient-to-b from-black via-gray-900
        to-gray-950 flex flex-col items-center 
        px-4 sm:px-6 py-10">
            <h1 className="text-4xl sm:text-5xl 
            font-bold text-white mb-10
            text-center">
                Welcome to Your Creative Dashboard 🎥📸
                What Course do you Love to offer
            </h1>

             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(course.path)}
            className="cursor-pointer bg-gray-800/60 backdrop-blur-md rounded-2xl border border-gray-700 overflow-hidden shadow-lg hover:shadow-white/10 transition-all duration-300"
          >
            <div className="h-48 sm:h-56 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-6 text-center">
              <h2 className="text-2xl font-semibold text-white mb-2">
                {course.title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                {course.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
        </div>
    )
}