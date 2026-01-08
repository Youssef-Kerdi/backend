import React from 'react'; 
import '../styles/Footer.css';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

function Footer() {
  return (
    <footer className="footer">
      <div className="socialMedia">
        <InstagramIcon /> 
        <TwitterIcon /> 
        <FacebookIcon /> 
        <LinkedInIcon />
      </div>

      <p>&copy; 2025 — Online Bookstore</p>
    </footer>
  );
}

export default Footer;
