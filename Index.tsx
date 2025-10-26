
import ResponseGenerator from "@/components/ResponseGenerator";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* خلفية متحركة */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-golden/5 rounded-full blur-3xl animate-float"></div>
      </div>
      
      {/* المحتوى الرئيسي */}
      <div className="relative z-10">
        <ResponseGenerator />
      </div>
      
      {/* تذييل بسيط */}
      <footer className="border-t border-border/30 mt-20 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            قصف الجبهات - ردود ذكية بالذكاء الاصطناعي © 2024
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
