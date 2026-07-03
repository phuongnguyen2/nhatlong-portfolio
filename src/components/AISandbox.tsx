import React, { useState } from 'react';
import { Sparkles, ArrowRight, UserCheck, Bot, Terminal, HelpCircle, Check, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PromptPreset {
  id: string;
  scenario: string;
  brief: string;
  prompt: string;
  aiOutput: string;
  humanPolish: string;
  diffExplanation: string;
}

const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'p1',
    scenario: 'Viết Hook Facebook kích thích bình luận',
    brief: 'Tạo bài đăng hỏi về kỷ niệm thời học sinh nhân ngày khai trường để tăng tương tác.',
    prompt: `[Role: Chuyên gia sáng tạo nội dung mạng xã hội cho học sinh THPT]
Hãy viết 3 câu mở đầu (hook) cho bài đăng Facebook hỏi ý kiến học sinh về kỷ niệm đáng nhớ nhất dưới mái trường. 
- Yêu cầu: Ngôn từ tự nhiên, gần gũi, khơi gợi cảm xúc bồi hồi, không dùng từ sáo rỗng hay "slang" lỗi thời.
- Độ dài: Dưới 40 từ mỗi câu.`,
    aiOutput: `1. Chào các bạn học sinh yêu quý! Bạn có tò mò đâu là kỷ niệm đẹp nhất mà bạn đã trải qua dưới mái trường mến yêu này không? Hãy cùng bình luận bên dưới nhé!
2. Mùa tựu trường đã đến rồi! Hãy cùng nhau ôn lại những ký ức ngọt ngào và những người bạn cũ mà chúng ta hằng trân quý nào!
3. Những tháng năm học trò trôi qua thật nhanh. Đâu là khoảnh khắc đáng nhớ nhất của bạn tại ngôi trường thân thương này? Hãy chia sẻ ngay!`,
    humanPolish: `💬 "Thời gian đẹp nhất chính là những năm tháng chúng ta gọi nhau là bạn học..."
Mùa thu gõ cửa, cũng là lúc mùa tựu trường gõ nhịp. Bạn có nhớ góc ban công ngập nắng, chiếc bàn gỗ cũ kỹ khắc tên nhau, hay tiếng chuông reo báo hiệu giờ tan tầm?`,
    diffExplanation: 'Thay vì dùng ngôn từ máy móc, sáo rỗng của AI như "trường mến yêu", "hằng trân quý", Long thiết lập một bầu không khí hoài niệm bằng cách sử dụng các hình ảnh cảm giác cụ thể ("góc ban công ngập nắng", "chiếc bàn gỗ cũ kỹ", "tiếng chuông reo"). Điều này đánh trúng tâm lý tò mò và dễ kết nối tâm hồn người học trò cũ.'
  },
  {
    id: 'p2',
    scenario: 'Outline kịch bản Video TikTok 60s',
    brief: 'Kịch bản ngắn kịch tính review Escape Room nhằm thu hút giới trẻ ghé thăm.',
    prompt: `[Target: Gen Z Hà Nội ham khám phá, thích kịch tính]
Hãy xây dựng outline kịch bản TikTok thời lượng 60 giây giới thiệu trải nghiệm Escape Room nhập vai bí ẩn.
- Cấu trúc: 3s đầu giật gân (hook), 30s giải thích/trải nghiệm thực tế, 15s cao trào hù dọa, 12s kêu gọi hành động kèm voucher quà tặng.
- Chỉ rõ visual cue (hình ảnh) và audio cue (âm thanh).`,
    aiOutput: `[Mở đầu - 0-5s] Visual: Cảnh phòng chơi tối tăm. Audio: Nhạc rùng rợn. Giọng đọc: Bạn muốn trải nghiệm giải đố Escape Room đỉnh cao không?
[Thân bài - 5-45s] Visual: Nhóm bạn đang giải đố. Giải thích luật chơi và các thử thách. Tìm chìa khóa mở hầm ngầm bí ẩn.
[Kết thúc - 45-60s] Visual: Nhóm bạn thoát ra ngoài thành công và cười vui vẻ. Audio: Nhạc vui tươi. Giọng đọc: Hãy ghé ngay Escape Room hôm nay để đặt chỗ!`,
    humanPolish: `🎥 [0-5s] POV bước qua cửa hầm tối mập mờ, ánh đèn flash chớp tắt liên hồi gõ nhịp theo tiếng trống dồn dập.
🔊 VO: "Bạn nghĩ mình đủ thông minh để trốn thoát trong 60 phút? Hãy nghĩ lại đi!"
🔑 [5-35s] Quay cận cảnh những chi tiết giật gân: Mật thư dạ quang phát sáng dưới đèn UV, bàn tay chạm khẽ vào chiếc khóa rỉ sét cổ xưa. Nhóm bạn đang thì thầm, đếm ngược đồng hồ gõ nhịp đỏ rực.
🎬 [35-50s] Đỉnh điểm: Cánh cửa bí mật tự động bật ra, âm thanh rú ga vang lên làm cả nhóm giật nảy mình rồi phá lên cười phấn khích.
🎁 [50-60s] VO: Comment ngay "THÁCH THỨC" dưới video để nhận coupon giảm 15% độc quyền nhé!`,
    diffExplanation: 'AI đề xuất các mô tả chung chung và nhạt nhòa. Long đã cá nhân hóa bằng cách thêm các chi tiết điện ảnh ("POV bước qua cửa hầm", "mật thư dạ quang", "khóa rỉ sét cổ xưa") nhằm tạo ra nhịp thở chân thực và định hướng rõ ràng cho camera quay dựng, đồng thời biến câu CTA nhàm chán thành cơ chế comment nhận mã giảm giá tự động để bùng nổ tương tác.'
  },
  {
    id: 'p3',
    scenario: 'Lên ý tưởng bài viết Social học thuật',
    brief: 'Chia sẻ kiến thức về Kinh doanh Quốc tế nhưng giữ cho người đọc không bị ngợp.',
    prompt: `Hãy brainstorm 3 hướng tiếp cận sáng tạo để giới thiệu thuật ngữ "Incoterrms" trong ngành Kinh doanh Quốc tế đến độc giả là sinh viên khối ngành kinh tế năm nhất.
- Yêu cầu: Tránh viết khô khan, sử dụng phép ẩn dụ đời thường dễ hiểu.`,
    aiOutput: `1. Hướng tiếp cận định nghĩa: Giải thích Incoterms là một tập hợp các quy tắc thương mại quốc tế được công nhận rộng rãi.
2. Hướng tiếp cận lịch sử: Nêu nguồn gốc ra đời của Incoterms từ năm 1936 bởi Phòng Thương mại Quốc tế (ICC).
3. Hướng tiếp cận phân loại: Liệt kê chi tiết 11 điều kiện Incoterms 2020 phổ biến như FOB, CIF, EXW để sinh viên ghi nhớ thuộc lòng.`,
    humanPolish: `💡 Bạn đi mua trà sữa, ai sẽ là người trả tiền ship và chịu rủi ro nếu shipper làm đổ cốc trà sữa dọc đường?
Trong thương mại toàn cầu cũng vậy, nhưng thay vì cốc trà sữa, người ta vận chuyển hàng nghìn container trị giá triệu đô. Và "Incoterms" chính là bản giao ước phân chia trách nhiệm mua bảo hiểm và trả phí vận chuyển giữa người bán và người mua.`,
    diffExplanation: 'AI hoàn toàn đưa ra những hướng tiếp cận mang tính hàn lâm khô khan. Long biến hóa khái niệm trừu tượng thành một phép ẩn dụ cực kỳ gần gũi và thú vị là "cốc trà sữa và người trả tiền ship", giúp sinh viên năm nhất dễ dàng tiếp thu bài học kinh tế chỉ trong vòng 30 giây đầu tiên.'
  }
];

