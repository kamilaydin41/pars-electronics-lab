# PARS ELECTRONICS LAB

Sürüm: **v0.4.1**

React + Vite tabanlı, Türkçe ve etkileşimli temel elektronik öğrenme laboratuvarı. Ortaokul ve lise düzeyinde öğretmen anlatımı, akıllı tahta ve bireysel öğrenci kullanımı için tasarlanmıştır.

## v0.4.1 içeriği

- Direnç Dünyası: temel kavramlar ve direnç türleri.
- Direnç Renk Kodları: 4/5 bant seçimi, renklerden değer hesaplama, tolerans aralığı, renk başvuru tablosu ve alıştırma.
- Ohm Kanunu: gerilim, akım ve direnç ilişkisi için etkileşimli hesaplama.
- LED Direnç Hesaplama: akım sınırlama direnci, standart değer ve güç hesabı.
- Seri ve Paralel Devreler: eşdeğer direnç karşılaştırması.
- Elektriksel Güç: akım, güç ve enerji hesapları.
- Bilgi Yarışması: beş soruluk mini sınav ve anında geri bildirim.
- Hareketli devre görselleri, animasyonlu bileşenler ve mikro etkileşimler.
- Responsive arayüz ve akıllı tahta tam ekran modu.

## Kurulum

```bash
npm install
npm run dev
```

## Üretim derlemesi

```bash
npm run build
npm run preview
```

## Notlar

Hesaplamalar tarayıcıda yapılır. Elektriksel hesaplayıcılar eğitim ve ön tasarım amaçlıdır; gerçek devrelerde bileşen veri sayfaları, güç sınırları, toleranslar ve güvenlik payları kontrol edilmelidir.

## v0.4.1 updates
- LED series diagram no longer renders the stray wire/ground segment after the LED.
- Series and parallel network lab supports 2–6 resistors with live equivalent-resistance calculations.
- Added real component photographs with source and license credits in the component gallery.
- Added an LED/resistor photograph to the LED current-limiting lesson.

### Image credits
- Axial resistor array: Evan-Amos, public domain — https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg
- Potentiometer: Evan-Amos, public domain — https://commons.wikimedia.org/wiki/File:Electronic-Component-Potentiometer.jpg
- LDR: Suyash Dwivedi, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:25mm_light-dependent_resistor_(LDR)_(1).jpg
- LED and resistor components: Zxelt, CC0 — https://commons.wikimedia.org/wiki/File:Resistor,_LED,_Capacitor.jpg
- LED and resistor photo: Christopher.nunez, CC BY-SA 3.0 — https://commons.wikimedia.org/wiki/File:Led_and_resistor.jpg
