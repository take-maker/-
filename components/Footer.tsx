import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center p-4 mt-8">
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
        免責事項: 本アプリケーションは情報提供を目的としており、医師の診断に代わるものではありません。医療に関する判断は、必ず専門の医療機関にご相談ください。
      </p>
    </footer>
  );
};

export default Footer;
