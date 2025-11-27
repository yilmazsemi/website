// pages/api/cart/merge.ts

import type { NextApiRequest, NextApiResponse } from 'next';
// Varsayım: Bu API, giriş yapan kullanıcının sepetiyle anonim sepeti birleştirmek için çağrılır.

/**
 * Giriş yapan kullanıcı için sepet birleştirme işlemini simüle eder.
 * @param req NextApiRequest objesi
 * @param res NextApiResponse objesi
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Yalnızca POST isteklerine izin ver
  if (req.method !== 'POST') {
    // 405 Method Not Allowed döndürerek hatalı metod çağrısını engeller
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    // Gerçek bir uygulamada burada yapılması gerekenler:
    
    // 1. Yetkilendirme çerezinden veya oturumundan kullanıcı kimliğini (userId) al.
    // 2. İstemciden gelen geçici (anonim) sepet ID'sini (req.body.tempCartId gibi) al.
    // 3. Veritabanında (DB) geçici sepet içeriğini kalıcı kullanıcı sepetine aktar (birleştir).
    // 4. Geçici sepeti DB'den sil.

    // Şu an için sadece başarılı bir yanıt simülasyonu yapıyoruz.
    
    // Başarılı yanıt: 200 OK ve geçerli bir JSON objesi döndürülür.
    // Bu, istemcinin beklediği format olduğu için JSON ayrıştırma hatasını çözer.
    res.status(200).json({ status: 'success', message: 'Cart merged successfully' });
    
  } catch (error) {
    // Sunucu tarafında bir hata oluşursa, 500 Internal Server Error döndürülür.
    console.error("Sepet birleştirme işlemi sırasında hata oluştu:", error);
    res.status(500).json({ status: 'error', message: 'Internal server error during cart merge' });
  }
}