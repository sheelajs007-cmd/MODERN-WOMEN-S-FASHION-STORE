import { useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#171717] text-[#F8F5F0] h-8 px-4 flex items-center justify-center relative text-[11px] sm:text-xs tracking-[0.04em]">
      <p className="truncate pr-6">
        Complimentary express shipping across India above ₹3,999
        <span className="mx-2 text-[#B08D57]" aria-hidden="true">·</span>
        <Link
          to="/shop?tag=new"
          className="underline underline-offset-4 decoration-[#B08D57] hover:text-[#D8C8B5] transition-colors"
        >
          Explore Winter Silk Edit
        </Link>
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#D8C8B5] hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
