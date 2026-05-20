import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';
import { getAllProperties } from '../services/properties';
import PropertyCard from '../components/PropertyCard';

function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllProperties()
    .then((data) => {
      setProperties(data);
      setLoading(false);
    }).catch((error) => {
      setError
    })
  },[])
  return (
    <main>
      <div className='py-12 px-12'>
        <div className='max-w-6x mx-auto'>
          <h1 className='text-3xl font-bold text-gray-900'>
            all properties
          </h1>
          <p>
            we have {properties.length} properties
          </p>
          {loading && 
           <div>Loading...</div>
          }
          {
            error && 
            <p className='rounded-sm bg-red-500'>{error}</p>
          }
          {!loading && !error && properties.length === 0 && 
            <p>{error}</p>
          }
          {!loading && !error && properties.length > 0 && 
           <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>{
            properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
           }</div>
          }

        </div>

      </div>
    </main>
  )
}

export default Properties