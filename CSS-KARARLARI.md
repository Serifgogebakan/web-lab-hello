# CSS Kararları

## 1. Breakpoint Seçimi
- **640px:** Mobil ve tablet arasındaki geçiş noktası olarak seçildi. Bu noktada "Hakkımda" bölümü tek sütundan yan yana iki sütuna geçiyor.
- **1024px:** Masaüstü görünümü için belirlendi. İçerik genişliği 1200px ile sınırlandırıldı ve proje kartları 3 sütunlu sabit bir ızgara düzenine geçti.

## 2. Layout Tercihleri
- **Header:** Elemanların her iki yana yaslanması (`space-between`) ve mobil cihazlarda esnek bir şekilde sarmalanması (`flex-wrap`) için **Flexbox** tercih edildi.
- **Proje Kartları:** Kartların farklı ekran boyutlarında otomatik olarak sıralanması ve boşlukların yönetilmesi için **Grid** kullanıldı.
- **auto-fit:** `repeat(auto-fit, minmax(280px, 1fr))` kullanarak, kartların sığmadığı durumlarda alt satıra geçmesini ve sığdığı durumlarda tüm genişliği kaplamasını sağladım.

## 3. Design Tokens
- **Renk Paleti:** Koyu tema için `--color-surface` (#2d2d2d) ve `--color-primary` (#a5b4fc) tonları seçildi. Kontrast oranları WCAG standartlarına uygun tutuldu.
- **Spacing Skalası:** 0.25rem'den 4rem'e kadar uzanan bir skala (`--space-xs` -> `--space-3xl`) belirlenerek tasarımda tutarlılık sağlandı.
- **Fluid Typography:** `clamp()` fonksiyonu ile metin boyutlarının ekran genişliğine göre dinamik olarak değişmesi sağlandı (örn: h1 için min 2.5rem, max 3.5rem).

## 4. Responsive Stratejiler
- **Mobile-first:** Tüm stiller önce mobil için yazıldı, ardından `min-width` media query'leri ile tablet ve masaüstü geliştirmeleri eklendi.
- **Dinamik Elemanlar:** Navigasyon linkleri, hakkımda içeriği ve proje grid yapısı breakpoint'lerde yön değiştirerek (column -> row) veya sütun sayısı değiştirerek responsive hale getirildi.
- **Görsel Boyutları:** `max-width: 100%`, `height: auto` ve `object-fit: cover` kullanılarak görsellerin her türlü kapsayıcıda bozulmadan görüntülenmesi sağlandı.
