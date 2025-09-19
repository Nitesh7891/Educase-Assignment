import React from "react";


function About() {
    return (  
  <div className="flex flex-col gap-4 text-neutral-600">
      <h2 className="px-5 py-6 text-lg font-semibold tracking-tight text-neutral-800 shadow bg-white">
        Account Settings
      </h2>

      <div className="flex flex-col gap-5 p-5 text-sm text-neutral-700 border-b border-dashed border-neutral-300">
        <div className="flex items-center gap-3">
          <img
            src="https://media.istockphoto.com/id/2188043509/photo/studio-shot-of-mature-woman-wearing-blue-blouse-smiling-towards-camera.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZMvgIMIN4DYmsksmhFLBNUmGp2zMRkcAZUC04BqVQ8Q="
            alt="Profile"
            className="object-cover w-16 h-16 rounded-full"
          />
          <div className="flex flex-col gap-1">
            <span className="font-semibold">Marry Doe</span>
            <span>marry@gmail.com</span>
          </div>
        </div>

        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Atque quos
          mollitia, exercitationem tenetur earum molestias omnis dolorum neque!
        </p>
      </div>
    </div>
    );
}

export default About;