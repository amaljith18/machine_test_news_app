import "./Home.scss";
import NewsContainer from "../../components/NewsContainer/NewsContainer";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <div className="home__header">
        <h1 className="home__title">The News</h1>

        <nav className="home__nav">
          <Link to="/sports">Sports</Link>
          <Link to="/business">Business</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>

      <NewsContainer />
    </div>
  );
};

export default Home;