export default function AISandbox() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('p1');
  const [activeTab, setActiveTab] = useState<'prompt' | 'raw' | 'human'>('prompt');

  const currentPreset = PROMPT_PRESETS.find(p => p.id === selectedPresetId)!;

  return (
    <div className="bg-card border border-ink/10 rounded-2xl overflow-hidden shadow-sm" id="ai-sandbox">
      {/* Sandbox Header */}
      <div className="border-b border-ink/10 bg-paper-alt/50 p-4 flex flex-wrap gap-3 justify-between items-center">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-mustard" />
          <span className="font-mono text-xs font-bold tracking-wider uppercase text-ink-soft">
            AI + Human Content Lab
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-mono text-ink-faint">
          <Sparkles className="w-3.5 h-3.5 text-coral animate-pulse" />
          <span>Sử dụng AI như một trợ lý tăng tốc 300% hiệu suất</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Scenario Selectors (Left side) */}
        <div className="lg:col-span-4 border-r border-ink/10 bg-paper/20 p-4 space-y-2">
          <span className="text-[10px] font-mono font-bold text-ink-faint uppercase px-2 block mb-2">
            Chọn một bài toán nội dung:
          </span>
          {PROMPT_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPresetId;
            return (
              <button
                key={preset.id}
                onClick={() => {
                  setSelectedPresetId(preset.id);
                  setActiveTab('prompt');
                }}
                className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-1.5 ${
                  isSelected
                    ? 'bg-card border-mustard shadow-sm ring-1 ring-mustard/30'
                    : 'bg-transparent border-transparent hover:bg-paper hover:border-ink/5'
                }`}
              >
                <span className={`font-sans font-bold text-xs ${isSelected ? 'text-ink' : 'text-ink-soft'}`}>
                  {preset.scenario}
                </span>
                <span className="text-[10.5px] text-ink-faint line-clamp-1 leading-normal">
                  {preset.brief}
                </span>
              </button>
            );
          })}

          <div className="mt-6 p-3 bg-mustard/10 border border-mustard/20 rounded-xl">
            <h5 className="font-heading font-extrabold text-[11px] text-amber-800 uppercase tracking-wider flex items-center gap-1">
              🎯 Tuyên ngôn tư duy:
            </h5>
            <p className="text-[10.5px] text-amber-900/80 mt-1 leading-relaxed">
              AI đưa ra bộ khung kiến thức siêu tốc, nhưng chính <b>sự thấu cảm con người, trải nghiệm thực tế và nét bút cảm xúc</b> mới là thứ giữ chân độc giả thực sự.
            </p>
          </div>
        </div>

        {/* Console view (Right side) */}
        <div className="lg:col-span-8 flex flex-col min-h-[420px]">
          {/* Console Tab bar */}
          <div className="border-b border-ink/10 bg-paper/50 flex text-xs font-mono font-medium">
            <button
              onClick={() => setActiveTab('prompt')}
              className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-2 ${
                activeTab === 'prompt'
                  ? 'border-mustard text-ink font-bold bg-card'
                  : 'border-transparent text-ink-soft hover:bg-paper-alt/30'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-ink-faint" />
              1. Prompt Nhật Long Viết
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-2 ${
                activeTab === 'raw'
                  ? 'border-coral text-ink font-bold bg-card'
                  : 'border-transparent text-ink-soft hover:bg-paper-alt/30'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-ink-faint" />
              2. Kết Quả AI Thô
            </button>
            <button
              onClick={() => setActiveTab('human')}
              className={`flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-2 ${
                activeTab === 'human'
                  ? 'border-teal text-ink font-bold bg-card'
                  : 'border-transparent text-ink-soft hover:bg-paper-alt/30'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-ink-faint" />
              3. Bản Hiệu Đính Của Long
            </button>
          </div>

          {/* Console Body */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="flex-1"
              >
                {activeTab === 'prompt' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-mustard uppercase font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-mustard" />
                      <span>Context & Constraint Framework</span>
                    </div>
                    <div className="bg-ink text-paper-alt font-mono text-[11.5px] p-4 rounded-xl border border-ink/20 shadow-inner whitespace-pre-line overflow-auto max-h-[250px] leading-relaxed">
                      {currentPreset.prompt}
                    </div>
                    <p className="text-[11px] text-ink-soft leading-normal">
                      💡 <strong>Mẹo của Long:</strong> Đặt vai trò (Role), bối cảnh giới hạn và định nghĩa rõ tệp độc giả mục tiêu giúp AI định vị phong cách viết chính xác nhất, tránh lan man.
                    </p>
                  </div>
                )}

                {activeTab === 'raw' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-coral uppercase font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-coral" />
                      <span>Draft generated by LLM (Robotic Style)</span>
                    </div>
                    <div className="bg-red-50/30 border border-red-100 text-ink-soft font-sans text-xs p-4 rounded-xl whitespace-pre-line leading-relaxed italic">
                      {currentPreset.aiOutput}
                    </div>
                    <p className="text-[11px] text-red-700/80 leading-normal bg-red-50 p-2.5 rounded-lg border border-red-100/50">
                      ⚠️ <strong>Vấn đề của AI:</strong> Ý tưởng ổn nhưng cách diễn đạt bị công thức hóa, rập khuôn, lặp từ và thiếu tính độc bản để chạm vào cảm xúc người đọc.
                    </p>
                  </div>
                )}

                {activeTab === 'human' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-teal uppercase font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                      <span>Nội dung thực tế sau khi Nhật Long chải chuốt</span>
                    </div>
                    <div className="bg-teal-50/20 border-2 border-teal/20 text-ink font-sans text-sm p-5 rounded-xl shadow-sm leading-relaxed whitespace-pre-line relative">
                      <div className="absolute top-2 right-2 bg-teal text-white p-1 rounded-full">
                        <Check className="w-3 h-3" />
                      </div>
                      {currentPreset.humanPolish}
                    </div>

                    <div className="bg-paper p-3.5 rounded-xl border border-ink/10">
                      <span className="font-mono text-[10px] font-bold text-ink uppercase tracking-wider block mb-1">
                        ⚡ Vì sao bản hiệu chỉnh này hiệu quả hơn?
                      </span>
                      <p className="text-xs text-ink-soft leading-relaxed">
                        {currentPreset.diffExplanation}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Step navigation support */}
            <div className="mt-6 pt-4 border-t border-ink/5 flex justify-between items-center">
              <span className="text-[10px] font-mono text-ink-faint">
                Bước {activeTab === 'prompt' ? '1/3' : activeTab === 'raw' ? '2/3' : '3/3'}: {activeTab === 'prompt' ? 'Thiết kế cấu trúc câu lệnh' : activeTab === 'raw' ? 'Lọc lấy nguyên liệu thô' : 'Thổi hồn cảm xúc thực tế'}
              </span>
              <button
                onClick={() => {
                  if (activeTab === 'prompt') setActiveTab('raw');
                  else if (activeTab === 'raw') setActiveTab('human');
                  else setActiveTab('prompt');
                }}
                className="font-mono text-xs font-semibold text-ink hover:text-coral flex items-center gap-1 transition-colors"
              >
                <span>Xem bước tiếp theo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
