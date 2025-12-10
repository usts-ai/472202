import React from 'react';
import { motion } from 'framer-motion';

interface DotationCardProps {
  id: string;
  nom: string;
  description: string;
  points: number;
  image: string;
  disponible: boolean;
  index: number;
}

const DotationCard: React.FC<DotationCardProps> = ({
  nom,
  description,
  points,
  image,
  disponible,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={nom}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-lg mb-1">{nom}</h3>
          <div className="flex items-center space-x-2">
            <div className="bg-[#00AEEF] px-3 py-1 rounded-full">
              <span className="text-white text-sm font-semibold">
                {points} pts
              </span>
            </div>
            {disponible && (
              <span className="bg-green-500 px-3 py-1 rounded-full text-white text-xs font-semibold">
                Disponible
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="p-5">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!disponible}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
            disponible
              ? 'bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {disponible ? 'Demander' : 'Indisponible'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DotationCard;
