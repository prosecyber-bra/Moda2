import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import React, { useState } from 'react';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Mail, Phone } from 'lucide-react';

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Desenvolvimento de Coleção',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      const docRef = doc(collection(db, 'contactRequests'));
      await setDoc(docRef, {
        name: formData.name,
        email: formData.email,
        service: formData.service,
        message: formData.message,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        service: 'Desenvolvimento de Coleção',
        message: ''
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'contactRequests');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="bg-studio-offwhite border-t border-gray-200">
      
      <div id="form-contato" className="py-24 px-6">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 shadow-sm border border-gray-100">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl md:text-4xl uppercase tracking-widest mb-4 text-studio-dark">{t.title}</h3>
            <p className="text-studio-gray text-base">{t.subtitle}</p>
          </div>

          {isSuccess ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 mb-6 text-sm md:text-base text-center">
              {t.successMsg}
            </div>
          ) : null}

          <form action="#" method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-widest font-bold mb-2 text-studio-dark">{t.name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="bg-transparent border-b border-gray-300 p-3 focus:outline-none focus:border-studio-gold transition-colors text-sm md:text-base"
                  placeholder={t.namePh}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-widest font-bold mb-2 text-studio-dark">{t.email}</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="bg-transparent border-b border-gray-300 p-3 focus:outline-none focus:border-studio-gold transition-colors text-sm md:text-base"
                  placeholder={t.emailPh}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-xs uppercase tracking-widest font-bold mb-2 text-studio-dark">{t.service}</label>
              <select 
                value={formData.service}
                onChange={e => setFormData({ ...formData, service: e.target.value })}
                className="bg-transparent border-b border-gray-300 p-3 focus:outline-none focus:border-studio-gold transition-colors text-sm md:text-base appearance-none"
              >
                <option>Desenvolvimento de Coleção</option>
                <option>Modelagem Técnica</option>
                <option>Engenharia do Produto</option>
                <option>Consultoria Estratégica</option>
                <option>Estamparia</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs uppercase tracking-widest font-bold mb-2 text-studio-dark">{t.message}</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="bg-transparent border-b border-gray-300 p-3 focus:outline-none focus:border-studio-gold transition-colors text-sm md:text-base resize-none"
                placeholder={t.messagePh}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-studio-dark text-white py-4 text-xs md:text-[13px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft cursor-pointer disabled:opacity-50 mt-4"
            >
              {isSubmitting ? t.sending : t.btnSubmit}
            </button>
          </form>
        </div>
      </div>

      {/* Banner matching mockup placed at the end of the page (just before Footer) */}
      <div className="bg-studio-sand py-16 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex items-start gap-6 flex-1">
            <div className="w-12 h-12 rounded-full border border-studio-dark flex items-center justify-center shrink-0 mt-1">
              <Mail className="w-5 h-5 text-studio-dark" />
            </div>
            <div className="flex flex-col space-y-2 text-left">
              <h3 className="font-serif text-xl md:text-2xl lg:text-3xl text-studio-dark uppercase leading-tight lg:whitespace-nowrap">
                Vamos desenvolver algo extraordinário juntos?
              </h3>
              <p className="text-studio-dark/80 text-base md:text-lg">
                Fale com o Estúdio Moda e leve sua marca para o próximo nível.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            <a href="#form-contato" className="bg-studio-dark text-white px-8 py-4 text-xs md:text-[13px] uppercase tracking-[0.2em] font-bold hover:bg-studio-gold transition-soft whitespace-nowrap">
              Solicitar Orçamento
            </a>
            <div className="flex flex-col text-sm text-studio-dark space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+55 (12) 99607-1106</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@estudiomoda.com.br</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
