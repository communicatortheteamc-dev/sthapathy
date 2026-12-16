import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import LatestProjectsAndTeam from "../components/LatestProjectsAndTeam";

// const team = [
//   {
//     name: 'Dr. Rajesh Kumar',
//     role: 'Director & Chief Architect',
//     bio: 'Renowned scholar in Sthapathya Veda with over 30 years of experience in temple architecture and traditional design.',
//     image: 'https://images.pexels.com/photos/4427430/pexels-photo-4427430.jpeg?auto=compress&cs=tinysrgb&w=400',
//   },
//   {
//     name: 'Shilpi Devi',
//     role: 'Head of Sculpture & Training',
//     bio: 'Master sculptor from a lineage of traditional craftspeople, specializing in stone carving and iconography.',
//     image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
//   },
//   {
//     name: 'Prof. Anand Sharma',
//     role: 'Research Director',
//     bio: 'Academic scholar focused on Agamic traditions and ancient construction methodologies.',
//     image: 'https://images.pexels.com/photos/4427618/pexels-photo-4427618.jpeg?auto=compress&cs=tinysrgb&w=400',
//   },
//   {
//     name: 'Meera Krishnan',
//     role: 'Publications Head',
//     bio: 'Editor and translator specializing in ancient texts and scholarly publications on temple architecture.',
//     image: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=400',
//   },
// ];

// const projects = [
//   {
//     title: 'Statue of Equality – 216 ft. Sri Ramanujacharya Monument',
//     location: 'Telangana, India',
//     description: ' ',
//     status: ' ',
//   },
//   {
//     title: '108 Divya Desam Replicas, Shamshabad',
//     location: 'Telangana, India ',
//     description: ' ',
//     status: ' ',
//   },
//   {
//     title: 'Swarnagiri Sri Venkateswara Temple, Hyderabad',
//     location: ' Telangana, India',
//     description: ' ',
//     status: ' ',
//   },
//   {
//     title: 'Various conservation initiatives across India and international temple projects in USA, Australia, and New Zealand.',
//     location: 'Globally',
//     description: ' ',
//     status: ' ',
//   },
// ];

const ProjectsTeam = () => {
  return (
    
     
       <><div>    <LatestProjectsAndTeam /></div>

       
       <div className="absolute right-6 bottom-10 flex flex-col gap-4 z-10">
      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 bg-[#4a3820] hover:bg-[#5a4830] text-white flex items-center justify-center rounded-full shadow-md transition-colors"
        aria-label="Instagram"
      >
        <FaInstagram size={20} />
      </a>

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 bg-[#4a3820] hover:bg-[#5a4830] text-white flex items-center justify-center rounded-full shadow-md transition-colors"
        aria-label="WhatsApp"
      >
        <FaWhatsapp size={22} />
      </a>
    </div></>
  );
};

export default ProjectsTeam;
