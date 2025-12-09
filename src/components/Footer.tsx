import React from 'react';
import { Zap, Mail, Phone, Instagram, Linkedin, X } from 'lucide-react';

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <footer id="kontakt" className="bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 text-white border-t border-red-900/30 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            {/* Contact */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-red-400">Kontakt</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group">
                  <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <a 
                    href="mailto:kontakt@procesflow.pl" 
                    className="text-gray-300 hover:text-red-400 transition-colors duration-300 text-lg"
                  >
                    kontakt@procesflow.pl
                  </a>
                </div>
                
                <div className="flex items-center space-x-4 group">
                  <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <a 
                    href="tel:+48535723064" 
                    className="text-gray-300 hover:text-red-400 transition-colors duration-300 text-lg"
                  >
                    +48 535 723 064
                  </a>
                </div>
                
                <div className="pt-6 flex space-x-4">
                  <a 
                    href="https://www.instagram.com/procesflow/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  
                  <a 
                    href="https://www.linkedin.com/company/procesflow/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 inline-flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Information */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-red-400">Informacje</h3>
              <div className="space-y-6">
                <a 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsModalOpen(true);
                  }}
                  className="block text-gray-300 hover:text-red-400 transition-colors duration-300 text-lg"
                >
                  Regulamin i Polityka Prywatności
                </a>
                <p className="text-gray-500 text-base">
                  Wykonanie: <a href="https://Lafaga.com/eng" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors duration-300">Lafaga</a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="border-t border-red-900/30 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center relative z-10">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <img 
                src="/wiktorlogo.png" 
                alt="ProcesFLOW Logo" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-500 text-base text-center">
              © 2025 ProcesFLOW. Wszystkie prawa zastrzeżone.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-red-900/30">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-red-900/30">
              <h2 className="text-2xl font-bold text-white">Regulamin i Polityka Prywatności</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-400 transition-colors duration-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="space-y-8 text-gray-300">
                {/* Polityka Prywatności */}
                <section>
                  <h3 className="text-xl font-bold text-red-400 mb-4">Polityka prywatności</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">1. Rodzaje zbieranych danych</h4>
                      <p className="mb-2">Zbieramy następujące dane osobowe:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Imię i nazwisko</li>
                        <li>Adres e-mail</li>
                        <li>Numer telefonu</li>
                      </ul>
                      <p className="mt-2">Dane te są zbierane w związku z korzystaniem z naszych usług, jak również w celach marketingowych, zgodnie z regulaminem GoHighLevel oraz poprzez integrację z Meta Ads, Google Ads, TikTok Ads.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">2. Cel przetwarzania danych</h4>
                      <p className="mb-2">Przetwarzamy dane osobowe użytkowników w następujących celach:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Marketingowych (wysyłanie SMS-ów przypominających o spotkaniach, e-maili z podziękowaniami, kampanie marketingowe)</li>
                        <li>Realizacja usługi (np. zarządzanie spotkaniami)</li>
                        <li>Profilowanie w celach marketingowych (dopasowanie treści reklamowych do użytkowników)</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">3. Podstawa prawna przetwarzania</h4>
                      <p className="mb-2">Przetwarzanie danych osobowych opieramy na następujących podstawach prawnych:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Zgoda użytkownika (np. na cele marketingowe, profilowanie)</li>
                        <li>Wykonanie umowy (np. przypomnienia o spotkaniach, świadczenie usług)</li>
                        <li>Prawnie uzasadnione interesy (np. zapewnienie bezpieczeństwa systemu, marketing)</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">4. Udostępnianie danych</h4>
                      <p className="mb-2">Dane mogą być udostępniane następującym podmiotom trzecim:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>GoHighLevel (CRM)</li>
                        <li>Meta Ads</li>
                        <li>Google Ads</li>
                        <li>TikTok Ads</li>
                      </ul>
                      <p className="mt-2">Podmioty te działają jako przetwarzający dane na zlecenie naszej firmy lub jako odbiorcy danych.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">5. Przekazywanie danych poza Europejski Obszar Gospodarczy (EOG)</h4>
                      <p>Dane osobowe mogą być przekazywane do podmiotów spoza EOG, w tym do GoHighLevel, Meta, Google oraz TikTok, zgodnie z odpowiednimi zabezpieczeniami prawnymi, w tym standardowymi klauzulami umownymi.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">6. Czas przechowywania danych</h4>
                      <p>Dane osobowe przechowujemy przez 90 dni od momentu ich zebrania lub do momentu, kiedy użytkownik zażąda ich usunięcia. W przypadku zobowiązań prawnych lub archiwizacji, dane mogą być przechowywane dłużej, zgodnie z obowiązującymi przepisami.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">7. Prawa użytkowników</h4>
                      <p className="mb-2">Użytkownicy mają prawo:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Dostępu do swoich danych</li>
                        <li>Sprostowania danych</li>
                        <li>Usunięcia danych</li>
                        <li>Ograniczenia przetwarzania</li>
                        <li>Sprzeciwu wobec przetwarzania, w tym profilowania</li>
                        <li>Przenoszenia danych</li>
                      </ul>
                      <p className="mt-2">W celu realizacji tych praw prosimy o kontakt pod adresem: kontakt@procesflow.pl</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">8. Pliki cookie</h4>
                      <p className="mb-2">Używamy plików cookie w celach:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Marketingowych</li>
                        <li>Śledzenia (np. Facebook Pixel)</li>
                        <li>Zgody i zarządzania zgodami na pliki cookie</li>
                      </ul>
                      <p className="mt-2">Użytkownicy mogą zarządzać ustawieniami plików cookie poprzez dedykowane narzędzia dostępne na naszej stronie.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">9. Zabezpieczenia danych</h4>
                      <p>Dane osobowe są chronione zgodnie z polityką bezpieczeństwa GoHighLevel, obejmującą odpowiednie środki techniczne i organizacyjne, takie jak szyfrowanie danych oraz kontrola dostępu.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">10. Zmiany w polityce prywatności</h4>
                      <p>Zastrzegamy sobie prawo do zmiany niniejszej polityki prywatności w dowolnym momencie. Użytkownicy zostaną poinformowani o istotnych zmianach drogą mailową lub poprzez komunikat na naszej stronie internetowej.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">11. Kontakt</h4>
                      <p className="mb-2">W razie pytań dotyczących przetwarzania danych osobowych prosimy o kontakt:</p>
                      <p>Telefon: +48 535 723 064</p>
                      <p>E-mail: kontakt@procesflow.pl</p>
                    </div>
                  </div>
                </section>

                {/* Regulamin */}
                <section>
                  <h3 className="text-xl font-bold text-red-400 mb-4">Regulamin</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">1. Rodzaj oferowanej usługi</h4>
                      <p className="mb-2">Oferujemy usługi chatbotów AI oraz automatyzacji zadań w sektorze obsługi klienta. Oferujemy następujące plany:</p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>StarterFlow</li>
                        <li>SemiFlow</li>
                        <li>MegaFlow</li>
                        <li>Enterprise</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">2. Warunki korzystania z usługi</h4>
                      <p>Nasze usługi mogą być wykorzystywane wyłącznie do zgodnych z prawem celów. Zabrania się działań naruszających prawa innych osób, prób włamania, oszustw czy innych niezgodnych z prawem działań.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">3. Rejestracja i konta użytkowników</h4>
                      <p>Korzystanie z naszych usług nie wymaga zakładania konta użytkownika.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">4. Odpowiedzialność za działania</h4>
                      <p>Naruszenia prawa, takie jak próby włamania, oszustwa, czy nieopłacenie naszych usług, skutkować mogą karą finansową zależną od wysokości szkód wyrządzonych firmie. Minimalna kara wynosi 1000 PLN, maksymalna kara zależy od wysokości szkód oraz stopnia naruszenia.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">5. Płatności i subskrypcje</h4>
                      <p>Nasze usługi są płatne. Szczegóły dotyczące cen znajdują się na stronie internetowej: www.procesflow.pl. Opłata instalacyjna jest ustalana indywidualnie dla każdego planu, w zależności od poziomu zaawansowania wykonywanej usługi.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">6. Ograniczenie odpowiedzialności</h4>
                      <p>Nie ponosimy odpowiedzialności za straty lub szkody wynikłe z niewłaściwego korzystania z naszych usług, chyba że wynikają one z naszego rażącego niedbalstwa. Nasza odpowiedzialność za straty finansowe jest ograniczona do wysokości kwoty zapłaconej za nasze usługi. Nie odpowiadamy za szkody wynikłe z przerw technicznych, błędów dostawców zewnętrznych czy innych zdarzeń pozostających poza naszą kontrolą.</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">7. Zmiany w regulaminie</h4>
                      <p>Zastrzegamy sobie prawo do zmiany niniejszego regulaminu w dowolnym czasie, bez wcześniejszego powiadomienia użytkowników, chyba że zmiany te dotyczą istotnych praw użytkowników. W takim przypadku poinformujemy użytkowników za pośrednictwem wiadomości e-mail lub komunikatu na stronie internetowej.</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;