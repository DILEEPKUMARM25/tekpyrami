import React, { useState } from 'react'

function Code() {
  const storageKey = 'profileData'
  const initialFormData = {
    firstName: '',
    lastName: '',
    dob: '',
    course: '',
    gender: '',
    languages: [],
  }

  const [formData, setFormData] = useState(initialFormData)

  const [savedData, setSavedData] = useState([])
  const [message, setMessage] = useState('')

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLanguageToggle = (event) => {
    const { value, checked } = event.target
    setFormData((prev) => ({
      ...prev,
      languages: checked
        ? [...prev.languages, value]
        : prev.languages.filter((lang) => lang !== value),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const rawData = sessionStorage.getItem(storageKey)
    let existingProfiles = []

    if (rawData) {
      try {
        const parsed = JSON.parse(rawData)
        existingProfiles = Array.isArray(parsed) ? parsed : [parsed]
      } catch {
        existingProfiles = []
      }
    }

    const updatedProfiles = [...existingProfiles, formData]
    sessionStorage.setItem(storageKey, JSON.stringify(updatedProfiles))
    setMessage('Data saved to session storage.')
    setFormData(initialFormData)
  }

  const handleDisplayData = () => {
    const rawData = sessionStorage.getItem(storageKey)
    if (!rawData) {
      setSavedData([])
      setMessage('No data found in session storage.')
      return
    }

    try {
      const parsedData = JSON.parse(rawData)
      const profiles = Array.isArray(parsedData) ? parsedData : [parsedData]
      setSavedData(profiles)
      setMessage(`${profiles.length} record(s) loaded successfully.`)
    } catch {
      setSavedData([])
      setMessage('Stored data is not valid.')
    }
  }

  return (
    <div id='code'>
      <form className='profile-form' action='' onSubmit={handleSubmit}>
        <div className='field-grid'>
          <label>
            First Name
            <input
              type='text'
              name='firstName'
              placeholder='Enter first name'
              value={formData.firstName}
              onChange={handleInputChange}
            />
          </label>

          <label>
            Last Name
            <input
              type='text'
              name='lastName'
              placeholder='Enter last name'
              value={formData.lastName}
              onChange={handleInputChange}
            />
          </label>

          <label>
            Date of Birth
            <input
              type='date'
              name='dob'
              value={formData.dob}
              onChange={handleInputChange}
            />
          </label>

          <label>
            Course
            <select
              name='course'
              value={formData.course}
              onChange={handleInputChange}
            >
              <option value=''>Select</option>
              <option value='java'>Java</option>
              <option value='python'>Python</option>
              <option value='react'>React</option>
            </select>
          </label>
        </div>

        <div className='group'>
          <span>Gender</span>
          <div className='options'>
            <label>
              <input
                type='radio'
                name='gender'
                value='male'
                checked={formData.gender === 'male'}
                onChange={handleInputChange}
              />{' '}
              Male
            </label>
            <label>
              <input
                type='radio'
                name='gender'
                value='female'
                checked={formData.gender === 'female'}
                onChange={handleInputChange}
              />{' '}
              Female
            </label>
            <label>
              <input
                type='radio'
                name='gender'
                value='other'
                checked={formData.gender === 'other'}
                onChange={handleInputChange}
              />{' '}
              Other
            </label>
          </div>
        </div>

        <div className='group'>
          <span>Languages</span>
          <div className='options'>
            <label>
              <input
                type='checkbox'
                value='Kannada'
                checked={formData.languages.includes('Kannada')}
                onChange={handleLanguageToggle}
              />{' '}
              Kannada
            </label>
            <label>
              <input
                type='checkbox'
                value='English'
                checked={formData.languages.includes('English')}
                onChange={handleLanguageToggle}
              />{' '}
              English
            </label>
            <label>
              <input
                type='checkbox'
                value='Hindi'
                checked={formData.languages.includes('Hindi')}
                onChange={handleLanguageToggle}
              />{' '}
              Hindi
            </label>
          </div>
        </div>

        <div className='actions'>
          <button type='submit' className='submit-btn'>Submit</button>
          <button
            type='button'
            className='display-btn'
            onClick={handleDisplayData}
          >
            Display Data
          </button>
        </div>

        {message ? <p className='info-message'>{message}</p> : null}

        {savedData.length > 0 ? (
          <div className='saved-data-list'>
            {savedData.map((profile, index) => (
              <div className='saved-data' key={`${profile.firstName}-${index}`}>
                <h3>Stored Details #{index + 1}</h3>
                <p><strong>First Name:</strong> {profile.firstName || '-'}</p>
                <p><strong>Last Name:</strong> {profile.lastName || '-'}</p>
                <p><strong>DOB:</strong> {profile.dob || '-'}</p>
                <p><strong>Course:</strong> {profile.course || '-'}</p>
                <p><strong>Gender:</strong> {profile.gender || '-'}</p>
                <p>
                  <strong>Languages:</strong>{' '}
                  {profile.languages && profile.languages.length > 0
                    ? profile.languages.join(', ')
                    : '-'}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </form>
    </div>
  )
}

export default Code
