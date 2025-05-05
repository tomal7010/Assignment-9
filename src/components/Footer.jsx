import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal footer-center  text-base-content p-4">
  <aside>
    <p>Copyright © {new Date().getFullYear()} - All right reserved by BillPay Ltd</p>
  </aside>
</footer>
        </div>
    );
};

export default Footer;