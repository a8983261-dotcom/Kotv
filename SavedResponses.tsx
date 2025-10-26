
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Archive, Copy, Trash2, ArrowLeft, Search, Filter, Calendar, Heart, Grid, List, LayoutGrid } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from 'react-router-dom';
import { Input } from "@/components/ui/input";
import ThemeToggle from '@/components/ui/theme-toggle';

interface SavedResponse {
  id: number;
  originalText: string;
  response: string;
  settings: {
    language: string;
    dialect: string;
    tone: string;
    intensity: string;
    length: string;
    attackPower: number;
    specialFlavor: string;
  };
  savedAt: string;
  isFavorite?: boolean;
}

const SavedResponses = () => {
  const navigate = useNavigate();
  const [savedResponses, setSavedResponses] = useState<SavedResponse[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResponses, setFilteredResponses] = useState<SavedResponse[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'masonry'>('list');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  useEffect(() => {
    // تحميل الردود المحفوظة
    const saved = JSON.parse(localStorage.getItem('savedResponses') || '[]');
    setSavedResponses(saved);
    setFilteredResponses(saved);
  }, []);

  useEffect(() => {
    // تصفية الردود حسب البحث والمفضلة
    let filtered = savedResponses;
    
    if (showFavoritesOnly) {
      filtered = filtered.filter(item => item.isFavorite);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.originalText.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.response.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredResponses(filtered);
  }, [searchTerm, savedResponses, showFavoritesOnly]);

  const copyResponse = (response: string) => {
    navigator.clipboard.writeText(response);
    toast.success('تم نسخ الرد');
  };

  const deleteResponse = (id: number) => {
    const updated = savedResponses.filter(item => item.id !== id);
    setSavedResponses(updated);
    localStorage.setItem('savedResponses', JSON.stringify(updated));
    toast.success('تم حذف الرد');
  };

  const toggleFavorite = (id: number) => {
    const updated = savedResponses.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    setSavedResponses(updated);
    localStorage.setItem('savedResponses', JSON.stringify(updated));
    toast.success('تم تحديث المفضلة');
  };

  const clearAll = () => {
    setSavedResponses([]);
    setFilteredResponses([]);
    localStorage.removeItem('savedResponses');
    toast.success('تم حذف جميع الردود المحفوظة');
  };

  // تحويل التاريخ إلى أرقام غربية
  const formatDateToWestern = (dateString: string) => {
    return dateString.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString());
  };

  return (
    <div className="min-h-screen bg-background">
      {/* خلفية متحركة */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-golden/5 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto p-6 space-y-8">
        {/* الهيدر */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/')}
              className="h-10 w-10 rounded-full"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Archive className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-gradient-hero">المحفوظات</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>

        {/* شريط البحث والإحصائيات */}
        <Card className="bg-gradient-card border-border/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="ابحث في الردود المحفوظة..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* زر المفضلة */}
                <Button
                  variant={showFavoritesOnly ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className="flex items-center gap-2"
                >
                  <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                  المفضلة
                </Button>

                {/* أزرار العرض */}
                <div className="flex items-center gap-1 border rounded-lg p-1">
                  <Button
                    variant={viewMode === 'list' ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="h-8 w-8 p-0"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'grid' ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="h-8 w-8 p-0"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'masonry' ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('masonry')}
                    className="h-8 w-8 p-0"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                </div>
                
                <Badge variant="outline" className="text-primary">
                  <Calendar className="w-4 h-4 ml-1" />
                  {filteredResponses.length} رد محفوظ
                </Badge>
                
                {savedResponses.length > 0 && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={clearAll}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    حذف الكل
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قائمة الردود المحفوظة */}
        {filteredResponses.length === 0 ? (
          <Card className="bg-gradient-card border-border/50">
            <CardContent className="p-12 text-center">
              <Archive className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                {searchTerm ? 'لا توجد نتائج بحث' : showFavoritesOnly ? 'لا توجد ردود مفضلة' : 'لا توجد ردود محفوظة'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm 
                  ? 'جرب البحث بكلمات مختلفة'
                  : showFavoritesOnly
                  ? 'لم تقم بتعيين أي ردود كمفضلة بعد'
                  : 'ابدأ بحفظ ردودك المفضلة لتظهر هنا'
                }
              </p>
              <Button
                onClick={() => navigate('/')}
                className="bg-gradient-hero hover:shadow-hero"
              >
                إنشاء رد جديد
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className={`grid gap-6 ${
            viewMode === 'grid' ? 'md:grid-cols-2' : 
            viewMode === 'masonry' ? 'md:grid-cols-2 lg:grid-cols-3' : 
            'grid-cols-1'
          }`}>
            {filteredResponses.map((item) => (
              <Card key={item.id} className="bg-gradient-card border-border/50 shadow-hero">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">النص الأصلي</CardTitle>
                      <p className="text-muted-foreground bg-background/50 p-3 rounded-lg border border-border/30">
                        {item.originalText}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => toggleFavorite(item.id)}
                        className={`h-8 w-8 ${item.isFavorite ? 'text-red-500 hover:text-red-600' : ''}`}
                      >
                        <Heart className={`w-4 h-4 ${item.isFavorite ? 'fill-current' : ''}`} />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => copyResponse(item.response)}
                        className="h-8 w-8"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => deleteResponse(item.id)}
                        className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* الرد المولد */}
                  <div>
                    <h4 className="font-semibold text-accent mb-2">الرد المولد</h4>
                    <div className="bg-background/50 p-4 rounded-lg border border-border/30">
                      <pre className="whitespace-pre-wrap text-foreground font-arabic leading-relaxed">
                        {item.response}
                      </pre>
                    </div>
                  </div>

                  {/* التاريخ والوقت فقط */}
                  <div className="flex justify-end">
                    <Badge variant="outline">
                      📅 {formatDateToWestern(item.savedAt)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedResponses;
