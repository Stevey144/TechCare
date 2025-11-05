import React from "react";
import logo from "../assets/TestLogo.svg";
import "../App.css";
import home from "../assets/home_FILL0_wght300_GRAD0_opsz24.svg";
import patient from "../assets/group_FILL0_wght300_GRAD0_opsz24.svg";
import birthicon from "../assets/BirthIcon.svg";
import "../assets/css/Header.css";
import message from "../assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import transaction from "../assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg";
import doctor from "../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png";
import settings from "../assets/settings_FILL0_wght300_GRAD0_opsz24.svg";
import more from "../assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg";

export default function Header() {
  return (
    <div class="app-header"> 
      <div class="app-logo">
            <img src={logo} class="app-logo-image-style"/>
      </div>

      <div class="aside">
        <div class="ul">
            <ul>
                <li>
                    <div class="effect">
                    <img src={home} class="app-logo-image-style" />
                    <span class="aside-span">Overview</span>
                    </div>
                </li>

                <li>
                    <div class="effect active">
                    <img src={patient} class="app-logo-image-style" />
                    <span class="aside-span">patient</span>
                    </div>
                </li>

                <li>
                    <div class="effect">
                    <img src={birthicon} class="app-logo-image-style" />
                    <span class="aside-span">Schedule</span>
                    </div>

                </li>

                <li>
                    <div class="effect">
                    <img src={message} class="app-logo-image-style" />
                    <span class="aside-span">Message</span>
                    </div>
                    
                </li>

                <li>
                    <div class="effect">
                    <img src={transaction} class="app-logo-image-style" />
                    <span class="aside-span">Trasaction</span>
                    </div>

                </li>
            </ul>

        </div>
        
      </div>

      <div class="settings-side">
        <table>
            <tr>
               <td><img src={doctor}/></td> 
               <td rowspan="2"> <div>Dr.Jose Simmons</div><br></br><div class="practional-label">General practictioner</div></td> 
                <div className="nav-divider"></div>
               <td><img src={settings}/></td><td><img src={more} /></td>
            </tr>
        </table>

      </div>

    </div>
    
  );
}
