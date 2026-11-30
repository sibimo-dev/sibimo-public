import api from './api'

export default {
  getNews: () => api.get('/news'),
  getNewsDetail: (id) => api.get(`/news/${id}`),
  getAgendas: () => api.get('/agendas'),
  getVillagePotentials: () => api.get('/village-potentials'),
  getServices: () => api.get('/services'),
  getFooterSettings: () => api.get('/public/footer'),
  getGalleries: () => api.get('/galleries'),
  getLetterTypes: () => api.get('/public/letter-types'),
  getLetterStats: () => api.get('/public/letter-stats'),
  // Cek NIK (Layanan Mandiri). POST supaya NIK tidak masuk URL.
  // Balasan yang dibaca ServicesView.vue: { data: { registered: boolean, masked_name: string | null } }
  // Kalau path di backend berbeda, cukup ubah string path di bawah ini
  // (cek dengan `php artisan route:list --path=public` di folder backend).
  checkCitizenNik: (nik) => api.post('/public/citizens/check-nik', { nik }),
  getReusableCitizenDocuments: ({ nik, letterTypeCode }) =>
    api.post('/public/citizens/reusable-documents', { nik, letter_type_code: letterTypeCode }),
  submitLetterRequest: (payload) => api.post('/public/letter-requests', payload, {
    timeout: 60000, // 60 detik — upload file + backend processing bisa lebih lama di server lokal
  }),
  // Cek Pengajuan: POST supaya NIK tidak masuk URL. Endpoint ada di backend (LetterRequestController).
  lookupLetterRequests: ({ nik, requestCode }) =>
    api.post('/public/letter-requests/lookup', { nik, request_code: requestCode }),
  lookupSharedLetterRequest: (token) =>
    api.post('/public/letter-requests/shared-lookup', { token }),
  getLetterRequestPdf: ({ requestCode, nik, download = false }) =>
    api.post(
      `/public/letter-requests/${encodeURIComponent(requestCode)}/pdf`,
      { nik, download },
      { responseType: 'blob', timeout: 30000 }, // membuat PDF bisa lebih lama dari batas default 8 detik
    ),
  getSharedLetterRequestPdf: ({ token, download = false }) =>
    api.post('/public/letter-requests/shared-pdf', { token, download }, {
      responseType: 'blob',
      timeout: 30000,
    }),
  submitFeedback: (payload) => api.post('/feedbacks', payload),
}
