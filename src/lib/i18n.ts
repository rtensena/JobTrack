export type Locale = 'en' | 'id';

export const i18n: Record<Locale, Record<string, string>> = {
  en: {
    // Navigation
    'dashboard': 'Dashboard',
    'applications': 'Applications',
    'board': 'Board',
    'interviews': 'Interviews',
    'analytics': 'Analytics',
    'settings': 'Settings',
    
    // Actions
    'add_application': 'Add Application',
    'add_interview': 'Add Interview',
    'save': 'Save',
    'cancel': 'Cancel',
    'delete': 'Delete',
    'edit': 'Edit',
    'search': 'Search',
    'filter': 'Filter',
    
    // Application fields
    'company_name': 'Company Name',
    'position': 'Position',
    'category': 'Category',
    'employment_type': 'Employment Type',
    'work_arrangement': 'Work Arrangement',
    'location': 'Location',
    'salary_range': 'Salary Range',
    'application_date': 'Application Date',
    'status': 'Status',
    'contact_person': 'Contact Person',
    'contact_email': 'Contact Email',
    'notes': 'Notes',
    
    // Interview fields
    'interview_stage': 'Interview Stage',
    'date': 'Date',
    'time': 'Time',
    'location_or_link': 'Location / Link',
    'result': 'Result',
    
    // Status values
    'wishlist': 'Wishlist',
    'applied': 'Applied',
    'under_review': 'Under Review',
    'assessment': 'Assessment',
    'interview': 'Interview',
    'offered': 'Offered',
    'rejected': 'Rejected',
    'withdrawn': 'Withdrawn',
    'scheduled': 'Scheduled',
    'passed': 'Passed',
    'failed': 'Failed',
    'rescheduled': 'Rescheduled',
    
    // Employment types
    'full_time': 'Full-time',
    'part_time': 'Part-time',
    'contract': 'Contract',
    'internship': 'Internship',
    'freelance': 'Freelance',
    
    // Work arrangements
    'remote': 'Remote',
    'hybrid': 'Hybrid',
    'on_site': 'On-site',
    
    // Dashboard metrics
    'conversion_funnel': 'Conversion Funnel',
    'velocity_tracking': 'Velocity Tracking',
    'channel_efficiency': 'Channel Efficiency',
    'trend_analysis': 'Trend Analysis',
    'outcome_analysis': 'Outcome Analysis',
    'apply_to_interview': 'Apply → Interview',
    'interview_to_offer': 'Interview → Offer',
    'avg_days_first_response': 'Avg Days to First Response',
    'applications_per_week': 'Applications per Week',
    'applications_per_month': 'Applications per Month',
    'status_distribution': 'Status Distribution',
    'rejection_reasons': 'Rejection Reasons',
    
    // Common
    'no_data': 'No data available',
    'loading': 'Loading...',
    'error': 'Error',
    'success': 'Success',
    'confirm_delete': 'Are you sure you want to delete this?',
    'language': 'Language',
    'english': 'English',
    'indonesian': 'Indonesian',
  },
  id: {
    'dashboard': 'Dasbor',
    'applications': 'Lamaran',
    'board': 'Papan',
    'interviews': 'Wawancara',
    'analytics': 'Analitik',
    'settings': 'Pengaturan',
    
    'add_application': 'Tambah Lamaran',
    'add_interview': 'Tambah Wawancara',
    'save': 'Simpan',
    'cancel': 'Batal',
    'delete': 'Hapus',
    'edit': 'Edit',
    'search': 'Cari',
    'filter': 'Filter',
    
    'company_name': 'Nama Perusahaan',
    'position': 'Posisi',
    'category': 'Kategori',
    'employment_type': 'Jenis Pekerjaan',
    'work_arrangement': 'Sistem Kerja',
    'location': 'Lokasi',
    'salary_range': 'Rentang Gaji',
    'application_date': 'Tanggal Lamaran',
    'status': 'Status',
    'contact_person': 'Contact Person',
    'contact_email': 'Email Contact',
    'notes': 'Catatan',
    
    'interview_stage': 'Tahap Wawancara',
    'date': 'Tanggal',
    'time': 'Waktu',
    'location_or_link': 'Lokasi/Link',
    'result': 'Hasil',
    
    'wishlist': 'Wishlist',
    'applied': 'Dilamar',
    'under_review': 'Ditinjau',
    'assessment': 'Assessment',
    'interview': 'Wawancara',
    'offered': 'Diterima',
    'rejected': 'Ditolak',
    'withdrawn': 'Ditarik',
    'scheduled': 'Terjadwal',
    'passed': 'Lulus',
    'failed': 'Gagal',
    'rescheduled': 'Dijadwal Ulang',
    
    'full_time': 'Full-time',
    'part_time': 'Part-time',
    'contract': 'Kontrak',
    'internship': 'Magang',
    'freelance': 'Freelance',
    
    'remote': 'Remote',
    'hybrid': 'Hybrid',
    'on_site': 'On-site',
    
    'conversion_funnel': 'Konversi',
    'velocity_tracking': 'Kecepatan',
    'channel_efficiency': 'Efisiensi Saluran',
    'trend_analysis': 'Analisis Tren',
    'outcome_analysis': 'Analisis Hasil',
    'apply_to_interview': 'Lamar → Wawancara',
    'interview_to_offer': 'Wawancara → Tawaran',
    'avg_days_first_response': 'Rata-rata Hari Respon Pertama',
    'applications_per_week': 'Lamaran per Minggu',
    'applications_per_month': 'Lamaran per Bulan',
    'status_distribution': 'Distribusi Status',
    'rejection_reasons': 'Alasan Penolakan',
    
    'no_data': 'Tidak ada data',
    'loading': 'Memuat...',
    'error': 'Error',
    'success': 'Sukses',
    'confirm_delete': 'Yakin hapus data ini?',
    'language': 'Bahasa',
    'english': 'Inggris',
    'indonesian': 'Indonesia',
  },
};

export function t(locale: Locale, key: string): string {
  return i18n[locale]?.[key] || i18n.en[key] || key;
}

export function getStatusLabel(locale: Locale, status: string): string {
  const key = status.toLowerCase().replace(/\s+/g, '_');
  return t(locale, key);
}

export function getEmploymentTypeLabel(locale: Locale, type: string): string {
  const key = type.toLowerCase().replace(/-/g, '_');
  return t(locale, key);
}

export function getWorkArrangementLabel(locale: Locale, arr: string): string {
  const key = arr.toLowerCase().replace(/-/g, '_').replace(/\s+/g, '_');
  return t(locale, key);
}