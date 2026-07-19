const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    
    if (data.success) {
      alert(data.message); // Replace with an MUI Snackbar or state notification later
      setFormData({ name: '', email: '', subject: '', message: '' }); // Clear fields on dispatch success
    } else {
      alert(`Pipeline error: ${data.error}`);
    }
  } catch (error) {
    console.error('Failed to communicate with runtime server:', error);
    alert('Could not establish contact with backend engine.');
  }
};