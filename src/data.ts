export interface EduItem {
  school: string;
  major: string;
  status: string;
  details?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  bullets: string[];
  tags: string[];
  avatar: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  bullets: string[];
  stats: { value: string; label: string }[];
}

export interface SkillCategory {
  title: string;
  color: 'coral' | 'mustard' | 'teal';
  skills: { name: string; level: number; desc?: string }[];
}

export interface ActivityItem {
  id: string;
  text: string;
  details?: string;
}

export interface ContentPiece {
  id: string;
  channel: 'facebook' | 'tiktok' | 'poster';
  title: string;
  tagline: string;
  hook?: string;
  body: string;
  cta?: string;
  visualCue?: string;
  audioCue?: string;
  stats?: { likes: number; comments: number; shares: number };
}

export const EDUCATION_DATA: EduItem = {
  school: 'Phenikaa University',
  major: 'Ngành: Kinh doanh Quốc tế',
  status: 'ĐANG THEO HỌC',
  details: [
    'Trang bị kiến thức bài bản về nghiên cứu thị trường, hành vi khách hàng toàn cầu, quản trị chuỗi cung ứng và thương mại quốc tế.',
    'Tích cực hoạt động trong Câu lạc bộ Kinh doanh của trường, hỗ trợ nghiên cứu các đề tài thực tiễn về truyền thông số.'
  ]
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Content Creator',
    org: 'Ban Truyền thông — Trường THPT',
    period: '2023 – 2024',
    avatar: 'TH',
    bullets: [
      'Lên ý tưởng sáng tạo và xây dựng khoảng 2–3 bài viết chất lượng mỗi tuần cho Fanpage chính thức của trường.',
      'Phối hợp sản xuất hơn 30 bài đăng truyền thông tiếp cận hàng ngàn học sinh, phụ huynh phục vụ hoạt động học tập và sự kiện.',
      'Hỗ trợ lập kế hoạch, lên outline chi tiết và trực tiếp quản lý lịch đăng bài (content calendar) nhằm duy trì tần suất xuất hiện đều đặn.',
      'Phối hợp nhịp nhàng với Ban Media thiết kế 20+ ấn phẩm truyền thông đa dạng bao gồm poster sự kiện, banner chào mừng và video ngắn thu hút tương tác.',
      'Tham gia trực tiếp ban tổ chức truyền thông cho 5–7 sự kiện lớn nhỏ của trường như văn nghệ chào xuân, tư vấn tuyển sinh và hoạt động ngoại khóa.'
    ],
    tags: ['Quản lý Fanpage', 'Lên Kế hoạch Nội dung', 'Truyền thông Sự kiện', 'Thiết kế Ấn phẩm']
  },
  {
    id: 'exp-2',
    role: 'Content Marketing Support',
    org: 'Nhân viên — Escape Room',
    period: 'Thời gian gần đây',
    avatar: 'ER',
    bullets: [
      'Tham gia xây dựng nội dung quảng bá, kích thích sự tò mò của người chơi trên các nền tảng mạng xã hội lớn (Facebook, TikTok).',
      'Đề xuất ý tưởng kịch bản sáng tạo cho 10+ video ngắn review trải nghiệm chân thực của khách hàng tại các phòng chơi bí ẩn.',
      'Thiết kế và biên tập hình ảnh, video ngắn (CapCut) ấn tượng phục vụ cho chiến dịch quảng cáo trực tuyến hàng tháng.',
      'Hỗ trợ triển khai hiệu quả các chương trình ưu đãi, khuyến mại và cập nhật truyền thông theo từng chiến dịch lễ hội.',
      'Phối hợp chặt chẽ với bộ phận vận hành để liên tục cập nhật và điều chỉnh thông điệp truyền thông phù hợp với thị hiếu khách hàng mục tiêu.'
    ],
    tags: ['Sáng tạo TikTok', 'Kịch bản Video ngắn', 'Thiết kế Canva & CapCut', 'Chiến dịch Quảng bá']
  }
];

