import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  HeartHandshake, 
  Leaf, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Activity,
  Gem,
  Droplets,
  Flower2
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    time: '',
    service: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setIsSubmitted(true);
      // Here you would typically send the data to a backend
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', time: '', service: '' });
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <span className={`${isScrolled ? 'text-olive-700' : 'text-white'} font-serif text-2xl md:text-3xl font-bold tracking-wider`}>
              OVANCARE
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className={`${isScrolled ? 'text-olive-700 hover:text-olive-500' : 'text-white/90 hover:text-white'} transition-colors font-medium`}>Dịch vụ</a>
            <a href="#offers" className={`${isScrolled ? 'text-olive-700 hover:text-olive-500' : 'text-white/90 hover:text-white'} transition-colors font-medium`}>Ưu đãi</a>
            <a href="#booking" className="bg-olive-600 hover:bg-olive-700 text-white px-6 py-2.5 rounded-full transition-all duration-300 font-medium shadow-md shadow-olive-900/10">
              Đặt hẹn ngay
            </a>
          </div>
        </div>
      </header>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a href="tel:0983869606" className="w-14 h-14 bg-olive-100 text-olive-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform border border-olive-200">
          <Phone className="w-6 h-6" />
        </a>
        <a href="#booking" className="w-14 h-14 bg-olive-700 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <Clock className="w-6 h-6" />
        </a>
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Spa relaxation" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-olive-900/80 via-olive-900/60 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-champagne-300 font-medium tracking-widest uppercase mb-4 text-sm md:text-base">Spa & Therapy</h2>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-6">
                Chăm sóc sức khỏe toàn diện <br/>
                <span className="text-champagne-200 italic font-light">Làm đẹp bền vững</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl font-light leading-relaxed">
                OVANCARE tự hào là không gian chăm sóc sức khỏe & sắc đẹp ứng dụng liệu pháp trị liệu hiện đại kết hợp tinh hoa dưỡng sinh – thảo dược, giúp bạn khỏe mạnh từ bên trong, rạng rỡ từ bên ngoài.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#booking" className="inline-flex items-center justify-center bg-champagne-300 hover:bg-champagne-400 text-olive-900 font-medium px-8 py-4 rounded-md transition-colors text-lg shadow-lg">
                  ĐẶT HẸN TRẢI NGHIỆM NGAY
                </a>
                <a href="tel:0983869606" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 font-medium px-8 py-4 rounded-md transition-colors text-lg">
                  <Phone className="w-5 h-5 mr-2" />
                  098 386 9606
                </a>
              </div>

              <div className="mt-10 flex items-center text-white/80">
                <MapPin className="w-5 h-5 mr-2 text-champagne-300" />
                <span className="font-light">354 Lạc Long Quân, Tây Hồ, Hà Nội</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-olive-800 mb-4">Vì sao nên chọn Ovancare?</h2>
            <div className="w-24 h-1 bg-olive-300 mx-auto rounded-full"></div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <HeartHandshake className="w-8 h-8" />,
                title: "Toàn diện & An toàn",
                desc: "Chăm sóc sức khỏe cá nhân hóa, đặt sự an toàn và hiệu quả lên hàng đầu."
              },
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "Tinh hoa Dưỡng sinh",
                desc: "Kết hợp trị liệu, làm đẹp, trẻ hóa và phòng ngừa nguy cơ bệnh lý."
              },
              {
                icon: <Activity className="w-8 h-8" />,
                title: "Công nghệ VLAB",
                desc: "Ứng dụng công nghệ hiện đại hỗ trợ trị liệu nhiều vấn đề sức khỏe chuyên sâu."
              },
              {
                icon: <Gem className="w-8 h-8" />,
                title: "Không gian chuẩn Spa",
                desc: "Thư giãn tuyệt đối, riêng tư, cùng đội ngũ chuyên viên tận tâm, giàu kinh nghiệm."
              }
            ].map((feature, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-champagne-50 border border-olive-100 p-8 rounded-2xl text-center h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-olive-100 text-olive-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-olive-600 group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-olive-800 mb-3">{feature.title}</h3>
                  <p className="text-olive-700/80 font-light leading-relaxed">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-olive-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-olive-800 mb-4">Dịch vụ nổi bật tại Ovancare</h2>
            <div className="w-24 h-1 bg-olive-300 mx-auto rounded-full mb-6"></div>
            <p className="text-olive-700/80 max-w-2xl mx-auto font-light">
              Chúng tôi cung cấp các giải pháp chăm sóc sức khỏe và sắc đẹp chuyên sâu, ứng dụng công nghệ hiện đại kết hợp với tinh hoa thiên nhiên.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Group 1 */}
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-md border border-olive-100/50 h-full">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-olive-100">
                  <div className="w-12 h-12 bg-olive-100 text-olive-700 rounded-xl flex items-center justify-center">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-olive-800">Chăm sóc sức khỏe & Trị liệu</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Hỗ trợ tầm soát nguy cơ bệnh lý",
                    "Hỗ trợ cải thiện mất ngủ, đau đầu",
                    "Hỗ trợ chăm sóc sức khỏe tim mạch và phòng ngừa nguy cơ đột quỵ",
                    "Đả thông kinh lạc – dưỡng sinh",
                    "Massage chăm sóc cơ thể",
                    "Thảo dược Detox toàn diện"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-olive-400 shrink-0 mt-0.5" />
                      <span className="text-olive-700 font-light leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Group 2 */}
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-md border border-olive-100/50 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Flower2 className="w-32 h-32" />
                </div>
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-olive-100 relative z-10">
                  <div className="w-12 h-12 bg-champagne-200 text-olive-800 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-olive-800">Làm đẹp & Trẻ hóa</h3>
                </div>
                <ul className="space-y-4 relative z-10">
                  {[
                    "Công nghệ VLAB nâng cơ – trẻ hóa da",
                    "Trẻ hóa chuyên sâu tế bào gốc",
                    "Liệu trình căng bóng – sáng da",
                    "Dưỡng & phục hồi tóc",
                    "Nail – Nail Art",
                    "Nối mi chuyên nghiệp"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-champagne-500 shrink-0 mt-0.5" />
                      <span className="text-olive-700 font-light leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Group 3 */}
            <FadeIn delay={0.3}>
              <div className="bg-olive-800 text-white p-8 rounded-2xl shadow-xl h-full relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay object-cover"></div>
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-olive-600 relative z-10">
                  <div className="w-12 h-12 bg-olive-700 text-champagne-300 rounded-xl flex items-center justify-center border border-olive-500">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-white">Công nghệ hỗ trợ chuyên sâu</h3>
                </div>
                <ul className="space-y-4 relative z-10">
                  {[
                    "Giảm cân công nghệ VLAB",
                    "VLAB tăng size ngực & hỗ trợ chăm sóc sức khỏe vòng 1"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-champagne-400 shrink-0 mt-0.5" />
                      <span className="text-white/90 font-light leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="relative z-10 mt-12 text-center">
                  <a href="#booking" className="inline-flex w-full items-center justify-center bg-champagne-300 hover:bg-champagne-400 text-olive-900 font-medium px-6 py-3 rounded-md transition-colors">
                    Tìm hiểu thêm
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* OFFERS SECTION */}
      <section id="offers" className="py-24 bg-champagne-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="inline-block bg-olive-100 text-olive-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                ✨ ƯU ĐÃI ĐẶC BIỆT
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-olive-900 mb-6 leading-tight">
                Trải nghiệm hiệu quả <br/>
                <span className="text-olive-500 italic">Chi phí tối ưu</span>
              </h2>
              <p className="text-lg text-olive-800/80 font-light mb-8 leading-relaxed">
                Đặt hẹn trải nghiệm ngay hôm nay để nhận chi phí ưu đãi hấp dẫn. Miễn phí tư vấn và đánh giá ban đầu, cùng liệu trình chuyên biệt phù hợp với nhu cầu của riêng bạn.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  { title: "Trải nghiệm Tầm soát nguy cơ bệnh lý", price: "199.000đ" },
                  { title: "Liệu trình cổ vai gáy – thư giãn & giảm đau", price: "Ưu đãi" },
                  { title: "Công nghệ trị liệu VLAB hỗ trợ chăm sóc sức khỏe", price: "Ưu đãi" },
                  { title: "VLAB tăng size ngực & chăm sóc sắc đẹp", price: "299.000đ" },
                  { title: "Nâng cơ & Trẻ hóa da mặt VLAB", price: "199.000đ" },
                ].map((offer, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-4 border-b border-olive-200">
                    <span className="text-olive-800 font-medium">{offer.title}</span>
                    <span className="text-olive-600 font-serif font-bold text-lg whitespace-nowrap ml-4">{offer.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#booking" className="inline-flex items-center justify-center bg-olive-700 hover:bg-olive-800 text-white font-medium px-8 py-4 rounded-md transition-all duration-300 shadow-xl shadow-olive-900/10 hover:-translate-y-1">
                  NHẬN ƯU ĐÃI NGAY
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="relative">
              <div className="absolute -inset-4 bg-champagne-300/40 rounded-3xl transform -rotate-3 z-0"></div>
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                  alt="Spa Massage Treatment" 
                  className="w-full h-auto"
                />
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="w-12 h-12 bg-champagne-100 rounded-full flex items-center justify-center text-olive-600">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-olive-500 font-medium uppercase tracking-wider">Miễn phí</p>
                    <p className="text-olive-900 font-bold font-serif">Tư Vấn & Đánh Giá</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* BOOKING FORM SECTION */}
      <section id="booking" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-olive-50 -skew-x-12 translate-x-32 z-0 hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-olive-900 mb-6">
                Đặt hẹn <br className="hidden md:block"/>trải nghiệm ngay
              </h2>
              <p className="text-lg text-olive-700/80 font-light mb-8">
                Cơ hội trải nghiệm dịch vụ đẳng cấp 5 sao với ưu đãi giới hạn. <br className="hidden md:block"/>
                <span className="font-medium text-olive-800">Lưu ý:</span> Khung giờ tại spa thường kín lịch, vui lòng đặt hẹn trước để chúng tôi chuẩn bị đón tiếp chu đáo nhất.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-olive-100 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-olive-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-olive-900">Giờ làm việc</h4>
                    <p className="text-olive-700/80 font-light">09:00 - 20:00 (Tất cả các ngày trong tuần)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-olive-100 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-olive-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-olive-900">Địa chỉ</h4>
                    <p className="text-olive-700/80 font-light">354 Lạc Long Quân, Tây Hồ, Hà Nội</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-olive-100 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-olive-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-olive-900">Hotline</h4>
                    <p className="text-olive-700/80 font-light">098 386 9606</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-olive-100">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-olive-900 mb-4">Cảm ơn bạn đã đăng ký!</h3>
                    <p className="text-olive-700/80">
                      OVANCARE đã nhận được thông tin. Chúng tôi sẽ liên hệ tư vấn và xác nhận lịch hẹn trong thời gian sớm nhất.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-olive-800 mb-2">Họ và tên *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-olive-200 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:border-transparent transition-all bg-champagne-50/50"
                        placeholder="Nhập họ tên của bạn"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-olive-800 mb-2">Số điện thoại *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-olive-200 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:border-transparent transition-all bg-champagne-50/50"
                        placeholder="Nhập số điện thoại liên hệ"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-olive-800 mb-2">Dịch vụ quan tâm</label>
                      <select 
                        id="service" 
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-olive-200 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:border-transparent transition-all bg-champagne-50/50"
                      >
                        <option value="">-- Chọn dịch vụ muốn trải nghiệm --</option>
                        <option value="tamsoat">Tầm soát nguy cơ bệnh lý</option>
                        <option value="covaigay">Cổ vai gáy – thư giãn & giảm đau</option>
                        <option value="vlab_trilieu">Công nghệ trị liệu VLAB</option>
                        <option value="vlab_nguc">VLAB tăng size ngực & chăm sóc sức khỏe vòng 1</option>
                        <option value="vlab_nangco">Nâng cơ & trẻ hóa da mặt VLAB</option>
                        <option value="other">Dịch vụ khác</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-olive-800 mb-2">Thời gian dự kiến</label>
                      <input 
                        type="date" 
                        id="time" 
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-olive-200 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:border-transparent transition-all bg-champagne-50/50"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-olive-700 hover:bg-olive-800 text-white font-bold text-lg py-4 rounded-lg mt-4 transition-colors shadow-lg"
                    >
                      XÁC NHẬN ĐẶT HẸN
                    </button>
                    <p className="text-xs text-center text-olive-500 mt-4">
                      Thông tin của quý khách được bảo mật tuyệt đối. Chúng tôi không sử dụng dữ liệu cho mục đích khác ngoài việc phục vụ trải nghiệm tại Spa.
                    </p>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-olive-900 border-t border-olive-800 pb-8 pt-16 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80')] opacity-5 mix-blend-overlay object-cover pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="mb-8 md:mb-0">
              <h2 className="text-3xl font-serif font-bold text-white mb-2 tracking-widest">OVANCARE</h2>
              <p className="text-champagne-300 text-sm tracking-widest uppercase">Spa & Therapy</p>
              <p className="text-olive-200 mt-4 font-light italic max-w-sm">"Khỏe từ bên trong – Đẹp bền vững theo thời gian"</p>
            </div>
            
            <div className="text-olive-200 font-light space-y-3">
              <p className="flex items-center justify-center md:justify-end gap-2">
                <MapPin className="w-4 h-4 text-champagne-400" />
                354 Lạc Long Quân, Tây Hồ, Hà Nội
              </p>
              <p className="flex items-center justify-center md:justify-end gap-2">
                <Phone className="w-4 h-4 text-champagne-400" />
                Hotline: <a href="tel:0983869606" className="text-white hover:text-champagne-300 transition-colors font-medium">098 386 9606</a>
              </p>
              <p className="flex items-center justify-center md:justify-end gap-2">
                <Clock className="w-4 h-4 text-champagne-400" />
                Giờ phục vụ: 09:00 - 20:00 mỗi ngày
              </p>
            </div>
          </div>
          
          <div className="border-t border-olive-800 mt-12 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-olive-400">
            <p>&copy; {new Date().getFullYear()} OVANCARE Spa & Therapy. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
              <a href="#" className="hover:text-white transition-colors">Bảo mật</a>
            </div>
            <p className="text-xs max-w-xl text-olive-500 md:text-right">
              Các dịch vụ tại OVANCARE mang tính chất hỗ trợ chăm sóc sức khỏe và làm đẹp phòng ngừa, không thay thế cho các chỉ định y khoa.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
