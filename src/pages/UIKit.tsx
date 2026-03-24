import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Alert from '../components/Alert';

export default function UIKit() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* UI Kit Başlık */}
      <div className="mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
          Kullanıcı Arayüzü (UI) Kiti
        </h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6"></div>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
          Projede kullanılan standart bileşenlerin dökümantasyonu. Bu sayfadaki her parça tüm projede tekrar kullanılabilir.
        </p>
      </div>

      <div className="space-y-16">

        {/* --- BUTTONS --- */}
        <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
            Butonlar (Buttons)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Renkler */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Ana Varyantlar</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>

            {/* Durumlar */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Durumlar ve Boyutlar</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="sm" variant="primary">Small</Button>
                <Button size="md" variant="primary">Medium</Button>
                <Button size="lg" variant="primary">Large</Button>
                <Button disabled variant="secondary">Disabled</Button>
              </div>
            </div>
          </div>
        </section>

        {/* --- INPUTS --- */}
        <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
            Girdi Alanları (Inputs)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Input id="input-1" label="Standart Input" placeholder="Örnek metin..." />
            <Input id="input-2" label="Yardımcı Metinli Input" helpText="Şifreniz en az 8 karakter olmalıdır." placeholder="Girdi..." />
            <Input id="input-3" label="Hatalı Input" error="Lütfen geçerli bir e-posta giriniz." value="hatali@mail" onChange={()=>{}} />
            <Input id="input-4" label="Disabled (Pasif)" disabled value="Bu alan değiştirilemez" />
          </div>
        </section>

        {/* --- CARDS --- */}
        <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
            Kartlar (Cards)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="elevated" title="Elevated Card">
              Havada asılı gibi duran gölgeli standart kart tasarımı. İçeriğin öne çıkması için idealdir.
            </Card>
            
            <Card variant="outlined" title="Outlined Card">
              Kenarlıklarla belirginleştirilmiş sade kart tasarımı. Arka plandan ayrışır ancak dikkat dağıtmaz.
            </Card>
            
            <Card 
              variant="filled" 
              title="Filled Card" 
              footer={<Button variant="secondary" size="sm">Devamını Oku</Button>}
            >
              Hafif gri (veya dark moda özel) bir arka plan ile ayrılmış düz yapılı kart formatı. Alt kısmında footer içerebilir.
            </Card>
          </div>
        </section>

        {/* --- ALERTS --- */}
        <section className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
            Uyarılar (Alerts)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Alert variant="info" title="Sistem Güncellemesi">
              Sistemlerimiz bu gece yarısı kısa süreli bakıma alınacaktır.
            </Alert>
            <Alert variant="success" title="İşlem Başarılı!">
              Profil bilgileriniz sorunsuz bir şekilde güncellendi.
            </Alert>
            <Alert variant="warning" title="Depolama Alanı Azalıyor">
              Disk alanınızın %90'ını kullandınız. Bazı dosyaları silmelisiniz.
            </Alert>
            <Alert variant="error" title="Bağlantı Hatası" dismissible>
              Sunucuya ulaşılamıyor. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.
            </Alert>
          </div>
        </section>

      </div>
    </div>
  );
}
