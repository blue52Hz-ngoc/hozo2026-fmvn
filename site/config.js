// Cấu hình trang HOZO 2026. Chỉ cần sửa file này, không cần đụng vào index.html.
window.HOZO_CONFIG = {
  // Dán link web app của Apps Script (kết thúc bằng /exec) vào giữa hai dấu nháy.
  // Để trống = chế độ DEMO: trang tự quay thử ngay trên máy, KHÔNG lưu gì về Google Sheet.
  API_URL: 'https://script.google.com/macros/s/AKfycbycke28uoJnNrwDOvSxXXqmwNwOKwxAPcrJslxR6GdISVQjhkdPAhhmhhwxCujRwCU/exec',

  // Dòng hướng dẫn nhận quà hiện trong popup trúng thưởng.
  REDEEM_NOTE_VI: 'Chụp màn hình và đưa mã này cho nhân viên tại quầy đổi quà HOZO để nhận quà.',
  REDEEM_NOTE_EN: 'Take a screenshot and show this code at the HOZO gift booth.'
};