export const PROJECT_DATA: ProjectItem = {
  title: 'Truyền thông Fanpage Trường THPT',
  description: 'Dự án cốt lõi xây dựng hình ảnh thương hiệu trường học, kết nối cộng đồng cựu học sinh và thu hút sự quan tâm của học sinh khóa mới thông qua chiến lược nội dung hiện đại, trẻ trung.',
  bullets: [
    'Xây dựng kế hoạch nội dung chi tiết theo tháng dựa trên insight học sinh và xu hướng giáo dục hiện đại.',
    'Trực tiếp chấp bút hơn 30+ bài viết, kịch bản dẫn chương trình và ấn phẩm truyền thông sự kiện.',
    'Tự thiết kế hình ảnh, biên tập video dạng ngắn phù hợp với thị hiếu Gen Z.',
    'Phối hợp tổ chức truyền thông đa kênh cho các ngày hội lớn của trường.'
  ],
  stats: [
    { value: '30+', label: 'Bài viết chất lượng' },
    { value: '12', label: 'Tháng duy trì' },
    { value: '1', label: 'Fanpage trường học' }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Marketing & Strategy',
    color: 'coral',
    skills: [
      { name: 'Content Writing', level: 90, desc: 'Viết bài chuẩn SEO, bài đăng mạng xã hội, copywriting bán hàng.' },
      { name: 'Facebook Marketing', level: 85, desc: 'Quản lý Fanpage, xây dựng kế hoạch đăng bài tuần/tháng, đọc chỉ số cơ bản.' },
      { name: 'TikTok Content', level: 80, desc: 'Lên ý tưởng, viết kịch bản dạng ngắn (short-form) thời lượng dưới 60 giây.' },
      { name: 'Social Media Management', level: 85, desc: 'Lập lịch đăng bài, tối ưu khung giờ vàng, quản lý tương tác cộng đồng.' },
      { name: 'Customer Insight Research', level: 75, desc: 'Khảo sát hành vi người dùng, tìm hiểu xu hướng, phân tích thị hiếu.' },
      { name: 'AI Marketing (ChatGPT)', level: 85, desc: 'Sử dụng AI tối ưu hóa tốc độ viết bài, lên dàn ý, brainstorm ý tưởng nhanh chóng.' }
    ]
  },
  {
    title: 'Design & Production',
    color: 'mustard',
    skills: [
      { name: 'Canva Pro', level: 90, desc: 'Thiết kế nhanh poster, slide thuyết trình, banner truyền thông.' },
      { name: 'CapCut', level: 85, desc: 'Dựng video TikTok, Reels, chỉnh âm thanh, ghép phụ đề mượt mà.' },
      { name: 'Premiere Pro', level: 60, desc: 'Biên tập video cơ bản, cắt dựng, hiệu ứng cơ bản.' }
    ]
  },
  {
    title: 'Soft Skills',
    color: 'teal',
    skills: [
      { name: 'Giao tiếp & Kể chuyện', level: 90, desc: 'Truyền tải thông điệp rõ ràng, tự tin chia sẻ ý tưởng trước tập thể.' },
      { name: 'Làm việc nhóm', level: 85, desc: 'Phối hợp nhịp nhàng với thiết kế, kỹ thuật để hoàn thiện ấn phẩm.' },
      { name: 'Tư duy Sáng tạo', level: 90, desc: 'Không ngừng tìm kiếm góc nhìn mới mẻ cho cùng một chủ đề.' },
      { name: 'Quản lý Thời gian', level: 80, desc: 'Duy trì lịch đăng bài đúng hạn, xử lý nhiều nhiệm vụ cùng lúc.' },
      { name: 'Chủ động Học hỏi', level: 95, desc: 'Thích ứng nhanh, tự tìm tòi các trào lưu và công nghệ mới nổi.' }
    ]
  }
];

export const ACTIVITIES_DATA: ActivityItem[] = [
  { id: 'act-1', text: 'Thành viên cốt cán Ban Truyền thông trường THPT.', details: 'Tổ chức sản xuất thông tin sự kiện học đường.' },
  { id: 'act-2', text: 'Tích cực tham gia các hoạt động thiện nguyện xã hội.', details: 'Góp sức vào các chiến dịch quyên góp sách vở và cứu trợ cộng đồng.' },
  { id: 'act-3', text: 'Thành viên tích cực của Câu lạc bộ Kinh doanh tại Phenikaa University.', details: 'Thảo luận chuyên môn, tổ chức workshop bổ trợ kỹ năng cho sinh viên.' },
  { id: 'act-4', text: 'Hỗ trợ tổ chức các sự kiện truyền thông nội bộ và hoạt động chào đón tân sinh viên.', details: 'Điều phối hoạt động sân khấu và check-in.' }
];

