import React, { useState } from 'react'
import { validation } from '../utils/validation'
import AdopterData from './AdopterData';

const PetAdoptionForm = () => {
  const [ formData, setFormData ] = useState([]);
  const [ values, setValues ] = useState({
      petName: "",
      petType: "Dog",
      breed: "",
      adopterName: "",
      email: "",
      phone: ""
  })

  const [showTable, setShowTable] = useState(false);
  const { petName, petType, breed, adopterName, email, phone } = values;
  // console.log(petName, petType, breed, adopterName, email, phone);

  const [ errors, setErrors ] = useState({
      petName: "",
      petType: "",
      breed: "",
      adopterName: "",
      email: "",
      phone: ""
  })

  const handleChange = ( event ) => {
    const { name, value } =  event.target
    setValues((prevValues) => ({
      ...prevValues, 
      [name]: value
    })) 

    let errorsCopy = {...errors}
    const errorVal = validation(name, value, errorsCopy)
    setErrors(errorVal)
  }

  const handleSubmit = () => {
    console.log(
      `Pet Name: ${petName}
      Pet Type: ${petType} 
      Breed: ${breed} 
      Adopter Name: ${adopterName} 
      Email: ${email} 
      Phone: ${phone}    
      `)

    // Check if any required field is empty
    if (!petName
      || !breed || !adopterName
      || !email || !phone) {
      alert("Please fill out all fields");
      return;
  }
    console.log("errors" + errors.adopterName)

    // Check if there are any validation errors
    const array = Object.values(errors) // converted the object into array
    console.log(array)
    const hasErrors = array.some((item) => item)
    console.log(hasErrors)
    if (hasErrors) {
      alert("Please fix all the erros in fields");
      return;
    }

    // All good: Save the data
    const data = { petName, petType, breed, adopterName, email, phone }
    setFormData((prevData) => [...prevData, data])

    // Show the table with submitted data
    setShowTable(true);

    // Reset form
    setValues({
      petName: "",
      petType: "Dog",
      breed: "",
      adopterName: "",
      email: "",
      phone: ""
  });

  setErrors({
      petName: "",
      petType: "",
      breed: "",
      adopterName: "",
      email: "",
      phone: ""
  });
  
}

/**
   * The handleGoBack function toggles the value of showTable.
   */
  const handleGoBack = () => setShowTable(!showTable);

  if(!showTable) {
    return (
      <div className='form'>
        <div>
          <label htmlFor="petName">Pet Name</label>
          <input 
              type="text" 
              name='petName' 
              placeholder='Pet Name'
              value={petName}
              onChange={handleChange}
          />
          <small>{errors.petName}</small>
        </div>
        <div>
          <label htmlFor="petType">Pet Type</label>
          <select
              name='petType' 
              value={petType}
              onChange={handleChange}
          >
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="rabbit">Rabbit</option>
            <option value="bird">Bird</option>
          </select> 
        </div>
        <div>
          <label htmlFor="breed">Breed</label>
          <input
            type="text"
            name="breed"
            placeholder="Breed"
            value={breed}
            onChange={handleChange}
            />
            <small>{errors.breed}</small>
        </div>
        <div>
          <label htmlFor="adopterName">Your Name</label>
          <input
            type="text"
            name="adopterName"
            placeholder="Your Name"
            value={adopterName}
            onChange={handleChange}
          />
          <small>{errors.adopterName}</small>
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={handleChange}
          />
          <small>{errors.email}</small>
        </div>
        <div>
          <label htmlFor='phone'>Phone</label>
          <input type="text"
          name="phone"
          placeholder='Phone'
          value={phone}
          onChange={handleChange} 
          />
          <small>{errors.phone}</small>
        </div>
        <div>
          <button 
            type="submit"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>

      </div>
    )
  }
  
  return <div>
      <AdopterData handleGoBack={handleGoBack} formData={formData}></AdopterData>
  </div>


}

export default PetAdoptionForm