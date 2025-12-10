import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import DotationCard from '../components/DotationCard';
import Chart from '../components/Chart';

const Dashboard: React.FC = () => {
  const [points, setPoints] = useState(0);
  const [dotations, setDotations] = useState(0);
  const [demandes, setDemandes] = useState(0);

  useEffect(() => {
    const animateNumbers = (
      setter: React.Dispatch<React.SetStateAction<number>>,
      target: number,
      delay: number
    ) => {
      setTimeout(() => {
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setter(target);
            clearInterval(timer);
          } else {
            setter(Math.floor(current));
          }
        }, duration / steps);
      }, delay);
    };

    animateNumbers(setPoints, 1250, 200);
    animateNumbers(setDotations, 8, 400);
    animateNumbers(setDemandes, 3, 600);
  }, []);

  const statsCards = [
    {
      title: 'Points disponibles',
      value: points,
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      color: '#00AEEF',
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Dotations actives',
      value: dotations,
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      color: '#002D62',
    },
    {
      title: 'Demandes en cours',
      value: demandes,
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
      color: '#4CAF50',
      trend: { value: 5, isPositive: false },
    },
    {
      title: 'Renouvellements',
      value: '2/12',
      icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
      color: '#FF6600',
    },
  ];

  const dotationsData = [
    {
      id: '1',
      nom: 'Tenue de travail complète',
      description:
        'Ensemble professionnel comprenant pantalon, veste et chaussures de sécurité',
      points: 450,
      image:
        'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80',
      disponible: true,
    },
    {
      id: '2',
      nom: 'Veste de sécurité haute visibilité',
      description:
        'Veste réfléchissante conforme aux normes de sécurité en vigueur',
      points: 180,
      image:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
      disponible: true,
    },
    {
      id: '3',
      nom: 'Chaussures de sécurité',
      description: 'Chaussures renforcées avec coque de protection',
      points: 220,
      image:
        'https://images.unsplash.com/photo-1542291026-7eec32c3e7c3?w=800&q=80',
      disponible: true,
    },
    {
      id: '4',
      nom: 'Casque de protection',
      description: 'Casque de sécurité avec visière et protection auditive',
      points: 150,
      image:
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
      disponible: true,
    },
    {
      id: '5',
      nom: 'Gants de protection',
      description: 'Lot de 3 paires de gants résistants aux coupures',
      points: 80,
      image:
        'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
      disponible: true,
    },
    {
      id: '6',
      nom: 'Pantalon de travail',
      description: 'Pantalon robuste avec poches renforcées',
      points: 200,
      image:
        'https://images.unsplash.com/photo-1594938291221-94f18cbb708b?w=800&q=80',
      disponible: false,
    },
  ];

  const chartData = [
    { label: 'Tenues complètes', value: 45, color: '#002D62' },
    { label: 'Vestes', value: 30, color: '#00AEEF' },
    { label: 'Chaussures', value: 15, color: '#4CAF50' },
    { label: 'Accessoires', value: 10, color: '#FF6600' },
  ];

  const monthlyData = [
    { label: 'Janvier', value: 12, color: '#002D62' },
    { label: 'Février', value: 15, color: '#00AEEF' },
    { label: 'Mars', value: 18, color: '#002D62' },
    { label: 'Avril', value: 22, color: '#00AEEF' },
    { label: 'Mai', value: 20, color: '#002D62' },
    { label: 'Juin', value: 25, color: '#00AEEF' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <main className="pt-20">
        <section
          id="dashboard"
          className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-[#002D62] mb-4">
              Tableau de bord
            </h1>
            <p className="text-gray-600 text-lg">
              Gérez vos dotations d'habillement et suivez vos points
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {statsCards.map((stat, index) => (
              <StatsCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                color={stat.color}
                delay={index * 0.1}
                trend={stat.trend}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Évolution mensuelle
                </h2>
                <div className="h-64 flex items-end justify-between space-x-2">
                  {monthlyData.map((month, index) => (
                    <motion.div
                      key={month.label}
                      initial={{ height: 0 }}
                      animate={{ height: `${(month.value / 25) * 100}%` }}
                      transition={{
                        duration: 1,
                        delay: 0.5 + index * 0.1,
                        ease: 'easeOut',
                      }}
                      className="flex-1 bg-gradient-to-t from-[#002D62] to-[#00AEEF] rounded-t-lg relative group"
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded">
                          {month.value}
                        </div>
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 font-medium">
                        {month.label.substring(0, 3)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <Chart
              data={chartData}
              title="Répartition des demandes"
              delay={0.5}
            />
          </div>
        </section>

        <section
          id="dotations"
          className="bg-white py-12"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#002D62] mb-4">
                Dotations disponibles
              </h2>
              <p className="text-gray-600">
                Parcourez notre catalogue et utilisez vos points pour faire une
                demande
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dotationsData.map((dotation, index) => (
                <DotationCard
                  key={dotation.id}
                  {...dotation}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="historique" className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#002D62] mb-4">
                Historique récent
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-[#002D62] to-[#00AEEF] text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Dotation
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Points
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Statut
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      {
                        date: '15/06/2024',
                        dotation: 'Tenue de travail complète',
                        points: 450,
                        statut: 'Approuvée',
                        color: 'green',
                      },
                      {
                        date: '10/05/2024',
                        dotation: 'Chaussures de sécurité',
                        points: 220,
                        statut: 'En attente',
                        color: 'yellow',
                      },
                      {
                        date: '28/04/2024',
                        dotation: 'Veste de sécurité',
                        points: 180,
                        statut: 'Approuvée',
                        color: 'green',
                      },
                    ].map((item, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {item.date}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {item.dotation}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {item.points} pts
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.color === 'green'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {item.statut}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
