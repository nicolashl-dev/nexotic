'use client';

import Hero from "@/components/Hero";
import FloatingNavbar from "@/components/FloatingNavbar";
import FloatingButtons from "@/components/FloatingButtons";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Page() {
  const { t } = useLanguage();
  
  return (
    <>
      <Hero />
      
      {/* Sección Servicios */}
      <section id="servicios" className="min-h-screen bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-inter font-medium text-6xl text-gray-900 mb-8 tracking-tight-custom">
            {t('servicesTitle')}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-2xl tracking-tight-custom">
            {t('servicesDescription')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <Card variant="default" padding="lg" className="bg-gray-50">
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-4 tracking-tight-custom">
                {t('serviceWebDev')}
              </h3>
              <p className="font-inter text-gray-600 tracking-tight-custom">
                {t('serviceWebDevDesc')}
              </p>
            </Card>
            <Card variant="default" padding="lg" className="bg-gray-50">
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-4 tracking-tight-custom">
                {t('serviceMobile')}
              </h3>
              <p className="font-inter text-gray-600 tracking-tight-custom">
                {t('serviceMobileDesc')}
              </p>
            </Card>
            <Card variant="default" padding="lg" className="bg-gray-50">
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-4 tracking-tight-custom">
                {t('serviceSaas')}
              </h3>
              <p className="font-inter text-gray-600 tracking-tight-custom">
                {t('serviceSaasDesc')}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Sección Proyectos */}
      <section id="proyectos" className="min-h-screen bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-inter font-medium text-6xl text-gray-900 mb-8 tracking-tight-custom">
            {t('projectsTitle')}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-2xl mb-16 tracking-tight-custom">
            {t('projectsDescription')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card variant="default" padding="lg" className="bg-white shadow-sm">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-6"></div>
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-4 tracking-tight-custom">
                {t('projectEcommerce')}
              </h3>
              <p className="font-inter text-gray-600 tracking-tight-custom">
                {t('projectEcommerceDesc')}
              </p>
            </Card>
            <Card variant="default" padding="lg" className="bg-white shadow-sm">
              <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl mb-6"></div>
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-4 tracking-tight-custom">
                {t('projectFintech')}
              </h3>
              <p className="font-inter text-gray-600 tracking-tight-custom">
                {t('projectFintechDesc')}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Sección Contacto */}
      <section id="contacto" className="min-h-screen bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-inter font-medium text-6xl text-gray-900 mb-8 tracking-tight-custom">
            {t('contactTitle')}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-2xl mb-16 tracking-tight-custom">
            {t('contactDescription')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-6 tracking-tight-custom">
                {t('contactInfo')}
              </h3>
              <div className="space-y-4">
                <p className="font-inter text-gray-600 tracking-tight-custom">
                  <span className="font-medium">Email:</span> hola@tuempresa.com
                </p>
                <p className="font-inter text-gray-600 tracking-tight-custom">
                  <span className="font-medium">{t('contactPhone')}:</span> +1 (555) 123-4567
                </p>
                <p className="font-inter text-gray-600 tracking-tight-custom">
                  <span className="font-medium">{t('contactLocation')}:</span> {t('contactLocationValue')}
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-inter font-medium text-2xl text-gray-900 mb-6 tracking-tight-custom">
                {t('contactForm')}
              </h3>
              <form className="space-y-4">
                <input 
                  id="name"
                  name="name"
                  type="text" 
                  placeholder={t('contactName')}
                  autoComplete="name"
                  className="w-full p-4 border border-gray-200 rounded-lg font-inter tracking-tight-custom"
                />
                <input 
                  id="email"
                  name="email"
                  type="email" 
                  placeholder={t('contactEmail')}
                  autoComplete="email"
                  className="w-full p-4 border border-gray-200 rounded-lg font-inter tracking-tight-custom"
                />
                <textarea 
                  id="message"
                  name="message"
                  placeholder={t('contactMessage')}
                  rows={4}
                  autoComplete="off"
                  className="w-full p-4 border border-gray-200 rounded-lg font-inter resize-none tracking-tight-custom"
                ></textarea>
                <Button 
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="px-8 py-4"
                >
                  {t('contactSend')}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      <FloatingNavbar />
      <FloatingButtons />
    </>
  );
}


