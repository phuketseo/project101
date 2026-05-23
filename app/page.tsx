import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-violet-500 selection:text-white overflow-hidden relative">
      
      {/* Background Glowing Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none opacity-50 z-0">
        <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute top-[-5%] left-[40%] w-[300px] h-[300px] rounded-full bg-indigo-500/20 blur-[100px]" />
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#09090b]/80 border-b border-zinc-800/50 transition-all">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                V
              </div>
              <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 blur-sm opacity-50 -z-10" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Vibe Coding <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Pro</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#curriculum" className="hover:text-white transition-colors">หลักสูตร</a>
            <a href="#audience" className="hover:text-white transition-colors">เหมาะกับใคร</a>
            <a href="#pricing" className="hover:text-white transition-colors">ราคา</a>
            <a href="#faq" className="hover:text-white transition-colors">คำถามที่พบบ่อย</a>
          </nav>

          <a 
            href="#pricing" 
            className="px-4 py-2 text-sm font-semibold rounded-full bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all duration-200 shadow-sm"
          >
            จองสิทธิ์ด่วน
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-16 md:pt-32 md:pb-28">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
              Level Up Your AI-Assisted Coding
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              จากเพียงแค่ <span className="text-zinc-400">"Vibe Coding"</span> ในแชท
              <span className="block mt-2 bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                สู่การ Deploy เว็บจริงแบบโปร
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              เคยไหม? เสกแอปในแชทสำเร็จ แต่ไม่รู้จะ Deploy ยังไง ติดเรื่องหลังบ้าน จัดการระบบไม่ถูก คอร์สนี้จะพาทุกคนก้าวข้ามผ่านขีดจำกัดของการรัน Local สู่การเป็น Web Creator ตัวจริงที่ปล่อยผลงานสู่ชาวโลก!
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] text-center relative group overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                สมัครเรียนเลยวันนี้ 🚀
              </a>
              <a 
                href="#curriculum"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-semibold text-base transition-all text-center"
              >
                ดูเนื้อหาหลักสูตร
              </a>
            </div>

            {/* Proof/Badge */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                อัปเดตเนื้อหาปี 2026
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                ไม่ต้องมีพื้นฐานเขียนโค้ดจ๋า
              </div>
            </div>
          </div>

          {/* Hero Visual Element (Interactive IDE Mockup) */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 opacity-30 blur-lg -z-10 animate-pulse" />
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
              {/* IDE Top Bar */}
              <div className="bg-zinc-900 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-xs text-zinc-500 font-mono">vibe-coding-pro-main</div>
                <div className="w-12" />
              </div>
              
              {/* IDE Content */}
              <div className="p-6 font-mono text-xs md:text-sm leading-relaxed overflow-x-auto space-y-4">
                <div className="text-zinc-500">// 1. Vibe Coding with AI in Cursor IDE</div>
                <div className="flex items-start gap-2">
                  <span className="text-violet-400">⚡ prompt</span>
                  <span className="text-zinc-300">"Create a secure payment gateway & connect database"</span>
                </div>
                <div className="text-emerald-400 pl-4">✔ Code generated successfully in 2.4s</div>
                
                <div className="text-zinc-500 pt-2">// 2. Connecting Production Infrastructure</div>
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400">⚙ db</span>
                  <span className="text-zinc-300">Supabase PostgreSQL connected [Active]</span>
                </div>
                
                <div className="text-zinc-500 pt-2">// 3. Automatic Deployment Pipeline</div>
                <div className="text-zinc-300 flex items-center gap-2">
                  <span className="text-indigo-400">$</span> git push origin main
                </div>
                <div className="text-yellow-400/90 pl-4">⚡ Vercel Build: Triggered...</div>
                <div className="text-cyan-400 pl-4">⚡ Checking Edge Middleware & Static Routes...</div>
                <div className="text-emerald-400 pl-4 font-bold flex items-center gap-1.5">
                  <span>🚀 SUCCESS: Released to https://vibecodingpro.com</span>
                  <span className="inline-block animate-bounce">🎉</span>
                </div>
              </div>

              {/* IDE Status Footer */}
              <div className="bg-zinc-900 px-4 py-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                <div className="flex items-center gap-4">
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Connected
                  </span>
                  <span>Branch: main</span>
                </div>
                <div>UTF-8</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum / What you'll learn */}
      <section id="curriculum" className="relative z-10 py-20 bg-zinc-950/60 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-violet-400 font-bold">Course Curriculum</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">เนื้อหาหลักสูตร 5 โมดูลเข้มข้น</h3>
            <p className="text-zinc-400 text-base">
              จากทฤษฎีสู่วิธีปฏิบัติจริง เจาะลึกกระบวนการทำงานร่วมกับ AI ที่ทำให้คุณ Deploy เว็บไซต์และระบบของคุณเองได้อย่างราบรื่น
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center mb-6 text-violet-400 text-xl font-bold group-hover:scale-110 transition-transform">
                01
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">AI System Prompts & Structure</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                เรียนรู้วิธีการออกแบบ Prompts เพื่อให้ AI (Claude / Gemini / ChatGPT) เขียนโค้ดได้อย่างมีประสิทธิภาพ และเข้าใจโครงสร้างโปรเจกต์ของเว็บแอปพลิเคชันสมัยใหม่
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6 text-cyan-400 text-xl font-bold group-hover:scale-110 transition-transform">
                02
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">Version Control with Git & GitHub</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                หมดปัญหาโค้ดพังแล้วย้อนกลับไม่ได้ เรียนรู้การใช้ Git, จัดการ Branch, กู้คืนโค้ด และใช้ GitHub เพื่อทำงานร่วมกับระบบภายนอกได้อย่างมั่นใจ
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-6 text-indigo-400 text-xl font-bold group-hover:scale-110 transition-transform">
                03
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">Supabase, API & Databases</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                ทำแอปพลิเคชันให้สามารถจดจำข้อมูลผู้ใช้ได้จริง เชื่อมต่อ PostgreSQL ผ่าน Supabase, จัดการ Authentication และการดึงข้อมูลจากภายนอกผ่าน API
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400 text-xl font-bold group-hover:scale-110 transition-transform">
                04
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">Production & Deployment</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                เรียนรู้วิธีการส่งเว็บขึ้นสู่โฮสติ้งระดับโลก เช่น Vercel และ Netlify พร้อมการผูก Domain Name ส่วนตัว ตั้งค่า HTTPS ปลอดภัย และการตั้งค่า Environment Variables
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-zinc-900/60 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center mb-6 text-yellow-400 text-xl font-bold group-hover:scale-110 transition-transform">
                05
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">Debugging & Troubleshooting</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                เมื่อ AI ตอบผิด หรือเจอ Error ที่แก้ไขไม่ได้ด้วยการถามซ้ำๆ เรียนรู้วิธีแกะ Error log ของ Browser/Server และใช้เครื่องมือในการทำเว็บให้เสถียรที่สุด
              </p>
            </div>

            {/* Extra Benefit Card */}
            <div className="bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 border border-violet-500/20 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-xl pointer-events-none" />
              <div>
                <span className="px-2 py-1 rounded bg-violet-500/20 text-violet-300 text-[10px] font-bold uppercase tracking-wider">โบนัสพิเศษ</span>
                <h4 className="text-lg font-bold text-white mt-4 mb-2">SaaS Template Boilerplate</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  รับเทมเพลตเว็บสำเร็จรูปพร้อมระบบสมาชิก ชำระเงิน และหลังบ้าน เพื่อใช้ตั้งต้นทำธุรกิจออนไลน์ได้ทันทีโดยไม่ต้องเริ่มจากศูนย์
                </p>
              </div>
              <div className="text-xs font-semibold text-violet-400 mt-4 group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                มูลค่ากว่า 5,000 บาท ฟรี! <span>→</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Target Audience / Who is this for */}
      <section id="audience" className="relative z-10 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-bold">Target Audience</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">คอร์สนี้ออกแบบมาเพื่อใครบ้าง?</h3>
            <p className="text-zinc-400 text-base">
              ไม่ว่าคุณจะมีพื้นฐานเขียนโค้ดมาก่อนหรือไม่ หากคุณเคยสัมผัสกับความรู้สึกของการสร้างแอปด้วย AI มาแล้ว คอร์สนี้ตอบโจทย์คุณ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Avatar 1 */}
            <div className="bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-8 relative space-y-6">
              <div className="w-12 h-12 rounded-full bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white">สาย Vibe Coder มือใหม่</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  คนที่ชอบคุยกับ AI ในแชท (ChatGPT/Claude) เพื่อสร้างหน้าเว็บโปรเจกต์เล็กๆ แต่ติดขัดเมื่อต้องการทำให้เป็นเว็บจริงที่ทุกคนทั่วโลกเข้าถึงได้ หรืออยากเชื่อมระบบหลังบ้าน
                </p>
              </div>
            </div>

            {/* Avatar 2 */}
            <div className="bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-8 relative space-y-6">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white">ดีไซเนอร์ & ครีเอเตอร์</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  ผู้ที่ต้องการเสกดีไซน์หรืองานวาดภาพ ให้กลายเป็นผลงานเว็บแอปพลิเคชันจริงที่พร้อมใช้ สามารถสร้าง Portfolio หรือ Prototype ไปนำเสนอลูกค้าได้อย่างรวดเร็วและเป็นมืออาชีพ
                </p>
              </div>
            </div>

            {/* Avatar 3 */}
            <div className="bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-8 relative space-y-6">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white">ผู้ประกอบการ / Freelancer</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  คนที่ต้องการทำเว็บไซต์ธุรกิจของตนเอง ปล่อยตัวผลิตภัณฑ์ขั้นต้น (MVP) หรือพัฒนา SaaS เพื่อทดสอบตลาด และต้องการประหยัดงบประหยัดเวลาการจ้างทีมพัฒนาโปรแกรม
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Packages */}
      <section id="pricing" className="relative z-10 py-20 bg-zinc-950/60 border-y border-zinc-900">
        {/* Glow behind pricing */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-violet-400 font-bold">Invest in Yourself</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">ราคาและสิทธิพิเศษ</h3>
            <p className="text-zinc-400 text-base">
              เริ่มต้นเปลี่ยนไอเดียให้กลายเป็นเว็บจริงวันนี้ ลงทุนครั้งเดียวอัปเดตฟรีตลอดชีพ
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="relative">
              {/* Popular Badge Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-400 opacity-60 blur-md -z-10" />
              
              {/* Card Container */}
              <div className="bg-zinc-950 border-2 border-violet-500 rounded-2xl p-8 sm:p-10 relative space-y-8">
                
                {/* Header card */}
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-bold text-white">Vibe Coding Pro</h4>
                    <p className="text-sm text-zinc-400 mt-1">คอร์สเรียนรูปแบบออนไลน์ ทบทวนได้ตลอดชีพ</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-violet-500 text-white text-xs font-bold uppercase tracking-wider">
                    ยอดนิยม 🔥
                  </span>
                </div>

                {/* Pricing section */}
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold text-white tracking-tight">฿3,900</span>
                    <span className="text-zinc-500 line-through">฿8,900</span>
                  </div>
                  <p className="text-xs text-violet-400 font-medium">* ราคาพิเศษนี้เฉพาะ 100 ท่านแรกเท่านั้น</p>
                </div>

                <hr className="border-zinc-800" />

                {/* Features */}
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase text-zinc-300 tracking-wider">สิ่งที่คุณจะได้รับ</h5>
                  <ul className="space-y-3.5 text-sm text-zinc-300">
                    {[
                      "เข้าถึงคอร์สวิดีโอ 5 โมดูล ความยาวกว่า 15 ชั่วโมง",
                      "เทมเพลตโครงสร้างเว็บ (Boilerplate) สำเร็จรูป 10 โปรเจกต์",
                      "เข้าสู่ Discord Exclusive Group เพื่อคุยและปรึกษาส่วนตัว",
                      "แชทซัพพอร์ตคอยช่วยเหลือตลอดการทำเว็บและ Deploy",
                      "อัปเดตบทเรียนใหม่ๆ ฟรี ตลอดปี 2026",
                      "ใบรับรองผลการเรียนออนไลน์ระดับ Pro (E-Certificate)",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing CTA */}
                <div className="pt-2">
                  <a 
                    href="https://line.me" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block py-4 text-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-[0_0_20px_rgba(124,58,237,0.2)]"
                  >
                    สมัครเรียน & ชำระเงินทันที 💬
                  </a>
                  <p className="text-[11px] text-zinc-500 text-center mt-3">
                    รับประกันความพึงพอใจ ยินดีคืนเงินภายใน 7 วันหากไม่พอใจเนื้อหา
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-bold">Frequently Asked Questions</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">คำถามที่พบบ่อย (FAQ)</h3>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "ไม่มีความรู้เขียนโค้ดเลย จะสามารถเรียนเข้าใจไหม?",
                a: "เรียนได้แน่นอนครับ! คอร์สนี้ไม่ได้สอนการเขียนโค้ดแบบ Manual ตั้งแต่ศูนย์ แต่เราสอนวิธี 'คุมงาน AI' ให้เสมือนผู้จัดหางานและ Deployment Engineer ซึ่งหากคุณเคยทำ Vibe Coding ในแชทได้ การต่อยอดในคอร์สนี้ก็ไม่ใช่เรื่องยากเลยครับ"
              },
              {
                q: "โปรแกรม AI ที่ใช้สอนในหลักสูตรคือตัวไหนบ้าง?",
                a: "เราจะเน้นไปที่ระบบการคุยงานที่ทรงพลังอย่าง Claude 3.5 Sonnet / Gemini Pro และการประยุกต์ใช้ IDE ยอดนิยมอย่าง Cursor IDE รวมถึงเครื่องมืออื่นๆ เช่น ChatGPT, Vercel, Supabase ในการจัดการฐานข้อมูลและการ Deploy บนคลาวด์"
              },
              {
                q: "การเรียนเป็นการเรียนสดหรือวิดีโอ?",
                a: "เป็นบทเรียนออนไลน์แบบวิดีโอที่คุณสามารถเปิดดูทบทวนเมื่อไหร่ก็ได้ตลอดชีวิต และเรามี Live Q&A คอยสแตนด์บายเคลียร์คำถามในแต่ละสัปดาห์ พร้อม Discord Group คอยซัพพอร์ตตลอดเวลา"
              },
              {
                q: "สามารถขอเงินคืนได้ไหม?",
                a: "เรามีนโยบายยินดีคืนเงินเต็มจำนวน (100% Refund Policy) ภายในเวลา 7 วันแรกหลังจากสมัครเรียน หากตรวจสอบแล้วพบว่ารูปแบบและเนื้อหาไม่ตรงตามความพึงพอใจของคุณ"
              }
            ].map((faq, i) => (
              <div key={i} className="bg-zinc-900/30 border border-zinc-800/80 rounded-xl p-6 space-y-2">
                <h4 className="text-lg font-bold text-white flex items-center gap-3">
                  <span className="text-violet-400 font-extrabold text-xl font-mono">Q.</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed pl-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="relative z-10 py-20 border-t border-zinc-900 bg-gradient-to-b from-[#09090b] to-[#120f26]/40 overflow-hidden">
        {/* Glow */}
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            พร้อมเปลี่ยนคำว่า "Vibe Coding"<br />ให้กลายเป็นแอปพลิเคชันจริงหรือยัง?
          </h3>
          <p className="text-base text-zinc-400 max-w-xl mx-auto">
            เข้าเรียนคอร์ส Vibe Coding Pro วันนี้ เพื่อข้ามขีดจำกัดเดิมๆ และสร้างผลงานเว็บในสเกลโปรดักชันที่พร้อมสร้างมูลค่าจริง
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a 
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-[0_0_30px_rgba(124,58,237,0.3)] text-center"
            >
              สมัครด่วน (ลด 56%)
            </a>
            <a 
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 font-semibold text-base transition-all text-center"
            >
              ติดต่อสอบถามผ่าน Line
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-zinc-900/60 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center font-bold text-white text-xs">
              V
            </div>
            <span className="text-sm font-semibold tracking-tight text-zinc-300">
              Vibe Coding Pro © 2026. All rights reserved.
            </span>
          </div>
          <div className="flex gap-6 text-xs text-zinc-500">
            <a href="#" className="hover:text-zinc-300 transition-colors">ข้อตกลงการใช้งาน</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">นโยบายความเป็นส่วนตัว</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">ติดต่อเรา</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

