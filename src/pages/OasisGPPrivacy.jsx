import { Link } from "react-router-dom";

// OASIS GP privacy policy (Epic Online Services brand settings)
const wrap = { minHeight: "100vh", background: "#0c0820", color: "#e8e6f5", fontFamily: "system-ui, sans-serif", padding: "48px 24px" };
const box = { maxWidth: 720, margin: "0 auto", lineHeight: 1.6 };

const OasisGPPrivacy = () => (
  <div style={wrap}>
    <div style={box}>
      <h1 style={{ color: "#5fd4ff", letterSpacing: 2 }}>OASIS GP privacy policy</h1>
      <p>OASIS GP is a private, unpublished game played by its developer and invited testers.</p>
      <h3>Epic sign-in (optional)</h3>
      <p>If you sign in with Epic, the game receives your Epic display name and account ID from Epic Online Services, and your Epic friends list if you invite friends. These are used only to show your name in lobbies, find lobbies and send invites.</p>
      <h3>Online races</h3>
      <p>While you play online, lobby and race data (your car, name, position and controls) is sent between the players&apos; computers through Epic Online Services or a direct connection.</p>
      <h3>On your computer</h3>
      <p>Settings and progress are saved only on your own computer.</p>
      <h3>Nothing else</h3>
      <p>No ads, no analytics. Nothing is sold or shared with anyone else.</p>
      <p><Link to="/oasisgp" style={{ color: "#ff5fd2" }}>OASIS GP</Link></p>
    </div>
  </div>
);

export default OasisGPPrivacy;