export const STRENGTHS_DATA: string[] = [
  'Thích nghi nhanh nhạy với môi trường năng động mới.',
  'Có khả năng sáng tạo nội dung độc đáo và kể chuyện cuốn hút bằng hình ảnh/video.',
  'Yêu thích và chủ động trong việc nghiên cứu hành vi khách hàng.',
  'Có tinh thần trách nhiệm cao, chủ động tìm kiếm giải pháp cho công việc.',
  'Luôn sẵn sàng và hào hứng học hỏi các công cụ Marketing hiện đại (AI, automation).'
];

export const GOAL_DATA = {
  quote: 'Mục tiêu trong 1–2 năm đầu là trở thành Content Marketing Executive có khả năng xây dựng nội dung đa nền tảng, tham gia triển khai các chiến dịch truyền thông và tối ưu hiệu quả nội dung dựa trên dữ liệu. Đồng thời không ngừng phát triển chuyên sâu về Digital Marketing, Branding và AI Marketing để kiến tạo giá trị thiết thực cho sự lớn mạnh của doanh nghiệp.',
  targetRoles: ['Content Marketing Intern', 'Content Creator', 'Junior Copywriter', 'Social Media Specialist']
};

export const MOCK_CONTENT_PIECES: ContentPiece[] = [
  {
    id: 'content-fb',
    channel: 'facebook',
    title: 'Chiến Dịch Gắn Kết: "Dưới Mái Trường Xưa"',
    tagline: 'Phục vụ cho mùa tựu trường học sinh khối THPT',
    hook: '💬 "Thời gian đẹp nhất chính là những năm tháng chúng ta gọi nhau là bạn học..."',
    body: 'Mùa thu gõ cửa, cũng là lúc mùa tựu trường gõ nhịp. Bạn có nhớ góc ban công ngập nắng, chiếc bàn gỗ cũ kỹ khắc tên nhau, hay tiếng chuông reo báo hiệu giờ tan tầm? Hãy cùng chia sẻ những bức ảnh đáng nhớ nhất về thanh xuân của bạn dưới mái trường này để cùng vẽ nên một cuốn album kỷ niệm rực rỡ nhất nhé!',
    cta: '👉 Bình luận ngay bức ảnh thanh xuân của bạn để nhận quà tặng đặc biệt từ Ban Truyền thông nhé!',
    stats: { likes: 412, comments: 89, shares: 34 }
  },
  {
    id: 'content-tt',
    channel: 'tiktok',
    title: 'Kịch bản Video ngắn: 60 Giây Vượt Ngục Escape Room',
    tagline: 'Thu hút sự tò mò và kịch tính cho tệp khách hàng trẻ tuổi',
    visualCue: '🎥 [0-5s] Cảnh một nhóm bạn trẻ bước vào căn phòng tối, ánh đèn nhấp nháy mập mờ. Góc quay POV tạo cảm giác hồi hộp. Nhạc nền rùng rợn dồn dập nhẹ.',
    audioCue: '🔊 Giọng đọc (Voiceover): "Bạn nghĩ mình đủ thông minh để thoát ra trong 60 phút? Hãy nghĩ lại!"',
    body: '🔑 [5-30s] Quay cận cảnh các chi tiết giải đố: những chiếc khóa mật mã rỉ sét, mật thư viết bằng mực phản quang và gương hai chiều bí ẩn. Các bạn trẻ căng thẳng tranh luận, đếm ngược đồng hồ chỉ còn 5 phút.\n\n🎬 [30-50s] Khoảnh khắc chiếc cửa hầm mở toang, cả nhóm hét lên vì sung sướng và pha chút giật mình bởi hiệu ứng hù dọa đặc trưng của phòng chơi.\n\n⚡ [50-60s] Giọng review hào hứng: "Trải nghiệm cực cuốn, giải đố cực căng, cực kỳ thích hợp để kết nối tình bạn bè (hoặc thử thách tình bạn!)."',
    cta: '👇 Nhấn link bio hoặc comment "THÁCH THỨC" để nhận ngay coupon giảm 15% cho nhóm từ 4 người trở lên nhé!',
    stats: { likes: 1820, comments: 245, shares: 412 }
  },
  {
    id: 'content-poster',
    channel: 'poster',
    title: 'Thiết Kế Ấn Phẩm Truyền Thông Sự Kiện',
    tagline: 'Interactive Poster Canvas — Thử nghiệm cách phối màu thương hiệu',
    body: 'Một ấn phẩm truyền thông bắt mắt cần sự hài hòa tối đa giữa Tiêu đề chính thu hút (Catchy Header), Bố cục thông thoáng và Hệ màu biểu đạt cảm xúc năng động.'
  }
];
