import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-20 right-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#DCE6F8] bg-white text-[#101D3A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#245BDB] hover:bg-[#245BDB] hover:text-white sm:bottom-24 sm:right-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
