import { WaitlistForm } from "@/components/WaitlistForm";
import { motion } from "framer-motion";

export default function Home() {

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Main Content Container */}
      <main className="w-full max-w-2xl mx-auto flex flex-col items-center">
        
        {/* Content */}
        <div className="flex flex-col items-center text-center space-y-8 z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6">
              <span className="text-gradient">Flow Chatbot</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              اختبر الجيل القادم من أتمتة الدردشة الذكية.
              سلس وقوي ومصمم للتوسع. كن أول من يعرف عند الإطلاق.
            </p>
            
            <div className="mt-4 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 backdrop-blur-md">
              <span className="text-base font-semibold text-white">
                المستخدمون الأوائل يحصلون على <span className="text-cyan-400">15 يوم تجربة مجانية!</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-md"
          >
            <WaitlistForm />
          </motion.div>
          
        </div>


      </main>
      
      
      <footer className="absolute bottom-4 w-full text-center text-xs text-muted-foreground/40">
        © 2025 Flow Chatbot. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
}
