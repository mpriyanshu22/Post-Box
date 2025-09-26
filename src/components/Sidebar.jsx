import { useContext} from "react";
import { Link } from "react-router-dom";
import { PostList } from "../store/postlist-store";
function Sidebar() {
  const {colourbutton,handlecolourhome,handlecolourform}=useContext(PostList);
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 bg-body-tertiary"
      style={{ width: "180px" }}
    >
      <Link
        to="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
      >
        <svg
          className="bi pe-none me-2"
          width="40"
          height="32"
          aria-hidden="true"
        >
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <span className="fs-4">Sidebar</span>
      </Link>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link
            to="/"
           className={`nav-link ${colourbutton==='home'&&'active'}`}
            aria-current="page"
            onClick={handlecolourhome}
          >
            <svg
              className="bi pe-none me-2"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <use xlinkHref="#home"></use>
            </svg>
            Home
          </Link>
        </li>
    <li className="nav-item">
          <Link
            to="/create-post"
            className={`nav-link ${colourbutton==='form'&&'active'}`}
            aria-current="page"
            onClick={handlecolourform}
          >
            <svg
              className="bi pe-none me-2"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <use xlinkHref="#home"></use>
            </svg>
            CreatePost
          </Link>
        </li>
       
      </ul>
      <hr />
    </div>
  );
}

export default Sidebar;
