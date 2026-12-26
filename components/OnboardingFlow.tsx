import React, { useState } from 'react';
import { Shield, ArrowRight, MessageSquareText, ScanFace, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function OnboardingFlow() {
  const { login, completeOnboarding } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const start = async () => {
    setLoading(true); setError(false);
    try { await login('demo', 'Demo User'); completeOnboarding(); }
    catch { setError(true); setLoading(false); }
  };
  return <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6 overflow-auto">
    <section className="w-full max-w-lg rounded-3xl bg-white p-8 md:p-10 shadow-xl border border-slate-100">
      <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-6 text-white"><Shield size={36} /></div>
      <p className="text-blue-700 font-semibold text-sm mb-2">Prototype · v0.1</p>
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">TruthShield</h1>
      <p className="text-slate-600 leading-relaxed mb-6">Trải nghiệm cách AI hỗ trợ nhận diện dấu hiệu lừa đảo. Đây là bản minh họa phục vụ học tập, không phải dịch vụ bảo vệ thực tế.</p>
      <div className="space-y-4 border-y border-slate-100 py-5 mb-6 text-slate-700 text-sm">
        <div className="flex items-center gap-3"><MessageSquareText className="text-blue-600 shrink-0"/> Kiểm tra tin nhắn và lời khuyên xác minh</div>
        <div className="flex items-center gap-3"><ScanFace className="text-blue-600 shrink-0"/> Nhận định media khi có cấu hình AI</div>
        <div className="flex items-start gap-3"><Info className="text-blue-600 shrink-0"/> Không cần số điện thoại thật. Dữ liệu demo lưu trên trình duyệt.</div>
      </div>
      <button data-testid="start-demo" onClick={start} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 disabled:opacity-50">{loading ? 'Đang mở...' : 'Bắt đầu trải nghiệm'} <ArrowRight size={20}/></button>
      {error && <p role="alert" className="mt-3 text-red-600 text-sm">Không mở được demo. Vui lòng thử lại.</p>}
    </section>
  </main>;
}
