import React, { useState, useRef, useEffect } from 'react';
import { GoPeople } from 'react-icons/go';
import { FaMinus, FaPlus } from 'react-icons/fa';
import hero from './Hero.module.css';

export default function Guests() {
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adult: 1,
    children: 0,
    room: 1,
  });

  const guestsRef = useRef(null);

  // Fermeture quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (guestsRef.current && !guestsRef.current.contains(event.target)) {
        setOpenOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleOption = (name, operation) => {
    setOptions((prev) => ({
      ...prev,
      [name]: operation === 'i' ? options[name] + 1 : options[name] - 1
    }));
  };

  return (
    <div className={`${hero.guests}`} ref={guestsRef}>
      <GoPeople className={`${hero.guests_icon}`} />
      <div className={`text-gray-800 ${hero.guests_content}`}>
        <label className="text-gray-600">Guests</label>
        <span onClick={() => setOpenOptions(!openOptions)}>
          {`${options.adult} adult, ${options.children} children, ${options.room} room`}
        </span>
        
        {openOptions && (
          <div className={`${hero.option}`}>
            <div className={`${hero.option_item}`}>
              <span>Adult</span>
              <div className={`${hero.option_counter}`}>
                <button 
                  disabled={options.adult <= 1}
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('adult', 'd')}
                >
                  <FaMinus/>
                </button>
                <span>{options.adult}</span>
                <button
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('adult', 'i')}
                >
                  <FaPlus/>
                </button>
              </div>
            </div>
            
            <div className={`${hero.option_item}`}>
              <span>Children</span>
              <div className={`${hero.option_counter}`}>
                <button 
                  disabled={options.children <= 0}
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('children', 'd')}
                >
                  <FaMinus/>
                </button>
                <span>{options.children}</span>
                <button
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('children', 'i')}
                >
                  <FaPlus/>
                </button>
              </div>
            </div>
            
            <div className={`${hero.option_item}`}>
              <span>Room</span>
              <div className={`${hero.option_counter}`}>
                <button 
                  disabled={options.room <= 1}
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('room', 'd')}
                >
                  <FaMinus/>
                </button>
                <span>{options.room}</span>
                <button
                  className={`${hero.option_counter_button}`}
                  onClick={() => handleOption('room', 'i')}
                >
                  <FaPlus/>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}