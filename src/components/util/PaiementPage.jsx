import React, { useState } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const PaiementPage = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    phone: '',
    date: '',
    time: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formData.date || !formData.time) {
      MySwal.fire({
        icon: 'warning',
        title: 'Champs manquants',
        text: 'Veuillez saisir une date et une heure.',
        confirmButtonColor: '#d97706',
        background: '#fffbeb',
        iconColor: '#f59e0b'
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('https://kayanmarrakech.com/process_payement.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Erreur serveur');

      const data = await response.json();
      
      // Message de succès avec SweetAlert2
      MySwal.fire({
        title: <strong>Réservation confirmée!</strong>,
        html: <p>Vous recevrez un email de confirmation.</p>,
        icon: 'success',
        confirmButtonColor: '#10b981',
        background: '#ecfdf5',
        iconColor: '#10b981',
        showClass: {
          popup: 'animate__animated animate__fadeInDown animate__faster'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp animate__faster'
        }
      }).then(() => {
        // Réinitialisation du formulaire
        setFormData({
          nom: '',
          email: '',
          phone: '',
          date: '',
          time: ''
        });
      });

    } catch (err) {
      console.error(err);
      // Message d'erreur avec SweetAlert2
      MySwal.fire({
        title: <strong>Échec du paiement</strong>,
        html: <p>Une erreur est survenue. Veuillez réessayer.</p>,
        icon: 'error',
        confirmButtonColor: '#ef4444',
        background: '#fef2f2',
        iconColor: '#ef4444',
        showClass: {
          popup: 'animate__animated animate__headShake'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl transition-all duration-300 hover:shadow-xl">
        <div className="p-8">
          <div className="text-center mb-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-amber-800 transform hover:scale-105 transition-transform duration-300">Kayan Marrakech</h2>
            <p className="mt-2 text-amber-600">Réservation & Paiement</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="animate-fade-in-up delay-100">
                <label htmlFor="nom" className="block text-sm font-medium text-amber-700">Nom complet</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-2 border border-amber-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 hover:border-amber-400"
                />
              </div>
              
              <div className="animate-fade-in-up delay-200">
                <label htmlFor="email" className="block text-sm font-medium text-amber-700">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email@exemple.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-2 border border-amber-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 hover:border-amber-400"
                />
              </div>
              
              <div className="animate-fade-in-up delay-300">
                <label htmlFor="phone" className="block text-sm font-medium text-amber-700">Téléphone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="06 12 34 56 78"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-2 border border-amber-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 hover:border-amber-400"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 animate-fade-in-up delay-400">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-amber-700">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-amber-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 hover:border-amber-400"
                  />
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-amber-700">Heure</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-2 border border-amber-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 hover:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up delay-500">
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                  isLoading ? 'bg-amber-400' : 'bg-amber-600 hover:bg-amber-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition duration-150 transform hover:scale-105`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Traitement...
                  </>
                ) : (
                  'Confirmer la réservation'
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center text-sm text-amber-500 animate-fade-in-up delay-600">
            <p>Vous recevrez une confirmation par email</p>
          </div>
        </div>
      </div>

      {/* Styles d'animation */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PaiementPage;