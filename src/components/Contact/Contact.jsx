import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';
import astraImg from '../../assets/Astra.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    idea: ''
  });
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      // Submit form data using free Web3Forms API
      // Get a free key instantly at https://web3forms.com/
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "YOUR_ACCESS_KEY_HERE", // Replace with your Web3Forms access key
          subject: `Portfolio Contact Inquiry from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.idea
        })
      });

      const data = await response.json();
      if (data.success) {
        setIsSent(true);
        setStatusMessage("Message sent successfully! ✅");
        setFormData({ name: '', email: '', service: '', idea: '' });
      } else {
        throw new Error("Web3Forms failed");
      }
    } catch (error) {
      // Fallback: Open pre-filled default email client if API fails or is not configured
      const mailtoUrl = `mailto:iamjitendra028@gmail.com?subject=Contact Inquiry from ${encodeURIComponent(formData.name)}&body=Name: ${encodeURIComponent(formData.name)}%0D%0AEmail: ${encodeURIComponent(formData.email)}%0D%0AService: ${encodeURIComponent(formData.service)}%0D%0AMessage: ${encodeURIComponent(formData.idea)}`;
      window.location.href = mailtoUrl;
      setIsSent(true);
      setStatusMessage("Opening email application... ✉️");
    } finally {
      setIsSending(false);
      setTimeout(() => {
        setIsSent(false);
        setStatusMessage('');
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        <motion.div 
          className={styles.imageCol}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src={astraImg} alt="Astronaut playing guitar" className={styles.astraImg} />
        </motion.div>

        <motion.div 
          className={styles.formCol}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.formCard}>
            <h2 className={styles.title}>Let's Work Together</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              
              <div className={styles.formGroup}>
                <label>Your Name <span className={styles.asterisk}>*</span></label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Your Email <span className={styles.asterisk}>*</span></label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Service Needed <span className={styles.asterisk}>*</span></label>
                <select 
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="" disabled hidden>Something in mind?</option>
                  <option value="vapt">Vulnerability Assessment & Penetration Testing</option>
                  <option value="soc">SOC Operations</option>
                  <option value="consulting">Security Consulting</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Explain Your Idea <span className={styles.asterisk}>*</span></label>
                <textarea 
                  name="idea"
                  placeholder="Enter Your Idea" 
                  required
                  rows="4"
                  value={formData.idea}
                  onChange={handleChange}
                ></textarea>
              </div>

              {isSent && (
                <div className={styles.successMessage}>
                  {statusMessage}
                </div>
              )}

              <button type="submit" className={styles.submitBtn} disabled={isSending}>
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
