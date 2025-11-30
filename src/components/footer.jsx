import React from "react";
import { Link } from "react-router-dom";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import '../style/footer.css';

function Footer (){
    return <>
    <footer className="footer">
        <div className="footer-links">
            <Link to={"facebook"}><FacebookIcon  fontSize="large"></FacebookIcon></Link>
            <Link to={"instagram"} ><InstagramIcon fontSize="large" > </InstagramIcon> </Link>
         
        </div>
    </footer>
    
    </>

}



export default Footer;