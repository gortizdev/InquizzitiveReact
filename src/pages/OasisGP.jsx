import { Link } from "react-router-dom";

// OASIS GP: the page Epic Online Services lists as the game's website (a private racing game in development)
const wrap = { minHeight: "100vh", background: "#0c0820", color: "#e8e6f5", fontFamily: "system-ui, sans-serif", padding: "48px 24px" };
const box = { maxWidth: 720, margin: "0 auto" };

const OasisGP = () => (
  <div style={wrap}>
    <div style={box}>
      <h1 style={{ color: "#5fd4ff", letterSpacing: 2 }}>OASIS GP</h1>
      <p>A retro-future arcade racing game, in private development. Race on your own, in split screen with up to four players, or online with friends.</p>
      <p>The game is not publicly available.</p>
      <p><Link to="/oasisgp/privacy" style={{ color: "#ff5fd2" }}>Privacy policy</Link></p>
    </div>
  </div>
);

export default OasisGP;
