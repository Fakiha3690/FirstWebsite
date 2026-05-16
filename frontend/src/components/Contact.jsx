import React from 'react'
import axios from 'axios'

export default function Contact(){
  const [form, setForm] = React.useState({name:'', email:'', message:''})
  const [status, setStatus] = React.useState(null)

  const submit = async (e) =>{
    e.preventDefault()
    setStatus('sending')
    try{
      await axios.post('http://localhost:5000/contact', form)
      setStatus('sent')
      setForm({name:'',email:'',message:''})
    }catch(err){
      setStatus('error')
    }
  }

  return (
    <section className="contact container">
      <h1>Contact Us</h1>
      <p>Questions, partnerships, or demos — reach out and we'll respond quickly.</p>
      <form className="contact-form" onSubmit={submit}>
        <label>Name
          <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        </label>
        <label>Email
          <input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        </label>
        <label>Message
          <textarea required value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
        </label>
        <div className="form-row">
          <button type="submit">Send Message</button>
          <div className="status">{status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent — thank you!' : status === 'error' ? 'Error sending' : ''}</div>
        </div>
      </form>
    </section>
  )
}
