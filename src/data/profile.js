// =====================================================================
//  TOÀN BỘ NỘI DUNG CỦA WEBSITE NẰM Ở ĐÂY
//  Muốn đổi thông tin: chỉ cần sửa file này, KHÔNG cần đụng vào components.
//  ⚠️ Dữ liệu dưới đây là DỮ LIỆU MẪU — hãy thay bằng thông tin thật.
// =====================================================================

export const profile = {
  name: 'Nguyễn Văn An',
  shortName: 'BS. Nguyễn Văn An',
  title: 'Bác sĩ Răng Hàm Mặt',
  role: 'Thạc sĩ – Bác sĩ chuyên khoa Răng Hàm Mặt · 10+ năm kinh nghiệm',
  lead:
    'Tôi chuyên về Implant nha khoa, phục hình thẩm mỹ và phẫu thuật trong miệng. ' +
    'Mỗi ca điều trị với tôi là một kế hoạch riêng — chính xác, nhẹ nhàng và đặt ' +
    'sự thoải mái của bệnh nhân lên hàng đầu.',
  // Đặt ảnh vào thư mục /public rồi ghi tên file, ví dụ: '/chan-dung.jpg'
  // Để null thì hiển thị khung ảnh mẫu.
  photo: null,
  patientsBadge: '5.000+',
}

export const stats = [
  { value: 10, label: 'Năm kinh nghiệm' },
  { value: 5000, label: 'Bệnh nhân điều trị' },
  { value: 1200, label: 'Ca Implant thành công' },
  { value: 15, label: 'Chứng chỉ chuyên sâu' },
]

export const about = {
  paragraphs: [
    'Xin chào, tôi là Nguyễn Văn An, bác sĩ Răng Hàm Mặt tốt nghiệp Đại học Y Dược TP. Hồ Chí Minh. ' +
      'Hơn 10 năm qua, tôi đã làm việc tại bệnh viện công lập và các phòng khám nha khoa tư nhân, ' +
      'điều trị từ những ca trám răng đơn giản đến phục hình toàn hàm trên Implant.',
    'Tôi tin rằng một bác sĩ giỏi không chỉ có tay nghề vững mà còn phải biết lắng nghe. ' +
      'Vì vậy, tôi luôn dành thời gian giải thích rõ tình trạng, các phương án điều trị và chi phí ' +
      'để bệnh nhân hoàn toàn yên tâm trước khi bắt đầu.',
  ],
  info: [
    { label: 'Học vị', value: 'Thạc sĩ Răng Hàm Mặt' },
    { label: 'Chứng chỉ hành nghề', value: 'Số 000123/HCM-CCHN' },
    { label: 'Ngôn ngữ', value: 'Tiếng Việt, Tiếng Anh' },
    { label: 'Nơi công tác', value: 'Nha khoa ABC, TP.HCM' },
  ],
  quote:
    'Mỗi nụ cười là một câu chuyện. Công việc của tôi là giúp câu chuyện ấy được kể lại một cách tự tin và khỏe mạnh nhất.',
}

export const services = [
  { icon: '🦷', title: 'Cấy ghép Implant', desc: 'Phục hồi răng mất bằng trụ Implant, từ đơn lẻ đến All-on-4 / All-on-6.' },
  { icon: '✨', title: 'Răng sứ thẩm mỹ', desc: 'Mặt dán sứ Veneer, mão sứ toàn phần, thiết kế nụ cười kỹ thuật số.' },
  { icon: '😁', title: 'Chỉnh nha', desc: 'Niềng răng mắc cài và khay trong suốt, điều chỉnh khớp cắn sai lệch.' },
  { icon: '🩺', title: 'Phẫu thuật trong miệng', desc: 'Nhổ răng khôn mọc lệch, cắt chóp, ghép xương và nâng xoang.' },
  { icon: '🛡️', title: 'Nha chu & điều trị tủy', desc: 'Điều trị viêm nướu, viêm nha chu, chữa tủy dưới kính hiển vi.' },
  { icon: '👶', title: 'Nha khoa tổng quát', desc: 'Khám định kỳ, cạo vôi, trám răng, tư vấn chăm sóc răng miệng cho cả gia đình.' },
]

export const education = [
  { year: '2018 – 2020', title: 'Thạc sĩ Răng Hàm Mặt', org: 'Đại học Y Dược TP. Hồ Chí Minh', desc: 'Luận văn về tỷ lệ thành công của Implant trên bệnh nhân tiêu xương hàm.' },
  { year: '2016 – 2017', title: 'Chuyên khoa Implant nha khoa', org: 'Viện Đào tạo Răng Hàm Mặt', desc: 'Khóa đào tạo chuyên sâu về cấy ghép và phục hình trên Implant.' },
  { year: '2008 – 2014', title: 'Bác sĩ Răng Hàm Mặt', org: 'Đại học Y Dược TP. Hồ Chí Minh', desc: 'Tốt nghiệp loại Giỏi.' },
]

export const experience = [
  { year: '2020 – Nay', title: 'Bác sĩ trưởng khoa Implant', org: 'Nha khoa ABC, TP.HCM', desc: 'Phụ trách các ca Implant phức tạp, đào tạo bác sĩ trẻ.' },
  { year: '2016 – 2020', title: 'Bác sĩ điều trị', org: 'Bệnh viện Răng Hàm Mặt TP.HCM', desc: 'Khoa Phẫu thuật Hàm Mặt — tiểu phẫu, chấn thương hàm mặt.' },
  { year: '2014 – 2016', title: 'Bác sĩ nội trú', org: 'Bệnh viện Đa khoa Tỉnh XYZ', desc: 'Khám và điều trị nha khoa tổng quát.' },
]

export const certificates = [
  { year: '2023', title: 'Advanced Implantology Certificate', issuer: 'ITI — Thụy Sĩ' },
  { year: '2022', title: 'Digital Smile Design', issuer: 'DSD Academy — Tây Ban Nha' },
  { year: '2021', title: 'Invisalign Certified Provider', issuer: 'Align Technology' },
  { year: '2019', title: 'Ghép xương & Nâng xoang', issuer: 'Hội Răng Hàm Mặt Việt Nam' },
]

export const skills = [
  { name: 'Cấy ghép Implant', level: 95 },
  { name: 'Phục hình răng sứ', level: 90 },
  { name: 'Tiểu phẫu trong miệng', level: 88 },
  { name: 'Chỉnh nha', level: 75 },
]

export const tools = [
  'CT Cone Beam 3D', 'Scan trong miệng', 'CAD/CAM', 'Máng hướng dẫn phẫu thuật',
  'Kính hiển vi nha khoa', 'Laser nha khoa', 'Tư vấn tâm lý bệnh nhân',
  'Đào tạo bác sĩ trẻ', 'Kiểm soát nhiễm khuẩn',
]

export const contact = {
  phone: '0900 000 000',
  email: 'bacsi.an@example.com',
  address: '123 Đường ABC, Quận 1, TP. Hồ Chí Minh',
  socials: [
    { name: 'Facebook', url: '#' },
    { name: 'TikTok', url: '#' },
    { name: 'YouTube', url: '#' },
  ],
  hours: [
    { day: 'Thứ 2 – Thứ 6', time: '08:00 – 20:00' },
    { day: 'Thứ 7', time: '08:00 – 17:00' },
    { day: 'Chủ nhật', time: 'Theo lịch hẹn' },
  ],
}
