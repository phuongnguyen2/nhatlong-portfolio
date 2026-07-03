import React, { useState } from 'react';
import { MOCK_CONTENT_PIECES, ContentPiece } from '../data';
import { Heart, MessageCircle, Share2, ThumbsUp, Sparkles, Send, RefreshCw, Layers, Sliders, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InteractiveFeed() {
  const [activeTab, setActiveTab] = useState<'facebook' | 'tiktok' | 'poster'>('facebook');
  
  // Facebook interactions state
  const fbData = MOCK_CONTENT_PIECES.find(p => p.channel === 'facebook')!;
  const [fbLikes, setFbLikes] = useState(fbData.stats?.likes || 412);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Nhìn ảnh nhớ thời học sinh ghê luôn á! ❤️',
    'Trường mình ngày xưa góc này đẹp nhất luôn!',
    'Hóng album ảnh của các bạn nha!'
  ]);
  const [newComment, setNewComment] = useState('');

  // TikTok state
  const ttData = MOCK_CONTENT_PIECES.find(p => p.channel === 'tiktok')!;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [ttLikes, setTtLikes] = useState(ttData.stats?.likes || 1820);
  const [hasLikedTt, setHasLikedTt] = useState(false);

  // Poster interactive state
  const [posterTitle, setPosterTitle] = useState('ĐẠI HỘI AM ĐẠC SẮC XUÂN');
  const [posterSubtitle, setPosterSubtitle] = useState('NƠI THANH XUÂN BÙNG CHÁY CÙNG ÂM NHẠC');
  const [posterTheme, setPosterTheme] = useState<'coral' | 'teal' | 'mustard'>('coral');
  const [posterFont, setPosterFont] = useState<'heading' | 'sans' | 'mono'>('heading');

  const handleFbLike = () => {
    if (hasLiked) {
      setFbLikes(prev => prev - 1);
    } else {
      setFbLikes(prev => prev + 1);
    }
    setHasLiked(!hasLiked);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments(prev => [...prev, newComment.trim()]);
    setNewComment('');
  };

  const handleTtLike = () => {
    if (hasLikedTt) {
      setTtLikes(prev => prev - 1);
    } else {
      setTtLikes(prev => prev + 1);
    }
    setHasLikedTt(!hasLikedTt);
  };

  // Simulate progress when TikTok script "plays"
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeContent = MOCK_CONTENT_PIECES.find(p => p.channel === activeTab)!;
 
  return (
    <div className="bg-card border border-[#e5e5e2] rounded-lg overflow-hidden shadow-sm" id="live-feed">
      {/* Tab bar header */}
      <div className="border-b border-[#e5e5e2] bg-paper-alt p-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-ink" />
          <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-ink">
            Phòng Trải Nghiệm Nội Dung
          </span>
        </div>
        <div className="flex gap-1 bg-[#fdfdfc] border border-[#e5e5e2] rounded-md p-1">
          <button
            onClick={() => setActiveTab('facebook')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
              activeTab === 'facebook'
                ? 'bg-[#1a1a1a] text-white shadow-sm'
                : 'text-[#666666] hover:text-ink'
            }`}
          >
            Facebook Post
          </button>
          <button
            onClick={() => setActiveTab('tiktok')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
              activeTab === 'tiktok'
                ? 'bg-[#1a1a1a] text-white shadow-sm'
                : 'text-[#666666] hover:text-ink'
            }`}
          >
            TikTok Script
          </button>
          <button
            onClick={() => setActiveTab('poster')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
              activeTab === 'poster'
                ? 'bg-[#1a1a1a] text-white shadow-sm'
                : 'text-[#666666] hover:text-ink'
            }`}
          >
            Poster Canva Builder
          </button>
        </div>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-[500px]">
        {/* Left Column: Interactive Sandbox Controls */}
        <div className="lg:col-span-5 p-6 border-r border-[#e5e5e2] flex flex-col justify-between bg-paper-alt/30">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-ink" />
              <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-[#888888]">
                {activeTab === 'facebook' ? 'Facebook Fanpage Strategy' : activeTab === 'tiktok' ? 'Video Script Breakdown' : 'Interactive Canva Mockup'}
              </span>
            </div>
            
            <h3 className="font-serif font-medium text-lg text-ink tracking-tight mb-2">
              {activeContent.title}
            </h3>
            <p className="text-[#666666] text-xs mb-6 font-light">
              {activeContent.tagline}
            </p>
 
            {/* Strategy explainer context */}
            <div className="space-y-4 text-xs text-[#666666] bg-card border border-[#e5e5e2] rounded-md p-4 font-light">
              <p className="font-medium text-ink uppercase tracking-wider font-mono text-[9px]">
                💡 Ý đồ truyền thông (Insight & Angle):
              </p>
              {activeTab === 'facebook' && (
                <>
                  <p>
                    <strong>Mục tiêu:</strong> Tăng tính tương tác tự nhiên (organic engagement) và khơi gợi cảm xúc thuộc về (belonging) của cộng đồng cựu học sinh lẫn học sinh hiện tại.
                  </p>
                  <p>
                    <strong>Kỹ thuật viết:</strong> Sử dụng Hook giàu tính hồi tưởng ("Dưới mái trường xưa..."), đặt câu hỏi mở và kêu gọi hành động (CTA) cực kỳ đơn giản để kích thích tương tác bằng hình ảnh dưới phần bình luận.
                  </p>
                </>
              )}
              {activeTab === 'tiktok' && (
                <>
                  <p>
                    <strong>Mục tiêu:</strong> Kích thích tò mò và tạo cảm giác hồi hộp tức thì đối với nhóm khách hàng Gen Z thích khám phá, trải nghiệm trò chơi thực tế.
                  </p>
                  <p>
                    <strong>Kỹ thuật xây dựng:</strong> Thiết lập nhịp độ cực nhanh (fast-pacing), chia khung thời gian (POV, close-up) rõ ràng, và lồng ghép âm thanh kịch tính cùng ưu đãi độc quyền ở cuối video (Retention Loop).
                  </p>
                </>
              )}
              {activeTab === 'poster' && (
                <>
                  <p>
                    <strong>Mục tiêu:</strong> Thiết lập một diện mạo sự kiện cực kỳ bùng nổ, nổi bật, dễ đọc khi lướt Newfeed nhưng vẫn gọn gàng tinh tế.
                  </p>
                  <p>
                    <strong>Tùy chỉnh bên phải:</strong> Bạn hãy thử tự tay đổi Tiêu đề chính, chọn Hệ màu và phông chữ bên dưới để xem thiết kế chuyển biến mượt mà thế nào!
                  </p>
                </>
              )}
            </div>
          </div>
 
          {/* Interactive controls for specific tabs in the left column */}
          <div className="mt-8 pt-4 border-t border-[#e5e5e2]">
            {activeTab === 'facebook' && (
              <div className="space-y-3">
                <span className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Tương tác nhanh</span>
                <div className="flex gap-2">
                  <button
                    onClick={handleFbLike}
                    className={`flex-1 py-2 px-3 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      hasLiked
                        ? 'bg-[#1a1a1a] border-[#1a1a1a] text-white'
                        : 'bg-card border-[#e5e5e2] text-ink hover:bg-paper-alt'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-white' : ''}`} />
                    {hasLiked ? 'Đã thích' : 'Thích bài viết'}
                  </button>
                  <button
                    onClick={() => {
                      const sampleComments = [
                        'Wow, bài viết chạm đúng tim đen luôn!',
                        'Phenikaa xin chào đồng chí trường THPT nha haha',
                        'Content viết chân thật, nhiều cảm xúc cực kỳ!',
                        'Xem xong mém khóc, nhớ thầy cô quá 😭'
                      ];
                      const rand = sampleComments[Math.floor(Math.random() * sampleComments.length)];
                      setComments(p => [...p, rand]);
                    }}
                    className="py-2 px-3 rounded-md border border-[#e5e5e2] bg-card hover:bg-paper-alt text-ink text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#888888]" />
                    Mẫu Bình Luận Ngẫu Nhiên
                  </button>
                </div>
              </div>
            )}
 
            {activeTab === 'tiktok' && (
              <div className="space-y-3">
                <span className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Trình phát kịch bản kịch tính</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setIsPlaying(!isPlaying);
                      if (!isPlaying && currentProgress === 0) {
                        setCurrentProgress(1);
                      }
                    }}
                    className="w-10 h-10 rounded-md bg-[#1a1a1a] text-white flex items-center justify-center hover:bg-[#333333] transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs text-[#666666] mb-1 font-light">
                      <span className="font-mono text-[9px]">{isPlaying ? 'Đang đọc kịch bản...' : 'Tạm dừng'}</span>
                      <span className="font-mono text-[9px]">{Math.floor((currentProgress / 100) * 60)} giây / 60s</span>
                    </div>
                    <div className="w-full bg-paper-alt border border-[#e5e5e2] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-ink h-full transition-all duration-100 ease-linear"
                        style={{ width: `${currentProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
 
            {activeTab === 'poster' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Nhập tiêu đề chính:</label>
                  <input
                    type="text"
                    value={posterTitle}
                    onChange={(e) => setPosterTitle(e.target.value)}
                    maxLength={32}
                    className="w-full px-3 py-1.5 rounded-md border border-[#e5e5e2] text-xs font-sans bg-card focus:outline-none focus:border-ink transition-colors"
                    placeholder="TIÊU ĐỀ POSTER..."
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Slogan / Sapo:</label>
                  <input
                    type="text"
                    value={posterSubtitle}
                    onChange={(e) => setPosterSubtitle(e.target.value)}
                    maxLength={50}
                    className="w-full px-3 py-1.5 rounded-md border border-[#e5e5e2] text-xs font-sans bg-card focus:outline-none focus:border-ink transition-colors"
                    placeholder="Slogan phụ..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Chủ đề màu:</label>
                    <div className="flex gap-2 pt-1">
                      {(['coral', 'teal', 'mustard'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setPosterTheme(t)}
                          className={`w-5 h-5 rounded-full border border-[#e5e5e2] relative transition-transform cursor-pointer ${
                            t === 'coral' ? 'bg-[#1a1a1a]' : t === 'teal' ? 'bg-[#888888]' : 'bg-[#e5e5e2]'
                          } ${posterTheme === t ? 'scale-110 ring-1 ring-ink ring-offset-1' : 'hover:scale-105'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono font-medium text-[#888888] uppercase block">Font chữ:</label>
                    <select
                      value={posterFont}
                      onChange={(e: any) => setPosterFont(e.target.value)}
                      className="w-full px-2 py-1 rounded border border-[#e5e5e2] text-xs bg-card focus:outline-none focus:border-ink transition-colors"
                    >
                      <option value="heading">Be Vietnam Pro</option>
                      <option value="sans">Inter Sans</option>
                      <option value="mono">JetBrains Mono</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Simulated Platform Screen Preview */}
        <div className="lg:col-span-7 bg-paper-alt p-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {/* FACEBOOK MOCKUP */}
            {activeTab === 'facebook' && (
              <motion.div
                key="fb"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-md bg-card border border-[#e5e5e2] rounded-lg overflow-hidden shadow-md"
              >
                {/* FB Post Header */}
                <div className="p-4 flex items-center gap-3 border-b border-[#e5e5e2]">
                  <div className="w-9 h-9 rounded-full bg-ink text-[#fdfdfc] text-xs font-medium flex items-center justify-center font-mono">
                    TH
                  </div>
                  <div>
                    <h4 className="font-sans font-medium text-sm text-ink leading-tight">Ban Truyền thông THPT</h4>
                    <span className="text-[10px] text-[#888888] font-mono flex items-center gap-1.5 mt-0.5">
                      <span>Vừa xong</span> · 🌐 Công khai
                    </span>
                  </div>
                </div>
 
                {/* FB Post Content */}
                <div className="p-4 space-y-3">
                  <p className="text-sm font-medium text-ink italic font-sans">{fbData.hook}</p>
                  <p className="text-sm text-[#444444] leading-relaxed whitespace-pre-line font-light">{fbData.body}</p>
                  <p className="text-sm font-medium text-ink hover:underline cursor-pointer">{fbData.cta}</p>
                  
                  {/* Styled Mock Image / Card placeholder */}
                  <div className="relative aspect-video rounded-md overflow-hidden bg-paper-alt border border-[#e5e5e2] flex flex-col justify-between p-4">
                    <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px] opacity-5" />
                    <span className="font-mono text-[9px] text-[#888888] uppercase tracking-widest">
                      #CampusMemories Campaign
                    </span>
                    <div className="space-y-1">
                      <h5 className="font-serif font-medium text-base text-ink tracking-tight">
                        ALBUM THANH XUÂN CỦA BẠN
                      </h5>
                      <p className="text-[10px] text-[#888888] font-light">
                        Được sản xuất bởi Ban Truyền thông THPT · 2024
                      </p>
                    </div>
                  </div>
                </div>
 
                {/* FB Post Stats Info */}
                <div className="px-4 py-2 border-y border-[#e5e5e2] flex justify-between items-center text-xs text-[#888888] font-light">
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3 text-[#666666]" />
                    <span>{fbLikes} người thích</span>
                  </span>
                  <span>{comments.length} bình luận · {fbData.stats?.shares} chia sẻ</span>
                </div>
 
                {/* FB Quick Interaction Buttons */}
                <div className="px-4 py-1 border-b border-[#e5e5e2] grid grid-cols-3 gap-1">
                  <button
                    onClick={handleFbLike}
                    className={`py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      hasLiked ? 'text-ink font-semibold' : 'text-[#666666] hover:bg-paper-alt'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> Thích
                  </button>
                  <button className="py-2 text-xs font-medium text-[#666666] flex items-center justify-center gap-1.5 hover:bg-paper-alt cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" /> Bình luận
                  </button>
                  <button className="py-2 text-xs font-medium text-[#666666] flex items-center justify-center gap-1.5 hover:bg-paper-alt cursor-pointer">
                    <Share2 className="w-3.5 h-3.5" /> Chia sẻ
                  </button>
                </div>
 
                {/* FB Comments Area */}
                <div className="bg-paper-alt/20 p-4 space-y-3 max-h-48 overflow-y-auto">
                  {comments.map((comm, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs">
                      <div className="w-6 h-6 rounded-md bg-paper-alt border border-[#e5e5e2] flex items-center justify-center text-[9px] font-mono font-medium text-[#666666]">
                        U{idx + 1}
                      </div>
                      <div className="bg-card p-2.5 rounded-md border border-[#e5e5e2] max-w-[85%] font-light text-[#444444]">
                        <span className="font-medium text-ink block mb-0.5">Khách truy cập #{idx + 1}</span>
                        <p className="leading-snug">{comm}</p>
                      </div>
                    </div>
                  ))}
                </div>
 
                {/* FB Comment Input Form */}
                <form onSubmit={handleAddComment} className="p-3 border-t border-[#e5e5e2] flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Viết câu trả lời hoặc lời nhắn gửi..."
                    className="flex-1 px-3.5 py-1.5 rounded-md border border-[#e5e5e2] text-xs focus:outline-none focus:border-ink bg-paper-alt"
                  />
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-md bg-[#1a1a1a] text-white flex items-center justify-center hover:bg-[#333333] transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 ml-0.5" />
                  </button>
                </form>
              </motion.div>
            )}
 
            {/* TIKTOK SCREEN MOCKUP */}
            {activeTab === 'tiktok' && (
              <motion.div
                key="tt"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-[310px] aspect-[9/16] bg-ink rounded-lg overflow-hidden shadow-2xl border border-[#e5e5e2] relative flex flex-col justify-between"
              >
                {/* TikTok UI Overlay Header */}
                <div className="p-4 pt-6 flex justify-between items-center text-[#fdfdfc]/80 z-10">
                  <span className="text-[10px] font-mono font-medium tracking-widest text-[#fdfdfc]/40">60s SCRIPT</span>
                  <div className="flex gap-4 text-xs font-medium">
                    <span className="border-b border-[#fdfdfc] pb-1">Đang xem</span>
                    <span className="text-[#fdfdfc]/40">Dành cho bạn</span>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#888888]" />
                </div>
 
                {/* Script Scrolling / Reading Area */}
                <div className="p-4 space-y-4 overflow-y-auto max-h-[70%] z-10 text-[#fdfdfc]/90 relative">
                  {/* Simulation Highlight effect */}
                  <div className="space-y-3.5 text-xs font-sans font-light">
                    <div className="bg-white/5 border-l border-[#888888] p-2 rounded-r">
                      <p className="text-[9px] font-mono text-[#888888] uppercase font-medium mb-1">Visual Cue:</p>
                      <p className="italic text-[11px] leading-relaxed text-[#fdfdfc]/80">{ttData.visualCue}</p>
                    </div>
 
                    <div className="bg-white/5 border-l border-white/50 p-2 rounded-r">
                      <p className="text-[9px] font-mono text-[#fdfdfc]/50 uppercase font-medium mb-1">Voiceover / Audio:</p>
                      <p className="font-medium text-[11px] leading-relaxed text-[#fdfdfc]">{ttData.audioCue}</p>
                    </div>
 
                    <div className="p-1">
                      <p className="text-[9px] font-mono text-[#fdfdfc]/40 uppercase font-medium mb-1">Chi tiết kịch bản diễn tiến:</p>
                      <p className="leading-relaxed whitespace-pre-line text-[#fdfdfc]/90 text-[11px]">{ttData.body}</p>
                    </div>
 
                    <div className="bg-white/10 border-l border-white p-2 rounded-r">
                      <p className="text-[9px] font-mono text-white uppercase font-medium mb-1">Retention Call-to-Action:</p>
                      <p className="font-medium text-[11px] text-white leading-relaxed">{ttData.cta}</p>
                    </div>
                  </div>
                </div>
 
                {/* Right Side Buttons Overlay (TikTok style) */}
                <div className="absolute right-3 top-1/3 flex flex-col gap-5 items-center z-20 text-[#fdfdfc] text-center">
                  <div className="flex flex-col items-center">
                    <button
                      onClick={handleTtLike}
                      className={`w-9 h-9 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                        hasLikedTt ? 'bg-white text-ink scale-105' : 'bg-white/10 text-[#fdfdfc] hover:bg-white/20'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${hasLikedTt ? 'fill-ink' : ''}`} />
                    </button>
                    <span className="text-[9px] font-mono mt-1 font-medium text-[#fdfdfc]/80">{ttLikes}</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-[#fdfdfc]" />
                    </div>
                    <span className="text-[9px] font-mono mt-1 font-medium text-[#fdfdfc]/80">{ttData.stats?.comments}</span>
                  </div>
 
                  <div className="flex flex-col items-center">
                    <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center">
                      <Share2 className="w-4 h-4 text-[#fdfdfc]" />
                    </div>
                    <span className="text-[9px] font-mono mt-1 font-medium text-[#fdfdfc]/80">{ttData.stats?.shares}</span>
                  </div>
                </div>
 
                {/* Bottom Overlay Info (Author & Song) */}
                <div className="p-4 z-10 text-[#fdfdfc]/90 bg-gradient-to-t from-black via-black/80 to-transparent pt-10">
                  <h4 className="text-xs font-semibold font-sans">@nhatlong.creative</h4>
                  <p className="text-[10px] text-[#fdfdfc]/70 mt-1 font-light line-clamp-2">
                    Lên kịch bản & sản xuất nội dung ngắn thu hút tương tác 🎬
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 text-[9px] font-mono text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span>Nhạc gốc - Escape Room Theme Comms</span>
                  </div>
                </div>
              </motion.div>
            )}
 
            {/* INTERACTIVE POSTER PREVIEW */}
            {activeTab === 'poster' && (
              <motion.div
                key="poster"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-sm aspect-[4/5] bg-card rounded-lg p-6 shadow-xl border border-[#e5e5e2] flex flex-col justify-between relative overflow-hidden transition-all duration-300"
                style={{
                  borderTop: `4px solid #1a1a1a`,
                }}
              >
                {/* Background decorative grids */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
                
                {/* Poster Top Segment */}
                <div className="flex justify-between items-start z-10">
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] font-medium tracking-wider text-[#888888]">
                      YOUTH MUSIC FESTIVAL
                    </span>
                    <span className="font-mono text-[9px] font-medium text-[#888888]">
                      THPT COMMUNICATION WORK
                    </span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-ink" />
                </div>
 
                {/* Poster Center Bold Heading */}
                <div className="my-auto py-4 z-10">
                  <h2
                    className="text-2xl font-medium tracking-tight leading-tight text-ink uppercase break-words transition-all duration-300"
                    style={{
                      fontFamily: posterFont === 'heading' ? 'var(--font-heading)' : posterFont === 'mono' ? 'var(--font-mono)' : 'var(--font-sans)',
                    }}
                  >
                    {posterTitle || 'CHƯA NHẬP TIÊU ĐỀ'}
                  </h2>
                  
                  <p className="font-mono text-xs text-[#666666] mt-3 border-t border-[#e5e5e2] pt-3 leading-relaxed max-w-[90%] uppercase font-light">
                    ⚡ {posterSubtitle || 'Vui lòng nhập Slogan phụ...'}
                  </p>
                </div>
 
                {/* Poster Bottom Metadata */}
                <div className="pt-4 border-t border-dashed border-[#e5e5e2] flex justify-between items-end z-10">
                  <div>
                    <span className="font-mono text-[8px] text-[#888888] uppercase block">Đơn vị tổ chức</span>
                    <span className="font-sans font-medium text-[10px] text-ink">BAN TRUYỀN THÔNG ĐOÀN TRƯỜNG</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[8.5px] font-medium text-[#666666] bg-paper-alt border border-[#e5e5e2] px-2 py-0.5 rounded">
                      CỔNG ĐĂNG KÝ MỞ
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
