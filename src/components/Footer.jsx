import { memo } from "react";

function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-10">
      
      <div className="max-w-8xl mx-auto px-8 py-6 text-center">
        
        <p className="text-sm sm:text-base">
          © {new Date().getFullYear()} TailwindUI. All rights reserved.
        </p>

        <p className="text-xs sm:text-sm text-blue-100 mt-2">
          Built with React & Tailwind CSS
        </p>

      </div>

    </footer>
  );
}

export default memo(Footer);