import { Link } from "react-router";

function Navbar({ user, logout }) {
  return (
    <nav>
      <ul>
        {user ? (
          <>
            <li>Welcome {user.username}</li>

            <li>
              <button onClick={logout}>Logout</button>
            </li>

            <li>
              <Link to="/pets">Pets</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/sign-up">Sign Up</Link>
            </li>
            <li>
              <Link to="/sign-in">Sign In</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
